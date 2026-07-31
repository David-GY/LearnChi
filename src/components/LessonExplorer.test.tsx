import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";
import { LessonExplorer } from "./LessonExplorer";

describe("LessonExplorer", () => {
  it("separates Hokkien and Mandarin tracks and opens the selected lesson", async () => {
    const user = userEvent.setup();
    render(<DisplayPreferencesProvider><LessonExplorer /></DisplayPreferencesProvider>);
    expect(screen.getByRole("heading", { name: "Taiwanese Hokkien lessons" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open Shop, food & community" }));
    expect(screen.getByText("Open hokkien lesson · Philippine Chinese context")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Mandarin lessons" }));
    expect(screen.getByRole("heading", { name: "Mandarin HSK lessons" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open Work, study & opinions" }));
    expect(screen.getByText("Open mandarin lesson · HSK 5–6 · MOE B")).toBeInTheDocument();
  });
});
