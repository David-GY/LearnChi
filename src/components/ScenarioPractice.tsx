"use client";

import { useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { PracticalLesson } from "@/lib/courseLibrary";

export function ScenarioPractice({ lesson }: { lesson: PracticalLesson }) {
  const { mandarinPhonetic, characters } = useDisplayPreferences();
  const [response, setResponse] = useState("");
  const [showModel, setShowModel] = useState(false);
  const scriptTag = characters === "simplified" ? "zh-Hans" : "zh-Hant";

  return <section className="conversation scenario-practice">
    <h2>Role-play</h2>
    <p>{lesson.scenario}</p>
    <ol>{lesson.speakingPrompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
    <label htmlFor="scenario-response">Draft or say your response</label>
    <textarea id="scenario-response" rows={4} value={response} onChange={event => setResponse(event.target.value)} />
    <button aria-expanded={showModel} onClick={() => setShowModel(visible => !visible)}>
      {showModel ? "Hide model dialogue" : "Compare with the model dialogue"}
    </button>
    {showModel && <div className="dialogue">
      {lesson.dialogue.map((line, index) => <article key={index}>
        <b>{line.speaker}</b>
        <div>
          <strong lang={scriptTag}>{line.target}</strong>
          <small>{mandarinPhonetic === "zhuyin" ? line.zhuyin : line.phonetic}</small>
          <span>{line.translation}</span>
        </div>
      </article>)}
    </div>}
  </section>;
}
