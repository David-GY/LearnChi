import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";
import { LearningStudio } from "./LearningStudio";

const renderStudio = () => render(<DisplayPreferencesProvider><LearningStudio/></DisplayPreferencesProvider>);

describe("LearningStudio", () => {
  it("starts with global language, character, and phonetic choices", async () => {
    const user = userEvent.setup();
    renderStudio();
    expect(screen.getByRole("heading", { name: /Choose how you want to learn Chinese/i })).toBeInTheDocument();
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
    expect(screen.getByRole("heading", { name: "Lead a technical strategy review" })).toBeInTheDocument();
    const card = screen.getByRole("heading", { name: "Lead a technical strategy review" }).closest("article")!;
    await user.click(card.querySelector("button")!);
    expect(screen.getByRole("heading", { name: "HSK 9: Lead a technical strategy review" })).toBeInTheDocument();
  });

  it("shows a separate Hokkien progression", async () => {
    const user = userEvent.setup();
    renderStudio();
    await user.click(screen.getByRole("button", { name: /Fil-Chi Hokkien/i }));
    await user.click(screen.getByRole("button", { name: /Browse Hokkien lessons/i }));
    expect(screen.getByRole("button", { name: "MOE A1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "MOE C2" })).toBeInTheDocument();
  });
});
