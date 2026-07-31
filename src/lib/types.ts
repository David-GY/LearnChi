export type CharacterSystem = "simplified" | "traditional";
export type MandarinPhonetic = "pinyin" | "zhuyin";
export type HokkienPhonetic = "poj" | "tailo";
export type Language = "mandarin" | "hokkien";

export interface WordAudio { src: string; language: Language; voice?: string }
export interface ToneSandhiSyllable { base: string; spoken: string; changed: boolean }
export interface Word {
  id: string;
  conceptId: string;
  simplified: string;
  traditional: string;
  gloss: string;
  mandarin: { pinyin: string; zhuyin: string };
  hokkien: { poj: string; tailo: string; sandhi?: ToneSandhiSyllable[] };
  audio: WordAudio[];
}
