"use client";
import { WordCard } from "@/components/WordCard";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { phoneticExamples } from "@/lib/linguistics";
import type { Word } from "@/lib/types";

const taiwan: Word = { id: "taiwan", conceptId: "taiwan", simplified: "台湾", traditional: "臺灣", gloss: "Taiwan", mandarin: { pinyin: phoneticExamples.taiwan.pinyin, zhuyin: phoneticExamples.taiwan.zhuyin }, hokkien: { poj: phoneticExamples.taiwan.poj, tailo: phoneticExamples.taiwan.tailo }, audio: [] };
export default function Home() {
  const p = useDisplayPreferences();
  return <main><h1>Lingua Taiwan</h1><div className="controls"><label>Characters <select value={p.characters} onChange={(e) => p.setCharacters(e.target.value as typeof p.characters)}><option value="traditional">Traditional</option><option value="simplified">Simplified</option></select></label><label>Mandarin <select value={p.mandarinPhonetic} onChange={(e) => p.setMandarinPhonetic(e.target.value as typeof p.mandarinPhonetic)}><option value="pinyin">Pinyin</option><option value="zhuyin">Zhuyin</option></select></label></div><WordCard word={taiwan} /></main>;
}
