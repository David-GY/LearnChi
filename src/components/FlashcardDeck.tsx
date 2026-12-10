"use client";

import { useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { getCardWrittenForm, learningCards } from "@/lib/courseLibrary";
import type { HskWord } from "@/lib/hskTypes";
import type { Language } from "@/lib/types";

export function FlashcardDeck({ language, words }: { language: Language; words?: HskWord[] }) {
  const preferences = useDisplayPreferences();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [ratings, setRatings] = useState<Record<string, string>>({});
  const word = words?.[index];
  const item = learningCards[index];
  const count = words?.length ?? learningCards.length;
  const phonetic = word ? word[preferences.mandarinPhonetic] : language === "mandarin"
    ? item.mandarin[preferences.mandarinPhonetic]
    : item.hokkien[preferences.hokkienPhonetic];
  const example = word ? undefined : (language === "mandarin" ? item.mandarin.example : item.hokkien.example);
  const id = word?.simplified ?? item.id;

  const rate = (value: string) => {
    setRatings(previous => ({ ...previous, [id]: value }));
    setIndex((index + 1) % count);
    setFlipped(false);
  };

  return <section className="deck">
    <div className="section-heading">
      <div><p className="eyebrow">{words ? "Lesson vocabulary" : "Beginner deck"}</p><h2>{language === "mandarin" ? "Mandarin" : "Fil-Chi Hokkien"} flashcards</h2></div>
      <span>{index + 1} / {count}</span>
    </div>
    <button className="flashcard" onClick={() => setFlipped(!flipped)} aria-label="Flip flashcard" aria-pressed={flipped}>
      <span className="flash-hanzi">{word ? word[preferences.characters] : getCardWrittenForm(item, language, preferences.characters)}</span>
      <strong>{phonetic}</strong>
      {flipped
        ? <span className="flash-back"><b>{word?.meaning ?? item.meaning}</b>{!word && <><span>{example}</span><small>Memory tip: {item.memoryTip}</small></>}</span>
        : <small>Tap to reveal {words ? "meaning" : "meaning, example, and memory tip"}</small>}
    </button>
    <div className="rating-row"><button onClick={() => rate("hard")}>Hard</button><button onClick={() => rate("good")}>Good</button><button onClick={() => rate("easy")}>Easy</button></div>
    <p className="muted">Reviewed this session: {Object.keys(ratings).length} / {count}</p>
  </section>;
}
