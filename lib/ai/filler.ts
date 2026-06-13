import type { ScriptRequest, OverlayCue } from "@/types/content";
import type { SegmentResponse } from "@/lib/validations";

/**
 * Deterministic, no-AI fallback segment used when the script generation API
 * is unavailable or fails validation after retries. Keeps the live stream
 * running with topic-relevant narration built from the static catalog.
 */
export function buildFillerSegment(request: ScriptRequest): SegmentResponse {
  const { topic, segmentIndex } = request;

  const locationLine = topic.location
    ? `It's found in ${topic.location.region ? `${topic.location.region}, ` : ""}${topic.location.country}, one of the many places across Africa where extraordinary nature still thrives.`
    : `It's one of the many extraordinary corners of Africa's natural world.`;

  const narration = [
    `Welcome back to Earth Protect Live TV. Right now, we're exploring ${topic.title}${topic.subtitle ? `, ${topic.subtitle.toLowerCase()}` : ""}.`,
    locationLine,
    topic.description,
    `As we continue our journey here, take a moment to appreciate the scale of what we're looking at - the textures of the landscape, the light, the quiet movement of life going about its day. Every detail tells part of a much larger story about how this ecosystem works, and why protecting it matters not just for the species that call it home, but for the planet as a whole.`,
    `Conservation efforts across this region rely on the support of local communities, rangers, researchers, and visitors who choose to travel responsibly. Every one of these roles plays a part in keeping places like ${topic.title} thriving for generations to come.`,
    `We'll keep exploring ${topic.title} together, so stay with us as the story continues.`,
  ].join(" ");

  const wordCount = narration.split(/\s+/).length;
  const estimatedDurationSec = Math.max(120, Math.round(wordCount / 2.3));

  // Pull a handful of short, varied sentences from the topic brief to use as
  // on-screen facts and overlay text, so the screen stays busy with text
  // that the narration above already covers.
  const briefSentences = topic.description
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);

  const factOne = briefSentences[0] ?? topic.description;
  const factTwo = briefSentences[1] ?? factOne;
  const factThree = briefSentences[2] ?? factTwo;

  const overlays: OverlayCue[] = [
    {
      type: "lower-third",
      title: topic.title,
      subtitle: topic.subtitle,
      startSec: 0,
      durationSec: 10,
    },
    {
      type: "fact-card",
      text: factOne,
      startSec: Math.round(estimatedDurationSec * 0.12),
      durationSec: 10,
    },
    {
      type: "did-you-know",
      text: factTwo,
      startSec: Math.round(estimatedDurationSec * 0.28),
      durationSec: 10,
    },
    {
      type: "trivia",
      question: `True or false: ${topic.title} is one of Earth Protect Live TV's featured ${
        topic.subtitle ? topic.subtitle.toLowerCase() : "destinations"
      }.`,
      answer: "True - and there's always more to discover here.",
      startSec: Math.round(estimatedDurationSec * 0.42),
      durationSec: 12,
    },
    {
      type: "fact-card",
      text: factThree,
      startSec: Math.round(estimatedDurationSec * 0.58),
      durationSec: 10,
    },
    {
      type: "did-you-know",
      text: `${topic.title} is part of Earth Protect Live TV's ongoing coverage of Africa's wildlife and conservation story.`,
      startSec: Math.round(estimatedDurationSec * 0.74),
      durationSec: 10,
    },
    {
      type: "conservation-alert",
      text: `Conservation in action: protecting places like ${topic.title} depends on rangers, researchers, and responsible visitors working together.`,
      startSec: Math.round(estimatedDurationSec * 0.88),
      durationSec: 10,
    },
  ];

  if (topic.location?.coordinates) {
    overlays.push({
      type: "map",
      label: `${topic.title}, ${topic.location.country}`,
      coordinates: topic.location.coordinates,
      startSec: Math.round(estimatedDurationSec * 0.2),
      durationSec: 12,
    });
  }

  const onScreenFacts = [
    topic.title,
    ...(topic.subtitle ? [topic.subtitle] : []),
    factOne,
    factTwo,
    factThree,
  ];

  return {
    title: segmentIndex === 0 ? topic.title : `${topic.title}: Continued`,
    narration,
    onScreenFacts,
    overlays,
    imageQueries: topic.imageKeywords.slice(0, 6).map((query) => ({ query, count: 3 })),
    estimatedDurationSec,
  };
}
