"use client";

import { Leaf, Play } from "lucide-react";

interface StartOverlayProps {
  onStart: () => void;
  narratorSupported: boolean;
}

export function StartOverlay({ onStart, narratorSupported }: StartOverlayProps) {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-gradient-to-b from-emerald-950 via-black to-black p-8 text-center">
      <Leaf className="h-12 w-12 text-emerald-400" />
      <div>
        <h1 className="text-2xl font-bold text-white">Earth Protect Live TV</h1>
        <p className="mt-2 text-sm leading-relaxed text-emerald-200/80">
          A 24/7 autonomous African wildlife &amp; conservation documentary channel.
          Press start, then add this page as a Browser Source in OBS to go live.
        </p>
      </div>
      <button
        onClick={onStart}
        className="flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black shadow-lg transition hover:bg-emerald-400"
      >
        <Play className="h-5 w-5" />
        Start Live Stream
      </button>
      {!narratorSupported && (
        <p className="max-w-xs text-xs text-amber-300">
          Your browser doesn&apos;t support speech synthesis - narration will be
          unavailable, but visuals and overlays will still run.
        </p>
      )}
    </div>
  );
}
