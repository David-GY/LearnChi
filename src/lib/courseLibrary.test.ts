import { conversationFeedback, cumulativeQuiz, getCardWrittenForm, learningCards, practicalLessons } from "./courseLibrary";

describe("practical course library", () => {
  it("contains two complete 30-minute courses", () => {
    expect(practicalLessons).toHaveLength(2);
    practicalLessons.forEach(lesson => {
      expect(lesson.durationMinutes).toBe(30);
      expect(lesson.segments.reduce((sum, segment) => sum + segment.minutes, 0)).toBe(30);
      expect(lesson.grammar.length).toBeGreaterThanOrEqual(3);
      expect(lesson.listening.length).toBeGreaterThanOrEqual(2);
    });
  });

  it("provides 20 cards and a locked-size cumulative assessment", () => {
    expect(learningCards).toHaveLength(20);
    expect(cumulativeQuiz).toHaveLength(10);
  });

  it("keeps Mandarin and Hokkien written forms distinct", () => {
    const eat = learningCards.find(card => card.id === "eat")!;
    expect(getCardWrittenForm(eat, "mandarin")).toBe("吃飯");
    expect(getCardWrittenForm(eat, "hokkien")).toBe("食飯");
  });

  it("gives actionable corrections", () => {
    expect(conversationFeedback("我吃想饭", "mandarin").correction).toContain("我想吃");
  });
});
