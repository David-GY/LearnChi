"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { Language } from "@/lib/types";
import { getPracticalLesson } from "@/lib/courseLibrary";
import { catalogByLanguage, curriculumLevels, hydrateCatalogLesson, type CatalogLesson } from "@/lib/curriculumCatalog";
import { getHskReview, hskAdvancedExamUrl, hskLevels, hskSyllabusUrl, hskTracks } from "@/lib/hskCurriculum";
import type { HskTrack } from "@/lib/hskTypes";
import { AssessmentQuiz } from "./AssessmentQuiz";
import { ConversationCoach } from "./ConversationCoach";
import { CourseLesson } from "./CourseLesson";
import { FlashcardDeck } from "./FlashcardDeck";

const ScenarioPractice = dynamic(() => import("./ScenarioPractice").then(module => module.ScenarioPractice), {
  loading: () => <p role="status">Loading simulation…</p>,
});

type Area = "lesson" | "flashcards" | "conversation" | "assessment";
type Screen = "home" | "catalog" | "learn";

export function LearningStudio() {
  const preferences = useDisplayPreferences();
  const [ready, setReady] = useState(false);
  const [language, setLanguage] = useState<Language>("mandarin");
  const [screen, setScreen] = useState<Screen>("home");
  const [level, setLevel] = useState("HSK 1");
  const [track, setTrack] = useState<HskTrack | "All">("All");
  const [selected, setSelected] = useState<CatalogLesson>();
  const [area, setArea] = useState<Area>("lesson");
  const heading = useRef<HTMLHeadingElement>(null);
  const lastScreen = useRef<Screen>("home");
  const lessons = catalogByLanguage(language);
  const levels = curriculumLevels(language);
  const levelNumber = language === "mandarin" ? Number(level.slice(4)) : 0;
  const hskLevel = hskLevels[levelNumber - 1];
  const levelLessons = lessons.filter(item => item.level === level);
  const levelTracks = hskTracks.filter(topic => levelLessons.some(lesson => lesson.topic === topic));
  const visibleLessons = levelLessons.filter(lesson => !hskLevel || track === "All" || lesson.topic === track);
  const hydratedLesson = useMemo(() => selected ? hydrateCatalogLesson(selected, preferences.characters) : undefined, [selected, preferences.characters]);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (lastScreen.current !== screen) heading.current?.focus();
    lastScreen.current = screen;
  }, [screen]);

  const chooseLanguage = (next: Language) => {
    setLanguage(next);
    setLevel(curriculumLevels(next)[0]);
    setTrack("All");
  };
  const openLesson = (lesson: CatalogLesson) => {
    setSelected(lesson);
    setArea("lesson");
    setScreen("learn");
  };

  if (screen === "home") return <main className="home-page">
    <header className="brand"><div className="brand-mark">學</div><div><b>LearnChi</b><span>Mandarin + Fil-Chi Hokkien</span></div></header>
    <section className="home-hero">
      <div><h1 tabIndex={-1} ref={heading}>Chinese for real life.</h1><p>Practice Mandarin for work, daily life, and travel, or study Fil-Chi Hokkien for home and community.</p></div>
      <div className="home-stats"><strong>{lessons.length}</strong><span>scenario lessons</span><strong>{language === "mandarin" ? "HSK 1–9" : "MOE A1–C2"}</strong><span>study levels</span></div>
    </section>
    <fieldset className="preference-panel" aria-label="Learning preferences" disabled={!ready}>
      <div className="preference-step"><span>1</span><div><h2>Language</h2><p>Choose the course you want to study.</p><div className="choice-grid two"><button className={language === "mandarin" ? "selected" : ""} onClick={() => chooseLanguage("mandarin")}><b>普通話</b><span>Mandarin</span><small>HSK 1–9</small></button><button className={language === "hokkien" ? "selected" : ""} onClick={() => chooseLanguage("hokkien")}><b>福建話</b><span>Fil-Chi Hokkien</span><small>MOE A1–C2</small></button></div></div></div>
      <div className="preference-step"><span>2</span><div><h2>Chinese characters</h2><p>Apply your preferred writing system throughout the course.</p><div className="choice-row"><button className={preferences.characters === "traditional" ? "selected" : ""} onClick={() => preferences.setCharacters("traditional")}><b>學習</b> Traditional</button><button className={preferences.characters === "simplified" ? "selected" : ""} onClick={() => preferences.setCharacters("simplified")}><b>学习</b> Simplified</button></div></div></div>
      <div className="preference-step"><span>3</span><div><h2>Pronunciation guide</h2><p>{language === "mandarin" ? "Choose Pinyin or Kuoyin (Zhuyin/Bopomofo)." : "Choose POJ or the Ministry of Education’s Tâi-lô."}</p>{language === "mandarin" ? <div className="choice-row"><button className={preferences.mandarinPhonetic === "pinyin" ? "selected" : ""} onClick={() => preferences.setMandarinPhonetic("pinyin")}><b>nǐ hǎo</b> Pinyin</button><button className={preferences.mandarinPhonetic === "zhuyin" ? "selected" : ""} onClick={() => preferences.setMandarinPhonetic("zhuyin")}><b>ㄋㄧˇ ㄏㄠˇ</b> Kuoyin</button></div> : <div className="choice-row"><button className={preferences.hokkienPhonetic === "poj" ? "selected" : ""} onClick={() => preferences.setHokkienPhonetic("poj")}><b>Lí hó</b> POJ</button><button className={preferences.hokkienPhonetic === "tailo" ? "selected" : ""} onClick={() => preferences.setHokkienPhonetic("tailo")}><b>Lí hó</b> Tâi-lô</button></div>}</div></div>
      <button className="primary-cta" onClick={() => setScreen("catalog")}>Browse {language === "mandarin" ? "Mandarin" : "Hokkien"} lessons <span>→</span></button>
    </fieldset>
  </main>;

  if (screen === "catalog") return <main className="catalog-page">
    <header className="catalog-header"><div><button className="text-button" onClick={() => setScreen("home")}>← Home & settings</button><h1 ref={heading} tabIndex={-1}>{language === "mandarin" ? "Mandarin course library" : "Hokkien course library"}</h1><p>{lessons.length} scenario lessons.</p></div><div className="settings-summary"><span>{preferences.characters === "traditional" ? "Traditional" : "Simplified"}</span><span>{language === "mandarin" ? (preferences.mandarinPhonetic === "pinyin" ? "Pinyin" : "Kuoyin") : (preferences.hokkienPhonetic === "poj" ? "POJ" : "Tâi-lô")}</span></div></header>
    <nav className="difficulty-nav" aria-label="Difficulty levels">{levels.map(item => <button aria-pressed={item === level} className={item === level ? "active" : ""} onClick={() => { setLevel(item); setTrack("All"); }} key={item}>{item}</button>)}</nav>
    <section className="level-intro">
      <div><h2>{level}</h2><span>{levelLessons.length} lessons</span></div>
      <div><p>{hskLevel?.goal ?? (language === "mandarin" ? "Practice extended conversations, writing, and discussion." : "Practice for Philippine Chinese home, community, and business life.")}</p>
        {hskLevel && <p className="syllabus-note">
          <a href={levelNumber >= 7 ? hskAdvancedExamUrl : hskSyllabusUrl}>{levelNumber >= 7 ? "Shared HSK 7–9 exam" : "HSK 3.0 syllabus"}</a>
          {" · "}{hskLevel.words.toLocaleString("en-US")} cumulative exam vocabulary entries{levelNumber >= 7 ? " across the advanced band. LearnChi groups practice into three tiers." : ". LearnChi teaches a selection through scenarios."}
        </p>}
      </div>
    </section>
    {hskLevel && <nav className="track-nav" aria-label="Lesson topics">
      {(["All", ...levelTracks] as const).map(topic => <button key={topic} aria-pressed={topic === track} onClick={() => setTrack(topic)}>{topic}</button>)}
      <span aria-live="polite">{visibleLessons.length} shown</span>
    </nav>}
    <section className="catalog-grid" aria-label="Lessons">{visibleLessons.map(lesson => <article className="catalog-card" key={lesson.id}>
      <p className="eyebrow">{lesson.topic}</p><h2>{lesson.title}</h2><p>{lesson.summary}</p>
      <p className="lesson-focus">{preferences.characters === "traditional" ? (lesson.traditionalFocus ?? lesson.focus) : lesson.focus}</p>
      <div className="sample-line"><b lang={lesson.language === "mandarin" ? (preferences.characters === "simplified" ? "zh-Hans" : "zh-Hant") : undefined}>{lesson.sample[preferences.characters]}</b><span>{preferences.mandarinPhonetic === "zhuyin" ? (lesson.sample.zhuyin ?? lesson.sample.phonetic) : lesson.sample.phonetic}</span></div>
      <button className="open-course" onClick={() => openLesson(lesson)} aria-label={`Open lesson: ${lesson.title}`}>Open lesson <span aria-hidden="true">→</span></button>
    </article>)}</section>
  </main>;

  return <main>
    <header className="site-header"><div><button className="text-button" onClick={() => setScreen("catalog")}>← Course library</button><p className="eyebrow">{selected?.level} · {selected?.topic}</p><h1 ref={heading} tabIndex={-1}>LearnChi Studio</h1></div><button onClick={() => setScreen("home")}>Change settings</button></header>
    <nav className="app-nav" aria-label="Study tools">{(["lesson","flashcards","conversation","assessment"] as Area[]).map(item => <button aria-pressed={area === item} className={area === item ? "active" : ""} onClick={() => setArea(item)} key={item}>{item === "assessment" ? (hskLevel ? "Level review" : "Practice quiz") : item === "conversation" && hskLevel ? "Simulation" : item}</button>)}</nav>
    {area === "lesson" && hydratedLesson && <CourseLesson key={`${hydratedLesson.id}-${preferences.characters}`} language={language} lesson={hydratedLesson} onSimulate={hskLevel ? () => setArea("conversation") : undefined}/>}
    {area === "flashcards" && <FlashcardDeck key={hydratedLesson?.id} language={language} words={hydratedLesson?.vocabulary}/>}
    {area === "conversation" && (hydratedLesson?.vocabulary && selected ? <ScenarioPractice key={hydratedLesson.id} lessonId={hydratedLesson.id} title={selected.title}/> : <ConversationCoach key={language} language={language}/>)}
    {area === "assessment" && <AssessmentQuiz key={level} questions={hskLevel ? getHskReview(levelNumber, preferences.characters) : getPracticalLesson(language).quiz} title={hskLevel ? `${level} review` : "Practice quiz"}/>}
  </main>;
}
