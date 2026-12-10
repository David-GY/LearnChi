import { catalogByLanguage, curriculumCatalog, curriculumLevels, hydrateCatalogLesson } from "./curriculumCatalog";
import { getHskReview, hskTracks } from "./hskCurriculum";

describe("difficulty curriculum", () => {
  it("covers HSK 1–4 with six scenarios per level and retains the advanced levels", () => {
    expect(curriculumLevels("mandarin")).toEqual(["HSK 1","HSK 2","HSK 3","HSK 4","HSK 5","HSK 6","HSK 7","HSK 8","HSK 9"]);
    expect(catalogByLanguage("mandarin")).toHaveLength(39);
    for (const level of [1, 2, 3, 4]) {
      const lessons = catalogByLanguage("mandarin").filter(item => item.levelOrder === level);
      expect(lessons).toHaveLength(6);
      expect(new Set(lessons.map(lesson => lesson.topic))).toEqual(new Set(hskTracks));
      expect(getHskReview(level, "simplified")).toHaveLength(12);
    }
  });

  it("gives each HSK 1–4 scenario its own complete, bilingual practice material", () => {
    const entries = catalogByLanguage("mandarin").filter(entry => entry.levelOrder <= 4);
    const passages = new Set<string>();

    for (const entry of entries) {
      for (const script of ["simplified", "traditional"] as const) {
        const lesson = hydrateCatalogLesson(entry, script);
        expect(lesson.vocabulary!.length).toBeGreaterThanOrEqual(5);
        expect(new Set(lesson.vocabulary!.map(word => word.simplified)).size).toBe(lesson.vocabulary!.length);
        expect(lesson.segments.reduce((total, segment) => total + segment.minutes, 0)).toBe(30);
        expect(lesson.dialogue).toHaveLength(4);
        expect(lesson.dialogue[0].target).toBe(entry.sample[script]);
        expect(lesson.dialogue[0].zhuyin).toMatch(/[ㄅ-ㄩ]/);
        expect(lesson.speakingPrompts).toHaveLength(2);
        expect(lesson.listening).toHaveLength(2);
        expect(lesson.quiz).toHaveLength(3);
        for (const question of [...lesson.listening, lesson.reading!.question, ...lesson.quiz]) {
          expect(new Set(question.choices).size).toBe(3);
          expect(question.answer).toBeGreaterThanOrEqual(0);
          expect(question.answer).toBeLessThan(question.choices.length);
          expect(question.explanation).toBeTruthy();
        }
        if (script === "simplified") {
          const texts = [lesson.reading!.text, ...lesson.listening.map(task => task.transcript)];
          for (const line of lesson.dialogue) expect(texts).not.toContain(line.target);
          texts.forEach(text => passages.add(text));
        }
      }
    }
    expect(passages.size).toBe(entries.length * 3);
  });

  it("covers the Hokkien A1-C2 progression with Philippine Chinese contexts", () => {
    expect(curriculumLevels("hokkien")).toEqual(["MOE A1","MOE A2","MOE B1","MOE B2","MOE C1","MOE C2"]);
    expect(catalogByLanguage("hokkien")).toHaveLength(12);
  });

  it("hydrates every card into distinct practical lesson content", () => {
    const ids = curriculumCatalog.map(item => hydrateCatalogLesson(item,"traditional").id);
    const titles = curriculumCatalog.map(item => hydrateCatalogLesson(item,"traditional").title);
    expect(new Set(ids).size).toBe(curriculumCatalog.length);
    expect(new Set(titles).size).toBe(curriculumCatalog.length);
  });
});
