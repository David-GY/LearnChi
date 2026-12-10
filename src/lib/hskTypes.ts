import type { CharacterSystem } from "./types";

export type HskTrack = "Business" | "Daily life" | "Travel";

export interface WrittenMandarin {
  simplified: string;
  traditional: string;
}

export interface SpokenMandarin extends WrittenMandarin {
  pinyin: string;
  zhuyin: string;
}

export interface HskWord extends SpokenMandarin {
  meaning: string;
  syllabusLevel?: number;
}

interface HskQuestion {
  prompt: WrittenMandarin;
  choices: WrittenMandarin[];
  answer: number;
  explanation: WrittenMandarin;
}

export interface HskPassage extends HskQuestion {
  text: WrittenMandarin;
  translation: string;
}

export interface HskLessonSeed {
  slug: string;
  track: HskTrack;
  title: string;
  summary: string;
  outcomes: string[];
  grammar: {
    name: WrittenMandarin;
    pattern: WrittenMandarin;
    explanation: WrittenMandarin;
    example: WrittenMandarin;
    translation: string;
  };
  dialogue: { speaker: string; text: SpokenMandarin; translation: string }[];
  words: HskWord[];
  speaking: string[];
  listening: HskPassage[];
  reading: HskPassage;
  quiz: HskQuestion[];
}

export function localizeQuestion(question: HskQuestion, characters: CharacterSystem, id: string) {
  return {
    id,
    prompt: question.prompt[characters],
    choices: question.choices.map(choice => choice[characters]),
    answer: question.answer,
    explanation: question.explanation[characters],
  };
}
