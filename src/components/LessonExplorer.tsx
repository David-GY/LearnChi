"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { lessons } from "@/lib/curriculum";
import type { Language } from "@/lib/types";

type LessonTrack = "mandarin" | "hokkien";
const lessonTrack = (id: string): LessonTrack => id === "sound-foundations" || id === "community" || id === "work-study" || id === "culture" ? "mandarin" : "hokkien";
const levelFor = (id: string) => id === "sound-foundations" || id === "food-routine" || id === "filipino-family" ? "Beginner" : id === "community" || id === "work-study" || id === "shop-community" ? "Intermediate" : "Advanced";

export function LessonExplorer({ initialLanguage = "hokkien" }: { initialLanguage?: Language }) {
  const [track, setTrack] = useState<LessonTrack>(initialLanguage);
  const available = useMemo(() => lessons.filter((lesson) => lessonTrack(lesson.id) === track), [track]);
  const [activeId, setActiveId] = useState(available[0]?.id ?? lessons[0].id);
  const workspace = useRef<HTMLElement>(null);
  const active = available.find((lesson) => lesson.id === activeId) ?? available[0];
  useEffect(() => { if (!available.some((lesson) => lesson.id === activeId)) setActiveId(available[0]?.id ?? lessons[0].id); }, [activeId, available]);
  const openLesson = (id: string) => { setActiveId(id); requestAnimationFrame(() => workspace.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  if (!active) return null;
  return <section><h2>{track === "mandarin" ? "Mandarin HSK lessons" : "Taiwanese Hokkien lessons"}</h2><div className="lesson-tabs" role="tablist" aria-label="Lesson language"><button role="tab" aria-selected={track === "hokkien"} className={track === "hokkien" ? "active" : ""} onClick={() => setTrack("hokkien")}>Hokkien lessons</button><button role="tab" aria-selected={track === "mandarin"} className={track === "mandarin" ? "active" : ""} onClick={() => setTrack("mandarin")}>Mandarin lessons</button></div><div className="level-nav" aria-label={`${track} levels`}>{["Beginner", "Intermediate", "Advanced"].map((level) => <span key={level}>{level}</span>)}</div><div className="lesson-grid">{available.map((lesson) => <article className="lesson-card" key={lesson.id}><p>{levelFor(lesson.id)} · {lesson.level}</p><h3>{lesson.title}</h3><p>{lesson.goal}</p><button type="button" className="open-lesson" onClick={() => openLesson(lesson.id)}>Open {lesson.title}</button></article>)}</div><article ref={workspace} tabIndex={-1} className="lesson-workspace" aria-live="polite"><p className="eyebrow">Open {track} lesson · {active.level}</p><h2>{active.title}</h2><p>{active.goal}</p><div className="reading"><span>Mandarin model</span><strong>{active.mandarin}</strong><span>Hokkien model</span><strong>{active.hokkien}</strong></div><h3>Practice sequence</h3><ol>{active.drills.map((drill, index) => <li key={drill}><strong>Step {index + 1}.</strong> {drill}</li>)}</ol></article></section>;
}
