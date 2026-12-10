import { catalogByLanguage, curriculumCatalog, curriculumLevels, hydrateCatalogLesson } from "./curriculumCatalog";
import { getHskReview, hskTracks } from "./hskCurriculum";
import { interactions } from "./hsk/interactions";

describe("difficulty curriculum", () => {
  it("covers all nine HSK tiers with level-specific scenarios and review questions", () => {
    expect(curriculumLevels("mandarin")).toEqual(["HSK 1","HSK 2","HSK 3","HSK 4","HSK 5","HSK 6","HSK 7","HSK 8","HSK 9"]);
    expect(catalogByLanguage("mandarin")).toHaveLength(67);
    for (const level of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      const lessons = catalogByLanguage("mandarin").filter(item => item.levelOrder === level);
      expect(lessons).toHaveLength(level <= 4 ? 8 : 7);
      expect(lessons.every(lesson => hskTracks.some(track => track === lesson.topic))).toBe(true);
      expect(getHskReview(level, "simplified")).toHaveLength(lessons.length * 2);
    }
  });

  it("offers supplier or other business practice and at least one travel scenario at every level", () => {
    for (const level of curriculumLevels("mandarin")) {
      const lessons = catalogByLanguage("mandarin").filter(lesson => lesson.level === level);
      expect(lessons.filter(lesson => lesson.topic === "Business").length).toBeGreaterThanOrEqual(3);
      expect(lessons.some(lesson => lesson.topic === "Travel")).toBe(true);
    }
  });

  it("gives each HSK scenario its own complete, bilingual practice material", () => {
    const entries = catalogByLanguage("mandarin");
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

  it("provides a distinct simulation with three recoverable turns for every HSK lesson", () => {
    const ids = catalogByLanguage("mandarin").map(entry => entry.id).sort();
    expect(Object.keys(interactions).sort()).toEqual(ids);
    const references = new Set<string>();

    for (const id of ids) {
      const interaction = interactions[id]!;
      references.add(interaction.reference.simplified);
      expect(interaction.reference.translation).toBeTruthy();
      expect(interaction.turns).toHaveLength(3);
      expect(interaction.closing.simplified).toBeTruthy();
      expect(interaction.transfer.sample.zhuyin).toMatch(/[ㄅ-ㄩ]/);
      for (const turn of interaction.turns) {
        expect(turn.choices).toHaveLength(2);
        expect([0, 1]).toContain(turn.answer);
        expect(turn.choices[0].simplified).not.toBe(turn.choices[1].simplified);
        expect(turn.choices[0].feedback).not.toBe(turn.choices[1].feedback);
        expect(turn.repair.simplified).not.toBe(turn.line.simplified);
        expect(turn.repair.translation).toBeTruthy();
      }
    }

    expect(references.size).toBe(ids.length);
  });

  it("covers the Hokkien A1-C2 progression with Philippine Chinese contexts", () => {
    expect(curriculumLevels("hokkien")).toEqual(["MOE A1","MOE A2","MOE B1","MOE B2","MOE C1","MOE C2"]);
    expect(catalogByLanguage("hokkien")).toHaveLength(12);
  });

  it("uses the duplication reading in the technical rollout reply", () => {
    const sample = interactions["hsk-9-leadership"]?.transfer.sample;
    expect(sample?.pinyin).toContain("qù chóng");
    expect(sample?.zhuyin).toContain("ㄑㄩˋ ㄔㄨㄥˊ");
  });

  it("hydrates every card into distinct practical lesson content", () => {
    const ids = curriculumCatalog.map(item => hydrateCatalogLesson(item,"traditional").id);
    const titles = curriculumCatalog.map(item => hydrateCatalogLesson(item,"traditional").title);
    expect(new Set(ids).size).toBe(curriculumCatalog.length);
    expect(new Set(titles).size).toBe(curriculumCatalog.length);
  });
});
