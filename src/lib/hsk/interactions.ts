import type { LessonInteraction } from "../interactionTypes";
import { interactions1 } from "./interactions1";
import { interactions2 } from "./interactions2";
import { interactions3 } from "./interactions3";
import { interactions4 } from "./interactions4";
import { interactions5 } from "./interactions5";
import { interactions6 } from "./interactions6";
import { interactions7 } from "./interactions7";
import { interactions8 } from "./interactions8";
import { interactions9 } from "./interactions9";

export const interactions: Partial<Record<string, LessonInteraction>> = {
  ...interactions1,
  ...interactions2,
  ...interactions3,
  ...interactions4,
  ...interactions5,
  ...interactions6,
  ...interactions7,
  ...interactions8,
  ...interactions9,
};
