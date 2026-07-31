import type { ToneSandhiSyllable } from "./types";

/** A dictionary-backed display resolver. Never use a blanket character substitution in production. */
export const resolveTraditional = (simplified: string, sense: "emit" | "hair") => {
  if (simplified !== "发") return simplified;
  return sense === "hair" ? "髮" : "發";
};

// Presentation data comes from the lexical record; conversion engines must not invent dialect readings.
export const phoneticExamples = {
  taiwan: { pinyin: "táiwān", zhuyin: "ㄊㄞˊ ㄨㄢ", poj: "Tâi-oân", tailo: "Tâi-uân" }
} as const;

/**
 * Marks the non-final syllables whose spoken citation tone differs from the lexical tone.
 * The tokenizer/rules are deliberately injected by the lexicon for exceptions and grammar boundaries.
 */
export function annotateToneSandhi(syllables: Array<{ base: string; spoken: string }>): ToneSandhiSyllable[] {
  return syllables.map((syllable, index) => ({ ...syllable, changed: index < syllables.length - 1 && syllable.base !== syllable.spoken }));
}
