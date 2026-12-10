"use client";

import { useEffect, useState } from "react";
import { AssessmentQuiz } from "@/components/AssessmentQuiz";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { getCardWrittenForm, learningCards, type PracticalLesson } from "@/lib/courseLibrary";
import type { Language } from "@/lib/types";

type LessonSection = "overview" | "grammar" | "speaking" | "listening" | "reading" | "quiz";

export function CourseLesson({ language, lesson }: { language: Language; lesson: PracticalLesson }) {
  const preferences = useDisplayPreferences();
  const [section, setSection] = useState<LessonSection>("overview");
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [audioError, setAudioError] = useState(false);
  const vocabulary = learningCards.filter(card => lesson.vocabularyIds.includes(card.id));
  const scriptTag = preferences.characters === "simplified" ? "zh-Hans" : "zh-Hant";
  const sections: LessonSection[] = ["overview", "grammar", "speaking", "listening"];
  if (lesson.reading) sections.push("reading");
  sections.push("quiz");

  useEffect(() => () => window.speechSynthesis?.cancel(), [section]);

  const speak = (text: string, rate = 1) => {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      setAudioError(true);
      return;
    }
    setAudioError(false);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "mandarin" ? "zh-CN" : "zh-TW";
    utterance.rate = rate;
    utterance.onerror = event => {
      if (event.error !== "canceled" && event.error !== "interrupted") setAudioError(true);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return <section className="course">
    <header className="course-hero">
      <div><h1>{lesson.title}</h1><p>{lesson.scenario}</p></div>
      <strong>{lesson.durationMinutes} min</strong>
    </header>
    {!lesson.reading && <div className="timeline">{lesson.segments.map(segment => <article key={segment.id}><b>{segment.minutes} min</b><span>{segment.title}</span></article>)}</div>}
    <nav className="course-nav" aria-label="Lesson sections">
      {sections.map(item => <button aria-pressed={section === item} className={section === item ? "active" : ""} onClick={() => {
        setAudioError(false);
        setSection(item);
      }} key={item}>{item[0].toUpperCase() + item.slice(1)}</button>)}
    </nav>
    {audioError && <p role="status" className="notice">Audio playback is unavailable on this device. You can still read the dialogue or transcript.</p>}

    {section === "overview" && <div className="course-panel">
      <h2>Learning outcomes</h2><ul>{lesson.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
      <h2>Target vocabulary</h2>
      {lesson.vocabulary ? <ul className="lesson-vocabulary">{lesson.vocabulary.map(item =>
        <li key={item.simplified}>
          <strong lang={scriptTag}>{item[preferences.characters]}</strong>
          <span>{item[preferences.mandarinPhonetic]}</span>
          <span>{item.meaning}</span>
          {(!item.syllabusLevel || item.syllabusLevel > Number(lesson.id.split("-")[1])) &&
            <small>{item.syllabusLevel ? `HSK ${item.syllabusLevel} preview` : "Scenario vocabulary"}</small>}
        </li>,
      )}</ul> : <div className="mini-vocab">{vocabulary.map(item => <span key={item.id}>{getCardWrittenForm(item, language, preferences.characters)} · {language === "mandarin" ? item.mandarin[preferences.mandarinPhonetic] : item.hokkien[preferences.hokkienPhonetic]}</span>)}</div>}
      {lesson.reading && <details className="lesson-plan"><summary>30-minute study plan</summary>
        <ol>{lesson.segments.map(segment => <li key={segment.id}><b>{segment.title} · {segment.minutes} min</b> {segment.instructions}</li>)}</ol>
      </details>}
    </div>}

    {section === "grammar" && <div className="grammar-grid">{lesson.grammar.map(point => <article key={point.id}>
      <h2>{point.name}</h2><code>{point.pattern}</code><p>{point.explanation}</p>
      {point.examples.map(example => <div className="example" key={example.target}><strong>{example.target}</strong><span>{example.translation}</span></div>)}
    </article>)}</div>}

    {section === "speaking" && <div className="course-panel">
      <h2>Model dialogue</h2><div className="dialogue">{lesson.dialogue.map((line, index) => <article key={index}>
        <b>{line.speaker}</b><div><strong lang={language === "mandarin" ? scriptTag : undefined}>{line.target}</strong><small>{preferences.mandarinPhonetic === "zhuyin" ? (line.zhuyin ?? line.phonetic) : line.phonetic}</small><span>{line.translation}</span></div>
        <button onClick={() => speak(line.audioText ?? line.target)} aria-label={`Play line ${index + 1}`}>▶</button>
      </article>)}</div>
      <h2>Your turn</h2><ol>{lesson.speakingPrompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
    </div>}

    {section === "listening" && <div className="course-panel">
      <h2>Listening comprehension</h2>
      {language === "hokkien" && <p className="notice">Browser zh-TW speech is only an approximation. Production Hokkien lessons should use reviewed MOE/community recordings.</p>}
      {lesson.listening.map(task => <fieldset key={task.id}><legend>{task.prompt}</legend>
        <div className="audio-controls">
          <button onClick={() => speak(task.audioText ?? task.transcript)}>▶ Play prompt</button>
          {task.audioText && <button onClick={() => speak(task.audioText ?? task.transcript, 0.75)}>Play slowly</button>}
        </div>
        {task.choices.map((choice, index) => <label key={choice}><input type="radio" name={task.id} checked={listeningAnswers[task.id] === index} onChange={() => setListeningAnswers(answers => ({ ...answers, [task.id]: index }))}/>{choice}</label>)}
        {listeningAnswers[task.id] !== undefined && <p role="status">
          {listeningAnswers[task.id] === task.answer ? `Correct. ${task.explanation ?? ""}` : "Try again."}
        </p>}
        <details><summary>Transcript and translation</summary>
          <p lang={language === "mandarin" ? scriptTag : undefined}>{task.transcript}</p><p>{task.translation}</p>
        </details>
      </fieldset>)}
    </div>}

    {section === "reading" && lesson.reading && <div className="course-panel">
      <h2>Read for meaning</h2>
      <p className="reading-text" lang={scriptTag}>{lesson.reading.text}</p>
      <details><summary>English translation</summary><p>{lesson.reading.translation}</p></details>
      <AssessmentQuiz questions={[lesson.reading.question]} title="Check your understanding"/>
    </div>}
    {section === "quiz" && <AssessmentQuiz questions={lesson.quiz} title="Lesson check"/>}
  </section>;
}
