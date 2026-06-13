// Core content types for the Earth Protect Live TV show pipeline.

export type LiveType =
  | "national-park"
  | "animal"
  | "ecosystem"
  | "country"
  | "conservation";

export interface TopicLocation {
  country: string;
  region?: string;
  /** [latitude, longitude] */
  coordinates?: [number, number];
}

export interface Topic {
  id: string;
  liveType: LiveType;
  title: string;
  subtitle?: string;
  location?: TopicLocation;
  /** Keywords used to seed image searches for this topic. */
  imageKeywords: string[];
  /** Number of segments a full deep-dive on this topic should contain. */
  segmentCount: number;
  /** Short brief handed to the script-writing AI describing what to cover. */
  description: string;
}

export interface ImageQuery {
  query: string;
  count: number;
}

export type OverlayCue =
  | {
      type: "lower-third";
      title: string;
      subtitle?: string;
      startSec: number;
      durationSec: number;
    }
  | {
      type: "fact-card";
      text: string;
      startSec: number;
      durationSec: number;
    }
  | {
      type: "stat-card";
      label: string;
      value: string;
      startSec: number;
      durationSec: number;
    }
  | {
      type: "did-you-know";
      text: string;
      startSec: number;
      durationSec: number;
    }
  | {
      type: "top-ten";
      title: string;
      items: string[];
      startSec: number;
      durationSec: number;
    }
  | {
      type: "conservation-alert";
      text: string;
      startSec: number;
      durationSec: number;
    }
  | {
      type: "map";
      label: string;
      coordinates?: [number, number];
      startSec: number;
      durationSec: number;
    }
  | {
      type: "trivia";
      question: string;
      answer: string;
      startSec: number;
      durationSec: number;
    };

export interface Segment {
  id: string;
  topicId: string;
  liveType: LiveType;
  index: number;
  title: string;
  /** Full documentary-style narration text, spoken in order. */
  narration: string;
  /** Every fact/stat/title shown on screen, used for repeat tracking and coverage checks. */
  onScreenFacts: string[];
  overlays: OverlayCue[];
  imageQueries: ImageQuery[];
  estimatedDurationSec: number;
}

export interface MediaAsset {
  id: string;
  /** "video" assets play muted and looped at a slow rate; "photo" assets get a Ken Burns pan/zoom. */
  type: "photo" | "video";
  url: string;
  /** Poster/thumbnail frame, shown while a video loads and used for fallback rendering. */
  posterUrl?: string;
  width: number;
  height: number;
  photographer?: string;
  alt: string;
  source: "pexels" | "fallback";
}

export interface ScriptRequest {
  liveType: LiveType;
  topic: Topic;
  segmentIndex: number;
  /** Recently used facts (this topic + others) the AI must avoid repeating. */
  usedFacts: string[];
  /** Titles of segments already produced for this topic, for narrative continuity. */
  previousSegmentTitles: string[];
}

/** A fully fetched segment + its images, ready to play on the stage. */
export interface PreparedSegment {
  segment: Segment;
  images: MediaAsset[];
  topic: Topic;
  /** Segment index within the topic (0-based). */
  index: number;
  /** Titles of this topic's segments up to and including this one. */
  previousSegmentTitles: string[];
  /** Seconds each image should stay on screen for this segment. */
  imageIntervalSec: number;
}
