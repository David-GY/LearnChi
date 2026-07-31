"use client";
import { WordCard } from "@/components/WordCard";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { curriculum, starterVocabulary } from "@/lib/curriculum";
export default function Home() {
  const p = useDisplayPreferences();
  return <main><header><p className="eyebrow">Mandarin · Taiwanese Hokkien</p><h1>LearnChi</h1><p className="intro">A dual-track learning studio with one set of preferences across every lesson.</p></header><div className="controls"><label>Characters <select value={p.characters} onChange={(e) => p.setCharacters(e.target.value as typeof p.characters)}><option value="traditional">Traditional</option><option value="simplified">Simplified</option></select></label><label>Mandarin <select value={p.mandarinPhonetic} onChange={(e) => p.setMandarinPhonetic(e.target.value as typeof p.mandarinPhonetic)}><option value="pinyin">Pinyin</option><option value="zhuyin">Zhuyin</option></select></label></div><section><h2>Learning path</h2><div className="path-grid">{curriculum.map((path) => <article className="path-card" key={path.band}><p>{path.band} · {path.hokkien}</p><strong>{path.focus}</strong><ul>{path.units.map((unit) => <li key={unit}>{unit}</li>)}</ul></article>)}</div></section><section><h2>Starter library <span>{starterVocabulary.length} concepts</span></h2><div className="card-grid">{starterVocabulary.map((word) => <WordCard key={word.id} word={word} />)}</div></section></main>;
}
