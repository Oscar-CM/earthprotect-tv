"use client";

import dynamic from "next/dynamic";

// The live show is entirely client-driven (Web Speech API, browser timers,
// localStorage session history) and has no meaningful server-rendered
// state, so it's loaded client-only to avoid hydration mismatches.
const StreamApp = dynamic(() => import("./StreamApp").then((mod) => mod.StreamApp), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-black" />,
});

export function StreamAppLoader() {
  return <StreamApp />;
}
