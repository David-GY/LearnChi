import type { Language, Word } from "./types";

export type LessonMode = "study" | "drill" | "apply";
export interface LessonToken { id: string; surface: string; wordId?: string; }
export interface GrammarRule { id: string; title: string; explanation: string; pattern: string; examples: string[]; }
export interface ContextItem { id: string; kind: "dialogue" | "passage"; title: string; translation: string; tokens: LessonToken[]; }
export interface LessonExercise { id: string; type: "sentence-builder" | "cloze" | "listening"; prompt: string; answer: string[]; choices?: string[]; }
export interface RichLesson { id: string; language: Language; title: string; vocabulary: Word[]; grammar: GrammarRule[]; context: ContextItem[]; exercises: LessonExercise[]; }

const words: Word[] = [
  { id:"goa", conceptId:"goa", simplified:"我", traditional:"我", gloss:"I; me", mandarin:{pinyin:"wǒ",zhuyin:"ㄨㄛˇ"}, hokkien:{poj:"góa",tailo:"guá"}, audio:[] },
  { id:"beh", conceptId:"beh", simplified:"要", traditional:"欲", gloss:"want; intend", mandarin:{pinyin:"yào",zhuyin:"ㄧㄠˋ"}, hokkien:{poj:"beh",tailo:"beh"}, audio:[] },
  { id:"chiah", conceptId:"chiah", simplified:"吃", traditional:"食", gloss:"to eat", mandarin:{pinyin:"chī",zhuyin:"ㄔ"}, hokkien:{poj:"chia̍h",tailo:"tsia̍h"}, audio:[] },
  { id:"png", conceptId:"png", simplified:"饭", traditional:"飯", gloss:"meal; cooked rice", mandarin:{pinyin:"fàn",zhuyin:"ㄈㄢˋ"}, hokkien:{poj:"pn̄g",tailo:"pn̄g"}, audio:[] },
  { id:"niami", conceptId:"niami", simplified:"东西", traditional:"物件", gloss:"things; goods", mandarin:{pinyin:"dōngxi",zhuyin:"ㄉㄨㄥ ˙ㄒㄧ"}, hokkien:{poj:"mi̍h-kiāⁿ",tailo:"mi̍h-kiānn"}, audio:[] },
  { id:"wo", conceptId:"wo", simplified:"我", traditional:"我", gloss:"I; me", mandarin:{pinyin:"wǒ",zhuyin:"ㄨㄛˇ"}, hokkien:{poj:"góa",tailo:"guá"}, audio:[] },
  { id:"xiang", conceptId:"xiang", simplified:"想", traditional:"想", gloss:"would like; think", mandarin:{pinyin:"xiǎng",zhuyin:"ㄒㄧㄤˇ"}, hokkien:{poj:"siūⁿ",tailo:"siūnn"}, audio:[] },
  { id:"xie", conceptId:"xie", simplified:"谢谢", traditional:"謝謝", gloss:"thank you", mandarin:{pinyin:"xièxie",zhuyin:"ㄒㄧㄝˋ ˙ㄒㄧㄝ"}, hokkien:{poj:"to-siā",tailo:"to-siā"}, audio:[] },
];
const hokkien: RichLesson = { id:"food-routine", language:"hokkien", title:"Eating together", vocabulary:words.slice(0,5), grammar:[{id:"beh",title:"欲 / beh — intention",pattern:"subject + beh + verb",explanation:"Use beh before an action to express an intended or desired action.",examples:["góa beh chia̍h-pn̄g", "lí beh khì tó-uī?"]}], context:[{id:"meal-dialogue",kind:"dialogue",title:"At home",translation:"I want to eat a meal.",tokens:[{id:"goa",surface:"我",wordId:"goa"},{id:"beh",surface:"欲",wordId:"beh"},{id:"chiah",surface:"食",wordId:"chiah"},{id:"png",surface:"飯",wordId:"png"}]}], exercises:[{id:"build-meal",type:"sentence-builder",prompt:"Build: I want to eat a meal.",answer:["我","欲","食","飯"]},{id:"cloze-meal",type:"cloze",prompt:"我 ___ 食飯",answer:["欲"],choices:["欲","飯","我"]}] };
const mandarin: RichLesson = { id:"sound-foundations", language:"mandarin", title:"First conversation", vocabulary:[words[5],words[6],words[7]], grammar:[{id:"xiang",title:"想 / xiǎng — soft desire",pattern:"subject + xiǎng + verb",explanation:"想 makes a polite, everyday statement of what you would like to do.",examples:["我想吃饭", "我想学习中文"]}], context:[{id:"hello-dialogue",kind:"dialogue",title:"A simple exchange",translation:"I would like to eat. Thank you.",tokens:[{id:"wo",surface:"我",wordId:"wo"},{id:"xiang",surface:"想",wordId:"xiang"},{id:"chiah",surface:"吃",wordId:"chiah"},{id:"xie",surface:"谢谢",wordId:"xie"}]}], exercises:[{id:"build-want",type:"sentence-builder",prompt:"Build: I would like to eat.",answer:["我","想","吃"]},{id:"cloze-want",type:"cloze",prompt:"我 ___ 吃",answer:["想"],choices:["想","谢谢","我"]}] };
export const lessonLibrary: Record<string, RichLesson> = { "food-routine":hokkien, "shop-community":hokkien, "filipino-family":hokkien, "sound-foundations":mandarin, "community":mandarin, "work-study":mandarin, "culture":mandarin };
export const getLesson = (id: string, language: Language): RichLesson => lessonLibrary[id] ?? (language === "hokkien" ? hokkien : mandarin);
export const normalizeAnswer = (value: string) => value.normalize("NFC").toLowerCase().replace(/[\s\-·.,!?]/g, "");
export const isCorrectSequence = (actual: string[], expected: string[]) => normalizeAnswer(actual.join("")) === normalizeAnswer(expected.join(""));
export const isCorrectCloze = (answer: string, expected: string) => normalizeAnswer(answer) === normalizeAnswer(expected);
