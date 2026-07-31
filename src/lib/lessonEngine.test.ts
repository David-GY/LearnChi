import { isCorrectCloze, isCorrectSequence } from "./lessonEngine";
describe("lesson evaluators", () => { it("accepts token sequences across spacing variations",()=>expect(isCorrectSequence(["我","欲","食","飯"],["我","欲","食","飯"])).toBe(true)); it("normalizes composed tone strings",()=>expect(isCorrectCloze("chia̍h", "chia̍h")).toBe(true)); });
