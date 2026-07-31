"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { CharacterSystem, HokkienPhonetic, MandarinPhonetic } from "@/lib/types";

export interface DisplayPreferences {
  characters: CharacterSystem;
  mandarinPhonetic: MandarinPhonetic;
  hokkienPhonetic: HokkienPhonetic;
  setCharacters: (value: CharacterSystem) => void;
  setMandarinPhonetic: (value: MandarinPhonetic) => void;
  setHokkienPhonetic: (value: HokkienPhonetic) => void;
}
const DisplayContext = createContext<DisplayPreferences | null>(null);

export function DisplayPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [characters, setCharacters] = useState<CharacterSystem>("traditional");
  const [mandarinPhonetic, setMandarinPhonetic] = useState<MandarinPhonetic>("pinyin");
  const [hokkienPhonetic, setHokkienPhonetic] = useState<HokkienPhonetic>("poj");
  const value = useMemo(() => ({ characters, mandarinPhonetic, hokkienPhonetic, setCharacters, setMandarinPhonetic, setHokkienPhonetic }), [characters, mandarinPhonetic, hokkienPhonetic]);
  return <DisplayContext.Provider value={value}>{children}</DisplayContext.Provider>;
}
export function useDisplayPreferences() {
  const value = useContext(DisplayContext);
  if (!value) throw new Error("useDisplayPreferences must be used inside DisplayPreferencesProvider");
  return value;
}
