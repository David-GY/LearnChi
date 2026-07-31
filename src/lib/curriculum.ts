import { annotateToneSandhi } from "./linguistics";
import type { Word } from "./types";

type Seed = Omit<Word, "id" | "conceptId" | "audio">;
const seed = (id: string, value: Seed): Word => ({ id, conceptId: id, audio: [], ...value });

/** Editorial starter corpus: lexical readings remain data, never machine-transliterated at render time. */
export const starterVocabulary: Word[] = [
  seed("taiwan", { simplified:"台湾", traditional:"臺灣", gloss:"Taiwan", mandarin:{pinyin:"táiwān",zhuyin:"ㄊㄞˊ ㄨㄢ"}, hokkien:{poj:"Tâi-oân",tailo:"Tâi-uân"} }),
  seed("hello", { simplified:"你好", traditional:"你好", gloss:"hello", mandarin:{pinyin:"nǐ hǎo",zhuyin:"ㄋㄧˇ ㄏㄠˇ"}, hokkien:{poj:"lí-hó",tailo:"lí-hó"} }),
  seed("thank-you", { simplified:"谢谢", traditional:"謝謝", gloss:"thank you", mandarin:{pinyin:"xièxie",zhuyin:"ㄒㄧㄝˋ ˙ㄒㄧㄝ"}, hokkien:{poj:"to-siā",tailo:"to-siā"} }),
  seed("water", { simplified:"水", traditional:"水", gloss:"water", mandarin:{pinyin:"shuǐ",zhuyin:"ㄕㄨㄟˇ"}, hokkien:{poj:"chúi",tailo:"tsuí"} }),
  seed("eat", { simplified:"吃", traditional:"吃", gloss:"to eat", mandarin:{pinyin:"chī",zhuyin:"ㄔ"}, hokkien:{poj:"chia̍h",tailo:"tsia̍h"} }),
  seed("rice", { simplified:"饭", traditional:"飯", gloss:"cooked rice / meal", mandarin:{pinyin:"fàn",zhuyin:"ㄈㄢˋ"}, hokkien:{poj:"pn̄g",tailo:"pn̄g"} }),
  seed("school", { simplified:"学校", traditional:"學校", gloss:"school", mandarin:{pinyin:"xuéxiào",zhuyin:"ㄒㄩㄝˊ ㄒㄧㄠˋ"}, hokkien:{poj:"ha̍k-hāu",tailo:"ha̍k-hāu"} }),
  seed("friend", { simplified:"朋友", traditional:"朋友", gloss:"friend", mandarin:{pinyin:"péngyou",zhuyin:"ㄆㄥˊ ˙ㄧㄡ"}, hokkien:{poj:"pêⁿ-iú",tailo:"pênn-iú"} }),
  seed("family", { simplified:"家庭", traditional:"家庭", gloss:"family / household", mandarin:{pinyin:"jiātíng",zhuyin:"ㄐㄧㄚ ㄊㄧㄥˊ"}, hokkien:{poj:"ka-têng",tailo:"ka-tîng"} }),
  seed("market", { simplified:"市场", traditional:"市場", gloss:"market", mandarin:{pinyin:"shìchǎng",zhuyin:"ㄕˋ ㄔㄤˇ"}, hokkien:{poj:"chhī-tiû",tailo:"tshī-tiû"} }),
  seed("train", { simplified:"火车", traditional:"火車", gloss:"train", mandarin:{pinyin:"huǒchē",zhuyin:"ㄏㄨㄛˇ ㄔㄜ"}, hokkien:{poj:"hóe-chhia",tailo:"hué-tshia"} }),
  seed("hospital", { simplified:"医院", traditional:"醫院", gloss:"hospital", mandarin:{pinyin:"yīyuàn",zhuyin:"ㄧ ㄩㄢˋ"}, hokkien:{poj:"i-īⁿ",tailo:"i-īnn"} }),
  seed("work", { simplified:"工作", traditional:"工作", gloss:"work / job", mandarin:{pinyin:"gōngzuò",zhuyin:"ㄍㄨㄥ ㄗㄨㄛˋ"}, hokkien:{poj:"kang-chok",tailo:"kang-tsok"} }),
  seed("language", { simplified:"语言", traditional:"語言", gloss:"language", mandarin:{pinyin:"yǔyán",zhuyin:"ㄩˇ ㄧㄢˊ"}, hokkien:{poj:"gí-giân",tailo:"gí-giân"} }),
  seed("culture", { simplified:"文化", traditional:"文化", gloss:"culture", mandarin:{pinyin:"wénhuà",zhuyin:"ㄨㄣˊ ㄏㄨㄚˋ"}, hokkien:{poj:"bûn-hòa",tailo:"bûn-huà"} }),
  seed("education", { simplified:"教育", traditional:"教育", gloss:"education", mandarin:{pinyin:"jiàoyù",zhuyin:"ㄐㄧㄠˋ ㄩˋ"}, hokkien:{poj:"kàu-io̍k",tailo:"kàu-io̍k"} }),
  seed("health", { simplified:"健康", traditional:"健康", gloss:"health", mandarin:{pinyin:"jiànkāng",zhuyin:"ㄐㄧㄢˋ ㄎㄤ"}, hokkien:{poj:"kiān-khong",tailo:"kiān-khong"} }),
  seed("environment", { simplified:"环境", traditional:"環境", gloss:"environment", mandarin:{pinyin:"huánjìng",zhuyin:"ㄏㄨㄢˊ ㄐㄧㄥˋ"}, hokkien:{poj:"khoân-kéng",tailo:"khuân-kíng"} }),
];

export const sampleSandhi = annotateToneSandhi([
  { base:"chia̍h8", spoken:"chia̍h4" }, { base:"pn̄g7", spoken:"pn̄g7" }
]);

export const curriculum = [
  { band:"HSK 1–3", hokkien:"MOE A", focus:"Sounds, survival vocabulary, tones, stroke order", units:["Greetings & identity", "Food & daily routines", "Family & directions"] },
  { band:"HSK 4–6", hokkien:"MOE B", focus:"Connected speech, grammar, character contrasts", units:["Travel & community", "Work & study", "News & opinions"] },
  { band:"HSK 7–9", hokkien:"MOE C", focus:"Academic registers, professional fluency, idioms", units:["Society & culture", "Research & debate", "Chengyu & rhetoric"] }
];
