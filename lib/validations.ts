import { z } from "zod";

const overlayCueSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("lower-third"),
    title: z.string().min(1),
    subtitle: z.string().optional(),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("fact-card"),
    text: z.string().min(1),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("stat-card"),
    label: z.string().min(1),
    value: z.string().min(1),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("did-you-know"),
    text: z.string().min(1),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("top-ten"),
    title: z.string().min(1),
    items: z.array(z.string().min(1)).min(2).max(10),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("conservation-alert"),
    text: z.string().min(1),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("map"),
    label: z.string().min(1),
    coordinates: z.tuple([z.number(), z.number()]).optional(),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
  z.object({
    type: z.literal("trivia"),
    question: z.string().min(1),
    answer: z.string().min(1),
    startSec: z.number().min(0),
    durationSec: z.number().positive(),
  }),
]);

const imageQuerySchema = z.object({
  query: z.string().min(1),
  count: z.number().int().min(1).max(6),
});

export const segmentResponseSchema = z.object({
  title: z.string().min(1),
  narration: z.string().min(200),
  onScreenFacts: z.array(z.string().min(1)).min(1).max(20),
  overlays: z.array(overlayCueSchema).min(1).max(20),
  imageQueries: z.array(imageQuerySchema).min(1).max(8),
  estimatedDurationSec: z.number().positive(),
});

export type SegmentResponse = z.infer<typeof segmentResponseSchema>;
