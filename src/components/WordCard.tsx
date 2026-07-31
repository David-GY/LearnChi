"use client";

import { useRef, useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { Language, Word } from "@/lib/types";

export function WordCard({ word, language = "mandarin" }: { word: Word; language?: Language }) {
  const preferences = useDisplayPreferences();
  const audio = useRef<HTMLAudioElement | null>(null);
  const [audioStatus, setAudioStatus] = useState<"idle" | "loading" | "error">("idle");
  const character = preferences.characters === "traditional" ? word.traditional : word.simplified;
  const phonetic = language === "mandarin"
    ? word.mandarin[preferences.mandarinPhonetic]
    : word.hokkien[preferences.hokkienPhonetic];
  const source = word.audio.find((item) => item.language === language)?.src;
  const play = async () => {
    setAudioStatus("loading");
    if (source && audio.current) { try { audio.current.load(); await audio.current.play(); setAudioStatus("idle"); } catch { setAudioStatus("error"); } return; }
    if (language === "mandarin" && typeof window !== "undefined" && "speechSynthesis" in window) { const speech = new SpeechSynthesisUtterance(character); speech.lang = "zh-CN"; speech.onend = () => setAudioStatus("idle"); speech.onerror = () => setAudioStatus("error"); window.speechSynthesis.cancel(); window.speechSynthesis.speak(speech); return; }
    setAudioStatus("error");
  };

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
    <button type="button" onClick={() => void play()} disabled={audioStatus === "loading"} aria-label={`Play ${language} audio`}>{audioStatus === "loading" ? "Loading audio…" : "Play audio"}</button>
    {audioStatus === "error" && <p role="alert">{language === "hokkien" ? "A reviewed Hokkien recording is not mapped for this word yet." : "Audio could not be played."}</p>}
    {source && <audio ref={audio} src={source} preload="metadata" onError={() => setAudioStatus("error")} />}
  </article>;
}
