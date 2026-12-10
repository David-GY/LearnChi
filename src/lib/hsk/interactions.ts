import type { LessonInteraction } from "../interactionTypes";
import { interactions1 } from "./interactions1";
import { interactions2 } from "./interactions2";
import { interactions3 } from "./interactions3";
import { interactions4 } from "./interactions4";

export const interactions: Partial<Record<string, LessonInteraction>> = {
  ...interactions1,
  ...interactions2,
  ...interactions3,
  ...interactions4,
};
