import type { Word } from "./types";

/** The public complete-hsk-vocabulary `complete.json` shape (expanded fields). */
export interface CompleteHskEntry {
  simplified: string; level: string[]; frequency?: number; pos?: string[];
  forms: Array<{ traditional: string; transcriptions: { pinyin: string; numeric?: string; bopomofo?: string }; meanings: string[] }>;
}
export interface Hsk30CsvRow { ID: string; Simplified: string; Traditional: string; Pinyin: string; POS?: string; Level: string; Variants?: string; }
export interface TaigiRow { hanji: string; poj?: string; tailo?: string; mandarinGloss?: string; audioUrl?: string; source: "ChhoeTaigi" | "MOE"; sourceId?: string; }

const hskNumber = (levels: string[]) => levels.find((level) => /^new-[1-7]$/.test(level))?.replace("new-", "") ?? "1";
export function hskToWord(entry: CompleteHskEntry): Word {
  const form = entry.forms[0];
  return { id: `hsk-${entry.simplified}-${hskNumber(entry.level)}`, conceptId: `hsk-${entry.simplified}`, simplified: entry.simplified, traditional: form.traditional, gloss: form.meanings.join("; "), mandarin: { pinyin: form.transcriptions.pinyin, zhuyin: form.transcriptions.bopomofo ?? "" }, hokkien: { poj: "", tailo: "" }, audio: [] };
}
/** Resolves the Mandarin form to an already-ingested ChhoeTaigi/MOE record; matches must be reviewed for sense. */
export function linkTaigi(word: Word, candidates: TaigiRow[]): Word {
  const match = candidates.find((item) => item.hanji === word.traditional || item.hanji === word.simplified);
  if (!match) return word;
  return { ...word, hokkien: { poj: match.poj ?? "", tailo: match.tailo ?? match.poj ?? "" }, audio: match.audioUrl ? [...word.audio, { language: "hokkien", src: match.audioUrl }] : word.audio };
}
export function hsk30CsvToRecord(row: Hsk30CsvRow) { return { sourceId: row.ID, simplified: row.Simplified, traditional: row.Traditional.split("|")[0], pinyin: row.Pinyin, level: row.Level, pos: row.POS?.split("/") ?? [], variants: row.Variants ? JSON.parse(row.Variants) : [] }; }
