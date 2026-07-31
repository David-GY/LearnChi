"use client";
import { useState } from "react";
import type { Language } from "@/lib/types";
import { cumulativeQuiz } from "@/lib/courseLibrary";
import { AssessmentQuiz } from "./AssessmentQuiz";
import { ConversationCoach } from "./ConversationCoach";
import { CourseLesson } from "./CourseLesson";
import { FlashcardDeck } from "./FlashcardDeck";
type Area="lesson"|"flashcards"|"conversation"|"assessment";
export function LearningStudio(){const [language,setLanguage]=useState<Language>("mandarin");const [area,setArea]=useState<Area>("lesson");return <main><header className="site-header"><div><p className="eyebrow">Practical Mandarin + Fil-Chi Hokkien</p><h1>LearnChi Studio</h1></div><div className="language-toggle"><button className={language==="mandarin"?"active":""} onClick={()=>setLanguage("mandarin")}>Mandarin</button><button className={language==="hokkien"?"active":""} onClick={()=>setLanguage("hokkien")}>Hokkien</button></div></header><nav className="app-nav">{(["lesson","flashcards","conversation","assessment"] as Area[]).map(item=><button className={area===item?"active":""} onClick={()=>setArea(item)} key={item}>{item==="assessment"?"10-question quiz":item}</button>)}</nav>{area==="lesson"&&<CourseLesson key={language} language={language}/>} {area==="flashcards"&&<FlashcardDeck key={language} language={language}/>} {area==="conversation"&&<ConversationCoach key={language} language={language}/>} {area==="assessment"&&<AssessmentQuiz questions={cumulativeQuiz} title="Cumulative 10-question quiz"/>}</main>}
