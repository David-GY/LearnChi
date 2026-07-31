"use client";

import { useMemo, useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { Language } from "@/lib/types";
import { cumulativeQuiz } from "@/lib/courseLibrary";
import { catalogByLanguage, curriculumLevels, hydrateCatalogLesson, type CatalogLesson } from "@/lib/curriculumCatalog";
import { AssessmentQuiz } from "./AssessmentQuiz";
import { ConversationCoach } from "./ConversationCoach";
import { CourseLesson } from "./CourseLesson";
import { FlashcardDeck } from "./FlashcardDeck";

type Area = "lesson" | "flashcards" | "conversation" | "assessment";
type Screen = "home" | "catalog" | "learn";

export function LearningStudio() {
  const preferences = useDisplayPreferences();
  const [language, setLanguage] = useState<Language>("mandarin");
  const [screen, setScreen] = useState<Screen>("home");
  const [level, setLevel] = useState("HSK 1");
  const [selected, setSelected] = useState<CatalogLesson>();
  const [area, setArea] = useState<Area>("lesson");
  const lessons = catalogByLanguage(language);
  const levels = curriculumLevels(language);
  const visibleLessons = lessons.filter(item => item.level === level);
  const hydratedLesson = useMemo(() => selected ? hydrateCatalogLesson(selected, preferences.characters) : undefined, [selected, preferences.characters]);

  const chooseLanguage = (next: Language) => {
    setLanguage(next);
    setLevel(curriculumLevels(next)[0]);
  };
  const openLesson = (lesson: CatalogLesson) => {
    setSelected(lesson);
    setArea("lesson");
    setScreen("learn");
  };

  if (screen === "home") return <main className="home-page">
    <header className="brand"><div className="brand-mark">學</div><div><b>LearnChi</b><span>Mandarin + Fil-Chi Hokkien</span></div></header>
    <section className="home-hero">
      <div><p className="eyebrow">A practical path from first words to fluency</p><h1>Choose how you want to learn Chinese.</h1><p>Build a course around your language, writing system, and pronunciation guide. You can change these choices at any time.</p></div>
      <div className="home-stats"><strong>{language === "mandarin" ? "27" : "12"}</strong><span>life-focused lessons</span><strong>{language === "mandarin" ? "HSK 1–9" : "MOE A1–C2"}</strong><span>complete progression</span></div>
    </section>
    <section className="preference-panel" aria-label="Learning preferences">
      <div className="preference-step"><span>1</span><div><h2>Language</h2><p>Choose the course you want to study.</p><div className="choice-grid two"><button className={language === "mandarin" ? "selected" : ""} onClick={() => chooseLanguage("mandarin")}><b>普通話</b><span>Mandarin</span><small>HSK 1–9</small></button><button className={language === "hokkien" ? "selected" : ""} onClick={() => chooseLanguage("hokkien")}><b>福建話</b><span>Fil-Chi Hokkien</span><small>MOE A1–C2</small></button></div></div></div>
      <div className="preference-step"><span>2</span><div><h2>Chinese characters</h2><p>Apply your preferred writing system throughout the course.</p><div className="choice-row"><button className={preferences.characters === "traditional" ? "selected" : ""} onClick={() => preferences.setCharacters("traditional")}><b>學習</b> Traditional</button><button className={preferences.characters === "simplified" ? "selected" : ""} onClick={() => preferences.setCharacters("simplified")}><b>学习</b> Simplified</button></div></div></div>
      <div className="preference-step"><span>3</span><div><h2>Pronunciation guide</h2><p>{language === "mandarin" ? "Choose Pinyin or Kuoyin (Zhuyin/Bopomofo)." : "Choose POJ or the Ministry of Education’s Tâi-lô."}</p>{language === "mandarin" ? <div className="choice-row"><button className={preferences.mandarinPhonetic === "pinyin" ? "selected" : ""} onClick={() => preferences.setMandarinPhonetic("pinyin")}><b>nǐ hǎo</b> Pinyin</button><button className={preferences.mandarinPhonetic === "zhuyin" ? "selected" : ""} onClick={() => preferences.setMandarinPhonetic("zhuyin")}><b>ㄋㄧˇ ㄏㄠˇ</b> Kuoyin</button></div> : <div className="choice-row"><button className={preferences.hokkienPhonetic === "poj" ? "selected" : ""} onClick={() => preferences.setHokkienPhonetic("poj")}><b>Lí hó</b> POJ</button><button className={preferences.hokkienPhonetic === "tailo" ? "selected" : ""} onClick={() => preferences.setHokkienPhonetic("tailo")}><b>Lí hó</b> Tâi-lô</button></div>}</div></div>
      <button className="primary-cta" onClick={() => setScreen("catalog")}>Browse {language === "mandarin" ? "Mandarin" : "Hokkien"} lessons <span>→</span></button>
    </section>
  </main>;

  if (screen === "catalog") return <main className="catalog-page">
    <header className="catalog-header"><div><button className="text-button" onClick={() => setScreen("home")}>← Home & settings</button><p className="eyebrow">{language === "mandarin" ? "New HSK 3.0 pathway" : "Fil-Chi Hokkien pathway"}</p><h1>{language === "mandarin" ? "Mandarin course library" : "Hokkien course library"}</h1><p>{lessons.length} practical lessons for daily, social, academic, and professional life.</p></div><div className="settings-summary"><span>{preferences.characters === "traditional" ? "Traditional" : "Simplified"}</span><span>{language === "mandarin" ? (preferences.mandarinPhonetic === "pinyin" ? "Pinyin" : "Kuoyin") : (preferences.hokkienPhonetic === "poj" ? "POJ" : "Tâi-lô")}</span></div></header>
    <nav className="difficulty-nav" aria-label="Difficulty levels">{levels.map(item => <button className={item === level ? "active" : ""} onClick={() => setLevel(item)} key={item}>{item}</button>)}</nav>
    <section className="level-intro"><div><p className="eyebrow">Current level</p><h2>{level}</h2></div><p>{language === "mandarin" ? (Number(level.split(" ")[1]) <= 3 ? "Foundation: build high-frequency language and reliable pronunciation." : Number(level.split(" ")[1]) <= 6 ? "Independent use: handle complex everyday, academic, and workplace situations." : "Advanced mastery: analyze, persuade, and operate professionally with nuance.") : "A proficiency-aligned path grounded in Philippine Chinese home, community, and business life."}</p></section>
    <section className="catalog-grid">{visibleLessons.map((lesson,index) => <article className="catalog-card" key={lesson.id}><div className="lesson-number">{String(index + 1).padStart(2,"0")}</div><p>{lesson.topic}</p><h2>{lesson.title}</h2><p>{lesson.summary}</p><ul><li>{lesson.focus}</li><li>Grammar · Speaking · Listening</li><li>30 minutes + short quiz</li></ul><div className="sample-line"><b>{preferences.characters === "simplified" ? lesson.sample.simplified : lesson.sample.traditional}</b><span>{lesson.sample.phonetic}</span></div><button className="open-course" onClick={() => openLesson(lesson)}>Open lesson →</button></article>)}</section>
  </main>;

  return <main>
    <header className="site-header"><div><button className="text-button" onClick={() => setScreen("catalog")}>← Course library</button><p className="eyebrow">{selected?.level} · {selected?.topic}</p><h1>LearnChi Studio</h1></div><button onClick={() => setScreen("home")}>Change settings</button></header>
    <nav className="app-nav">{(["lesson","flashcards","conversation","assessment"] as Area[]).map(item => <button className={area === item ? "active" : ""} onClick={() => setArea(item)} key={item}>{item === "assessment" ? "10-question quiz" : item}</button>)}</nav>
    {area === "lesson" && hydratedLesson && <CourseLesson key={`${hydratedLesson.id}-${preferences.characters}`} language={language} lesson={hydratedLesson}/>} 
    {area === "flashcards" && <FlashcardDeck key={language} language={language}/>} 
    {area === "conversation" && <ConversationCoach key={language} language={language}/>} 
    {area === "assessment" && <AssessmentQuiz questions={cumulativeQuiz} title="Cumulative 10-question quiz"/>}
  </main>;
}
