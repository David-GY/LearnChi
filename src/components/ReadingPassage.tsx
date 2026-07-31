"use client";
import { useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import type { ContextItem, RichLesson } from "@/lib/lessonEngine";
export function ReadingPassage({ context, lesson }: { context: ContextItem; lesson: RichLesson }) { const p=useDisplayPreferences(); const [selected,setSelected]=useState<string>(); const word=lesson.vocabulary.find(item=>item.id===selected); const phonetic=word ? lesson.language==="mandarin" ? word.mandarin[p.mandarinPhonetic] : word.hokkien[p.hokkienPhonetic] : ""; return <article className="passage"><h3>{context.title}</h3><p className="token-line">{context.tokens.map(token=><button className="token" key={token.id} onClick={()=>setSelected(token.wordId)}>{token.surface}</button>)}</p><p>{context.translation}</p>{word&&<aside role="status"><strong>{word.traditional}</strong> · {phonetic}<br/>{word.gloss}</aside>}</article>; }
