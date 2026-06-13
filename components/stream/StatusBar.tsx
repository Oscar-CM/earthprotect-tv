import type { NowPlaying } from "@/store/useDirectorStore";
import { liveTypeLabels } from "@/lib/content/catalog";
import { ViewerCount } from "./ViewerCount";

export function StatusBar({ nowPlaying }: { nowPlaying: NowPlaying | null }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-2 p-4">
        <div className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur">
          <span className="animate-pulse-rec h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="text-xs font-bold tracking-widest text-white">LIVE</span>
        </div>
        <ViewerCount />
        <div className="rounded-full bg-black/50 px-3 py-1.5 backdrop-blur">
          <span className="text-xs font-semibold text-emerald-300">EARTH PROTECT TV</span>
        </div>
      </div>

      {nowPlaying && (
        <div className="pointer-events-none absolute inset-x-4 bottom-2 z-40 flex items-center justify-between text-[10px] font-medium text-white/40">
          <span>{liveTypeLabels[nowPlaying.liveType]}</span>
          <span>
            Segment {nowPlaying.segmentIndex + 1} / {nowPlaying.totalSegments}
          </span>
        </div>
      )}
    </>
  );
}
