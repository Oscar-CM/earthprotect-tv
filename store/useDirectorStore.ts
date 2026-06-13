import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LiveType } from "@/types/content";
import { MAX_HISTORY_FACTS, MAX_HISTORY_IMAGES, MAX_HISTORY_TOPICS } from "@/lib/constants";

export type ShowStatus = "idle" | "starting" | "playing" | "transitioning" | "error";

export interface NowPlaying {
  topicId: string;
  topicTitle: string;
  topicSubtitle?: string;
  liveType: LiveType;
  segmentTitle: string;
  segmentIndex: number;
  totalSegments: number;
}

interface DirectorState {
  // Session history - persisted across reloads so a long-running stream
  // never repeats facts, topics, or images even if the page refreshes.
  usedTopicIds: string[];
  usedFacts: string[];
  usedImageIds: string[];
  lastLiveType: LiveType | null;

  // Live "on air" state - not persisted.
  status: ShowStatus;
  errorMessage: string | null;
  nowPlaying: NowPlaying | null;

  addUsedTopic: (topicId: string) => void;
  addUsedFacts: (facts: string[]) => void;
  addUsedImages: (imageIds: string[]) => void;
  setLastLiveType: (liveType: LiveType) => void;
  setStatus: (status: ShowStatus) => void;
  setError: (message: string | null) => void;
  setNowPlaying: (nowPlaying: NowPlaying | null) => void;
  resetSession: () => void;
}

function pushCapped(list: string[], items: string[], max: number): string[] {
  const merged = [...list, ...items.filter((item) => !list.includes(item))];
  return merged.length > max ? merged.slice(merged.length - max) : merged;
}

export const useDirectorStore = create<DirectorState>()(
  persist(
    (set) => ({
      usedTopicIds: [],
      usedFacts: [],
      usedImageIds: [],
      lastLiveType: null,

      status: "idle",
      errorMessage: null,
      nowPlaying: null,

      addUsedTopic: (topicId) =>
        set((state) => ({
          usedTopicIds: pushCapped(state.usedTopicIds, [topicId], MAX_HISTORY_TOPICS),
        })),

      addUsedFacts: (facts) =>
        set((state) => ({
          usedFacts: pushCapped(state.usedFacts, facts, MAX_HISTORY_FACTS),
        })),

      addUsedImages: (imageIds) =>
        set((state) => ({
          usedImageIds: pushCapped(state.usedImageIds, imageIds, MAX_HISTORY_IMAGES),
        })),

      setLastLiveType: (liveType) => set({ lastLiveType: liveType }),
      setStatus: (status) => set({ status, errorMessage: null }),
      setError: (message) => set({ status: "error", errorMessage: message }),
      setNowPlaying: (nowPlaying) => set({ nowPlaying }),

      resetSession: () =>
        set({
          usedTopicIds: [],
          usedFacts: [],
          usedImageIds: [],
          lastLiveType: null,
          status: "idle",
          errorMessage: null,
          nowPlaying: null,
        }),
    }),
    {
      name: "earth-protect-director-session",
      partialize: (state) => ({
        usedTopicIds: state.usedTopicIds,
        usedFacts: state.usedFacts,
        usedImageIds: state.usedImageIds,
        lastLiveType: state.lastLiveType,
      }),
    }
  )
);
