import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";
import { LearningStudio } from "./LearningStudio";
describe("LearningStudio",()=>{it("switches to a distinct Hokkien course and keeps quiz answers locked",async()=>{const user=userEvent.setup();render(<DisplayPreferencesProvider><LearningStudio/></DisplayPreferencesProvider>);expect(screen.getByRole("heading",{name:"Mandarin: making everyday plans"})).toBeInTheDocument();await user.click(screen.getByRole("button",{name:"Hokkien"}));expect(screen.getByRole("heading",{name:"Fil-Chi Hokkien: family meal plans"})).toBeInTheDocument();await user.click(screen.getByRole("button",{name:"10-question quiz"}));expect(screen.queryByText(/Correct answer:/)).not.toBeInTheDocument();expect(screen.getByRole("button",{name:"Submit quiz"})).toBeDisabled();});});
