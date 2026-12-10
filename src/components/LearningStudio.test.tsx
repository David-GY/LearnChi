import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";
import { LearningStudio } from "./LearningStudio";

const renderStudio = () => render(<DisplayPreferencesProvider><LearningStudio/></DisplayPreferencesProvider>);

describe("LearningStudio", () => {
  it("starts with global language, character, and phonetic choices", async () => {
    const user = userEvent.setup();
    renderStudio();
    expect(screen.getByRole("heading", { name: /Chinese for real life/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /学习 Simplified/i }));
    await user.click(screen.getByRole("button", { name: /Kuoyin/i }));
    await user.click(screen.getByRole("button", { name: /Browse Mandarin lessons/i }));
    expect(screen.getByRole("heading", { name: "Mandarin course library" })).toBeInTheDocument();
    expect(screen.getByText("Simplified")).toBeInTheDocument();
    expect(screen.getByText("Kuoyin")).toBeInTheDocument();
  });

  it("opens the selected HSK level and its own lesson", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Browse Mandarin lessons/i }));
    await user.click(screen.getByRole("button", { name: "HSK 9" }));
    expect(screen.getByRole("link", { name: "Shared HSK 7–9 exam" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Lead a technical strategy review" })).toBeInTheDocument();
    const card = screen.getByRole("heading", { name: "Lead a technical strategy review" }).closest("article")!;
    await user.click(card.querySelector("button")!);
    expect(screen.getByRole("heading", { name: "HSK 9: Lead a technical strategy review" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start simulation" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Level review" }));
    expect(screen.getAllByRole("group")).toHaveLength(14);
  });

  it("shows a separate Hokkien progression", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Fil-Chi Hokkien/i }));
    await user.click(screen.getByRole("button", { name: /Browse Hokkien lessons/i }));
    expect(screen.getByRole("button", { name: "MOE A1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "MOE C2" })).toBeInTheDocument();
  });

  it("filters by topic and uses the lesson's own vocabulary and pronunciation settings", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Kuoyin/i }));
    await user.click(screen.getByRole("button", { name: /Browse Mandarin lessons/i }));
    await user.click(screen.getByRole("button", { name: "HSK 4" }));
    await user.click(screen.getByRole("button", { name: "Travel" }));
    expect(screen.getByRole("button", { name: "Travel" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("heading", { name: "Discuss terms with a supplier" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /open lesson: rebook/i }));
    expect(screen.getByText("晚點")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Speaking" }));
    expect(screen.getByText(/ㄑㄧㄢˊ ㄧ/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "flashcards" }));
    await user.click(screen.getByRole("button", { name: "Flip flashcard" }));
    expect(screen.getByText("to be delayed")).toBeInTheDocument();
  });

  it("scores a reading response and lets the learner retry", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Browse Mandarin lessons/i }));
    await user.click(screen.getByRole("button", { name: /open lesson: greet a visitor/i }));
    await user.click(screen.getByRole("button", { name: "Reading" }));
    const submit = screen.getByRole("button", { name: "Submit quiz" });
    expect(submit).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "She works here." }));
    await user.click(submit);
    expect(screen.getByRole("status")).toHaveTextContent("1 / 1");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(submit).toBeDisabled();
  });

  it("opens a lesson simulation with a reference document and two possible replies", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Browse Mandarin lessons/i }));
    await user.click(screen.getByRole("button", { name: /open lesson: greet a visitor/i }));
    await user.click(screen.getByRole("button", { name: "Start simulation" }));
    expect(await screen.findByRole("heading", { name: "In this situation" })).toBeVisible();
    expect(screen.getByText("Turn 1 of 3")).toBeVisible();
    expect(screen.getByRole("group", { name: "Choose your reply" })).toBeVisible();
    expect(screen.getByRole("checkbox", { name: "Show English and pronunciation" })).not.toBeChecked();
  });
});
