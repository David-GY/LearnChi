import { catalogByLanguage, curriculumCatalog, curriculumLevels, hydrateCatalogLesson } from "./curriculumCatalog";

describe("difficulty curriculum", () => {
  it("covers every HSK level with three life-topic lessons", () => {
    expect(curriculumLevels("mandarin")).toEqual(["HSK 1","HSK 2","HSK 3","HSK 4","HSK 5","HSK 6","HSK 7","HSK 8","HSK 9"]);
    expect(catalogByLanguage("mandarin")).toHaveLength(27);
    curriculumLevels("mandarin").forEach(level => expect(catalogByLanguage("mandarin").filter(item => item.level === level)).toHaveLength(3));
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
