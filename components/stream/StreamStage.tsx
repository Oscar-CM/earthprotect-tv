import { Loader2 } from "lucide-react";
import type { PreparedSegment } from "@/types/content";
import type { NowPlaying } from "@/store/useDirectorStore";
import { ImageLayer } from "./ImageLayer";
import { OverlayRenderer } from "./OverlayRenderer";
import { StatusBar } from "./StatusBar";
import { DonationTicker } from "./DonationTicker";

interface StreamStageProps {
  prepared: PreparedSegment | null;
  elapsedSec: number;
  nowPlaying: NowPlaying | null;
  speaking: boolean;
}

export function StreamStage({ prepared, elapsedSec, nowPlaying, speaking }: StreamStageProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <ImageLayer
        key={prepared?.segment.id ?? "loading"}
        images={prepared?.images ?? []}
        intervalSec={prepared?.imageIntervalSec ?? 20}
      />
      {prepared && <OverlayRenderer overlays={prepared.segment.overlays} elapsedSec={elapsedSec} />}
      <StatusBar nowPlaying={nowPlaying} />
      <DonationTicker speaking={speaking} />

      {!prepared && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-black/40">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
          <p className="text-sm font-medium text-emerald-100/80">Preparing the next broadcast…</p>
        </div>
      )}
    </div>
  );
}
