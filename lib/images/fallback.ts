import type { MediaAsset } from "@/types/content";
import { hashText } from "@/lib/utils";

/**
 * Generates placeholder media assets when Pexels is unavailable or returns
 * no results. These have no `url` - the ImageLayer renders them as styled
 * gradient cards showing the search query, so the visual rotation never
 * stalls even without external image access.
 */
export function buildFallbackImages(query: string, count: number): MediaAsset[] {
  return Array.from({ length: Math.max(count, 1) }, (_, i) => ({
    id: `fallback-${hashText(query)}-${i}`,
    type: "photo" as const,
    url: "",
    width: 1080,
    height: 1920,
    alt: query,
    source: "fallback" as const,
  }));
}
