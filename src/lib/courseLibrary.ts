import type { Language } from "./types";
import type { HskWord } from "./hskTypes";

export interface LearningCard {
  id: string; simplified: string; traditional: string; meaning: string; memoryTip: string;
  mandarin: { pinyin: string; zhuyin: string; example: string };
  hokkien: { poj: string; tailo: string; example: string };
}
export interface GrammarPoint { id: string; name: string; pattern: string; explanation: string; examples: { target: string; translation: string }[]; }
export interface LessonSegment { id: string; minutes: number; skill: "grammar"|"speaking"|"listening"|"reading"|"review"; title: string; instructions: string; }
export interface ListeningTask { id: string; prompt: string; transcript: string; translation: string; choices: string[]; answer: number; audioText?: string; explanation?: string; }
export interface CourseQuizQuestion { id: string; prompt: string; choices: string[]; answer: number; explanation: string; }
export interface PracticalLesson {
  id: string;
  language: Language;
  title: string;
  durationMinutes: 30;
  scenario: string;
  outcomes: string[];
  segments: LessonSegment[];
  vocabularyIds: string[];
  vocabulary?: HskWord[];
  grammar: GrammarPoint[];
  dialogue: { speaker: string; target: string; phonetic: string; zhuyin?: string; audioText?: string; translation: string }[];
  speakingPrompts: string[];
  listening: ListeningTask[];
  reading?: { text: string; translation: string; question: CourseQuizQuestion };
  quiz: CourseQuizQuestion[];
}

const card = (id:string, simplified:string, traditional:string, meaning:string, pinyin:string, zhuyin:string, poj:string, tailo:string, mandarinExample:string, hokkienExample:string, memoryTip:string): LearningCard => ({ id,simplified,traditional,meaning,memoryTip,mandarin:{pinyin,zhuyin,example:mandarinExample},hokkien:{poj,tailo,example:hokkienExample} });
export const learningCards: LearningCard[] = [
  card("i","我","我","I; me","wǒ","ㄨㄛˇ","góa","guá","我是学生。","Góa sī ha̍k-seng.","Point to yourself as you say it."),
  card("you","你","你","you","nǐ","ㄋㄧˇ","lí","lí","你好吗？","Lí hó--bô?","Use it when handing the conversation to someone else."),
  card("good","好","好","good; well","hǎo","ㄏㄠˇ","hó","hó","很好。","Chin hó.","Attach it to a thumbs-up gesture."),
  card("eat","吃饭","吃飯","eat a meal","chīfàn","ㄔ ㄈㄢˋ","chia̍h-pn̄g","tsia̍h-pn̄g","我想吃饭。","Góa beh chia̍h-pn̄g.","Remember action + rice/meal."),
  card("drink","喝水","喝水","drink water","hē shuǐ","ㄏㄜ ㄕㄨㄟˇ","lim-chúi","lim-tsuí","请喝水。","Chhiáⁿ lim-chúi.","Lift an imaginary glass."),
  card("go","去","去","go","qù","ㄑㄩˋ","khì","khì","我去学校。","Góa khì ha̍k-hāu.","Say it while pointing away."),
  card("home","家","家","home; house","jiā","ㄐㄧㄚ","chhù","tshù","我回家。","Góa tńg chhù.","Picture your own front door."),
  card("school","学校","學校","school","xuéxiào","ㄒㄩㄝˊ ㄒㄧㄠˋ","ha̍k-hāu","ha̍k-hāu","学校很近。","Ha̍k-hāu chin kūn.","學 / ha̍k signals learning."),
  card("work","工作","工作","work; job","gōngzuò","ㄍㄨㄥ ㄗㄨㄛˋ","kang-chok","kang-tsok","我今天工作。","Góa kin-á-ji̍t ū kang-chok.","Two beats for one work block."),
  card("today","今天","今天","today","jīntiān","ㄐㄧㄣ ㄊㄧㄢ","kin-á-ji̍t","kin-á-ji̍t","今天很忙。","Kin-á-ji̍t chin bô-êng.","Anchor it to today’s date."),
  card("tomorrow","明天","明天","tomorrow","míngtiān","ㄇㄧㄥˊ ㄊㄧㄢ","bîn-á-chài","bîn-á-tsài","明天见。","Bîn-á-chài chài-kìⁿ.","明 is the light of the next day."),
  card("want-soft","想","想","would like; think","xiǎng","ㄒㄧㄤˇ","siūⁿ","siūnn","我想喝水。","Góa siūⁿ beh khì.","想 contains 心: thought from the heart."),
  card("want","要","要","want; intend","yào","ㄧㄠˋ","beh","beh","我要回家。","Góa beh tńg chhù.","Place it before the intended action."),
  card("can","可以","可以","can; may","kěyǐ","ㄎㄜˇ ㄧˇ","ē-sái","ē-sái","可以吗？","Chit-má ē-sái--bô?","Turn it into your permission question."),
  card("not","不","不","not","bù","ㄅㄨˋ","m̄","m̄","我不忙。","Góa m̄ bô-êng.","A small word that flips the statement."),
  card("have","有","有","have; there is","yǒu","ㄧㄡˇ","ū","ū","我有时间。","Góa ū sî-kan.","Imagine holding the thing you have."),
  card("none","没有","沒有","do not have","méiyǒu","ㄇㄟˊ ㄧㄡˇ","bô","bô","我没有时间。","Góa bô sî-kan.","Pair it directly with 有 / ū."),
  card("thanks","谢谢","謝謝","thank you","xièxie","ㄒㄧㄝˋ ˙ㄒㄧㄝ","to-siā","to-siā","谢谢你的帮助。","To-siā lí ê pang-chō͘.","Use it after every small favor today."),
  card("friend","朋友","朋友","friend","péngyou","ㄆㄥˊ ˙ㄧㄡ","pêⁿ-iú","pênn-iú","他是我的朋友。","I sī góa ê pêⁿ-iú.","Connect it to one real friend’s face."),
  card("family","家庭","家庭","family; household","jiātíng","ㄐㄧㄚ ㄊㄧㄥˊ","ka-têng","ka-tîng","我的家庭很大。","Góa ê ka-têng chin tōa.","家 is home; 庭 is the shared household space.")
];

