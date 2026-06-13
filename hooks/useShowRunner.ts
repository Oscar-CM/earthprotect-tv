"use client";

import { useCallback, useRef, useState } from "react";
import type { MediaAsset, ImageQuery, PreparedSegment, Segment, Topic } from "@/types/content";
import { pickNextTopic } from "@/lib/content/catalog";
import { buildFillerSegment } from "@/lib/ai/filler";
import { buildFallbackImages } from "@/lib/images/fallback";
import { IMAGE_MIN_DURATION_SEC, IMAGE_MAX_DURATION_SEC } from "@/lib/constants";
import { useDirectorStore } from "@/store/useDirectorStore";
import { useNarrator } from "./useNarrator";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

async function fetchSegment(
  topic: Topic,
  segmentIndex: number,
  previousSegmentTitles: string[]
): Promise<Segment> {
  try {
    const res = await fetch("/api/script", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topicId: topic.id,
        segmentIndex,
        usedFacts: useDirectorStore.getState().usedFacts,
        previousSegmentTitles,
      }),
    });
    if (!res.ok) throw new Error(`/api/script returned ${res.status}`);
    const data = await res.json();
    return data.segment as Segment;
  } catch (error) {
    console.error("fetchSegment failed, using local filler segment:", error);
    const fallback = buildFillerSegment({
      liveType: topic.liveType,
      topic,
      segmentIndex,
      usedFacts: useDirectorStore.getState().usedFacts,
      previousSegmentTitles,
    });
    return {
      id: `${topic.id}-${segmentIndex}-fallback-${Date.now()}`,
      topicId: topic.id,
      liveType: topic.liveType,
      index: segmentIndex,
      ...fallback,
    };
  }
}

async function fetchImages(queries: ImageQuery[]): Promise<MediaAsset[]> {
  try {
    const res = await fetch("/api/images", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ queries, excludeIds: useDirectorStore.getState().usedImageIds }),
    });
    if (!res.ok) throw new Error(`/api/images returned ${res.status}`);
    const data = await res.json();
    return data.images as MediaAsset[];
  } catch (error) {
    console.error("fetchImages failed, using fallback placeholders:", error);
    return queries.flatMap(({ query, count }) => buildFallbackImages(query, count));
  }
}

export function useShowRunner() {
  const narrator = useNarrator();

  const [current, setCurrent] = useState<PreparedSegment | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const runningRef = useRef(false);
  const elapsedTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const prepareSegment = useCallback(
    async (topic: Topic, index: number, previousSegmentTitles: string[]): Promise<PreparedSegment> => {
      const segment = await fetchSegment(topic, index, previousSegmentTitles);
      const images = await fetchImages(segment.imageQueries);
      const imageIntervalSec = clamp(
        segment.estimatedDurationSec / Math.max(images.length, 1),
        IMAGE_MIN_DURATION_SEC,
        IMAGE_MAX_DURATION_SEC
      );

      return {
        segment,
        images,
        topic,
        index,
        previousSegmentTitles: [...previousSegmentTitles, segment.title],
        imageIntervalSec,
      };
    },
    []
  );

  const prepareNext = useCallback(
    async (prepared: PreparedSegment): Promise<PreparedSegment> => {
      let nextTopic = prepared.topic;
      let nextIndex = prepared.index + 1;
      let previousSegmentTitles = prepared.previousSegmentTitles;

      if (nextIndex >= prepared.topic.segmentCount) {
        nextTopic = pickNextTopic(useDirectorStore.getState().usedTopicIds, prepared.topic.liveType);
        nextIndex = 0;
        previousSegmentTitles = [];
      }

      return prepareSegment(nextTopic, nextIndex, previousSegmentTitles);
    },
    [prepareSegment]
  );

  const recordHistory = useCallback((prepared: PreparedSegment) => {
    const store = useDirectorStore.getState();
    store.addUsedFacts(prepared.segment.onScreenFacts);
    store.addUsedImages(prepared.images.map((image) => image.id));

    if (prepared.index === 0) {
      store.addUsedTopic(prepared.topic.id);
      store.setLastLiveType(prepared.topic.liveType);
    }

    store.setNowPlaying({
      topicId: prepared.topic.id,
      topicTitle: prepared.topic.title,
      topicSubtitle: prepared.topic.subtitle,
      liveType: prepared.topic.liveType,
      segmentTitle: prepared.segment.title,
      segmentIndex: prepared.index,
      totalSegments: prepared.topic.segmentCount,
    });
  }, []);

  const stopElapsedTimer = useCallback(() => {
    if (elapsedTimerRef.current) {
      clearInterval(elapsedTimerRef.current);
      elapsedTimerRef.current = null;
    }
  }, []);

  const startElapsedTimer = useCallback(() => {
    setElapsedSec(0);
    const startedAt = Date.now();
    elapsedTimerRef.current = setInterval(() => {
      setElapsedSec((Date.now() - startedAt) / 1000);
    }, 250);
  }, []);

  const stop = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    narrator.stop();
    stopElapsedTimer();
    useDirectorStore.getState().setStatus("idle");
  }, [narrator, stopElapsedTimer]);

  const start = useCallback(async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setIsRunning(true);
    useDirectorStore.getState().setStatus("starting");

    try {
      const initialTopic = pickNextTopic(
        useDirectorStore.getState().usedTopicIds,
        useDirectorStore.getState().lastLiveType ?? undefined
      );

      let prepared = await prepareSegment(initialTopic, 0, []);
      if (!runningRef.current) return;

      recordHistory(prepared);
      setCurrent(prepared);
      useDirectorStore.getState().setStatus("playing");

      let nextPromise = prepareNext(prepared);

      while (runningRef.current) {
        startElapsedTimer();
        await narrator.speak(prepared.segment.narration);
        stopElapsedTimer();
        if (!runningRef.current) break;

        const next = await nextPromise;
        if (!runningRef.current) break;

        recordHistory(next);
        setCurrent(next);
        prepared = next;
        nextPromise = prepareNext(prepared);
      }
    } catch (error) {
      console.error("Show runner stopped unexpectedly:", error);
      useDirectorStore.getState().setError(error instanceof Error ? error.message : "Unknown error");
      runningRef.current = false;
      setIsRunning(false);
      stopElapsedTimer();
    }
  }, [narrator, prepareSegment, prepareNext, recordHistory, startElapsedTimer, stopElapsedTimer]);

  return {
    start,
    stop,
    isRunning,
    current,
    elapsedSec,
    narratorSupported: narrator.supported,
    speaking: narrator.speaking,
  };
}
