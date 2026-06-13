"use client";

import { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import type { MediaAsset } from "@/types/content";
import { cn } from "@/lib/utils";

/** Videos are slowed down for a calmer, more cinematic feel. */
const VIDEO_PLAYBACK_RATE = 0.6;

interface ImageLayerProps {
  images: MediaAsset[];
  /** Seconds each item stays on screen before crossfading to the next. */
  intervalSec: number;
}

/**
 * Renders the rotating media background, alternating between Ken Burns
 * photo pans and slow-motion video clips. Pass a `key` tied to the current
 * segment id from the parent so this component remounts (and resets to the
 * first item) whenever a new segment's media arrives.
 */
export function ImageLayer({ images, intervalSec }: ImageLayerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const duration = Math.max(intervalSec, 5) * 1000;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, duration);
    return () => clearInterval(timer);
  }, [images, intervalSec]);

  if (images.length === 0) {
    return <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-stone-950 to-black" />;
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {images.map((media, i) => (
        <div
          key={media.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1500ms] ease-in-out",
            i === index ? "z-10 opacity-100" : "z-0 opacity-0"
          )}
        >
          {media.type === "video" && media.url ? (
            <video
              ref={(el) => {
                if (el) el.playbackRate = VIDEO_PLAYBACK_RATE;
              }}
              src={media.url}
              poster={media.posterUrl}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : media.url ? (
            // External, dynamically-fetched stock photography - plain <img> avoids
            // needing a fixed remotePatterns allowlist for arbitrary Pexels URLs.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={media.url}
              alt={media.alt}
              className={cn(
                "h-full w-full object-cover",
                i === index && (i % 2 === 0 ? "animate-ken-burns-1" : "animate-ken-burns-2")
              )}
              style={{ animationDuration: `${Math.max(intervalSec, 5) + 3}s` }}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-emerald-900 via-emerald-950 to-stone-950 p-10 text-center">
              <Camera className="h-12 w-12 text-emerald-400/50" />
              <p className="text-lg font-medium text-emerald-100/60">{media.alt}</p>
            </div>
          )}
          {media.photographer && (
            <span className="absolute bottom-2 right-2 z-20 rounded bg-black/40 px-2 py-0.5 text-[10px] text-white/50">
              {media.type === "video" ? "Video" : "Photo"}: {media.photographer} / Pexels
            </span>
          )}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/40" />
    </div>
  );
}
