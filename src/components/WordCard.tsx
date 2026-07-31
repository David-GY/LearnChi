"use client";

import { useRef } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { Language, Word } from "@/lib/types";

export function WordCard({ word, language = "mandarin" }: { word: Word; language?: Language }) {
  const preferences = useDisplayPreferences();
  const audio = useRef<HTMLAudioElement | null>(null);
  const character = preferences.characters === "traditional" ? word.traditional : word.simplified;
  const phonetic = language === "mandarin"
    ? word.mandarin[preferences.mandarinPhonetic]
    : word.hokkien[preferences.hokkienPhonetic];
  const source = word.audio.find((item) => item.language === language)?.src;
  const play = () => { if (source) void audio.current?.play(); };

  return <article aria-label={`${character} vocabulary card`} className="word-card">
    <p className="word-card__language">{language === "mandarin" ? "Mandarin" : "Taiwanese Hokkien"}</p>
    <h2 lang="zh-Hant" className="font-songti">{character}</h2>
    <p aria-label="phonetic reading">{phonetic}</p>
    {language === "hokkien" && word.hokkien.sandhi && <div aria-label="tone sandhi">
      {word.hokkien.sandhi.map((syllable, index) => <span key={`${syllable.base}-${index}`} data-changed={syllable.changed || undefined}>
        {syllable.base}{syllable.changed ? ` → ${syllable.spoken}` : ""}{index < word.hokkien.sandhi!.length - 1 ? " · " : ""}
      </span>)}
    </div>}
    <p>{word.gloss}</p>
    <button type="button" onClick={play} disabled={!source} aria-label={`Play ${language} audio`}>Play audio</button>
    {source && <audio ref={audio} src={source} preload="none" />}
  </article>;
}