const hokkienHanji: Record<string, string> = {
  eat:"食飯", drink:"啉水", home:"厝", today:"今仔日", tomorrow:"明仔載",
  want:"欲", can:"會使", not:"毋", none:"無", thanks:"多謝"
};

export function getCardWrittenForm(card: LearningCard, language: Language, characters: "simplified"|"traditional" = "traditional") {
  if (language === "hokkien") return hokkienHanji[card.id] ?? card.traditional;
  return characters === "simplified" ? card.simplified : card.traditional;
}

const segments = (prefix:string): LessonSegment[] => [
  {id:`${prefix}-grammar`,minutes:8,skill:"grammar",title:"Grammar focus",instructions:"Read the patterns, compare examples, and say each aloud."},
  {id:`${prefix}-speaking`,minutes:8,skill:"speaking",title:"Speaking practice",instructions:"Shadow the dialogue, then personalize three prompts."},
  {id:`${prefix}-listening`,minutes:8,skill:"listening",title:"Listening comprehension",instructions:"Play each prompt and choose the meaning before viewing the transcript."},
  {id:`${prefix}-review`,minutes:6,skill:"review",title:"Short quiz",instructions:"Answer without notes; explanations unlock after submission."}
];
const grammar = (language:Language): GrammarPoint[] => language === "mandarin" ? [
  {id:"xiang",name:"想 + verb",pattern:"subject + 想 + action",explanation:"想 expresses a thought or softer desire. It is natural when proposing what you would like to do.",examples:[{target:"我想喝水。",translation:"I would like to drink water."},{target:"你想吃饭吗？",translation:"Would you like to eat?"}]},
  {id:"yao",name:"要 + verb",pattern:"subject + 要 + action",explanation:"要 is stronger: a decision, intention, or need. Context determines the English translation.",examples:[{target:"我要回家。",translation:"I want/need to go home."},{target:"明天我要工作。",translation:"I will work tomorrow."}]},
  {id:"neg",name:"不 and 没有",pattern:"不 + action/state; 没有 + noun",explanation:"Use 不 before present/future actions or states. Use 没有 for not possessing something.",examples:[{target:"我今天不工作。",translation:"I am not working today."},{target:"我没有时间。",translation:"I do not have time."}]}
] : [
  {id:"beh",name:"欲 beh + action",pattern:"subject + beh + verb/object",explanation:"Beh marks intention or desire before the action. Philippine Hokkien household pronunciation may vary.",examples:[{target:"Góa beh chia̍h-pn̄g.",translation:"I want to eat a meal."},{target:"Lí beh khì tó-uī?",translation:"Where do you want to go?"}]},
  {id:"negative",name:"毋 m̄ and 無 bô",pattern:"m̄ + action/state; bô + noun",explanation:"Use m̄ to negate many actions or states. Use bô for absence or not having something.",examples:[{target:"Góa m̄ khì.",translation:"I am not going."},{target:"Góa bô sî-kan.",translation:"I do not have time."}]},
  {id:"linker",name:"ê possession/linking",pattern:"owner + ê + noun",explanation:"Ê links an owner or description to a noun. Family speech may reduce it in fast conversation.",examples:[{target:"góa ê pêⁿ-iú",translation:"my friend"},{target:"lán ka-têng ê kò͘-sū",translation:"our family’s story"}]}
];
const quiz = (language:Language): CourseQuizQuestion[] => language === "mandarin" ? [
  {id:"mq1",prompt:"Choose the softer ‘would like’ sentence.",choices:["我想喝水。","我不喝水。","我没有水。"],answer:0,explanation:"想 + verb expresses a softer desire."},
  {id:"mq2",prompt:"Complete: 明天我 ___ 工作。",choices:["要","没有","很"],answer:0,explanation:"要 introduces the intended action."},
  {id:"mq3",prompt:"Which means ‘I do not have time’?",choices:["我不时间。","我没有时间。","我想时间。"],answer:1,explanation:"没有 negates possession."},
  {id:"mq4",prompt:"What does 今天 mean?",choices:["Today","Tomorrow","Home"],answer:0,explanation:"今天 means today."},
  {id:"mq5",prompt:"Put 不 in the natural position.",choices:["我工作不。","我不工作。","不我工作。"],answer:1,explanation:"不 goes before the verb."}
] : [
  {id:"hq1",prompt:"Complete: Góa ___ chia̍h-pn̄g.",choices:["beh","bô","ê"],answer:0,explanation:"Beh precedes the intended action."},
  {id:"hq2",prompt:"Which means ‘I am not going’?",choices:["Góa m̄ khì.","Góa bô khì.","Góa ê khì."],answer:0,explanation:"M̄ negates the action khì."},
  {id:"hq3",prompt:"What does chhù mean?",choices:["Water","Home","Tomorrow"],answer:1,explanation:"Chhù is home or house in the reference variety."},
  {id:"hq4",prompt:"Choose ‘my friend’.",choices:["góa ê pêⁿ-iú","lí beh pêⁿ-iú","bô pêⁿ-iú"],answer:0,explanation:"Owner + ê + noun expresses possession."},
  {id:"hq5",prompt:"What is bîn-á-chài?",choices:["Today","Tomorrow","Thank you"],answer:1,explanation:"Bîn-á-chài means tomorrow."}
];

