import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DisplayPreferencesProvider, useDisplayPreferences } from "@/context/DisplayPreferences";
import { annotateToneSandhi, phoneticExamples, resolveTraditional } from "@/lib/linguistics";
import type { Word } from "@/lib/types";
import { WordCard } from "./WordCard";

const word: Word = {
  id: "taiwan", conceptId: "taiwan", simplified: "台湾", traditional: "臺灣", gloss: "Taiwan",
  mandarin: { pinyin: phoneticExamples.taiwan.pinyin, zhuyin: phoneticExamples.taiwan.zhuyin },
  hokkien: { poj: phoneticExamples.taiwan.poj, tailo: phoneticExamples.taiwan.tailo, sandhi: annotateToneSandhi([{ base: "chia̍h8", spoken: "chia̍h4" }, { base: "pn̄g7", spoken: "pn̄g7" }]) },
  audio: [{ language: "mandarin", src: "/audio/mandarin/taiwan.mp3" }, { language: "hokkien", src: "/audio/hokkien/taiwan.mp3" }]
};
function Controls() { const p = useDisplayPreferences(); return <><button onClick={() => p.setCharacters("simplified")}>Simplified</button><button onClick={() => p.setMandarinPhonetic("zhuyin")}>Zhuyin</button></>; }

describe("Linguistic accuracy", () => {
  it("renders Taiwan in Pinyin, Zhuyin, and POJ from its lexical record", () => {
    expect(phoneticExamples.taiwan).toEqual({ pinyin: "táiwān", zhuyin: "ㄊㄞˊ ㄨㄢ", poj: "Tâi-oân", tailo: "Tâi-uân" });
  });
  it("shows base and spoken tones for a non-final Hokkien syllable", () => {
    const sandhi = annotateToneSandhi([{ base: "chia̍h8", spoken: "chia̍h4" }, { base: "pn̄g7", spoken: "pn̄g7" }]);
    expect(sandhi).toEqual([{ base: "chia̍h8", spoken: "chia̍h4", changed: true }, { base: "pn̄g7", spoken: "pn̄g7", changed: false }]);
  });
  it("uses sense-aware one-to-many character mapping", () => {
    expect(resolveTraditional("发", "emit")).toBe("發");
    expect(resolveTraditional("发", "hair")).toBe("髮");
  });
});

describe("WordCard global preferences", () => {
  it("updates all rendered text synchronously when character/phonetic preferences change", async () => {
    const user = userEvent.setup();
    render(<DisplayPreferencesProvider><Controls /><WordCard word={word} /></DisplayPreferencesProvider>);
    expect(screen.getByRole("heading", { name: "臺灣" })).toBeInTheDocument();
    expect(screen.getByLabelText("phonetic reading")).toHaveTextContent("táiwān");
    await user.click(screen.getByRole("button", { name: "Simplified" }));
    await user.click(screen.getByRole("button", { name: "Zhuyin" }));
    expect(screen.getByRole("heading", { name: "台湾" })).toBeInTheDocument();
    expect(screen.getByLabelText("phonetic reading")).toHaveTextContent("ㄊㄞˊ ㄨㄢ");
  });
  it("renders accessible, lazily loaded audio", () => {
    render(<DisplayPreferencesProvider><WordCard word={word} /></DisplayPreferencesProvider>);
    expect(screen.getByLabelText("Play mandarin audio")).toBeEnabled();
    expect(document.querySelector("audio")).toHaveAttribute("preload", "none");
  });
});
