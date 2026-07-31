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
  vocabularyIds: string[];
  sample: { simplified: string; traditional: string; phonetic: string; translation: string };
}

const m = (level:number, slug:string, topic:string, title:string, summary:string, focus:string, simplified:string, traditional:string, phonetic:string, translation:string, vocabularyIds:string[]):CatalogLesson => ({id:`hsk-${level}-${slug}`,language:"mandarin",level:`HSK ${level}`,levelOrder:level,topic,title,summary,focus,vocabularyIds,sample:{simplified,traditional,phonetic,translation}});
const h = (level:string, order:number, slug:string, topic:string, title:string, summary:string, focus:string, hanji:string, phonetic:string, translation:string, vocabularyIds:string[]):CatalogLesson => ({id:`hokkien-${level.toLowerCase()}-${slug}`,language:"hokkien",level:`MOE ${level}`,levelOrder:order,topic,title,summary,focus,vocabularyIds,sample:{simplified:hanji,traditional:hanji,phonetic,translation}});

export const curriculumCatalog: CatalogLesson[] = [
  m(1,"introductions","People","Meet someone new","Exchange names, nationality, and a simple greeting.","是 identification sentences","我是大卫，很高兴认识你。","我是大衛，很高興認識你。","wǒ shì Dàwèi, hěn gāoxìng rènshi nǐ","I’m David. Nice to meet you.",["i","you","good","friend"]),
  m(1,"family","Family","Introduce your family","Name close relatives and say who someone is.","的 for simple possession","这是我的家人。","這是我的家人。","zhè shì wǒ de jiārén","This is my family.",["i","family","have","good"]),
  m(1,"cafe","Food","Order a simple meal","Ask for rice, water, and basic café items.","想 + verb for polite wants","我想吃饭，也想喝水。","我想吃飯，也想喝水。","wǒ xiǎng chīfàn, yě xiǎng hē shuǐ","I’d like a meal and water.",["eat","drink","want-soft","thanks"]),
  m(2,"schedule","Daily life","Plan your weekday","Talk about today, tomorrow, work, and school.","Time before the verb","我明天要去学校。","我明天要去學校。","wǒ míngtiān yào qù xuéxiào","I’m going to school tomorrow.",["today","tomorrow","go","school","want"]),
  m(2,"shopping","Shopping","Buy everyday necessities","Ask prices, quantities, and whether something is available.","多少钱 and measure-word questions","这个多少钱？","這個多少錢？","zhège duōshao qián","How much is this?",["have","none","can","thanks"]),
  m(2,"directions","Transport","Find your way around town","Ask where a place is and follow short directions.","在 for location","学校在哪里？","學校在哪裡？","xuéxiào zài nǎlǐ","Where is the school?",["go","school","home","can"]),
  m(3,"doctor","Health","Explain a health problem","Describe symptoms and understand basic advice.","了 for a change of state","我今天不太舒服。","我今天不太舒服。","wǒ jīntiān bú tài shūfu","I don’t feel very well today.",["today","not","can","home"]),
  m(3,"travel","Travel","Check in and solve travel needs","Handle a hotel arrival, dates, and simple requests.","先…再… sequencing","我们先回酒店，再去吃饭。","我們先回酒店，再去吃飯。","wǒmen xiān huí jiǔdiàn, zài qù chīfàn","We’ll return to the hotel first, then eat.",["go","eat","today","tomorrow"]),
  m(3,"hobbies","Leisure","Talk about hobbies","Compare free-time interests and make weekend plans.","比 comparisons","看电影比在家工作有意思。","看電影比在家工作有意思。","kàn diànyǐng bǐ zài jiā gōngzuò yǒuyìsi","Watching a film is more interesting than working at home.",["home","work","friend","want-soft"]),
  m(4,"meetings","Work","Participate in a meeting","Offer an opinion, agree politely, and assign a next step.","把 for handling tasks","请把报告发给大家。","請把報告發給大家。","qǐng bǎ bàogào fā gěi dàjiā","Please send the report to everyone.",["work","can","you","thanks"]),
  m(4,"housing","Home","Rent an apartment","Discuss location, facilities, rent, and household rules.","除了…以外","除了房租以外，还要付水电费。","除了房租以外，還要付水電費。","chúle fángzū yǐwài, hái yào fù shuǐdiànfèi","Besides rent, utilities must also be paid.",["home","have","none","can"]),
  m(4,"relationships","Social life","Handle invitations gracefully","Invite, accept, decline, and give a tactful reason.","虽然…但是…","虽然我很想去，但是明天要工作。","雖然我很想去，但是明天要工作。","suīrán wǒ hěn xiǎng qù, dànshì míngtiān yào gōngzuò","Although I’d like to go, I work tomorrow.",["friend","go","tomorrow","work"]),
  m(5,"news","Media","Discuss a news story","Summarize an event and separate fact from opinion.","据…报道 for sourcing","据新闻报道，新的政策下月实施。","據新聞報道，新的政策下月實施。","jù xīnwén bàodào, xīn de zhèngcè xiàyuè shíshī","According to the news, the policy begins next month.",["today","have","not","can"]),
  m(5,"environment","Community","Debate an environmental choice","Explain causes, consequences, and practical solutions.","不仅…而且…","这个计划不仅省钱，而且减少浪费。","這個計劃不僅省錢，而且減少浪費。","zhège jìhuà bùjǐn shěngqián, érqiě jiǎnshǎo làngfèi","The plan saves money and reduces waste.",["can","not","work","family"]),
  m(5,"complaint","Services","Resolve a service complaint","Describe a problem firmly and negotiate a remedy.","既然…就…","既然商品有问题，就应该退款。","既然商品有問題，就應該退款。","jìrán shāngpǐn yǒu wèntí, jiù yīnggāi tuìkuǎn","Since the product is faulty, it should be refunded.",["have","can","not","thanks"]),
  m(6,"negotiation","Business","Negotiate a business proposal","Clarify priorities, make concessions, and close an agreement.","在…前提下","在保证质量的前提下，我们可以降价。","在保證質量的前提下，我們可以降價。","zài bǎozhèng zhìliàng de qiántí xià, wǒmen kěyǐ jiàngjià","We can lower the price if quality is guaranteed.",["work","can","have","you"]),
  m(6,"academic","Education","Join an academic discussion","Define a claim, support it, and challenge assumptions.","之所以…是因为…","之所以出现差异，是因为样本太小。","之所以出現差異，是因為樣本太小。","zhīsuǒyǐ chūxiàn chāyì, shì yīnwèi yàngběn tài xiǎo","The difference arose because the sample was too small.",["school","have","not","can"]),
  m(6,"culture","Culture","Interpret cultural customs","Compare traditions without overgeneralizing.","与其…不如…","与其简单判断，不如先了解背景。","與其簡單判斷，不如先了解背景。","yǔqí jiǎndān pànduàn, bùrú xiān liǎojiě bèijǐng","Rather than judge simply, understand the background first.",["family","friend","school","good"]),
  m(7,"presentation","Professional","Deliver a professional presentation","Frame evidence, transitions, and a persuasive conclusion.","从…角度来看","从长期发展的角度来看，这项投资是必要的。","從長期發展的角度來看，這項投資是必要的。","cóng chángqī fāzhǎn de jiǎodù láikàn, zhè xiàng tóuzī shì bìyào de","From a long-term perspective, this investment is necessary.",["work","can","have","today"]),
  m(7,"policy","Society","Analyze public policy","Balance stakeholders, trade-offs, and unintended effects.","固然…但…","效率固然重要，但公平也不能忽视。","效率固然重要，但公平也不能忽視。","xiàolǜ gùrán zhòngyào, dàn gōngpíng yě bùnéng hūshì","Efficiency matters, but fairness cannot be ignored.",["can","not","have","family"]),
  m(7,"literature","Literature","Read character and symbolism","Infer motivation and discuss an author’s stylistic choices.","看似…实则…","人物看似冷漠，实则一直在保护家人。","人物看似冷漠，實則一直在保護家人。","rénwù kànsì lěngmò, shízé yìzhí zài bǎohù jiārén","The character seems distant but is protecting the family.",["family","not","good","friend"]),
  m(8,"research","Research","Defend a research design","Discuss methodology, limitations, and reproducibility.","不可避免地","这套方法不可避免地受到选择偏差的影响。","這套方法不可避免地受到選擇偏差的影響。","zhè tào fāngfǎ bùkě bìmiǎn de shòudào xuǎnzé piānchā de yǐngxiǎng","The method is inevitably affected by selection bias.",["school","work","have","not"]),
  m(8,"ethics","Ethics","Reason through an ethical dilemma","Distinguish duties, outcomes, and competing values.","无论…都…","无论结果如何，都必须尊重当事人的选择。","無論結果如何，都必須尊重當事人的選擇。","wúlùn jiéguǒ rúhé, dōu bìxū zūnzhòng dāngshìrén de xuǎnzé","Whatever the result, the person’s choice must be respected.",["can","not","you","have"]),
  m(8,"media-critique","Media","Critique persuasive media","Identify framing, omission, and emotionally loaded language.","值得警惕的是","值得警惕的是，标题把相关性说成了因果关系。","值得警惕的是，標題把相關性說成了因果關係。","zhídé jǐngtì de shì, biāotí bǎ xiāngguānxìng shuōchéng le yīnguǒ guānxì","The headline turns correlation into causation.",["today","have","not","can"]),
  m(9,"diplomacy","International affairs","Conduct a diplomatic exchange","Use calibrated language to preserve room for agreement.","在不损害…的情况下","双方应在不损害核心利益的情况下寻求共识。","雙方應在不損害核心利益的情況下尋求共識。","shuāngfāng yīng zài bù sǔnhài héxīn lìyì de qíngkuàng xià xúnqiú gòngshí","Both sides should seek consensus without harming core interests.",["can","not","friend","work"]),
  m(9,"legal","Law","Construct a legal argument","Qualify claims, interpret standards, and answer counterarguments.","有鉴于此","有鉴于此，该条款应作狭义解释。","有鑒於此，該條款應作狹義解釋。","yǒujiàn yúcǐ, gāi tiáokuǎn yīng zuò xiáyì jiěshì","In view of this, the clause should be interpreted narrowly.",["have","can","not","work"]),
  m(9,"leadership","Technology","Lead a technical strategy review","Synthesize uncertainty, risk, and organizational priorities.","归根结底","归根结底，技术路线必须服务于长期目标。","歸根結底，技術路線必須服務於長期目標。","guīgēn jiédǐ, jìshù lùxiàn bìxū fúwù yú chángqī mùbiāo","Ultimately, the technical roadmap must serve long-term goals.",["work","can","today","tomorrow"]),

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
