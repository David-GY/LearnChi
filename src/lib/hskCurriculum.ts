import { hsk1 } from "./hsk/level1";
import { hsk2 } from "./hsk/level2";
import { hsk3 } from "./hsk/level3";
import { hsk4 } from "./hsk/level4";
import { hsk5 } from "./hsk/level5";
import { hsk6 } from "./hsk/level6";
import { hsk7 } from "./hsk/level7";
import { hsk8 } from "./hsk/level8";
import { hsk9 } from "./hsk/level9";
import { localizeQuestion, type HskLessonSeed, type HskTrack } from "./hskTypes";
import type { LessonSegment, PracticalLesson } from "./courseLibrary";
import type { CharacterSystem } from "./types";

export const hskSyllabusUrl = "https://www.chinesetest.cn/syllabus";
export const hskAdvancedExamUrl = "https://www.chinesetest.cn/HSK/7-9?lang=en";
export const hskTracks: HskTrack[] = ["Business", "Daily life", "Travel"];
export const hskLevels = [
  { words: 300, goal: "Handle short exchanges about names, meals, prices and places." },
  { words: 500, goal: "Make plans, exchange contact details and follow basic directions." },
  { words: 1000, goal: "Explain needs and confirm details at work, at home and on a trip." },
  { words: 2000, goal: "Explain a problem, connect reasons and agree on what happens next." },
  { words: 3600, goal: "Check reports, compare options, and resolve service problems with clear conditions." },
  { words: 5400, goal: "Negotiate trade-offs, justify decisions, and adapt your language for different audiences." },
  { words: 11000, goal: "Structure a persuasive case and support it with relevant evidence." },
  { words: 11000, goal: "Qualify evidence, explain ethical trade-offs, and propose safeguards." },
  { words: 11000, goal: "Interpret precise wording, reconcile competing priorities, and brief people under uncertainty." },
];

export const hskLessons = [hsk1, hsk2, hsk3, hsk4, hsk5, hsk6, hsk7, hsk8, hsk9].flatMap((lessons, index) =>
  lessons.map((lesson: HskLessonSeed) => ({ ...lesson, level: index + 1, id: `hsk-${index + 1}-${lesson.slug}` })),
);

export const getHskLesson = (id: string) => hskLessons.find(lesson => lesson.id === id);

const plan = [
  [4, "review", "Vocabulary", "Say each word and recall its meaning before revealing the flashcard."],
  [4, "grammar", "Grammar", "Read the example, then replace a word to make it your own."],
  [5, "speaking", "Speaking", "Practice both roles. Then answer the prompts without the model."],
  [4, "listening", "Listening", "Listen first, answer, then check the transcript for the clue."],
  [4, "reading", "Reading", "Find the detail that answers the question before opening the translation."],
  [6, "speaking", "Simulation", "Check the reference, handle the follow-up, and practice with the facts changed."],
  [3, "review", "Lesson check", "Submit your answers, then read the explanations."],
] as const;

export function makeHskLesson(lesson: (typeof hskLessons)[number], characters: CharacterSystem): PracticalLesson {
  const { id, title, grammar, summary, outcomes, words, dialogue, speaking, listening, reading, quiz } = lesson;
  const segments: LessonSegment[] = plan.map(([minutes, skill, title, instructions], index) => ({
    id: `${id}-segment-${index}`, minutes, skill, title, instructions,
  }));

  return {
    id,
    title: `HSK ${lesson.level}: ${title}`,
    language: "mandarin",
    durationMinutes: 30,
    scenario: summary,
    outcomes,
    segments,
    vocabularyIds: [],
    vocabulary: words,
    grammar: [{
      id: `${id}-grammar`,
      name: grammar.name[characters],
      pattern: grammar.pattern[characters],
      explanation: grammar.explanation[characters],
      examples: [{ target: grammar.example[characters], translation: grammar.translation }],
    }],
    dialogue: dialogue.map(line => ({
      speaker: line.speaker,
      target: line.text[characters],
      phonetic: line.text.pinyin,
      zhuyin: line.text.zhuyin,
      audioText: line.text.simplified,
      translation: line.translation,
    })),
    speakingPrompts: speaking,
    listening: listening.map((task, index) => ({
      ...localizeQuestion(task, characters, `${id}-listen-${index}`),
      transcript: task.text[characters],
      audioText: task.text.simplified,
      translation: task.translation,
    })),
    reading: {
      text: reading.text[characters],
      translation: reading.translation,
      question: localizeQuestion(reading, characters, `${id}-reading`),
    },
    quiz: quiz.map((question, index) => localizeQuestion(question, characters, `${id}-quiz-${index}`)),
  };
}

export function getHskReview(level: number, characters: CharacterSystem) {
  return hskLessons
    .filter(lesson => lesson.level === level)
    .flatMap(lesson => lesson.quiz.slice(0, 2).map((question, index) =>
      localizeQuestion(question, characters, `${lesson.id}-review-${index}`),
    ));
}
