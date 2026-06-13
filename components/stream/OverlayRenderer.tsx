"use client";

import { AlertTriangle, HelpCircle, Info, ListOrdered, MapPin, Sparkles, TrendingUp } from "lucide-react";
import type { OverlayCue } from "@/types/content";

interface OverlayRendererProps {
  overlays: OverlayCue[];
  elapsedSec: number;
}

function isActive(cue: OverlayCue, elapsedSec: number): boolean {
  return elapsedSec >= cue.startSec && elapsedSec < cue.startSec + cue.durationSec;
}

export function OverlayRenderer({ overlays, elapsedSec }: OverlayRendererProps) {
  const active = overlays.filter((cue) => isActive(cue, elapsedSec));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {active.map((cue, i) => (
        <OverlayCueView key={`${cue.type}-${cue.startSec}-${i}`} cue={cue} elapsedSec={elapsedSec} />
      ))}
    </div>
  );
}

function OverlayCueView({ cue, elapsedSec }: { cue: OverlayCue; elapsedSec: number }) {
  switch (cue.type) {
    case "conservation-alert":
      return (
        <div className="animate-overlay-in absolute left-4 right-4 top-4 flex items-center gap-3 rounded-xl border border-amber-400/40 bg-amber-950/80 px-4 py-3 shadow-lg backdrop-blur">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
          <p className="text-sm font-medium leading-snug text-amber-50">{cue.text}</p>
        </div>
      );

    case "map":
      return (
        <div className="animate-overlay-in absolute left-4 top-20 flex max-w-[70%] items-center gap-2 rounded-xl border border-white/15 bg-black/55 px-3 py-2 shadow-lg backdrop-blur">
          <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
          <div className="leading-tight">
            <p className="text-xs font-semibold text-white">{cue.label}</p>
            {cue.coordinates && (
              <p className="text-[10px] text-emerald-200/70">
                {cue.coordinates[0].toFixed(2)}°, {cue.coordinates[1].toFixed(2)}°
              </p>
            )}
          </div>
        </div>
      );

    case "stat-card":
      return (
        <div className="animate-overlay-in absolute right-4 top-20 max-w-[55%] rounded-xl border border-emerald-400/30 bg-emerald-950/75 px-4 py-3 text-right shadow-lg backdrop-blur">
          <p className="flex items-center justify-end gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            <TrendingUp className="h-3 w-3" />
            {cue.label}
          </p>
          <p className="mt-1 text-2xl font-bold text-white">{cue.value}</p>
        </div>
      );

    case "did-you-know":
      return (
        <div className="animate-overlay-in absolute left-1/2 top-[28%] w-[85%] -translate-x-1/2 rounded-2xl border border-sky-400/30 bg-sky-950/80 px-5 py-4 text-center shadow-xl backdrop-blur">
          <p className="mb-1 flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Sparkles className="h-4 w-4" />
            Did You Know?
          </p>
          <p className="text-base font-medium leading-snug text-white">{cue.text}</p>
        </div>
      );

    case "top-ten":
      return (
        <div className="animate-overlay-in absolute left-1/2 top-1/2 w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-black/70 px-5 py-4 shadow-xl backdrop-blur">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-300">
            <ListOrdered className="h-4 w-4" />
            {cue.title}
          </p>
          <ol className="space-y-1.5">
            {cue.items.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-white">
                <span className="font-bold text-emerald-400">{i + 1}.</span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "trivia": {
      const progress = (elapsedSec - cue.startSec) / cue.durationSec;
      const showAnswer = progress >= 0.5;
      return (
        <div className="animate-overlay-in absolute left-1/2 top-[62%] w-[85%] -translate-x-1/2 rounded-2xl border border-violet-400/30 bg-violet-950/80 px-5 py-4 text-center shadow-xl backdrop-blur">
          <p className="mb-1 flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-widest text-violet-300">
            <HelpCircle className="h-4 w-4" />
            {showAnswer ? "Answer" : "Quick Quiz"}
          </p>
          <p className="text-base font-medium leading-snug text-white">
            {showAnswer ? cue.answer : cue.question}
          </p>
        </div>
      );
    }

    case "fact-card":
      return (
        <div className="animate-overlay-in absolute bottom-24 left-4 right-4 flex items-start gap-3 rounded-xl border border-white/15 bg-black/60 px-4 py-3 shadow-lg backdrop-blur">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p className="text-sm font-medium leading-snug text-white">{cue.text}</p>
        </div>
      );

    case "lower-third":
      return (
        <div className="animate-overlay-in absolute bottom-12 left-4 right-4 rounded-xl border-l-4 border-emerald-400 bg-black/65 px-4 py-3 shadow-lg backdrop-blur">
          <p className="text-lg font-bold leading-tight text-white">{cue.title}</p>
          {cue.subtitle && <p className="text-sm text-emerald-200/80">{cue.subtitle}</p>}
        </div>
      );

    default:
      return null;
  }
}
