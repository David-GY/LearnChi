import { getHskLesson, hskLessons, makeHskLesson } from "./hskCurriculum";
import { getPracticalLesson, type PracticalLesson } from "./courseLibrary";
import type { CharacterSystem, Language } from "./types";

export interface CatalogLesson {
  id: string;
  language: Language;
  level: string;
  levelOrder: number;
  topic: string;
  title: string;
  summary: string;
  focus: string;
  traditionalFocus?: string;
  vocabularyIds: string[];
  sample: { simplified: string; traditional: string; phonetic: string; zhuyin?: string; translation: string };
}

const h = (level:string, order:number, slug:string, topic:string, title:string, summary:string, focus:string, hanji:string, phonetic:string, translation:string, vocabularyIds:string[]):CatalogLesson => ({id:`hokkien-${level.toLowerCase()}-${slug}`,language:"hokkien",level:`MOE ${level}`,levelOrder:order,topic,title,summary,focus,vocabularyIds,sample:{simplified:hanji,traditional:hanji,phonetic,translation}});

export const curriculumCatalog: CatalogLesson[] = [
  ...hskLessons.map((lesson): CatalogLesson => {
    const sample = lesson.dialogue[0];
    return {
      id: lesson.id,
      language: "mandarin",
      level: `HSK ${lesson.level}`,
      levelOrder: lesson.level,
      topic: lesson.track,
      title: lesson.title,
      summary: lesson.summary,
      focus: lesson.grammar.name.simplified,
      traditionalFocus: lesson.grammar.name.traditional,
      vocabularyIds: [],
      sample: { ...sample.text, phonetic: sample.text.pinyin, translation: sample.translation },
    };
  }),

  h("A1",1,"greetings","Home","Greetings with elders","Greet relatives and introduce yourself in a Fil-Chi household.","sī identity clauses","我是 David。","Góa sī David.","I am David.",["i","you","good","family"]),
  h("A1",1,"meal","Food","At the family table","Offer food, ask what someone wants, and thank an elder.","beh + action","我欲食飯。","Góa beh chia̍h-pn̄g.","I want to eat.",["eat","drink","want","thanks"]),
  h("A2",2,"market","Shopping","Shop at the neighborhood market","Ask whether an item is available and respond naturally.","ū and bô","這个有無？","Chit ê ū--bô?","Do you have this?",["have","none","can","thanks"]),
  h("A2",2,"directions","Chinatown","Find your way around Binondo","Ask for directions to a shop, school, or relative’s home.","khì + destination","我欲去彼間店。","Góa beh khì hit keng tiàm.","I want to go to that shop.",["go","home","school","want"]),
  h("B1",3,"gathering","Family","Join a clan gathering","Follow kinship talk and explain who belongs to which household.","ê linking and possession","伊是阮兜的親情。","I sī gún tau ê chhin-chiâⁿ.","They are a relative of our household.",["family","friend","home","have"]),
  h("B1",3,"shopfront","Business","Help in a family shop","Serve a customer, clarify quantities, and handle a missing item.","m̄ versus bô","這款今仔日無貨。","Chit khoán kin-á-ji̍t bô hòe.","This type is out of stock today.",["today","none","work","can"]),
  h("B2",4,"temple","Community","Talk at a temple festival","Discuss schedules, offerings, and community participation.","chiah…toh sequence","食飽才鬥陣去。","Chia̍h pá chiah tàu-tīn khì.","We’ll go together after eating.",["eat","go","friend","today"]),
  h("B2",4,"family-business","Work","Discuss the family business","Explain responsibilities and negotiate who handles tomorrow’s work.","nā…to conditional","若你有閒，就來鬥相共。","Nā lí ū-êng, to lâi tàu-saⁿ-kāng.","If you’re free, come help.",["work","tomorrow","have","can"]),
  h("C1",5,"heritage","Heritage","Tell a migration story","Narrate how a family moved, adapted, and preserved language.","narrative time linking","阮的祖先對福建來菲律賓。","Gún ê chó͘-sian tùi Hok-kiàn lâi Hui-lu̍t-pin.","Our ancestors came from Fujian to the Philippines.",["family","home","go","today"]),
  h("C1",5,"leadership","Community","Lead a community discussion","Frame a concern and build consensus across generations.","m̄-nā…mā…","這毋若是語言問題，嘛是認同問題。","Che m̄-nā sī gí-giân būn-tê, mā sī jīn-tông būn-tê.","This is not only about language, but identity.",["not","family","can","friend"]),
  h("C2",6,"oral-history","Research","Conduct an oral-history interview","Ask precise follow-ups while respecting household variants.","evidential framing","照阿媽所講，彼時生活真艱苦。","Chiàu A-má só͘ kóng, hit sî seng-oa̍h chin kan-khó͘.","According to Grandma, life was difficult then.",["family","today","home","work"]),
  h("C2",6,"mediation","Relationships","Mediate an intergenerational disagreement","Restate positions tactfully and propose a face-saving compromise.","concessive reasoning","雖然看法無仝，猶原會使慢慢講。","Sui-jiân khòaⁿ-hoat bô kâng, iáu-goân ē-sái bān-bān kóng.","Although views differ, we can still talk it through.",["can","none","family","good"])
];

