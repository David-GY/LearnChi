import { hsk30CsvToRecord, hskToWord, linkTaigi } from "./importers";
describe("dataset adapters", () => {
  const source = { simplified:"爱好", level:["new-1", "old-3"], forms:[{ traditional:"愛好", transcriptions:{ pinyin:"ài hào", bopomofo:"ㄞˋ ㄏㄠˋ" }, meanings:["interest; hobby"] }] };
  it("normalizes complete-hsk-vocabulary records", () => expect(hskToWord(source)).toMatchObject({ simplified:"爱好", traditional:"愛好", mandarin:{ pinyin:"ài hào", zhuyin:"ㄞˋ ㄏㄠˋ" } }));
  it("links a reviewed Taigi source and its audio path", () => expect(linkTaigi(hskToWord(source), [{ hanji:"愛好", poj:"ài-hò", tailo:"ài-hò", audioUrl:"/audio/ai-ho.mp3", source:"MOE" }])).toMatchObject({ hokkien:{ poj:"ài-hò" }, audio:[{ language:"hokkien", src:"/audio/ai-ho.mp3" }] }));
  it("preserves CSV variants and grammar-ready HSK fields", () => expect(hsk30CsvToRecord({ ID:"L1-0001", Simplified:"爱好", Traditional:"愛好", Pinyin:"ài hào", Level:"1", Variants:"[]" })).toMatchObject({ sourceId:"L1-0001", level:"1" }));
});