export const practicalLessons: PracticalLesson[] = [
  {id:"mandarin-30",language:"mandarin",title:"Mandarin: making everyday plans",durationMinutes:30,scenario:"Arrange food, work, and tomorrow’s plans with a friend.",outcomes:["Use 想, 要, and 不 naturally","Ask and answer a practical question","Understand a short daily-plan dialogue"],segments:segments("m"),vocabularyIds:["i","you","eat","drink","go","today","tomorrow","want-soft","want","not"],grammar:grammar("mandarin"),dialogue:[{speaker:"林美",target:"你今天想吃什么？",phonetic:"nǐ jīntiān xiǎng chī shénme?",translation:"What would you like to eat today?"},{speaker:"大卫",target:"我想吃饭，也想喝水。",phonetic:"wǒ xiǎng chīfàn, yě xiǎng hē shuǐ.",translation:"I’d like a meal and water."},{speaker:"林美",target:"明天你要工作吗？",phonetic:"míngtiān nǐ yào gōngzuò ma?",translation:"Do you work tomorrow?"},{speaker:"大卫",target:"不，我明天回家。",phonetic:"bù, wǒ míngtiān huí jiā.",translation:"No, I’m going home tomorrow."}],speakingPrompts:["Say what you want to eat today.","Ask whether a friend works tomorrow.","Say one thing you are not doing today."],listening:[{id:"ml1",prompt:"What does the speaker want?",transcript:"我想喝水。",translation:"I would like water.",choices:["A meal","Water","To go home"],answer:1},{id:"ml2",prompt:"When will the speaker work?",transcript:"我明天要工作。",translation:"I will work tomorrow.",choices:["Today","Tomorrow","Never"],answer:1}],quiz:quiz("mandarin")},
  {id:"hokkien-30",language:"hokkien",title:"Fil-Chi Hokkien: family meal plans",durationMinutes:30,scenario:"Talk with a relative about eating, going home, and tomorrow’s schedule.",outcomes:["Use góa/lí and beh in complete clauses","Recognize key POJ tone marks and time words","Record legitimate household variants"],segments:segments("h"),vocabularyIds:["i","you","good","eat","drink","go","home","today","tomorrow","want"],grammar:grammar("hokkien"),dialogue:[{speaker:"A-má",target:"Lí kin-á-ji̍t beh chia̍h siáⁿ?",phonetic:"lí kin-á-ji̍t beh chia̍h siáⁿ?",translation:"What do you want to eat today?"},{speaker:"David",target:"Góa beh chia̍h-pn̄g, mā beh lim-chúi.",phonetic:"góa beh chia̍h-pn̄g, mā beh lim-chúi.",translation:"I want a meal and water."},{speaker:"A-má",target:"Bîn-á-chài lí beh khì ha̍k-hāu--bô?",phonetic:"bîn-á-chài lí beh khì ha̍k-hāu--bô?",translation:"Are you going to school tomorrow?"},{speaker:"David",target:"M̄, góa beh tńg chhù.",phonetic:"m̄, góa beh tńg chhù.",translation:"No, I’m going home."}],speakingPrompts:["Say what you want to eat using góa beh…","Ask a relative about tomorrow.","Say you are not going, then say where you will go."],listening:[{id:"hl1",prompt:"What does the speaker intend to do?",transcript:"Góa beh chia̍h-pn̄g.",translation:"I want to eat.",choices:["Eat","Work","Study"],answer:0},{id:"hl2",prompt:"Where is the speaker going?",transcript:"Góa beh tńg chhù.",translation:"I intend to return home.",choices:["School","Home","Shop"],answer:1}],quiz:quiz("hokkien")}
];
export const cumulativeQuiz = practicalLessons.flatMap((lesson)=>lesson.quiz);
export const getPracticalLesson = (language:Language) => practicalLessons.find((lesson)=>lesson.language===language)!;
export function conversationFeedback(input:string,language:Language):{reply:string;correction?:string}{const text=input.trim();if(!text)return{reply:"Tell me one complete thought first."};if(language==="mandarin"){if(/我吃想/.test(text))return{reply:"很好。你明天有什么计划？",correction:"Use 我想吃…, not 我吃想…. The modal comes before the action."};if(!/[我你他她]/.test(text))return{reply:"我明白了。你可以再说一个完整句子吗？",correction:"Include a subject such as 我 or 你 for this beginner pattern."};return{reply:"听起来很自然。那你明天想做什么？"};}if(/\bgua\b/i.test(text))return{reply:"Chin hó. Bîn-á-chài lí beh chò siáⁿ?",correction:"In POJ, write góa for ‘I’. Save your family pronunciation as a variant."};if(!/(góa|lí|lán|guá)/i.test(text))return{reply:"Hó--ah. Lí ē-sái kóng koh chi̍t kù.",correction:"Try a complete clause beginning with góa, lí, or lán."};return{reply:"Chin hó! Bîn-á-chài lí beh chò siáⁿ?"};}