export const curriculumLevels = (language: Language) => [...new Set(curriculumCatalog.filter(item => item.language === language).sort((a,b) => a.levelOrder-b.levelOrder).map(item => item.level))];
export const catalogByLanguage = (language: Language) => curriculumCatalog.filter(item => item.language === language);

export function hydrateCatalogLesson(entry: CatalogLesson, characters: CharacterSystem): PracticalLesson {
  const hsk = getHskLesson(entry.id);
  if (hsk) return makeHskLesson(hsk, characters);

  const base = getPracticalLesson(entry.language);
  const target = characters === "simplified" ? entry.sample.simplified : entry.sample.traditional;
  const topicGrammar = {
    id:`${entry.id}-focus`, name:entry.focus, pattern:entry.focus,
    explanation:`Use this pattern to complete the ${entry.topic.toLowerCase()} task. Notice how its form supports the speaker’s practical intention.`,
    examples:[{target,translation:entry.sample.translation}]
  };
  return {
    ...base,
    id:entry.id,
    title:`${entry.level}: ${entry.title}`,
    scenario:entry.summary,
    outcomes:[`Complete a ${entry.topic.toLowerCase()} interaction`, `Use ${entry.focus} accurately`, "Understand and answer the model exchange"],
    vocabularyIds:entry.vocabularyIds,
    grammar:[topicGrammar,...base.grammar.slice(0,2)],
    dialogue:[
      {speaker:entry.language === "mandarin" ? "Speaker A" : "Relative",target,phonetic:entry.sample.phonetic,translation:entry.sample.translation},
      {speaker:entry.language === "mandarin" ? "Speaker B" : "Learner",target:entry.language === "mandarin" ? "好的，我明白了。" : "Hó, góa chai-iáⁿ.",phonetic:entry.language === "mandarin" ? "hǎo de, wǒ míngbai le" : "hó, góa chai-iáⁿ",translation:"Okay, I understand."}
    ],
    speakingPrompts:[`Repeat the model with natural rhythm: ${entry.sample.phonetic}`,`Replace one detail to make the ${entry.topic.toLowerCase()} situation true for you.`,`Respond without reading, then record yourself and compare.`],
    listening:[{id:`${entry.id}-listen`,prompt:`What is the speaker communicating in this ${entry.topic.toLowerCase()} situation?`,transcript:target,translation:entry.sample.translation,choices:[entry.sample.translation,"They are refusing every request.","They are asking for a name."],answer:0},...base.listening.slice(0,1)],
    quiz:[{id:`${entry.id}-quiz`,prompt:`Which sentence belongs to “${entry.title}”?`,choices:[target,entry.language === "mandarin" ? "我不知道他的名字。" : "Góa m̄ chai i ê miâ.",entry.language === "mandarin" ? "今天没有下雨。" : "Kin-á-ji̍t bô lo̍h-hō͘."],answer:0,explanation:`${target} is the lesson’s target sentence.`},...base.quiz.slice(0,4)]
  };
}
