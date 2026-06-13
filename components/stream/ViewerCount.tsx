"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const MIN_VIEWERS = 1000;
const MAX_VIEWERS = 5000;

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Simulated live viewer count for the stream overlay - drifts gradually
 * within [MIN_VIEWERS, MAX_VIEWERS] so it feels like a real, fluctuating
 * audience rather than a static number.
 */
export function ViewerCount() {
  const [viewers, setViewers] = useState(() => randomInRange(MIN_VIEWERS, MAX_VIEWERS));

  useEffect(() => {
    const timer = setInterval(() => {
      setViewers((current) => clamp(current + randomInRange(-180, 220), MIN_VIEWERS, MAX_VIEWERS));
    }, randomInRange(3000, 6000));
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur">
      <Eye className="h-3.5 w-3.5 text-emerald-400" />
      <span className="text-xs font-semibold text-white">{viewers.toLocaleString()}</span>
    </div>
  );
}
