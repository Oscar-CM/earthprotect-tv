/** How long (seconds) a single image stays on screen before transitioning. */
export const IMAGE_MIN_DURATION_SEC = 15;
export const IMAGE_MAX_DURATION_SEC = 30;

/** Target spoken duration for one generated segment. */
export const SEGMENT_TARGET_DURATION_SEC = 150; // ~2.5 minutes

/** Approximate spoken words per second for a documentary narrator pace. */
export const NARRATION_WORDS_PER_SECOND = 2.3;

/** Number of facts/topics kept in session history sent back to the AI to avoid repeats. */
export const MAX_HISTORY_FACTS = 60;
export const MAX_HISTORY_TOPICS = 20;
export const MAX_HISTORY_IMAGES = 200;

/** Retry attempts for the script generation API before falling back to filler content. */
export const SCRIPT_GENERATION_MAX_RETRIES = 2;

export const ANTHROPIC_MODEL = "claude-sonnet-4-5";
