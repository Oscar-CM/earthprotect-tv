import type { PresenterState } from "@/hooks/usePresenter";
import { PresenterAvatar } from "./PresenterAvatar";

/**
 * Persistent bottom-right presenter panel - stays on screen across segment
 * and image transitions so the host always appears to be hosting the show.
 */
export function PresenterPanel({ state }: { state: PresenterState }) {
  return (
    <div className="pointer-events-none absolute bottom-8 right-3 z-40 flex w-28 flex-col items-center overflow-hidden rounded-xl border border-emerald-400/30 bg-black/45 pb-1 shadow-lg backdrop-blur">
      <div className="h-36 w-full">
        <PresenterAvatar state={state} />
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-widest text-emerald-300">Your Host</span>
    </div>
  );
}
