import type { LiveType, Topic } from "@/types/content";
import { parkTopics } from "./parks";
import { animalTopics } from "./animals";
import { ecosystemTopics } from "./ecosystems";
import { countryTopics } from "./countries";
import { conservationTopics } from "./conservation";

export const allTopics: Topic[] = [
  ...parkTopics,
  ...animalTopics,
  ...ecosystemTopics,
  ...countryTopics,
  ...conservationTopics,
];

export const topicsByLiveType: Record<LiveType, Topic[]> = {
  "national-park": parkTopics,
  animal: animalTopics,
  ecosystem: ecosystemTopics,
  country: countryTopics,
  conservation: conservationTopics,
};

export const liveTypeOrder: LiveType[] = [
  "national-park",
  "animal",
  "ecosystem",
  "country",
  "conservation",
];

export const liveTypeLabels: Record<LiveType, string> = {
  "national-park": "National Park Deep Dive",
  animal: "Animal Documentary",
  ecosystem: "Ecosystem Documentary",
  country: "Country Wildlife Tour",
  conservation: "Conservation Story",
};

export function getTopicById(id: string): Topic | undefined {
  return allTopics.find((topic) => topic.id === id);
}

/**
 * Picks the next topic for the show, rotating through Live Types so the
 * channel doesn't run two of the same content type back to back, and
 * preferring topics that haven't been used yet this session. If every topic
 * of a given type has been used, the rotation cycles back through the full
 * list (the director still avoids repeating facts/images via session history).
 */
export function pickNextTopic(usedTopicIds: string[], lastLiveType?: LiveType): Topic {
  const startIndex = lastLiveType
    ? (liveTypeOrder.indexOf(lastLiveType) + 1) % liveTypeOrder.length
    : 0;

  for (let offset = 0; offset < liveTypeOrder.length; offset++) {
    const liveType = liveTypeOrder[(startIndex + offset) % liveTypeOrder.length];
    const candidates = topicsByLiveType[liveType];
    const unused = candidates.filter((topic) => !usedTopicIds.includes(topic.id));
    if (unused.length > 0) {
      return unused[Math.floor(Math.random() * unused.length)];
    }
  }

  // Every topic has been used at least once - cycle back to the next live
  // type and pick the least-recently-used topic of that type.
  const liveType = liveTypeOrder[startIndex];
  const candidates = topicsByLiveType[liveType];
  return candidates[Math.floor(Math.random() * candidates.length)];
}
