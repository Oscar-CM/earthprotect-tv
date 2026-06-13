"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PREFERRED_VOICE_NAMES = [
  "Google UK English Male",
  "Microsoft Ryan Online (Natural) - English (United Kingdom)",
  "Microsoft George - English (United Kingdom)",
  "Daniel",
  "Google US English",
];

/** Splits long narration text into speech-synthesis-friendly chunks on sentence boundaries. */
function splitIntoChunks(text: string, maxLen = 220): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) ?? [text];
  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    if (current.length > 0 && (current + sentence).length > maxLen) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

export function useNarrator() {
  const [supported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window
  );
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const cancelRef = useRef(false);

  useEffect(() => {
    if (!supported) return;

    function pickVoice() {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;

      for (const name of PREFERRED_VOICE_NAMES) {
        const match = voices.find((v) => v.name === name);
        if (match) {
          setVoice(match);
          return;
        }
      }
      const enVoice = voices.find((v) => v.lang.startsWith("en"));
      setVoice(enVoice ?? voices[0]);
    }

    pickVoice();
    window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", pickVoice);
  }, [supported]);

  // Chrome silently stops the speech queue after ~15s of inactivity on some
  // platforms. Periodically pausing/resuming keeps long narrations alive.
  useEffect(() => {
    if (!speaking || typeof window === "undefined") return;
    const interval = setInterval(() => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [speaking]);

  const stop = useCallback(() => {
    cancelRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, onWordBoundary?: (word: string) => void): Promise<void> => {
      if (!supported || typeof window === "undefined") return Promise.resolve();
      cancelRef.current = false;
      const chunks = splitIntoChunks(text);
      setSpeaking(true);

      return new Promise((resolve) => {
        let index = 0;

        function speakNext() {
          if (cancelRef.current || index >= chunks.length) {
            setSpeaking(false);
            resolve();
            return;
          }
          const chunk = chunks[index];
          const utterance = new SpeechSynthesisUtterance(chunk);
          if (voice) utterance.voice = voice;
          utterance.rate = 0.98;
          utterance.pitch = 1;
          utterance.onboundary = (event) => {
            if (event.name !== "word") return;
            const word = chunk.slice(event.charIndex).match(/^\S+/)?.[0];
            if (word) onWordBoundary?.(word);
          };
          utterance.onend = () => {
            index++;
            speakNext();
          };
          utterance.onerror = () => {
            index++;
            speakNext();
          };
          window.speechSynthesis.speak(utterance);
        }

        speakNext();
      });
    },
    [supported, voice]
  );

  return { supported, voice, speaking, speak, stop };
}
