import { NextResponse } from "next/server";
import type { ScriptRequest } from "@/types/content";
import { getTopicById } from "@/lib/content/catalog";
import { generateSegment } from "@/lib/ai/anthropic";

export async function POST(request: Request) {
  let body: {
    topicId?: string;
    segmentIndex?: number;
    usedFacts?: string[];
    previousSegmentTitles?: string[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { topicId, segmentIndex, usedFacts = [], previousSegmentTitles = [] } = body;

  if (!topicId || typeof segmentIndex !== "number") {
    return NextResponse.json({ error: "topicId and segmentIndex are required" }, { status: 400 });
  }

  const topic = getTopicById(topicId);
  if (!topic) {
    return NextResponse.json({ error: `Unknown topicId: ${topicId}` }, { status: 404 });
  }

  const scriptRequest: ScriptRequest = {
    liveType: topic.liveType,
    topic,
    segmentIndex,
    usedFacts,
    previousSegmentTitles,
  };

  const { segment, source } = await generateSegment(scriptRequest);

  return NextResponse.json({
    segment: {
      id: `${topic.id}-${segmentIndex}-${Date.now()}`,
      topicId: topic.id,
      liveType: topic.liveType,
      index: segmentIndex,
      ...segment,
    },
    source,
  });
}
