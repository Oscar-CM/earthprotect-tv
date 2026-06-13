/**
 * Lightweight, dependency-free text-to-viseme estimation for driving the
 * presenter avatar's mouth shape. The Web Speech API gives no audio or
 * phoneme data, so this approximates mouth shapes from letters and times
 * them against the narrator's word-boundary events.
 */

export type VisemeShape = "rest" | "A" | "E" | "O" | "U" | "FV" | "MBP" | "L" | "WQ";

export interface VisemeCue {
  shape: VisemeShape;
  durationMs: number;
}

const VOWEL_SHAPES: Record<string, VisemeShape> = {
  a: "A",
  e: "E",
  i: "E",
  o: "O",
  u: "U",
};

function letterToShape(letter: string): VisemeShape {
  if ("bmp".includes(letter)) return "MBP";
  if ("fv".includes(letter)) return "FV";
  if ("wq".includes(letter)) return "WQ";
  if ("lr".includes(letter)) return "L";
  if (letter in VOWEL_SHAPES) return VOWEL_SHAPES[letter];
  return "rest";
}

/**
 * Builds a sequence of mouth-shape cues for a single spoken word, spread
 * evenly across the word's estimated speaking duration.
 */
export function wordToVisemes(word: string, totalDurationMs: number): VisemeCue[] {
  const letters = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!letters) return [{ shape: "rest", durationMs: totalDurationMs }];

  const shapes: VisemeShape[] = [];
  for (const letter of letters) {
    const shape = letterToShape(letter);
    if (shapes[shapes.length - 1] !== shape) shapes.push(shape);
  }
  if (shapes.length === 0) shapes.push("rest");

  const perShapeMs = Math.max(totalDurationMs / shapes.length, 50);
  return shapes.map((shape) => ({ shape, durationMs: perShapeMs }));
}

/** Estimates how long (ms) a word takes to speak at the narrator's pace. */
export function estimateWordDurationMs(word: string): number {
  return Math.min(Math.max(word.length * 55 + 90, 120), 650);
}

/** SVG mouth ellipse geometry and whether teeth are visible, per viseme shape. */
export const MOUTH_GEOMETRY: Record<VisemeShape, { rx: number; ry: number; teeth: boolean }> = {
  rest: { rx: 13, ry: 2.5, teeth: false },
  MBP: { rx: 11, ry: 1, teeth: false },
  A: { rx: 16, ry: 14, teeth: true },
  E: { rx: 18, ry: 8, teeth: true },
  O: { rx: 12, ry: 13, teeth: false },
  U: { rx: 8, ry: 8, teeth: false },
  FV: { rx: 16, ry: 4, teeth: true },
  L: { rx: 11, ry: 11, teeth: true },
  WQ: { rx: 9, ry: 9, teeth: false },
};
