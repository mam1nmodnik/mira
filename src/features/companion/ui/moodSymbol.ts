import type { Mood } from "../model/types";

export function moodSymbol(mood: Mood) {
  if (mood === "bright") return "☀";
  if (mood === "tender") return "♡";
  if (mood === "curious") return "✳";
  return "☾";
}
