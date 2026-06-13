import type { MediaAsset } from "@/types/content";

const PEXELS_PHOTO_SEARCH_URL = "https://api.pexels.com/v1/search";
const PEXELS_VIDEO_SEARCH_URL = "https://api.pexels.com/videos/search";

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  photographer: string;
  alt: string | null;
  src: {
    large2x: string;
    large: string;
    portrait: string;
  };
}

interface PexelsPhotoSearchResponse {
  photos: PexelsPhoto[];
}

interface PexelsVideoFile {
  quality: string;
  file_type: string;
  width: number;
  height: number;
  link: string;
}

interface PexelsVideo {
  id: number;
  width: number;
  height: number;
  image: string;
  user: { name: string };
  video_files: PexelsVideoFile[];
}

interface PexelsVideoSearchResponse {
  videos: PexelsVideo[];
}

/**
 * Searches Pexels for photos matching a query, in portrait orientation
 * (suited for vertical TikTok-style live streams). Returns an empty array
 * if no API key is configured or the request fails - callers should fall
 * back to placeholder assets.
 */
export async function searchPexelsImages(query: string, count: number): Promise<MediaAsset[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) return [];

  const url = new URL(PEXELS_PHOTO_SEARCH_URL);
  url.searchParams.set("query", query);
  url.searchParams.set("orientation", "portrait");
  url.searchParams.set("per_page", String(Math.min(Math.max(count, 1), 15)));

  try {
    const res = await fetch(url, {
      headers: { Authorization: apiKey },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`Pexels photo search failed for "${query}": ${res.status}`);
      return [];
    }

    const data = (await res.json()) as PexelsPhotoSearchResponse;

    return data.photos.map((photo) => ({
      id: `pexels-photo-${photo.id}`,
      type: "photo" as const,
      url: photo.src.portrait || photo.src.large2x || photo.src.large,
      width: photo.width,
      height: photo.height,
      photographer: photo.photographer,
      alt: photo.alt || query,
      source: "pexels" as const,
    }));
  } catch (error) {
    console.error(`Pexels photo search error for "${query}":`, error);
    return [];
  }
}

/**
 * Picks the best portrait-friendly video file from a Pexels video entry -
 * prefers HD files closest to 1080px wide without going too large.
 */
function pickVideoFile(files: PexelsVideoFile[]): PexelsVideoFile | undefined {
  const mp4Files = files.filter((file) => file.file_type === "video/mp4" && file.width > 0);
  if (mp4Files.length === 0) return undefined;

  const portraitFiles = mp4Files.filter((file) => file.height >= file.width);
  const candidates = portraitFiles.length > 0 ? portraitFiles : mp4Files;

  return candidates.reduce((best, file) =>
    Math.abs(file.width - 1080) < Math.abs(best.width - 1080) ? file : best
  );
}

/**
 * Searches Pexels for short portrait video clips matching a query. Returns
 * an empty array if no API key is configured, the request fails, or no
 * suitable portrait file is found - callers should fall back to photos or
 * placeholder assets.
 */
export async function searchPexelsVideos(query: string, count: number): Promise<MediaAsset[]> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) return [];

  const url = new URL(PEXELS_VIDEO_SEARCH_URL);
  url.searchParams.set("query", query);
  url.searchParams.set("orientation", "portrait");
  url.searchParams.set("per_page", String(Math.min(Math.max(count, 1), 15)));

  try {
    const res = await fetch(url, {
      headers: { Authorization: apiKey },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`Pexels video search failed for "${query}": ${res.status}`);
      return [];
    }

    const data = (await res.json()) as PexelsVideoSearchResponse;
    const assets: MediaAsset[] = [];

    for (const video of data.videos) {
      const file = pickVideoFile(video.video_files);
      if (!file) continue;

      assets.push({
        id: `pexels-video-${video.id}`,
        type: "video" as const,
        url: file.link,
        posterUrl: video.image,
        width: file.width,
        height: file.height,
        photographer: video.user?.name,
        alt: query,
        source: "pexels" as const,
      });
    }

    return assets;
  } catch (error) {
    console.error(`Pexels video search error for "${query}":`, error);
    return [];
  }
}
