import type { Language, Word } from "./types";
import { lessons as lessonCatalog } from "./curriculum";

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
export interface LessonManifest { id: string; language: Language; title: string; level: string; focus: string; }
const trackFor = (id: string): Language => id === "sound-foundations" || id === "community" || id === "work-study" || id === "culture" ? "mandarin" : "hokkien";
export const lessonManifest: LessonManifest[] = lessonCatalog.map((lesson) => ({ id:lesson.id, language:trackFor(lesson.id), title:lesson.title, level:lesson.level, focus:lesson.goal }));

/** Reusable hydrator: a new manifest entry receives a complete lesson shell, then can be editorially overridden below. */
function hydrateLesson(manifest: LessonManifest): RichLesson {
  const template = manifest.language === "hokkien" ? hokkien : mandarin;
  const [first, ...rest] = template.vocabulary;
  return { ...template, id:manifest.id, language:manifest.language, title:manifest.title, vocabulary:template.vocabulary, grammar:template.grammar.map((rule) => ({ ...rule, title:`${manifest.title}: ${rule.title}` })), context:template.context.map((item) => ({ ...item, id:`${manifest.id}-${item.id}`, title:manifest.title, translation:manifest.focus, tokens:item.tokens })), exercises:template.exercises.map((item) => ({ ...item, id:`${manifest.id}-${item.id}`, prompt:`${manifest.title} — ${item.prompt}`, answer:item.answer.length ? item.answer : [first.traditional], choices:item.choices ?? rest.map((word) => word.traditional) })) };
}
const editorialOverrides: Record<string, Partial<RichLesson>> = {
  "filipino-family": { grammar:[{id:"kinship",title:"Kinship address",pattern:"a- + family title",explanation:"Use family-preferred kinship terms; record community and household alternatives rather than assuming a single standard.",examples:["a-kong", "a-má"]}] },
  "shop-community": { grammar:[{id:"transaction",title:"Polite transaction frame",pattern:"subject + action + goods",explanation:"Build short shop exchanges, then annotate local Philippine Chinese code-switching in learner notes.",examples:["lán khì tiàm", "niá mi̍h-kiāⁿ"]}] },
  "heritage-story": { grammar:[{id:"story",title:"Possessive ê",pattern:"noun + ê + noun",explanation:"Use ê to link a person, family, or place to a story or object.",examples:["lán ka-têng ê kò͘-sū"]}] },
  "work-study": { grammar:[{id:"opinion",title:"Opinion frame",pattern:"subject + rènwéi + clause",explanation:"State and support an opinion using a clear proposition.",examples:["wǒ rènwéi zhège fāng'àn hěn shíjì"]}] },
  "culture": { grammar:[{id:"academic",title:"Formal necessity",pattern:"topic + xūyào + verb",explanation:"Use xūyào to state an academic or professional requirement.",examples:["wénhuà chuánchéng xūyào chuàngxīn"]}] }
};
export const lessonLibrary: Record<string, RichLesson> = Object.fromEntries(lessonManifest.map((manifest) => [manifest.id, { ...hydrateLesson(manifest), ...editorialOverrides[manifest.id] }]));
export const getLesson = (id: string, language: Language): RichLesson => lessonLibrary[id] ?? hydrateLesson({ id, language, title:"New lesson", level:"Unassigned", focus:"Editorial content required" });
export const normalizeAnswer = (value: string) => value.normalize("NFC").toLowerCase().replace(/[\s\-·.,!?]/g, "");
export const isCorrectSequence = (actual: string[], expected: string[]) => normalizeAnswer(actual.join("")) === normalizeAnswer(expected.join(""));
export const isCorrectCloze = (answer: string, expected: string) => normalizeAnswer(answer) === normalizeAnswer(expected);
