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

export const lessons = [
  { id:"sound-foundations", level:"HSK 1 · MOE A", title:"Sound foundations", goal:"Introduce yourself with clear initials, finals, tones, and everyday courtesy.", mandarin:"nǐ hǎo · wǒ jiào…", hokkien:"lí-hó · góa kiò…", drills:["Hear and sort Mandarin tone pairs", "Read POJ vowels and nasal markers", "Shadow a two-turn greeting"] },
  { id:"food-routine", level:"HSK 2 · MOE A", title:"Food & daily routines", goal:"Order a meal and describe your day while noticing Hokkien tone changes.", mandarin:"wǒ xiǎng chī fàn", hokkien:"góa beh chia̍h-pn̄g", drills:["Build a meal sentence", "Trace 飯 / 饭", "Mark chia̍h8 → chia̍h4 before pn̄g7"] },
  { id:"community", level:"HSK 3–4 · MOE B", title:"People & community", goal:"Ask for directions, make plans, and compare register in both languages.", mandarin:"qǐngwèn, chēzhàn zài nǎlǐ?", hokkien:"chhiáⁿ-mn̄g, chhia-thâu tī tó-uī?", drills:["Map a neighbourhood", "Role-play a market exchange", "Contrast polite question frames"] },
  { id:"work-study", level:"HSK 5–6 · MOE B", title:"Work, study & opinions", goal:"Explain plans, reasons, and preferences in connected speech.", mandarin:"wǒ rènwéi zhège fāng'àn hěn shíjì", hokkien:"góa kā-kì tio̍h chit ê hong-àn chin si̍t-chài", drills:["Link clauses with reasons", "Read a short notice", "Record a 45-second opinion"] },
  { id:"culture", level:"HSK 7–9 · MOE C", title:"Culture & public life", goal:"Discuss culture, education, and society with register awareness.", mandarin:"wénhuà chuánchéng xūyào chuàngxīn", hokkien:"bûn-hòa thoân-sêng su-iàu chhòng-sin", drills:["Annotate an editorial", "Compare formal vocabulary", "Use an idiom or proverb in context"] },
  { id:"filipino-family", level:"Philippine Chinese context", title:"Family, kinship & respect", goal:"Learn the kinship words that often anchor heritage-language conversations, then record your family’s own form.", mandarin:"wǒ qù gēn āgōng āpó chīfàn", hokkien:"góa khì kah a-kong a-má chia̍h-pn̄g", drills:["Build a family tree", "Ask an elder which variety your family uses", "Save family-specific alternatives as notes"] },
  { id:"shop-community", level:"Philippine Chinese context", title:"Shop, food & community", goal:"Practise heritage-community situations while separating shared Hokkien roots from local Philippine usage.", mandarin:"wǒmen qù diànlǐ mǎ dōngxi", hokkien:"lán lâi khì tiàm niá-mi̍h", drills:["Role-play customer and shopkeeper", "Label a family business", "Compare a borrowed Filipino word with your household form"] },
  { id:"heritage-story", level:"Philippine Chinese context", title:"Heritage story lab", goal:"Interview relatives ethically, preserve a short story, and tag uncertain vocabulary for review.", mandarin:"zhè shì wǒmen jiātíng de gùshì", hokkien:"che sī lán ka-têng ê kò͘-sū", drills:["Prepare an interview prompt", "Transcribe one minute of speech", "Mark Taiwanese-reference vs family-variety forms"] },
];

export const philippineChineseContext = [
  { han:"阿公", poj:"a-kong", meaning:"grandfather / elder male relative", note:"Kinship terms are a strong bridge into Philippine Chinese family speech." },
  { han:"阿媽", poj:"a-má", meaning:"grandmother / elder female relative", note:"Ask relatives whether the household has another preferred form." },
  { han:"厝", poj:"chhù", meaning:"home; house", note:"Use for mapping the places where heritage language is heard." },
  { han:"店", poj:"tiàm", meaning:"shop; store", note:"Useful for family-business and market role-plays." },
  { han:"食飯", poj:"chia̍h-pn̄g", meaning:"eat a meal", note:"A tone-sandhi practice phrase: chia̍h8 → chia̍h4 before pn̄g7." },
  { han:"逐家", poj:"ta̍k-ke", meaning:"everyone", note:"Use in family invitations and group greetings." },
  { han:"朋友", poj:"pêⁿ-iú", meaning:"friend", note:"A core relationship word for school and community contexts." },
  { han:"生理", poj:"seng-lí", meaning:"business; trade", note:"Taiwanese-reference form; confirm family-local usage before production practice." },
  { han:"拜拜", poj:"pài-pài", meaning:"worship; pay respects", note:"Treat religious and family practices as learner-led, context-sensitive topics." },
  { han:"故事", poj:"kò͘-sū", meaning:"story", note:"Use for oral-history and family interview lessons." },
  { han:"學校", poj:"ha̍k-hāu", meaning:"school", note:"A bridge from heritage speech to everyday student life." },
  { han:"先生", poj:"sian-siⁿ", meaning:"teacher; Mr.", note:"Register and local usage may differ by family and generation." },
];
