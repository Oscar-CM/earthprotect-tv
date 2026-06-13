import { NextResponse } from "next/server";
import type { MediaAsset, ImageQuery } from "@/types/content";
import { searchPexelsImages, searchPexelsVideos } from "@/lib/images/pexels";
import { buildFallbackImages } from "@/lib/images/fallback";

export async function POST(request: Request) {
  let body: { queries?: ImageQuery[]; excludeIds?: string[] };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { queries = [], excludeIds = [] } = body;

  if (queries.length === 0) {
    return NextResponse.json({ error: "queries is required" }, { status: 400 });
  }

  const excludeSet = new Set(excludeIds);
  const images: MediaAsset[] = [];

  for (let i = 0; i < queries.length; i++) {
    const { query, count } = queries[i];
    // Alternate between video clips and photos across the segment's image
    // queries, so the stage cuts between slow-motion footage and stills.
    const wantVideo = i % 2 === 1;

    let results: MediaAsset[] = [];
    if (wantVideo) {
      results = await searchPexelsVideos(query, Math.min(count, 2));
      if (results.length === 0) {
        results = await searchPexelsImages(query, count);
      }
    } else {
      results = await searchPexelsImages(query, count);
    }

    const fresh = results.filter((asset) => !excludeSet.has(asset.id));

    if (fresh.length > 0) {
      images.push(...fresh);
      fresh.forEach((asset) => excludeSet.add(asset.id));
    } else {
      const fallback = buildFallbackImages(query, count);
      images.push(...fallback);
    }
  }

  return NextResponse.json({ images });
}
