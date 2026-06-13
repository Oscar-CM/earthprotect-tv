"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { estimateWordDurationMs, wordToVisemes, type VisemeCue, type VisemeShape } from "@/lib/presenter/visemes";

export type PresenterExpression = "neutral" | "smile" | "curious";

export interface PresenterState {
  mouth: VisemeShape;
  blink: boolean;
  headTiltDeg: number;
  headShiftX: number;
  expression: PresenterExpression;
}

const TICK_MS = 70;

const DEFAULT_STATE: PresenterState = {
  mouth: "rest",
  blink: false,
  headTiltDeg: 0,
  headShiftX: 0,
  expression: "neutral",
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Drives the presenter avatar's animation state: queues mouth-shape cues
 * for spoken words (fed by the narrator's word-boundary events), and runs
 * independent idle loops for blinking, head sway, and facial expression so
 * the avatar feels alive even between words.
 */
export function usePresenter(speaking: boolean) {
  const [state, setState] = useState<PresenterState>(DEFAULT_STATE);
  const queueRef = useRef<VisemeCue[]>([]);
  const activeCueRef = useRef<{ shape: VisemeShape; endsAt: number } | null>(null);
  const speakingRef = useRef(speaking);

  useEffect(() => {
    speakingRef.current = speaking;
    if (!speaking) {
      queueRef.current = [];
      activeCueRef.current = null;
    }
  }, [speaking]);

  const queueWord = useCallback((word: string) => {
    queueRef.current.push(...wordToVisemes(word, estimateWordDurationMs(word)));
  }, []);

  // Mouth animation: consume queued viseme cues while speaking, otherwise rest.
  useEffect(() => {
    const timer = setInterval(() => {
      if (!speakingRef.current) {
        setState((prev) => (prev.mouth === "rest" ? prev : { ...prev, mouth: "rest" }));
        return;
      }

      const now = Date.now();
      let active = activeCueRef.current;

      if (!active || now >= active.endsAt) {
        const next = queueRef.current.shift();
        active = next ? { shape: next.shape, endsAt: now + next.durationMs } : null;
        activeCueRef.current = active;
      }

      const mouth = active?.shape ?? "rest";
      setState((prev) => (prev.mouth === mouth ? prev : { ...prev, mouth }));
    }, TICK_MS);

    return () => clearInterval(timer);
  }, []);

  // Idle blinking, independent of speech.
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function scheduleBlink() {
      timeout = setTimeout(() => {
        setState((prev) => ({ ...prev, blink: true }));
        setTimeout(() => setState((prev) => ({ ...prev, blink: false })), 140);
        scheduleBlink();
      }, randomBetween(2200, 5500));
    }

    scheduleBlink();
    return () => clearTimeout(timeout);
  }, []);

  // Idle head sway and occasional expression changes.
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const expressions: PresenterExpression[] = ["neutral", "smile", "curious"];

    function scheduleSway() {
      timeout = setTimeout(() => {
        setState((prev) => ({
          ...prev,
          headTiltDeg: randomBetween(-4, 4),
          headShiftX: randomBetween(-3, 3),
          expression: expressions[Math.floor(Math.random() * expressions.length)],
        }));
        scheduleSway();
      }, randomBetween(3500, 7000));
    }

    scheduleSway();
    return () => clearTimeout(timeout);
  }, []);

  return { state, queueWord };
}
