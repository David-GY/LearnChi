"use client";

import { useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { getCardWrittenForm, learningCards } from "@/lib/courseLibrary";
import type { Language } from "@/lib/types";

export function FlashcardDeck({ language }: { language: Language }) {
  const preferences = useDisplayPreferences();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [ratings, setRatings] = useState<Record<string, string>>({});
  const item = learningCards[index];
  const phonetic = language === "mandarin"
    ? item.mandarin[preferences.mandarinPhonetic]
    : item.hokkien[preferences.hokkienPhonetic];
  const example = language === "mandarin" ? item.mandarin.example : item.hokkien.example;

  const rate = (value: string) => {
    setRatings({ ...ratings, [item.id]: value });
    setIndex((index + 1) % learningCards.length);
    setFlipped(false);
  };

  return <section className="deck">
    <div className="section-heading">
      <div><p className="eyebrow">20-card beginner deck</p><h2>{language === "mandarin" ? "Mandarin" : "Fil-Chi Hokkien"} flashcards</h2></div>
      <span>{index + 1} / {learningCards.length}</span>
    </div>
    <button className="flashcard" onClick={() => setFlipped(!flipped)} aria-label="Flip flashcard">
      <span className="flash-hanzi">{getCardWrittenForm(item, language, preferences.characters)}</span>
      <strong>{phonetic}</strong>
      {flipped
        ? <span className="flash-back"><b>{item.meaning}</b><span>{example}</span><small>Memory tip: {item.memoryTip}</small></span>
        : <small>Tap to reveal meaning, example, and memory tip</small>}
    </button>
    <div className="rating-row"><button onClick={() => rate("hard")}>Hard</button><button onClick={() => rate("good")}>Good</button><button onClick={() => rate("easy")}>Easy</button></div>
    <p className="muted">Reviewed this session: {Object.keys(ratings).length} / 20</p>
  </section>;
}
