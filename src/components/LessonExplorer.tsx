"use client";
import { useState } from "react";
import { curriculum, lessons } from "@/lib/curriculum";

const bandFor = (id: string) => id === "sound-foundations" || id === "food-routine" || id === "filipino-family" ? 0 : id === "community" || id === "work-study" || id === "shop-community" ? 1 : 2;
export function LessonExplorer() {
  const [activeId, setActiveId] = useState(lessons[0].id);
  const [band, setBand] = useState(0);
  const active = lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];
  const visible = lessons.filter((lesson) => bandFor(lesson.id) === band);
  return <section><h2>HSK / MOE lesson explorer</h2><div className="level-nav" aria-label="HSK levels">{curriculum.map((track, index) => <button className={band === index ? "active" : ""} key={track.band} onClick={() => { setBand(index); const first = lessons.find((lesson) => bandFor(lesson.id) === index); if (first) setActiveId(first.id); }}>{track.band} · {track.hokkien}</button>)}</div><div className="lesson-grid">{visible.map((lesson) => <article className="lesson-card" key={lesson.id}><p>{lesson.level}</p><h3>{lesson.title}</h3><p>{lesson.goal}</p><button onClick={() => setActiveId(lesson.id)}>Open lesson</button></article>)}</div><article className="lesson-workspace" aria-live="polite"><p className="eyebrow">Open lesson · {active.level}</p><h2>{active.title}</h2><p>{active.goal}</p><div className="reading"><span>Mandarin model</span><strong>{active.mandarin}</strong><span>Hokkien model</span><strong>{active.hokkien}</strong></div><h3>Practice sequence</h3><ol>{active.drills.map((drill, index) => <li key={drill}><strong>Step {index + 1}.</strong> {drill}</li>)}</ol></article></section>;
}
