"use client";

import { useEffect, useRef, useState } from "react";
import { useDisplayPreferences } from "@/context/DisplayPreferences";
import { interactions } from "@/lib/hsk/interactions";
import type { InteractionLine, LessonInteraction } from "@/lib/interactionTypes";
import { useLessonAudio } from "./useLessonAudio";

function DialogueLine({ line, showHelp }: { line: InteractionLine; showHelp: boolean }) {
  const { characters, mandarinPhonetic } = useDisplayPreferences();
  return <>
    <span className="simulation-chinese" lang={characters === "simplified" ? "zh-Hans" : "zh-Hant"}>{line[characters]}</span>
    {showHelp && <span className="simulation-gloss"><span>{line[mandarinPhonetic]}</span><span>{line.translation}</span></span>}
  </>;
}

export function ScenarioPractice({ lessonId, title }: { lessonId: string; title: string }) {
  const scene = interactions[lessonId];
  if (!scene) return <p role="status">A simulation is unavailable for this lesson.</p>;
  return <Interaction scene={scene} title={title}/>;
}

function Interaction({ scene, title }: { scene: LessonInteraction; title: string }) {
  const { characters } = useDisplayPreferences();
  const [step, setStep] = useState(0);
  const [reply, setReply] = useState<number>();
  const [showHelp, setShowHelp] = useState(false);
  const [draft, setDraft] = useState("");
  const introduction = useRef<HTMLHeadingElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const advanceButton = useRef<HTMLButtonElement>(null);
  const { audioError, clearAudioError, speak } = useLessonAudio("mandarin", step);
  const turn = scene.turns[step];
  const choice = reply === undefined ? undefined : turn?.choices[reply];
  const canAdvance = reply === turn?.answer;
  const scriptTag = characters === "simplified" ? "zh-Hans" : "zh-Hant";

  useEffect(() => (step === 0 ? introduction : heading).current?.focus(), [step]);
  useEffect(() => {
    if (reply !== undefined) advanceButton.current?.focus();
  }, [reply]);

  const play = (line: InteractionLine, rate = 1) => speak(line.audioText ?? line.simplified, rate);
  const resetReply = () => {
    clearAudioError();
    setReply(undefined);
  };

  return <section className="conversation scenario-practice" aria-label="Lesson simulation">
    <h2 ref={introduction} tabIndex={-1} className="simulation-title">{title}</h2>
    <div className="simulation-layout">
      <aside className="simulation-brief">
        <h3>In this situation</h3>
        <p>{scene.brief}</p>
        <dl>
          <dt>Your role</dt><dd>{scene.role}</dd>
          <dt>Your goal</dt><dd>{scene.objective}</dd>
        </dl>
        <figure className="simulation-reference">
          <figcaption>{scene.reference.label}</figcaption>
          <p lang={scriptTag}>{scene.reference[characters]}</p>
          {showHelp && <p>{scene.reference.translation}</p>}
        </figure>
      </aside>
      <div className="simulation-exchange">
        <label className="simulation-help"><input type="checkbox" checked={showHelp}
          onChange={event => setShowHelp(event.currentTarget.checked)}/> Show English and pronunciation</label>
        {audioError && <p role="status" className="notice">Audio playback is unavailable on this device. You can still read the exchange.</p>}
        {turn ? <>
          <h3 ref={heading} tabIndex={-1}>Turn {step + 1} of {scene.turns.length}</h3>
          <div className="simulation-message">
            <p className="simulation-speaker">{turn.speaker}</p>
            <DialogueLine line={turn.line} showHelp={showHelp}/>
            <div className="audio-controls"><button type="button" onClick={() => play(turn.line)}>Play line</button>
              <button type="button" onClick={() => play(turn.line, 0.75)}>Play slowly</button>
            </div>
          </div>
          <fieldset className="simulation-choices" disabled={reply !== undefined}>
            <legend>Choose your reply</legend>
            {turn.choices.map((option, index) => <button key={option.simplified} type="button"
              aria-pressed={reply === index} onClick={() => setReply(index)}>
              <DialogueLine line={option} showHelp={showHelp}/>
            </button>)}
          </fieldset>
          {choice && <div className="simulation-feedback">
            <p role="status">{choice.feedback}</p>
            {!canAdvance && <div className="simulation-repair">
              <p className="simulation-speaker">{turn.speaker} asks again</p>
              <DialogueLine line={turn.repair} showHelp={showHelp}/>
              <button type="button" onClick={() => play(turn.repair)}>Play follow-up</button>
            </div>}
            <button ref={advanceButton} type="button" className="simulation-action" onClick={() => {
              resetReply();
              if (canAdvance) setStep(step + 1);
              else heading.current?.focus();
            }}>{canAdvance ? (step + 1 === scene.turns.length ? "Finish exchange" : "Next turn") : "Try another reply"}</button>
          </div>}
        </> : <>
          <h3 ref={heading} tabIndex={-1}>Exchange complete</h3>
          <div className="simulation-message">
            <DialogueLine line={scene.closing} showHelp={showHelp}/>
            <button type="button" onClick={() => play(scene.closing)}>Play closing line</button>
          </div>
          <p>{scene.takeaway}</p>
          <div className="simulation-transfer">
            <h4>Try it with a change</h4>
            <label htmlFor="scenario-response">{scene.transfer.prompt}</label>
            <textarea id="scenario-response" rows={3} value={draft} onChange={event => setDraft(event.currentTarget.value)}/>
            <details>
              <summary>See one possible reply</summary>
              <DialogueLine line={scene.transfer.sample} showHelp/>
              <button type="button" onClick={() => play(scene.transfer.sample)}>Play sample reply</button>
            </details>
          </div>
          <button type="button" onClick={() => {
            resetReply();
            setDraft("");
            setStep(0);
          }}>Restart simulation</button>
        </>}
      </div>
    </div>
  </section>;
}
