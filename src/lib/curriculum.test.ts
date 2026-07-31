import { curriculum, lessons, philippineChineseContext, sampleSandhi, starterVocabulary } from "./curriculum";

describe("starter curriculum", () => {
  it("covers the complete HSK/MOE presentation curve", () => {
    expect(curriculum.map((item) => item.band)).toEqual(["HSK 1–3", "HSK 4–6", "HSK 7–9"]);
    expect(curriculum.map((item) => item.hokkien)).toEqual(["MOE A", "MOE B", "MOE C"]);
  });
  it("provides a usable cross-language starter library and sandhi example", () => {
    expect(starterVocabulary).toHaveLength(18);
    expect(starterVocabulary.every((word) => word.mandarin.pinyin && word.hokkien.poj)).toBe(true);
    expect(sampleSandhi[0]).toMatchObject({ base:"chia̍h8", spoken:"chia̍h4", changed:true });
  });
  it("contains increasing-depth bilingual lesson practice", () => {
    expect(lessons).toHaveLength(8);
    expect(lessons.every((lesson) => lesson.mandarin && lesson.hokkien && lesson.drills.length >= 3)).toBe(true);
  });
  it("keeps Philippine Chinese materials explicitly variation-aware", () => {
    expect(philippineChineseContext).toHaveLength(12);
    expect(philippineChineseContext.every((item) => item.poj && item.note)).toBe(true);
  });
});
