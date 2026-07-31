"use client";

import { useState } from "react";
import { AssessmentQuiz } from "@/components/AssessmentQuiz";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { getCardWrittenForm, learningCards, type PracticalLesson } from "@/lib/courseLibrary";
import type { Language } from "@/lib/types";

type LessonSection = "overview" | "grammar" | "speaking" | "listening" | "quiz";

export function CourseLesson({ language, lesson }: { language: Language; lesson: PracticalLesson }) {
  const preferences = useDisplayPreferences();
  const [section, setSection] = useState<LessonSection>("overview");
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const vocabulary = learningCards.filter(card => lesson.vocabularyIds.includes(card.id));

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "mandarin" ? "zh-CN" : "zh-TW";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return <section className="course">
    <header className="course-hero">
      <div><p className="eyebrow">Complete 30-minute lesson</p><h1>{lesson.title}</h1><p>{lesson.scenario}</p></div>
      <strong>30 min</strong>
    </header>
    <div className="timeline">{lesson.segments.map(segment => <article key={segment.id}><b>{segment.minutes} min</b><span>{segment.title}</span></article>)}</div>
    <nav className="course-nav" aria-label="Lesson sections">
      {(["overview", "grammar", "speaking", "listening", "quiz"] as LessonSection[]).map(item => <button className={section === item ? "active" : ""} onClick={() => setSection(item)} key={item}>{item[0].toUpperCase() + item.slice(1)}</button>)}
    </nav>

    {section === "overview" && <div className="course-panel">
      <h2>Learning outcomes</h2><ul>{lesson.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
      <h2>Target vocabulary</h2>
      <div className="mini-vocab">{vocabulary.map(item => <span key={item.id}>{getCardWrittenForm(item, language, preferences.characters)} · {language === "mandarin" ? item.mandarin[preferences.mandarinPhonetic] : item.hokkien[preferences.hokkienPhonetic]}</span>)}</div>
    </div>}

    {section === "grammar" && <div className="grammar-grid">{lesson.grammar.map(point => <article key={point.id}>
      <h2>{point.name}</h2><code>{point.pattern}</code><p>{point.explanation}</p>
      {point.examples.map(example => <div className="example" key={example.target}><strong>{example.target}</strong><span>{example.translation}</span></div>)}
    </article>)}</div>}

    {section === "speaking" && <div className="course-panel">
      <h2>Model dialogue</h2><div className="dialogue">{lesson.dialogue.map((line, index) => <article key={index}>
        <b>{line.speaker}</b><div><strong>{line.target}</strong><small>{line.phonetic}</small><span>{line.translation}</span></div>
        <button onClick={() => speak(line.target)} aria-label={`Play line ${index + 1}`}>▶</button>
      </article>)}</div>
      <h2>Your turn</h2><ol>{lesson.speakingPrompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
    </div>}

    {section === "listening" && <div className="course-panel">
      <h2>Listening comprehension</h2>
      {language === "hokkien" && <p className="notice">Browser zh-TW speech is only an approximation. Production Hokkien lessons should use reviewed MOE/community recordings.</p>}
      {lesson.listening.map(task => <fieldset key={task.id}><legend>{task.prompt}</legend>
        <button onClick={() => speak(task.transcript)}>▶ Play prompt</button>
        {task.choices.map((choice, index) => <label key={choice}><input type="radio" name={task.id} checked={listeningAnswers[task.id] === index} onChange={() => setListeningAnswers({ ...listeningAnswers, [task.id]: index })}/>{choice}</label>)}
        {listeningAnswers[task.id] !== undefined && <small>{listeningAnswers[task.id] === task.answer ? "Correct" : "Listen again"}</small>}
      </fieldset>)}
    </div>}

    {section === "quiz" && <AssessmentQuiz questions={lesson.quiz} title="Five-question lesson check"/>}
  </section>;
}
