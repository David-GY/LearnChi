import type { SpokenMandarin, WrittenMandarin } from "./hskTypes";

export interface InteractionLine extends SpokenMandarin {
  translation: string;
  audioText?: string;
}

export interface LessonInteraction {
  brief: string;
  role: string;
  objective: string;
  reference: WrittenMandarin & { label: string; translation: string };
  turns: {
    speaker: string;
    line: InteractionLine;
    choices: (InteractionLine & { feedback: string })[];
    answer: number;
    repair: InteractionLine;
  }[];
  closing: InteractionLine;
  takeaway: string;
  transfer: { prompt: string; sample: InteractionLine };
}
