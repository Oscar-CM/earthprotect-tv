import Anthropic from "@anthropic-ai/sdk";
import type { ScriptRequest } from "@/types/content";
import { segmentResponseSchema, type SegmentResponse } from "@/lib/validations";
import { buildFillerSegment } from "@/lib/ai/filler";
import { SCRIPT_SYSTEM_PROMPT, buildSegmentUserPrompt } from "@/lib/ai/prompts";
import { ANTHROPIC_MODEL, SCRIPT_GENERATION_MAX_RETRIES } from "@/lib/constants";

let client: Anthropic | null = null;

function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!client) {
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return client;
}

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  const candidate = jsonMatch ? jsonMatch[0] : trimmed;
  return JSON.parse(candidate);
}

/**
 * Generates one documentary segment via Claude. Retries on validation
 * failures, and falls back to a deterministic filler segment so the live
 * stream never stalls if the AI is unavailable or misbehaves.
 */
export async function generateSegment(request: ScriptRequest): Promise<{
  segment: SegmentResponse;
  source: "ai" | "fallback";
}> {
  const anthropic = getClient();

  if (!anthropic) {
    return { segment: buildFillerSegment(request), source: "fallback" };
  }

  const userPrompt = buildSegmentUserPrompt(request);

  for (let attempt = 0; attempt <= SCRIPT_GENERATION_MAX_RETRIES; attempt++) {
    try {
      const response = await anthropic.messages.create({
        model: ANTHROPIC_MODEL,
        max_tokens: 2048,
        system: SCRIPT_SYSTEM_PROMPT,
        messages: [{ role: "user", content: userPrompt }],
      });

      const textBlock = response.content.find((block) => block.type === "text");
      if (!textBlock || textBlock.type !== "text") {
        throw new Error("No text content in AI response");
      }

      const parsed = extractJson(textBlock.text);
      const segment = segmentResponseSchema.parse(parsed);
      return { segment, source: "ai" };
    } catch (error) {
      console.error(`Script generation attempt ${attempt + 1} failed:`, error);
      if (attempt === SCRIPT_GENERATION_MAX_RETRIES) {
        return { segment: buildFillerSegment(request), source: "fallback" };
      }
    }
  }

  return { segment: buildFillerSegment(request), source: "fallback" };
}
