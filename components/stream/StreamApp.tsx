"use client";

import { useEffect } from "react";
import { useShowRunner } from "@/hooks/useShowRunner";
import { useDirectorStore } from "@/store/useDirectorStore";
import { StreamStage } from "./StreamStage";
import { StartOverlay } from "./StartOverlay";

export function StreamApp() {
  const { start, isRunning, current, elapsedSec, narratorSupported, speaking } = useShowRunner();
  const status = useDirectorStore((s) => s.status);
  const errorMessage = useDirectorStore((s) => s.errorMessage);
  const nowPlaying = useDirectorStore((s) => s.nowPlaying);

  // Automatic error recovery: if the show loop ever throws, restart it
  // shortly after so the channel keeps running unattended.
  useEffect(() => {
    if (status === "error" && !isRunning) {
      const timer = setTimeout(() => start(), 3000);
      return () => clearTimeout(timer);
    }
  }, [status, isRunning, start]);

  return (
    <div className="relative h-full w-full">
      <StreamStage prepared={current} elapsedSec={elapsedSec} nowPlaying={nowPlaying} speaking={speaking} />

      {!isRunning && status !== "error" && (
        <StartOverlay onStart={start} narratorSupported={narratorSupported} />
      )}

      {status === "error" && errorMessage && (
        <div className="absolute inset-x-4 bottom-24 z-50 rounded-lg bg-red-950/90 p-3 text-center text-xs text-red-100">
          Recovering from an error and restarting the broadcast…
        </div>
      )}
    </div>
  );
}
