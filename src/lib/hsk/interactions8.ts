import type { LessonInteraction } from "../interactionTypes";

export const interactions8 = {
  "hsk-8-research": {
    brief: "A chain’s leadership wants a line for Friday’s board packet. The app survey returned 200 replies, 160 favorable. In-store customers were outside the survey and a separate phone sample can be ready in two weeks.",
    role: "Customer research lead",
    objective: "Give a defensible headline for Friday and agree on a plan to hear from customers the survey missed.",
    reference: {"simplified": "应用用户问卷：200份有效回复，160份满意\n线下客户：未纳入本轮\n周五交简报｜两周可完成电话补访", "traditional": "應用用戶問卷：200份有效回覆，160份滿意\n線下客戶：未納入本輪\n週五交簡報｜兩週可完成電話補訪", "label": "Board packet data note", "translation": "App user survey: 200 valid responses, 160 satisfied.\nIn-store customers weren’t surveyed.\nBrief due Friday. Phone follow-up possible within two weeks."},
    turns: [
      {
        speaker: "Operations director",
        line: {"simplified": "董事会只要一句话。可不可以写‘八成客户满意’？", "traditional": "董事會只要一句話。可不可以寫‘八成客戶滿意’？", "translation": "The board wants one sentence. Can we write ‘80% of customers are satisfied’?", "pinyin": "dǒng shì huì zhǐ yào yī jù huà. kě bù kě yǐ xiě ‘ bā chéng kè hù mǎn yì ’？", "zhuyin": "ㄉㄨㄥˇ ㄕˋ ㄏㄨㄟˋ ㄓˇ ㄧㄠˋ ㄧ ㄐㄩˋ ㄏㄨㄚˋ。 ㄎㄜˇ ㄅㄨˋ ㄎㄜˇ ㄧˇ ㄒㄧㄝˇ ‘ ㄅㄚ ㄔㄥˊ ㄎㄜˋ ㄏㄨˋ ㄇㄢˇ ㄧˋ ’？"},
        choices: [
          {"simplified": "在应用问卷的二百名受访者中，一百六十人表示满意。该结果尚不能代表线下客户。", "traditional": "在應用問卷的二百名受訪者中，一百六十人表示滿意。該結果尚不能代表線下客戶。", "translation": "Of 200 app survey respondents, 160 were satisfied. This does not yet represent in-store customers.", "pinyin": "zài yìng yòng wèn juǎn de èr bǎi míng shòu fǎng zhě zhōng, yì bǎi liù shí rén biǎo shì mǎn yì. gāi jié guǒ shàng bù néng dài biǎo xiàn xià kè hù.", "zhuyin": "ㄗㄞˋ ㄧㄥˋ ㄩㄥˋ ㄨㄣˋ ㄐㄩㄢˇ ˙ㄉㄜ ㄦˋ ㄅㄞˇ ㄇㄧㄥˊ ㄕㄡˋ ㄈㄤˇ ㄓㄜˇ ㄓㄨㄥ， ㄧˋ ㄅㄞˇ ㄌㄧㄡˋ ㄕˊ ㄖㄣˊ ㄅㄧㄠˇ ㄕˋ ㄇㄢˇ ㄧˋ。 ㄍㄞ ㄐㄧㄝˊ ㄍㄨㄛˇ ㄕㄤˋ ㄅㄨˋ ㄋㄥˊ ㄉㄞˋ ㄅㄧㄠˇ ㄒㄧㄢˋ ㄒㄧㄚˋ ㄎㄜˋ ㄏㄨˋ。", "feedback": "You give the numerator, denominator and limits without losing the key result."},
          {"simplified": "可以，回复有二百份，足以代表所有客户。", "traditional": "可以，回覆有二百份，足以代表所有客戶。", "translation": "Yes. Two hundred responses are enough to represent all customers.", "pinyin": "kě yǐ, huí fù yǒu èr bǎi fèn, zú yǐ dài biǎo suǒ yǒu kè hù.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄏㄨㄟˊ ㄈㄨˋ ㄧㄡˇ ㄦˋ ㄅㄞˇ ㄈㄣˋ， ㄗㄨˊ ㄧˇ ㄉㄞˋ ㄅㄧㄠˇ ㄙㄨㄛˇ ㄧㄡˇ ㄎㄜˋ ㄏㄨˋ。", "feedback": "Sample size doesn’t address the group that wasn’t surveyed."},
        ],
        answer: 0,
        repair: {"simplified": "二百份都来自同一个渠道。线下顾客也填了吗？", "traditional": "二百份都來自同一個渠道。線下顧客也填了嗎？", "translation": "All two hundred responses came from one channel. Did in-store customers respond too?", "pinyin": "èr bǎi fèn dōu lái zì tóng yī gè qú dào. xiàn xià gù kè yě tián le ma?", "zhuyin": "ㄦˋ ㄅㄞˇ ㄈㄣˋ ㄉㄡ ㄌㄞˊ ㄗˋ ㄊㄨㄥˊ ㄧ ㄍㄜˋ ㄑㄩˊ ㄉㄠˋ。 ㄒㄧㄢˋ ㄒㄧㄚˋ ㄍㄨˋ ㄎㄜˋ ㄧㄝˇ ㄊㄧㄢˊ ˙ㄌㄜ ˙ㄇㄚ？"},
      },
      {
        speaker: "Operations director",
        line: {"simplified": "那我们今晚把问卷再发给更多应用用户，周五能不能对全体客户下结论？", "traditional": "那我們今晚把問卷再發給更多應用用戶，週五能不能對全體客戶下結論？", "translation": "Then if we send it to more app users tonight, can we draw a conclusion about everyone on Friday?", "pinyin": "nà wǒ men jīn wǎn bǎ wèn juǎn zài fā gěi gèng duō yìng yòng yòng hù, zhōu wǔ néng bù néng duì quán tǐ kè hù xià jié lùn?", "zhuyin": "ㄋㄚˋ ㄨㄛˇ ˙ㄇㄣ ㄐㄧㄣ ㄨㄢˇ ㄅㄚˇ ㄨㄣˋ ㄐㄩㄢˇ ㄗㄞˋ ㄈㄚ ㄍㄟˇ ㄍㄥˋ ㄉㄨㄛ ㄧㄥˋ ㄩㄥˋ ㄩㄥˋ ㄏㄨˋ， ㄓㄡ ㄨˇ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄉㄨㄟˋ ㄑㄩㄢˊ ㄊㄧˇ ㄎㄜˋ ㄏㄨˋ ㄒㄧㄚˋ ㄐㄧㄝˊ ㄌㄨㄣˋ？"},
        choices: [
          {"simplified": "多发一轮应用问卷，两组客户自然就都覆盖了。", "traditional": "多發一輪應用問卷，兩組客戶自然就都覆蓋了。", "translation": "Another app survey will naturally cover both groups.", "pinyin": "duō fā yī lún yìng yòng wèn juǎn, liǎng zǔ kè hù zì rán jiù dōu fù gài le.", "zhuyin": "ㄉㄨㄛ ㄈㄚ ㄧ ㄌㄨㄣˊ ㄧㄥˋ ㄩㄥˋ ㄨㄣˋ ㄐㄩㄢˇ， ㄌㄧㄤˇ ㄗㄨˇ ㄎㄜˋ ㄏㄨˋ ㄗˋ ㄖㄢˊ ㄐㄧㄡˋ ㄉㄡ ㄈㄨˋ ㄍㄞˋ ˙ㄌㄜ。", "feedback": "The same channel can miss the same people again."},
          {"simplified": "还是建议分开做。今晚增加应用回复只能补足这一组；线下客户改用电话补访。", "traditional": "還是建議分開做。今晚增加應用回覆只能補足這一組；線下客戶改用電話補訪。", "translation": "I’d keep the two efforts separate. More app replies add to this group only. We can follow up by phone with in-store customers.", "pinyin": "hái shì jiàn yì fēn kāi zuò. jīn wǎn zēng jiā yìng yòng huí fù zhǐ néng bǔ zú zhè yī zǔ; xiàn xià kè hù gǎi yòng diàn huà bǔ fǎng.", "zhuyin": "ㄏㄞˊ ㄕˋ ㄐㄧㄢˋ ㄧˋ ㄈㄣ ㄎㄞ ㄗㄨㄛˋ。 ㄐㄧㄣ ㄨㄢˇ ㄗㄥ ㄐㄧㄚ ㄧㄥˋ ㄩㄥˋ ㄏㄨㄟˊ ㄈㄨˋ ㄓˇ ㄋㄥˊ ㄅㄨˇ ㄗㄨˊ ㄓㄜˋ ㄧ ㄗㄨˇ； ㄒㄧㄢˋ ㄒㄧㄚˋ ㄎㄜˋ ㄏㄨˋ ㄍㄞˇ ㄩㄥˋ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄅㄨˇ ㄈㄤˇ。", "feedback": "Your plan addresses coverage rather than just filling the same sample."},
        ],
        answer: 1,
        repair: {"simplified": "不用应用的客户，怎么能看到应用里的问卷？", "traditional": "不用應用的客戶，怎麼能看到應用裡的問卷？", "translation": "How would customers who don’t use the app see an in-app survey?", "pinyin": "bù yòng yìng yòng de kè hù, zěn me néng kàn dào yìng yòng lǐ de wèn juǎn?", "zhuyin": "ㄅㄨˋ ㄩㄥˋ ㄧㄥˋ ㄩㄥˋ ˙ㄉㄜ ㄎㄜˋ ㄏㄨˋ， ㄗㄣˇ ˙ㄇㄜ ㄋㄥˊ ㄎㄢˋ ㄉㄠˋ ㄧㄥˋ ㄩㄥˋ ㄌㄧˇ ˙ㄉㄜ ㄨㄣˋ ㄐㄩㄢˇ？"},
      },
      {
        speaker: "Operations director",
        line: {"simplified": "电话补访要两周。周五先交什么，两周后再补什么？", "traditional": "電話補訪要兩週。週五先交什麼，兩週後再補什麼？", "translation": "The phone follow-up takes two weeks. What goes in on Friday, and what do we add afterward?", "pinyin": "diàn huà bǔ fǎng yào liǎng zhōu. zhōu wǔ xiān jiāo shén me, liǎng zhōu hòu zài bǔ shén me?", "zhuyin": "ㄉㄧㄢˋ ㄏㄨㄚˋ ㄅㄨˇ ㄈㄤˇ ㄧㄠˋ ㄌㄧㄤˇ ㄓㄡ。 ㄓㄡ ㄨˇ ㄒㄧㄢ ㄐㄧㄠ ㄕㄣˊ ˙ㄇㄜ， ㄌㄧㄤˇ ㄓㄡ ㄏㄡˋ ㄗㄞˋ ㄅㄨˇ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "周五先交应用组的数字和局限；两周后另列电话组人数和结果，再解释两组差异。", "traditional": "週五先交應用組的數字和侷限；兩週後另列電話組人數和結果，再解釋兩組差異。", "translation": "On Friday, report the app figures and their limitations. In two weeks, add the phone group’s count and results separately, then explain differences.", "pinyin": "zhōu wǔ xiān jiāo yìng yòng zǔ de shù zì hé jú xiàn; liǎng zhōu hòu lìng liè diàn huà zǔ rén shù hé jié guǒ, zài jiě shì liǎng zǔ chā yì.", "zhuyin": "ㄓㄡ ㄨˇ ㄒㄧㄢ ㄐㄧㄠ ㄧㄥˋ ㄩㄥˋ ㄗㄨˇ ˙ㄉㄜ ㄕㄨˋ ㄗˋ ㄏㄜˊ ㄐㄩˊ ㄒㄧㄢˋ； ㄌㄧㄤˇ ㄓㄡ ㄏㄡˋ ㄌㄧㄥˋ ㄌㄧㄝˋ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄗㄨˇ ㄖㄣˊ ㄕㄨˋ ㄏㄜˊ ㄐㄧㄝˊ ㄍㄨㄛˇ， ㄗㄞˋ ㄐㄧㄝˇ ㄕˋ ㄌㄧㄤˇ ㄗㄨˇ ㄔㄚ ㄧˋ。", "feedback": "You give leadership a usable Friday brief and a clear follow-up without blending samples."},
          {"simplified": "周五先给一个全体客户的比例，两周后再决定要不要注明来源。", "traditional": "週五先給一個全體客戶的比例，兩週後再決定要不要註明來源。", "translation": "Give a percentage for all customers Friday and decide later whether to note the source.", "pinyin": "zhōu wǔ xiān gěi yí ge quán tǐ kè hù de bǐ lì, liǎng zhōu hòu zài jué dìng yào bù yào zhù míng lái yuán.", "zhuyin": "ㄓㄡ ㄨˇ ㄒㄧㄢ ㄍㄟˇ ㄧˊ ˙ㄍㄜ ㄑㄩㄢˊ ㄊㄧˇ ㄎㄜˋ ㄏㄨˋ ˙ㄉㄜ ㄅㄧˇ ㄌㄧˋ， ㄌㄧㄤˇ ㄓㄡ ㄏㄡˋ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄓㄨˋ ㄇㄧㄥˊ ㄌㄞˊ ㄩㄢˊ。", "feedback": "An unsupported headline will circulate before the coverage note catches up."},
        ],
        answer: 0,
        repair: {"simplified": "如果周五的比例被转发，读者怎么知道它来自哪一组？", "traditional": "如果週五的比例被轉發，讀者怎麼知道它來自哪一組？", "translation": "If Friday’s percentage is circulated, how will readers know which group it describes?", "pinyin": "rú guǒ zhōu wǔ de bǐ lì bèi zhuǎn fā, dú zhě zěn me zhī dào tā lái zì nǎ yī zǔ?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄓㄡ ㄨˇ ˙ㄉㄜ ㄅㄧˇ ㄌㄧˋ ㄅㄟˋ ㄓㄨㄢˇ ㄈㄚ， ㄉㄨˊ ㄓㄜˇ ㄗㄣˇ ˙ㄇㄜ ㄓ ㄉㄠˋ ㄊㄚ ㄌㄞˊ ㄗˋ ㄋㄚˇ ㄧ ㄗㄨˇ？"},
      },
    ],
    closing: {"simplified": "可以，周五保留样本说明。两周后的汇报请单独列电话补访结果。", "traditional": "可以，週五保留樣本說明。兩週後的彙報請單獨列電話補訪結果。", "translation": "Fine. Keep the sample note on Friday, and report the phone follow-up separately in two weeks.", "pinyin": "kě yǐ, zhōu wǔ bǎo liú yàng běn shuō míng. liǎng zhōu hòu de huì bào qǐng dān dú liè diàn huà bǔ fǎng jié guǒ.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄓㄡ ㄨˇ ㄅㄠˇ ㄌㄧㄡˊ ㄧㄤˋ ㄅㄣˇ ㄕㄨㄛ ㄇㄧㄥˊ。 ㄌㄧㄤˇ ㄓㄡ ㄏㄡˋ ˙ㄉㄜ ㄏㄨㄟˋ ㄅㄠˋ ㄑㄧㄥˇ ㄉㄢ ㄉㄨˊ ㄌㄧㄝˋ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄅㄨˇ ㄈㄤˇ ㄐㄧㄝˊ ㄍㄨㄛˇ。"},
    takeaway: "Report the group before the percentage. When the measurement channel changes, make the source and denominator visible for each group.",
    transfer: {
      prompt: "Only customers who renewed received a price survey. Thirty of forty respondents said the price was acceptable. Give a one-sentence finding and identify the missing group.",
      sample: {"simplified": "在回复问卷的四十名续费客户中，三十人认为价格可以接受。本次没有调查未续费的客户。", "traditional": "在回覆問卷的四十名續費客戶中，三十人認為價格可以接受。本次沒有調查未續費的客戶。", "translation": "Thirty of forty renewing customers who replied considered the price acceptable. Non-renewers weren’t surveyed.", "pinyin": "zài huí fù wèn juǎn de sì shí míng xù fèi kè hù zhōng, sān shí rén rèn wéi jià gé kě yǐ jiē shòu. běn cì méi yǒu diào chá wèi xù fèi de kè hù.", "zhuyin": "ㄗㄞˋ ㄏㄨㄟˊ ㄈㄨˋ ㄨㄣˋ ㄐㄩㄢˇ ˙ㄉㄜ ㄙˋ ㄕˊ ㄇㄧㄥˊ ㄒㄩˋ ㄈㄟˋ ㄎㄜˋ ㄏㄨˋ ㄓㄨㄥ， ㄙㄢ ㄕˊ ㄖㄣˊ ㄖㄣˋ ㄨㄟˊ ㄐㄧㄚˋ ㄍㄜˊ ㄎㄜˇ ㄧˇ ㄐㄧㄝ ㄕㄡˋ。 ㄅㄣˇ ㄘˋ ㄇㄟˊ ㄧㄡˇ ㄉㄧㄠˋ ㄔㄚˊ ㄨㄟˋ ㄒㄩˋ ㄈㄟˋ ˙ㄉㄜ ㄎㄜˋ ㄏㄨˋ。"},
    },
  },
  "hsk-8-ethics": {
    brief: "Your neighborhood group is organizing grocery drop-offs. Twelve households volunteered contact details; four chose contact by the coordinator only. One volunteer argues that posting the full list will make tomorrow’s substitutions easier.",
    role: "Volunteer coordinator",
    objective: "Propose a workable roster, deal with a last-minute substitution, and state what changes if a resident updates their preference.",
    reference: {"simplified": "12户参加｜4户仅同意协调员联系\n群内排班：只需时段和工作人员\n明天14:00时段有人请假", "traditional": "12戶參加｜4戶僅同意協調員聯繫\n群內排班：只需時段和工作人員\n明天14:00時段有人請假", "label": "Coordinator’s scheduling note", "translation": "12 participating households. Four agreed to coordinator contact only.\nThe group roster needs time slots and staff only.\nTomorrow’s 14:00 volunteer has canceled."},
    turns: [
      {
        speaker: "Volunteer team member",
        line: {"simplified": "能把十二户的姓名、电话和时段直接贴到大群里吗？这样大家自己找人。", "traditional": "能把十二戶的姓名、電話和時段直接貼到大群裡嗎？這樣大家自己找人。", "translation": "Can we post all twelve households’ names, numbers and time slots in the main group so everyone can make their own calls?", "pinyin": "néng bǎ shí èr hù de xìng míng, diàn huà hé shí duàn zhí jiē tiē dào dà qún lǐ ma? zhè yàng dà jiā zì jǐ zhǎo rén.", "zhuyin": "ㄋㄥˊ ㄅㄚˇ ㄕˊ ㄦˋ ㄏㄨˋ ˙ㄉㄜ ㄒㄧㄥˋ ㄇㄧㄥˊ、 ㄉㄧㄢˋ ㄏㄨㄚˋ ㄏㄜˊ ㄕˊ ㄉㄨㄢˋ ㄓˊ ㄐㄧㄝ ㄊㄧㄝ ㄉㄠˋ ㄉㄚˋ ㄑㄩㄣˊ ㄌㄧˇ ˙ㄇㄚ？ ㄓㄜˋ ㄧㄤˋ ㄉㄚˋ ㄐㄧㄚ ㄗˋ ㄐㄧˇ ㄓㄠˇ ㄖㄣˊ。"},
        choices: [
          {"simplified": "先发全部资料，换班结束以后再撤回。", "traditional": "先發全部資料，換班結束以後再撤回。", "translation": "Post everything now and take it down after the swaps.", "pinyin": "xiān fā quán bù zī liào, huàn bān jié shù yǐ hòu zài chè huí.", "zhuyin": "ㄒㄧㄢ ㄈㄚ ㄑㄩㄢˊ ㄅㄨˋ ㄗ ㄌㄧㄠˋ， ㄏㄨㄢˋ ㄅㄢ ㄐㄧㄝˊ ㄕㄨˋ ㄧˇ ㄏㄡˋ ㄗㄞˋ ㄔㄜˋ ㄏㄨㄟˊ。", "feedback": "Deleting a post later can’t undo sharing, and four households chose more limited contact."},
          {"simplified": "无论怎么换班，都按居民选择的方式联系。群里先发时段和志愿者名字。", "traditional": "無論怎麼換班，都按居民選擇的方式聯繫。群裡先發時段和志願者名字。", "translation": "However shifts change, we’ll honor residents’ choices. First post the time slots and volunteer names in the group.", "pinyin": "wú lùn zěn me huàn bān, dōu àn jū mín xuǎn zé de fāng shì lián xì. qún lǐ xiān fā shí duàn hé zhì yuàn zhě míng zi.", "zhuyin": "ㄨˊ ㄌㄨㄣˋ ㄗㄣˇ ˙ㄇㄜ ㄏㄨㄢˋ ㄅㄢ， ㄉㄡ ㄢˋ ㄐㄩ ㄇㄧㄣˊ ㄒㄩㄢˇ ㄗㄜˊ ˙ㄉㄜ ㄈㄤ ㄕˋ ㄌㄧㄢˊ ㄒㄧˋ。 ㄑㄩㄣˊ ㄌㄧˇ ㄒㄧㄢ ㄈㄚ ㄕˊ ㄉㄨㄢˋ ㄏㄜˊ ㄓˋ ㄩㄢˋ ㄓㄜˇ ㄇㄧㄥˊ ˙ㄗ。", "feedback": "You share what the group needs for scheduling and respect the stated contact limit."},
        ],
        answer: 1,
        repair: {"simplified": "有四户只同意协调员联系。大群里发哪些信息才够用？", "traditional": "有四戶只同意協調員聯繫。大群裡發哪些信息才夠用？", "translation": "Four households agreed to coordinator contact only. What does the larger group actually need?", "pinyin": "yǒu sì hù zhǐ tóng yì xié tiáo yuán lián xì. dà qún lǐ fā nǎ xiē xìn xī cái gòu yòng?", "zhuyin": "ㄧㄡˇ ㄙˋ ㄏㄨˋ ㄓˇ ㄊㄨㄥˊ ㄧˋ ㄒㄧㄝˊ ㄊㄧㄠˊ ㄩㄢˊ ㄌㄧㄢˊ ㄒㄧˋ。 ㄉㄚˋ ㄑㄩㄣˊ ㄌㄧˇ ㄈㄚ ㄋㄚˇ ㄒㄧㄝ ㄒㄧㄣˋ ㄒㄧ ㄘㄞˊ ㄍㄡˋ ㄩㄥˋ？"},
      },
      {
        speaker: "Volunteer team member",
        line: {"simplified": "明天下午两点缺人。如果有人接班，他拿不到电话怎么通知居民？", "traditional": "明天下午兩點缺人。如果有人接班，他拿不到電話怎麼通知居民？", "translation": "We’re short at two tomorrow. If someone covers, how can they notify the resident without a phone number?", "pinyin": "míng tiān xià wǔ liǎng diǎn quē rén. rú guǒ yǒu rén jiē bān, tā ná bú dào diàn huà zěn me tōng zhī jū mín?", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄑㄩㄝ ㄖㄣˊ。 ㄖㄨˊ ㄍㄨㄛˇ ㄧㄡˇ ㄖㄣˊ ㄐㄧㄝ ㄅㄢ， ㄊㄚ ㄋㄚˊ ㄅㄨˊ ㄉㄠˋ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄗㄣˇ ˙ㄇㄜ ㄊㄨㄥ ㄓ ㄐㄩ ㄇㄧㄣˊ？"},
        choices: [
          {"simplified": "接班的人把到达时间告诉我；由我电话通知居民。群里只更新接班的人。", "traditional": "接班的人把到達時間告訴我；由我電話通知居民。群裡只更新接班的人。", "translation": "The replacement tells me their arrival time; I’ll call the resident. The group only sees who took the shift.", "pinyin": "jiē bān de rén bǎ dào dá shí jiān gào su wǒ; yóu wǒ diàn huà tōng zhī jū mín. qún lǐ zhǐ gēng xīn jiē bān de rén.", "zhuyin": "ㄐㄧㄝ ㄅㄢ ˙ㄉㄜ ㄖㄣˊ ㄅㄚˇ ㄉㄠˋ ㄉㄚˊ ㄕˊ ㄐㄧㄢ ㄍㄠˋ ˙ㄙㄨ ㄨㄛˇ； ㄧㄡˊ ㄨㄛˇ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄊㄨㄥ ㄓ ㄐㄩ ㄇㄧㄣˊ。 ㄑㄩㄣˊ ㄌㄧˇ ㄓˇ ㄍㄥ ㄒㄧㄣ ㄐㄧㄝ ㄅㄢ ˙ㄉㄜ ㄖㄣˊ。", "feedback": "You name a person responsible for the call and a channel that works in a substitution."},
          {"simplified": "接班的人直接把自己的手机号发给居民，让居民去找他。", "traditional": "接班的人直接把自己的手機號發給居民，讓居民去找他。", "translation": "The replacement sends their own number directly to the resident and asks the resident to call.", "pinyin": "jiē bān de rén zhí jiē bǎ zì jǐ de shǒu jī hào fā gěi jū mín, ràng jū mín qù zhǎo tā.", "zhuyin": "ㄐㄧㄝ ㄅㄢ ˙ㄉㄜ ㄖㄣˊ ㄓˊ ㄐㄧㄝ ㄅㄚˇ ㄗˋ ㄐㄧˇ ˙ㄉㄜ ㄕㄡˇ ㄐㄧ ㄏㄠˋ ㄈㄚ ㄍㄟˇ ㄐㄩ ㄇㄧㄣˊ， ㄖㄤˋ ㄐㄩ ㄇㄧㄣˊ ㄑㄩˋ ㄓㄠˇ ㄊㄚ。", "feedback": "The replacement would still need a way to reach the resident, and this shifts coordination to the resident."},
        ],
        answer: 0,
        repair: {"simplified": "志愿者不知道居民的号码。谁能通知居民换人和时间？", "traditional": "志願者不知道居民的號碼。誰能通知居民換人和時間？", "translation": "The volunteer doesn’t have the resident’s number. Who can let the resident know about the switch and the time?", "pinyin": "zhì yuàn zhě bù zhī dào jū mín de hào mǎ. shuí néng tōng zhī jū mín huàn rén hé shí jiān?", "zhuyin": "ㄓˋ ㄩㄢˋ ㄓㄜˇ ㄅㄨˋ ㄓ ㄉㄠˋ ㄐㄩ ㄇㄧㄣˊ ˙ㄉㄜ ㄏㄠˋ ㄇㄚˇ。 ㄕㄨㄟˊ ㄋㄥˊ ㄊㄨㄥ ㄓ ㄐㄩ ㄇㄧㄣˊ ㄏㄨㄢˋ ㄖㄣˊ ㄏㄜˊ ㄕˊ ㄐㄧㄢ？"},
      },
      {
        speaker: "Volunteer team member",
        line: {"simplified": "有一位居民后来愿意接到志愿者的电话。要改动整张名单吗？", "traditional": "有一位居民後來願意接到志願者的電話。要改動整張名單嗎？", "translation": "One resident later says they’re willing to receive a volunteer’s call. Should we change the whole list?", "pinyin": "yǒu yī wèi jū mín hòu lái yuàn yì jiē dào zhì yuàn zhě de diàn huà. yào gǎi dòng zhěng zhāng míng dān ma?", "zhuyin": "ㄧㄡˇ ㄧ ㄨㄟˋ ㄐㄩ ㄇㄧㄣˊ ㄏㄡˋ ㄌㄞˊ ㄩㄢˋ ㄧˋ ㄐㄧㄝ ㄉㄠˋ ㄓˋ ㄩㄢˋ ㄓㄜˇ ˙ㄉㄜ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄧㄠˋ ㄍㄞˇ ㄉㄨㄥˋ ㄓㄥˇ ㄓㄤ ㄇㄧㄥˊ ㄉㄢ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "有一位同意了，说明大家都能接受，名单可以公开。", "traditional": "有一位同意了，說明大家都能接受，名單可以公開。", "translation": "One person agreed, so everyone must be comfortable and we can share the list.", "pinyin": "yǒu yī wèi tóng yì le, shuō míng dà jiā dōu néng jiē shòu, míng dān kě yǐ gōng kāi.", "zhuyin": "ㄧㄡˇ ㄧ ㄨㄟˋ ㄊㄨㄥˊ ㄧˋ ˙ㄌㄜ， ㄕㄨㄛ ㄇㄧㄥˊ ㄉㄚˋ ㄐㄧㄚ ㄉㄡ ㄋㄥˊ ㄐㄧㄝ ㄕㄡˋ， ㄇㄧㄥˊ ㄉㄢ ㄎㄜˇ ㄧˇ ㄍㄨㄥ ㄎㄞ。", "feedback": "One resident’s update says nothing about other households’ preferences."},
          {"simplified": "只更新这位居民的选择，确认允许哪位志愿者联系。其他住户的安排保持原样。", "traditional": "只更新這位居民的選擇，確認允許哪位志願者聯繫。其他住戶的安排保持原樣。", "translation": "Update that resident’s choice only and confirm which volunteer may contact them. Keep the arrangements for everyone else.", "pinyin": "zhǐ gēng xīn zhè wèi jū mín de xuǎn zé, què rèn yǔn xǔ nǎ wèi zhì yuàn zhě lián xì. qí tā zhù hù de ān pái bǎo chí yuán yàng.", "zhuyin": "ㄓˇ ㄍㄥ ㄒㄧㄣ ㄓㄜˋ ㄨㄟˋ ㄐㄩ ㄇㄧㄣˊ ˙ㄉㄜ ㄒㄩㄢˇ ㄗㄜˊ， ㄑㄩㄝˋ ㄖㄣˋ ㄩㄣˇ ㄒㄩˇ ㄋㄚˇ ㄨㄟˋ ㄓˋ ㄩㄢˋ ㄓㄜˇ ㄌㄧㄢˊ ㄒㄧˋ。 ㄑㄧˊ ㄊㄚ ㄓㄨˋ ㄏㄨˋ ˙ㄉㄜ ㄢ ㄆㄞˊ ㄅㄠˇ ㄔˊ ㄩㄢˊ ㄧㄤˋ。", "feedback": "The new preference changes one record and one contact arrangement."},
        ],
        answer: 1,
        repair: {"simplified": "其他十一户没有改变选择。你具体想改哪一条？", "traditional": "其他十一戶沒有改變選擇。你具體想改哪一條？", "translation": "The other eleven haven’t changed their choices. Which record exactly would you update?", "pinyin": "qí tā shí yī hù méi yǒu gǎi biàn xuǎn zé. nǐ jù tǐ xiǎng gǎi nǎ yī tiáo?", "zhuyin": "ㄑㄧˊ ㄊㄚ ㄕˊ ㄧ ㄏㄨˋ ㄇㄟˊ ㄧㄡˇ ㄍㄞˇ ㄅㄧㄢˋ ㄒㄩㄢˇ ㄗㄜˊ。 ㄋㄧˇ ㄐㄩˋ ㄊㄧˇ ㄒㄧㄤˇ ㄍㄞˇ ㄋㄚˇ ㄧ ㄊㄧㄠˊ？"},
      },
    ],
    closing: {"simplified": "明白了。我只在群里更新两点的值班人员，居民那边由你通知。", "traditional": "明白了。我只在群裡更新兩點的值班人員，居民那邊由你通知。", "translation": "Understood. I’ll update only the two o’clock volunteer in the group, and you’ll contact the resident.", "pinyin": "míng bái le. wǒ zhǐ zài qún lǐ gēng xīn liǎng diǎn de zhí bān rén yuán, jū mín nà biān yóu nǐ tōng zhī.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ ˙ㄌㄜ。 ㄨㄛˇ ㄓˇ ㄗㄞˋ ㄑㄩㄣˊ ㄌㄧˇ ㄍㄥ ㄒㄧㄣ ㄌㄧㄤˇ ㄉㄧㄢˇ ˙ㄉㄜ ㄓˊ ㄅㄢ ㄖㄣˊ ㄩㄢˊ， ㄐㄩ ㄇㄧㄣˊ ㄋㄚˋ ㄅㄧㄢ ㄧㄡˊ ㄋㄧˇ ㄊㄨㄥ ㄓ。"},
    takeaway: "Name the person, information and purpose when a preference changes. A group decision and individual consent answer different questions.",
    transfer: {
      prompt: "Two new volunteers need tomorrow’s delivery addresses, but both households chose coordinator-only contact. Explain who gets which information and how to report a delay.",
      sample: {"simplified": "请先由协调员确认住户愿意分享什么。志愿者如果会迟到，就通知协调员，由协调员联系住户。", "traditional": "請先由協調員確認住戶願意分享什麼。志願者如果會遲到，就通知協調員，由協調員聯繫住戶。", "translation": "Let the coordinator confirm what each household is comfortable sharing. If a volunteer may be late, they should tell the coordinator, who will contact the household.", "pinyin": "qǐng xiān yóu xié tiáo yuán què rèn zhù hù yuàn yì fēn xiǎng shén me. zhì yuàn zhě rú guǒ huì chí dào, jiù tōng zhī xié tiáo yuán, yóu xié tiáo yuán lián xì zhù hù.", "zhuyin": "ㄑㄧㄥˇ ㄒㄧㄢ ㄧㄡˊ ㄒㄧㄝˊ ㄊㄧㄠˊ ㄩㄢˊ ㄑㄩㄝˋ ㄖㄣˋ ㄓㄨˋ ㄏㄨˋ ㄩㄢˋ ㄧˋ ㄈㄣ ㄒㄧㄤˇ ㄕㄣˊ ˙ㄇㄜ。 ㄓˋ ㄩㄢˋ ㄓㄜˇ ㄖㄨˊ ㄍㄨㄛˇ ㄏㄨㄟˋ ㄔˊ ㄉㄠˋ， ㄐㄧㄡˋ ㄊㄨㄥ ㄓ ㄒㄧㄝˊ ㄊㄧㄠˊ ㄩㄢˊ， ㄧㄡˊ ㄒㄧㄝˊ ㄊㄧㄠˊ ㄩㄢˊ ㄌㄧㄢˊ ㄒㄧˋ ㄓㄨˋ ㄏㄨˋ。"},
    },
  },
  "hsk-8-media-critique": {
    brief: "A screenshot in your neighborhood group claims East Station is shutting down because of falling ridership. The operator’s full notice says only two entrances close for construction during a four-hour window. You moderate the group and need a clear correction commuters can act on.",
    role: "Neighborhood group moderator",
    objective: "Establish what the notice actually says, qualify the alleged cause, and post a practical correction.",
    reference: {"simplified": "周六18:00—22:00施工\n东站A、B口临时封闭；C口正常开放\n列车照常停靠｜周五12:00发布", "traditional": "週六18:00—22:00施工\n東站A、B口臨時封閉；C口正常開放\n列車照常停靠｜週五12:00發佈", "label": "Operator’s full notice", "translation": "Construction Saturday 18:00–22:00.\nEast Station entrances A and B temporarily closed; C remains open.\nTrains still stop. Posted Friday at noon."},
    turns: [
      {
        speaker: "Neighborhood chat co-moderator",
        line: {"simplified": "消息传得很快。东站到底是停运，还是只关几个口？", "traditional": "消息傳得很快。東站到底是停運，還是隻關幾個口？", "translation": "The post is spreading fast. Is East Station closed, or just a few entrances?", "pinyin": "xiāo xī chuán dé hěn kuài. dōng zhàn dào dǐ shì tíng yùn, hái shì zhǐ guān jǐ gè kǒu?", "zhuyin": "ㄒㄧㄠ ㄒㄧ ㄔㄨㄢˊ ㄉㄜˊ ㄏㄣˇ ㄎㄨㄞˋ。 ㄉㄨㄥ ㄓㄢˋ ㄉㄠˋ ㄉㄧˇ ㄕˋ ㄊㄧㄥˊ ㄩㄣˋ， ㄏㄞˊ ㄕˋ ㄓˇ ㄍㄨㄢ ㄐㄧˇ ㄍㄜˋ ㄎㄡˇ？"},
        choices: [
          {"simplified": "列车照常停靠。周六下午六点到十点只关A、B口，C口仍可用。", "traditional": "列車照常停靠。週六下午六點到十點只關A、B口，C口仍可用。", "translation": "Trains still stop. Only entrances A and B close Saturday from six to ten; C remains open.", "pinyin": "liè chē zhào cháng tíng kào. zhōu liù xià wǔ liù diǎn dào shí diǎn zhǐ guān A、B kǒu,C kǒu réng kě yòng.", "zhuyin": "ㄌㄧㄝˋ ㄔㄜ ㄓㄠˋ ㄔㄤˊ ㄊㄧㄥˊ ㄎㄠˋ。 ㄓㄡ ㄌㄧㄡˋ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄉㄠˋ ㄕˊ ㄉㄧㄢˇ ㄓˇ ㄍㄨㄢ A、B ㄎㄡˇ，C ㄎㄡˇ ㄖㄥˊ ㄎㄜˇ ㄩㄥˋ。", "feedback": "You preserve the service, place, and time details commuters need."},
          {"simplified": "既然两个口关了，就直接提醒大家东站今天不能坐车。", "traditional": "既然兩個口關了，就直接提醒大家東站今天不能坐車。", "translation": "Since two entrances are closed, tell people they can’t board at East Station today.", "pinyin": "jì rán liǎng gè kǒu guān le, jiù zhí jiē tí xǐng dà jiā dōng zhàn jīn tiān bù néng zuò chē.", "zhuyin": "ㄐㄧˋ ㄖㄢˊ ㄌㄧㄤˇ ㄍㄜˋ ㄎㄡˇ ㄍㄨㄢ ˙ㄌㄜ， ㄐㄧㄡˋ ㄓˊ ㄐㄧㄝ ㄊㄧˊ ㄒㄧㄥˇ ㄉㄚˋ ㄐㄧㄚ ㄉㄨㄥ ㄓㄢˋ ㄐㄧㄣ ㄊㄧㄢ ㄅㄨˋ ㄋㄥˊ ㄗㄨㄛˋ ㄔㄜ。", "feedback": "An entrance closure doesn’t close the station, and the notice says Saturday evening."},
        ],
        answer: 0,
        repair: {"simplified": "公告最后一句说列车照常停靠。具体关的是哪几个入口？", "traditional": "公告最後一句說列車照常停靠。具體關的是哪幾個入口？", "translation": "The last line says trains will still stop. Which entrances are actually closed?", "pinyin": "gōng gào zuì hòu yī jù shuō liè chē zhào cháng tíng kào. jù tǐ guān de shì nǎ jǐ gè rù kǒu?", "zhuyin": "ㄍㄨㄥ ㄍㄠˋ ㄗㄨㄟˋ ㄏㄡˋ ㄧ ㄐㄩˋ ㄕㄨㄛ ㄌㄧㄝˋ ㄔㄜ ㄓㄠˋ ㄔㄤˊ ㄊㄧㄥˊ ㄎㄠˋ。 ㄐㄩˋ ㄊㄧˇ ㄍㄨㄢ ˙ㄉㄜ ㄕˋ ㄋㄚˇ ㄐㄧˇ ㄍㄜˋ ㄖㄨˋ ㄎㄡˇ？"},
      },
      {
        speaker: "Neighborhood chat co-moderator",
        line: {"simplified": "截图还说是因为客流减少。要把这条原因也写上吗？", "traditional": "截圖還說是因為客流減少。要把這條原因也寫上嗎？", "translation": "The screenshot also says this is due to falling ridership. Should we include that cause?", "pinyin": "jié tú hái shuō shì yīn wèi kè liú jiǎn shǎo. yào bǎ zhè tiáo yuán yīn yě xiě shàng ma?", "zhuyin": "ㄐㄧㄝˊ ㄊㄨˊ ㄏㄞˊ ㄕㄨㄛ ㄕˋ ㄧㄣ ㄨㄟˋ ㄎㄜˋ ㄌㄧㄡˊ ㄐㄧㄢˇ ㄕㄠˇ。 ㄧㄠˋ ㄅㄚˇ ㄓㄜˋ ㄊㄧㄠˊ ㄩㄢˊ ㄧㄣ ㄧㄝˇ ㄒㄧㄝˇ ㄕㄤˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以。客流和施工都在讨论，说明一定有关系。", "traditional": "可以。客流和施工都在討論，說明一定有關係。", "translation": "Yes. Both ridership and construction are being discussed, so one must be connected to the other.", "pinyin": "kě yǐ. kè liú hé shī gōng dōu zài tǎo lùn, shuō míng yí dìng yǒu guān xì.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄎㄜˋ ㄌㄧㄡˊ ㄏㄜˊ ㄕ ㄍㄨㄥ ㄉㄡ ㄗㄞˋ ㄊㄠˇ ㄌㄨㄣˋ， ㄕㄨㄛ ㄇㄧㄥˊ ㄧˊ ㄉㄧㄥˋ ㄧㄡˇ ㄍㄨㄢ ㄒㄧˋ。", "feedback": "Discussion of both topics doesn’t establish a causal link."},
          {"simplified": "公告只提到施工，尚不足以支持客流减少的说法。我们可以按公告写‘因施工’。", "traditional": "公告只提到施工，尚不足以支持客流減少的說法。我們可以按公告寫‘因施工’。", "translation": "The notice only mentions construction and doesn’t support the ridership claim. We can say ‘due to construction’ as the notice does.", "pinyin": "gōng gào zhǐ tí dào shī gōng, shàng bù zú yǐ zhī chí kè liú jiǎn shǎo de shuō fǎ. wǒ men kě yǐ àn gōng gào xiě ‘ yīn shī gōng ’。", "zhuyin": "ㄍㄨㄥ ㄍㄠˋ ㄓˇ ㄊㄧˊ ㄉㄠˋ ㄕ ㄍㄨㄥ， ㄕㄤˋ ㄅㄨˋ ㄗㄨˊ ㄧˇ ㄓ ㄔˊ ㄎㄜˋ ㄌㄧㄡˊ ㄐㄧㄢˇ ㄕㄠˇ ˙ㄉㄜ ㄕㄨㄛ ㄈㄚˇ。 ㄨㄛˇ ˙ㄇㄣ ㄎㄜˇ ㄧˇ ㄢˋ ㄍㄨㄥ ㄍㄠˋ ㄒㄧㄝˇ ‘ ㄧㄣ ㄕ ㄍㄨㄥ ’。", "feedback": "You stick to the published explanation and flag the stronger claim as unconfirmed."},
        ],
        answer: 1,
        repair: {"simplified": "你看到运营方哪一句确认了客流减少是原因？", "traditional": "你看到運營方哪一句確認了客流減少是原因？", "translation": "Which line from the operator confirms lower ridership as the cause?", "pinyin": "nǐ kàn dào yùn yíng fāng nǎ yī jù què rèn le kè liú jiǎn shǎo shì yuán yīn?", "zhuyin": "ㄋㄧˇ ㄎㄢˋ ㄉㄠˋ ㄩㄣˋ ㄧㄥˊ ㄈㄤ ㄋㄚˇ ㄧ ㄐㄩˋ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄌㄜ ㄎㄜˋ ㄌㄧㄡˊ ㄐㄧㄢˇ ㄕㄠˇ ㄕˋ ㄩㄢˊ ㄧㄣ？"},
      },
      {
        speaker: "Neighborhood chat co-moderator",
        line: {"simplified": "我准备置顶一条更正。除了说明没有停运，还要留下什么？", "traditional": "我準備置頂一條更正。除了說明沒有停運，還要留下什麼？", "translation": "I’ll pin a correction. What should we include beyond saying service hasn’t stopped?", "pinyin": "wǒ zhǔn bèi zhì dǐng yī tiáo gēng zhèng. chú le shuō míng méi yǒu tíng yùn, hái yào liú xià shén me?", "zhuyin": "ㄨㄛˇ ㄓㄨㄣˇ ㄅㄟˋ ㄓˋ ㄉㄧㄥˇ ㄧ ㄊㄧㄠˊ ㄍㄥ ㄓㄥˋ。 ㄔㄨˊ ˙ㄌㄜ ㄕㄨㄛ ㄇㄧㄥˊ ㄇㄟˊ ㄧㄡˇ ㄊㄧㄥˊ ㄩㄣˋ， ㄏㄞˊ ㄧㄠˋ ㄌㄧㄡˊ ㄒㄧㄚˋ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "附上周五中午发布的完整公告，写清关闭时段和可用的C口。后续有变动就更新置顶消息。", "traditional": "附上週五中午發佈的完整公告，寫清關閉時段和可用的C口。後續有變動就更新置頂消息。", "translation": "Attach the full notice posted Friday at noon, list the closure hours and entrance C, and update the pinned post if anything changes.", "pinyin": "fù shàng zhōu wǔ zhōng wǔ fā bù de wán zhěng gōng gào, xiě qīng guān bì shí duàn hé kě yòng de C kǒu. hòu xù yǒu biàn dòng jiù gēng xīn zhì dǐng xiāo xī.", "zhuyin": "ㄈㄨˋ ㄕㄤˋ ㄓㄡ ㄨˇ ㄓㄨㄥ ㄨˇ ㄈㄚ ㄅㄨˋ ˙ㄉㄜ ㄨㄢˊ ㄓㄥˇ ㄍㄨㄥ ㄍㄠˋ， ㄒㄧㄝˇ ㄑㄧㄥ ㄍㄨㄢ ㄅㄧˋ ㄕˊ ㄉㄨㄢˋ ㄏㄜˊ ㄎㄜˇ ㄩㄥˋ ˙ㄉㄜ C ㄎㄡˇ。 ㄏㄡˋ ㄒㄩˋ ㄧㄡˇ ㄅㄧㄢˋ ㄉㄨㄥˋ ㄐㄧㄡˋ ㄍㄥ ㄒㄧㄣ ㄓˋ ㄉㄧㄥˇ ㄒㄧㄠ ㄒㄧ。", "feedback": "Readers can verify the scope and know how to enter, even if they never saw the original rumor."},
          {"simplified": "只写‘假的’，就不用附原公告了。", "traditional": "只寫‘假的’，就不用附原公告了。", "translation": "Just write ‘fake,’ with no need to attach the original notice.", "pinyin": "zhǐ xiě ‘ jiǎ de ’， jiù bù yòng fù yuán gōng gào le.", "zhuyin": "ㄓˇ ㄒㄧㄝˇ ‘ ㄐㄧㄚˇ ˙ㄉㄜ ’， ㄐㄧㄡˋ ㄅㄨˋ ㄩㄥˋ ㄈㄨˋ ㄩㄢˊ ㄍㄨㄥ ㄍㄠˋ ˙ㄌㄜ。", "feedback": "A label alone leaves commuters without a route or a timestamp."},
        ],
        answer: 0,
        repair: {"simplified": "有人今晚就要坐车。看了‘假的’，他知道应该走哪个入口吗？", "traditional": "有人今晚就要坐車。看了‘假的’，他知道應該走哪個入口嗎？", "translation": "Someone needs to ride tonight. Does ‘fake’ tell them which entrance to use?", "pinyin": "yǒu rén jīn wǎn jiù yào zuò chē. kàn le ‘ jiǎ de ’， tā zhī dào yīng gāi zǒu nǎ ge rù kǒu ma?", "zhuyin": "ㄧㄡˇ ㄖㄣˊ ㄐㄧㄣ ㄨㄢˇ ㄐㄧㄡˋ ㄧㄠˋ ㄗㄨㄛˋ ㄔㄜ。 ㄎㄢˋ ˙ㄌㄜ ‘ ㄐㄧㄚˇ ˙ㄉㄜ ’， ㄊㄚ ㄓ ㄉㄠˋ ㄧㄥ ㄍㄞ ㄗㄡˇ ㄋㄚˇ ˙ㄍㄜ ㄖㄨˋ ㄎㄡˇ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "收到，我会把公告、时间和C口写在一条置顶消息里。", "traditional": "收到，我會把公告、時間和C口寫在一條置頂消息裡。", "translation": "Got it. I’ll put the notice, the hours and entrance C together in one pinned post.", "pinyin": "shōu dào, wǒ huì bǎ gōng gào, shí jiān hé C kǒu xiě zài yī tiáo zhì dǐng xiāo xī lǐ.", "zhuyin": "ㄕㄡ ㄉㄠˋ， ㄨㄛˇ ㄏㄨㄟˋ ㄅㄚˇ ㄍㄨㄥ ㄍㄠˋ、 ㄕˊ ㄐㄧㄢ ㄏㄜˊ C ㄎㄡˇ ㄒㄧㄝˇ ㄗㄞˋ ㄧ ㄊㄧㄠˊ ㄓˋ ㄉㄧㄥˇ ㄒㄧㄠ ㄒㄧ ㄌㄧˇ。"},
    takeaway: "A useful correction identifies exactly what changed and what stayed open. Give readers a timestamp and somewhere to verify it.",
    transfer: {
      prompt: "An article claims a station is closed all weekend. The official notice says only Exit D is closed Sunday 9–11 a.m. Draft the two-sentence group correction.",
      sample: {"simplified": "根据运营方公告，周日上午九点到十一点仅D口关闭，车站照常开放。请出行前查看原公告，确认可用入口。", "traditional": "根據運營方公告，週日上午九點到十一點僅D口關閉，車站照常開放。請出行前查看原公告，確認可用入口。", "translation": "According to the operator, only Exit D closes Sunday from nine to eleven. The station stays open; check the notice before traveling for the available entrances.", "pinyin": "gēn jù yùn yíng fāng gōng gào, zhōu rì shàng wǔ jiǔ diǎn dào shí yì diǎn jǐn D kǒu guān bì, chē zhàn zhào cháng kāi fàng. qǐng chū xíng qián chá kàn yuán gōng gào, què rèn kě yòng rù kǒu.", "zhuyin": "ㄍㄣ ㄐㄩˋ ㄩㄣˋ ㄧㄥˊ ㄈㄤ ㄍㄨㄥ ㄍㄠˋ， ㄓㄡ ㄖˋ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄉㄠˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄐㄧㄣˇ D ㄎㄡˇ ㄍㄨㄢ ㄅㄧˋ， ㄔㄜ ㄓㄢˋ ㄓㄠˋ ㄔㄤˊ ㄎㄞ ㄈㄤˋ。 ㄑㄧㄥˇ ㄔㄨ ㄒㄧㄥˊ ㄑㄧㄢˊ ㄔㄚˊ ㄎㄢˋ ㄩㄢˊ ㄍㄨㄥ ㄍㄠˋ， ㄑㄩㄝˋ ㄖㄣˋ ㄎㄜˇ ㄩㄥˋ ㄖㄨˋ ㄎㄡˇ。"},
    },
  },
  "hsk-8-accessible-itinerary": {
    brief: "You are helping a colleague reach an exhibition hall for a 10 a.m. registration cutoff. They need a step-free route and the usual metro transfer lift is out. You can reserve a shuttle space before 9 a.m. or book an accessible car that departs at 9:05.",
    role: "Travel coordinator",
    objective: "Confirm a step-free route with enough time to register and agree on when to switch to the backup.",
    reference: {"simplified": "东侧换乘电梯停用｜西门通道无台阶\n接驳车：西门9:20 → 展馆北门9:45；9:00前确认位置\n北门至登记处：6分钟，无台阶\n备用无障碍车：9:05出发，预计9:35到北门", "traditional": "東側換乘電梯停用｜西門通道無臺階\n接駁車：西門9:20 → 展館北門9:45；9:00前確認位置\n北門至登記處：6分鐘，無臺階\n備用無障礙車：9:05出發，預計9:35到北門", "label": "Station and venue notes", "translation": "East transfer lift closed. West entrance is step-free.\nShuttle: West Entrance 9:20 → venue North Entrance 9:45. Confirm space before 9:00.\nNorth Entrance to registration: six minutes, step-free.\nBackup accessible car: leaves 9:05, expected at North Entrance 9:35."},
    turns: [
      {
        speaker: "Travel desk",
        line: {"simplified": "最快的线路是东侧换乘。你们能走那里的楼梯吗？", "traditional": "最快的線路是東側換乘。你們能走那裡的樓梯嗎？", "translation": "The fastest route uses the east transfer. Can your group use those stairs?", "pinyin": "zuì kuài de xiàn lù shì dōng cè huàn chéng. nǐ men néng zǒu nà lǐ de lóu tī ma?", "zhuyin": "ㄗㄨㄟˋ ㄎㄨㄞˋ ˙ㄉㄜ ㄒㄧㄢˋ ㄌㄨˋ ㄕˋ ㄉㄨㄥ ㄘㄜˋ ㄏㄨㄢˋ ㄔㄥˊ。 ㄋㄧˇ ˙ㄇㄣ ㄋㄥˊ ㄗㄡˇ ㄋㄚˋ ㄌㄧˇ ˙ㄉㄜ ㄌㄡˊ ㄊㄧ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "路线最快就走东侧，到楼梯前再决定。", "traditional": "路線最快就走東側，到樓梯前再決定。", "translation": "Let’s use the fastest route and decide what to do once we get to the stairs.", "pinyin": "lù xiàn zuì kuài jiù zǒu dōng cè, dào lóu tī qián zài jué dìng.", "zhuyin": "ㄌㄨˋ ㄒㄧㄢˋ ㄗㄨㄟˋ ㄎㄨㄞˋ ㄐㄧㄡˋ ㄗㄡˇ ㄉㄨㄥ ㄘㄜˋ， ㄉㄠˋ ㄌㄡˊ ㄊㄧ ㄑㄧㄢˊ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ。", "feedback": "That risks a stranded transfer and wastes the time needed to use the fallback."},
          {"simplified": "我们需要全程无台阶。东侧电梯停用，请确认能不能沿西门的平层通道上接驳车。", "traditional": "我們需要全程無臺階。東側電梯停用，請確認能不能沿西門的平層通道上接駁車。", "translation": "We need step-free access throughout. Since the east lift is out, could you confirm the west level passage reaches the shuttle boarding point?", "pinyin": "wǒ men xū yào quán chéng wú tái jiē. dōng cè diàn tī tíng yòng, qǐng què rèn néng bù néng yán xī mén de píng céng tōng dào shàng jiē bó chē.", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄒㄩ ㄧㄠˋ ㄑㄩㄢˊ ㄔㄥˊ ㄨˊ ㄊㄞˊ ㄐㄧㄝ。 ㄉㄨㄥ ㄘㄜˋ ㄉㄧㄢˋ ㄊㄧ ㄊㄧㄥˊ ㄩㄥˋ， ㄑㄧㄥˇ ㄑㄩㄝˋ ㄖㄣˋ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄧㄢˊ ㄒㄧ ㄇㄣˊ ˙ㄉㄜ ㄆㄧㄥˊ ㄘㄥˊ ㄊㄨㄥ ㄉㄠˋ ㄕㄤˋ ㄐㄧㄝ ㄅㄛˊ ㄔㄜ。", "feedback": "You state the actual access need and check the full transfer to the vehicle."},
        ],
        answer: 1,
        repair: {"simplified": "同行的人不能走台阶。哪个入口能直接到接驳车上车点？", "traditional": "同行的人不能走臺階。哪個入口能直接到接駁車上車點？", "translation": "Your companion can’t use stairs. Which entrance gets them directly to the shuttle boarding point?", "pinyin": "tóng háng de rén bù néng zǒu tái jiē. nǎ ge rù kǒu néng zhí jiē dào jiē bó chē shàng chē diǎn?", "zhuyin": "ㄊㄨㄥˊ ㄏㄤˊ ˙ㄉㄜ ㄖㄣˊ ㄅㄨˋ ㄋㄥˊ ㄗㄡˇ ㄊㄞˊ ㄐㄧㄝ。 ㄋㄚˇ ˙ㄍㄜ ㄖㄨˋ ㄎㄡˇ ㄋㄥˊ ㄓˊ ㄐㄧㄝ ㄉㄠˋ ㄐㄧㄝ ㄅㄛˊ ㄔㄜ ㄕㄤˋ ㄔㄜ ㄉㄧㄢˇ？"},
      },
      {
        speaker: "Travel desk",
        line: {"simplified": "西门到接驳车没有台阶。九点二十出发，九点四十五到北门。来得及登记吗？", "traditional": "西門到接駁車沒有臺階。九點二十出發，九點四十五到北門。來得及登記嗎？", "translation": "The route to the shuttle from the west entrance is step-free. It leaves at 9:20 and gets to the venue north entrance at 9:45. Can you register in time?", "pinyin": "xī mén dào jiē bó chē méi yǒu tái jiē. jiǔ diǎn èr shí chū fā, jiǔ diǎn sì shí wǔ dào běi mén. lái de jí dēng jì ma?", "zhuyin": "ㄒㄧ ㄇㄣˊ ㄉㄠˋ ㄐㄧㄝ ㄅㄛˊ ㄔㄜ ㄇㄟˊ ㄧㄡˇ ㄊㄞˊ ㄐㄧㄝ。 ㄐㄧㄡˇ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄔㄨ ㄈㄚ， ㄐㄧㄡˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄨˇ ㄉㄠˋ ㄅㄟˇ ㄇㄣˊ。 ㄌㄞˊ ˙ㄉㄜ ㄐㄧˊ ㄉㄥ ㄐㄧˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "北门到登记处还要六分钟，预计九点五十一到。十点截止，应当来得及。", "traditional": "北門到登記處還要六分鐘，預計九點五十一到。十點截止，應當來得及。", "translation": "It’s another six minutes from north entrance to registration, so we expect to arrive at 9:51. That should work for a ten o’clock cutoff.", "pinyin": "běi mén dào dēng jì chù hái yào liù fēn zhōng, yù jì jiǔ diǎn wǔ shí yī dào. shí diǎn jié zhǐ, yīng dāng lái de jí.", "zhuyin": "ㄅㄟˇ ㄇㄣˊ ㄉㄠˋ ㄉㄥ ㄐㄧˋ ㄔㄨˋ ㄏㄞˊ ㄧㄠˋ ㄌㄧㄡˋ ㄈㄣ ㄓㄨㄥ， ㄩˋ ㄐㄧˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄨˇ ㄕˊ ㄧ ㄉㄠˋ。 ㄕˊ ㄉㄧㄢˇ ㄐㄧㄝˊ ㄓˇ， ㄧㄥ ㄉㄤ ㄌㄞˊ ˙ㄉㄜ ㄐㄧˊ。", "feedback": "You count travel beyond the drop-off and keep a nine-minute buffer."},
          {"simplified": "九点四十五到北门就等于办好登记，肯定没问题。", "traditional": "九點四十五到北門就等於辦好登記，肯定沒問題。", "translation": "Arriving at the north entrance at 9:45 is the same as checking in, so it’s certain.", "pinyin": "jiǔ diǎn sì shí wǔ dào běi mén jiù děng yú bàn hǎo dēng jì, kěn dìng méi wèn tí.", "zhuyin": "ㄐㄧㄡˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄨˇ ㄉㄠˋ ㄅㄟˇ ㄇㄣˊ ㄐㄧㄡˋ ㄉㄥˇ ㄩˊ ㄅㄢˋ ㄏㄠˇ ㄉㄥ ㄐㄧˋ， ㄎㄣˇ ㄉㄧㄥˋ ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ。", "feedback": "Arrival at the entrance is distinct from reaching the registration desk."},
        ],
        answer: 0,
        repair: {"simplified": "下车后还要走几分钟？十点截止的是到门口，还是办登记？", "traditional": "下車後還要走幾分鐘？十點截止的是到門口，還是辦登記？", "translation": "How long is the walk from drop-off? Is ten the deadline to reach the entrance or to check in?", "pinyin": "xià chē hòu hái yào zǒu jǐ fēn zhōng? shí diǎn jié zhǐ de shì dào mén kǒu, hái shì bàn dēng jì?", "zhuyin": "ㄒㄧㄚˋ ㄔㄜ ㄏㄡˋ ㄏㄞˊ ㄧㄠˋ ㄗㄡˇ ㄐㄧˇ ㄈㄣ ㄓㄨㄥ？ ㄕˊ ㄉㄧㄢˇ ㄐㄧㄝˊ ㄓˇ ˙ㄉㄜ ㄕˋ ㄉㄠˋ ㄇㄣˊ ㄎㄡˇ， ㄏㄞˊ ㄕˋ ㄅㄢˋ ㄉㄥ ㄐㄧˋ？"},
      },
      {
        speaker: "Travel desk",
        line: {"simplified": "接驳车的位置还没确认。要不要等到发车前再问？", "traditional": "接駁車的位置還沒確認。要不要等到發車前再問？", "translation": "The accessible shuttle space is still unconfirmed. Should we ask again just before departure?", "pinyin": "jiē bó chē de wèi zhì hái méi què rèn. yào bù yào děng dào fā chē qián zài wèn?", "zhuyin": "ㄐㄧㄝ ㄅㄛˊ ㄔㄜ ˙ㄉㄜ ㄨㄟˋ ㄓˋ ㄏㄞˊ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ。 ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄉㄥˇ ㄉㄠˋ ㄈㄚ ㄔㄜ ㄑㄧㄢˊ ㄗㄞˋ ㄨㄣˋ？"},
        choices: [
          {"simplified": "等九点二十再决定，到时候可以赶九点零五分的备用车。", "traditional": "等九點二十再決定，到時候可以趕九點零五分的備用車。", "translation": "Decide at 9:20; then we can catch the 9:05 backup.", "pinyin": "děng jiǔ diǎn èr shí zài jué dìng, dào shí hòu kě yǐ gǎn jiǔ diǎn líng wǔ fēn de bèi yòng chē.", "zhuyin": "ㄉㄥˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ， ㄉㄠˋ ㄕˊ ㄏㄡˋ ㄎㄜˇ ㄧˇ ㄍㄢˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄨˇ ㄈㄣ ˙ㄉㄜ ㄅㄟˋ ㄩㄥˋ ㄔㄜ。", "feedback": "The backup has already departed by 9:20. Make the decision before its departure."},
          {"simplified": "如果九点前没确认，则改订九点零五分的无障碍车，同样在展馆北门下车。", "traditional": "如果九點前沒確認，則改訂九點零五分的無障礙車，同樣在展館北門下車。", "translation": "If it isn’t confirmed by nine, switch to the 9:05 accessible car and still get off at the venue north entrance.", "pinyin": "rú guǒ jiǔ diǎn qián méi què rèn, zé gǎi dìng jiǔ diǎn líng wǔ fēn de wú zhàng ài chē, tóng yàng zài zhǎn guǎn běi mén xià chē.", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ， ㄗㄜˊ ㄍㄞˇ ㄉㄧㄥˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄨˇ ㄈㄣ ˙ㄉㄜ ㄨˊ ㄓㄤˋ ㄞˋ ㄔㄜ， ㄊㄨㄥˊ ㄧㄤˋ ㄗㄞˋ ㄓㄢˇ ㄍㄨㄢˇ ㄅㄟˇ ㄇㄣˊ ㄒㄧㄚˋ ㄔㄜ。", "feedback": "The cutoff lets you make the backup departure and keeps the same step-free venue access."},
        ],
        answer: 1,
        repair: {"simplified": "备用车九点零五分就走。最迟什么时候需要做决定？", "traditional": "備用車九點零五分就走。最遲什麼時候需要做決定？", "translation": "The backup leaves at 9:05. What’s the latest time you can decide?", "pinyin": "bèi yòng chē jiǔ diǎn líng wǔ fēn jiù zǒu. zuì chí shén me shí hòu xū yào zuò jué dìng?", "zhuyin": "ㄅㄟˋ ㄩㄥˋ ㄔㄜ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄨˇ ㄈㄣ ㄐㄧㄡˋ ㄗㄡˇ。 ㄗㄨㄟˋ ㄔˊ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄒㄩ ㄧㄠˋ ㄗㄨㄛˋ ㄐㄩㄝˊ ㄉㄧㄥˋ？"},
      },
    ],
    closing: {"simplified": "好，我九点前答复接驳车的位置；没有确认就按备用车安排，北门下车。", "traditional": "好，我九點前答覆接駁車的位置；沒有確認就按備用車安排，北門下車。", "translation": "I’ll confirm the shuttle space by nine. Otherwise we’ll arrange the backup car and use north drop-off.", "pinyin": "hǎo, wǒ jiǔ diǎn qián dá fù jiē bó chē de wèi zhì; méi yǒu què rèn jiù àn bèi yòng chē ān pái, běi mén xià chē.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄉㄚˊ ㄈㄨˋ ㄐㄧㄝ ㄅㄛˊ ㄔㄜ ˙ㄉㄜ ㄨㄟˋ ㄓˋ； ㄇㄟˊ ㄧㄡˇ ㄑㄩㄝˋ ㄖㄣˋ ㄐㄧㄡˋ ㄢˋ ㄅㄟˋ ㄩㄥˋ ㄔㄜ ㄢ ㄆㄞˊ， ㄅㄟˇ ㄇㄣˊ ㄒㄧㄚˋ ㄔㄜ。"},
    takeaway: "Ask separately about the station transfer, boarding, and the last stretch after drop-off. Set a fallback trigger while the alternate ride is still available.",
    transfer: {
      prompt: "Your venue check-in closes at 11. A shuttle reaches West Entrance at 10:46; its step-free walk takes 18 minutes. A car can reach North Entrance at 10:40 with six minutes on foot. Explain your selection.",
      sample: {"simplified": "接驳车到西门后还要走十八分钟，十一点零四分才能到。我们改坐无障碍车，在北门下车，预计十点四十六分到登记处。", "traditional": "接駁車到西門後還要走十八分鐘，十一點零四分才能到。我們改坐無障礙車，在北門下車，預計十點四十六分到登記處。", "translation": "With an 18-minute walk, the shuttle reaches registration at 11:04. We’ll take the accessible car to North Entrance and expect to reach registration by 10:46.", "pinyin": "jiē bó chē dào xī mén hòu hái yào zǒu shí bā fēn zhōng, shí yì diǎn líng sì fēn cái néng dào. wǒ men gǎi zuò wú zhàng ài chē, zài běi mén xià chē, yù jì shí diǎn sì shí liù fēn dào dēng jì chù.", "zhuyin": "ㄐㄧㄝ ㄅㄛˊ ㄔㄜ ㄉㄠˋ ㄒㄧ ㄇㄣˊ ㄏㄡˋ ㄏㄞˊ ㄧㄠˋ ㄗㄡˇ ㄕˊ ㄅㄚ ㄈㄣ ㄓㄨㄥ， ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄙˋ ㄈㄣ ㄘㄞˊ ㄋㄥˊ ㄉㄠˋ。 ㄨㄛˇ ˙ㄇㄣ ㄍㄞˇ ㄗㄨㄛˋ ㄨˊ ㄓㄤˋ ㄞˋ ㄔㄜ， ㄗㄞˋ ㄅㄟˇ ㄇㄣˊ ㄒㄧㄚˋ ㄔㄜ， ㄩˋ ㄐㄧˋ ㄕˊ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄌㄧㄡˋ ㄈㄣ ㄉㄠˋ ㄉㄥ ㄐㄧˋ ㄔㄨˋ。"},
    },
  },
  "hsk-8-payment-milestones": {
    brief: "A supplier needs cash to buy material for an ¥80,000 order. Their draft requests 50% on signing. You can approve at most 30% upfront. Samples need written approval, and the two equal batches will be accepted separately.",
    role: "Purchasing manager on a supplier call",
    objective: "Agree on a workable 30/20/25/25 schedule, define what triggers each payment, and document how a delayed batch is handled.",
    reference: {"simplified": "订单总额：80000元｜两批各占一半\n供方要求签单先付50%｜采购上限：30%\n待定：样品批准款、首批验收款、第二批尾款", "traditional": "訂單總額：80000元｜兩批各佔一半\n供方要求籤單先付50%｜採購上限：30%\n待定：樣品批准款、首批驗收款、第二批尾款", "label": "Draft commercial terms", "translation": "Order ¥80,000, two equal batches.\nSupplier asks for 50% on signing. Purchasing limit is 30%.\nSample approval payment and balances for each batch are undecided."},
    turns: [
      {
        speaker: "Supplier account manager",
        line: {"simplified": "要先买材料，签单能不能付四万元？", "traditional": "要先買材料，簽單能不能付四萬元？", "translation": "We need to buy material first. Can you pay ¥40,000 on signing?", "pinyin": "yào xiān mǎi cái liào, qiān dān néng bù néng fù sì wàn yuán?", "zhuyin": "ㄧㄠˋ ㄒㄧㄢ ㄇㄞˇ ㄘㄞˊ ㄌㄧㄠˋ， ㄑㄧㄢ ㄉㄢ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄈㄨˋ ㄙˋ ㄨㄢˋ ㄩㄢˊ？"},
        choices: [
          {"simplified": "签单最多先付两万四千元。样品经书面批准后再付一万六千元，届时累计四万元。", "traditional": "簽單最多先付兩萬四千元。樣品經書面批准後再付一萬六千元，屆時累計四萬元。", "translation": "On signing we can pay at most ¥24,000. Once the sample is approved in writing, we can pay ¥16,000 more, bringing the total to ¥40,000.", "pinyin": "qiān dān zuì duō xiān fù liǎng wàn sì qiān yuán. yàng pǐn jīng shū miàn pī zhǔn hòu zài fù yī wàn liù qiān yuán, jiè shí lěi jì sì wàn yuán.", "zhuyin": "ㄑㄧㄢ ㄉㄢ ㄗㄨㄟˋ ㄉㄨㄛ ㄒㄧㄢ ㄈㄨˋ ㄌㄧㄤˇ ㄨㄢˋ ㄙˋ ㄑㄧㄢ ㄩㄢˊ。 ㄧㄤˋ ㄆㄧㄣˇ ㄐㄧㄥ ㄕㄨ ㄇㄧㄢˋ ㄆㄧ ㄓㄨㄣˇ ㄏㄡˋ ㄗㄞˋ ㄈㄨˋ ㄧ ㄨㄢˋ ㄌㄧㄡˋ ㄑㄧㄢ ㄩㄢˊ， ㄐㄧㄝˋ ㄕˊ ㄌㄟˇ ㄐㄧˋ ㄙˋ ㄨㄢˋ ㄩㄢˊ。", "feedback": "You respect the advance limit and give the supplier a documented path to half the order value."},
          {"simplified": "可以先付四万元，月底再补批。", "traditional": "可以先付四萬元，月底再補批。", "translation": "We can pay ¥40,000 up front and get approval at the end of the month.", "pinyin": "kě yǐ xiān fù sì wàn yuán, yuè dǐ zài bǔ pī.", "zhuyin": "ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄈㄨˋ ㄙˋ ㄨㄢˋ ㄩㄢˊ， ㄩㄝˋ ㄉㄧˇ ㄗㄞˋ ㄅㄨˇ ㄆㄧ。", "feedback": "That exceeds your signing limit and assumes approval after payment."},
        ],
        answer: 0,
        repair: {"simplified": "你们的预付款上限不是三成吗？另外两成可以到哪个节点再付？", "traditional": "你們的預付款上限不是三成嗎？另外兩成可以到哪個節點再付？", "translation": "Isn’t the advance capped at 30%? At what milestone could you pay the next 20%?", "pinyin": "nǐ men de yù fù kuǎn shàng xiàn bú shì sān chéng ma? lìng wài liǎng chéng kě yǐ dào nǎ ge jié diǎn zài fù?", "zhuyin": "ㄋㄧˇ ˙ㄇㄣ ˙ㄉㄜ ㄩˋ ㄈㄨˋ ㄎㄨㄢˇ ㄕㄤˋ ㄒㄧㄢˋ ㄅㄨˊ ㄕˋ ㄙㄢ ㄔㄥˊ ˙ㄇㄚ？ ㄌㄧㄥˋ ㄨㄞˋ ㄌㄧㄤˇ ㄔㄥˊ ㄎㄜˇ ㄧˇ ㄉㄠˋ ㄋㄚˇ ˙ㄍㄜ ㄐㄧㄝˊ ㄉㄧㄢˇ ㄗㄞˋ ㄈㄨˋ？"},
      },
      {
        speaker: "Supplier account manager",
        line: {"simplified": "两批货的款项，可以在每批出库时分别付吗？", "traditional": "兩批貨的款項，可以在每批出庫時分別付嗎？", "translation": "Can you pay for each batch as it leaves our warehouse?", "pinyin": "liǎng pī huò de kuǎn xiàng, kě yǐ zài měi pī chū kù shí fēn bié fù ma?", "zhuyin": "ㄌㄧㄤˇ ㄆㄧ ㄏㄨㄛˋ ˙ㄉㄜ ㄎㄨㄢˇ ㄒㄧㄤˋ， ㄎㄜˇ ㄧˇ ㄗㄞˋ ㄇㄟˇ ㄆㄧ ㄔㄨ ㄎㄨˋ ㄕˊ ㄈㄣ ㄅㄧㄝˊ ㄈㄨˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以，每批出库就付清对应尾款。", "traditional": "可以，每批出庫就付清對應尾款。", "translation": "Sure, we’ll pay the balance for each batch on dispatch.", "pinyin": "kě yǐ, měi pī chū kù jiù fù qīng duì yìng wěi kuǎn.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄇㄟˇ ㄆㄧ ㄔㄨ ㄎㄨˋ ㄐㄧㄡˋ ㄈㄨˋ ㄑㄧㄥ ㄉㄨㄟˋ ㄧㄥˋ ㄨㄟˇ ㄎㄨㄢˇ。", "feedback": "That triggers payment before the receiving team can verify the batch."},
          {"simplified": "每批验收合格后各付两万元，收到对应验收单后十个工作日内付款。", "traditional": "每批驗收合格後各付兩萬元，收到對應驗收單後十個工作日內付款。", "translation": "Pay ¥20,000 after each batch passes inspection, within ten business days of its acceptance record.", "pinyin": "měi pī yàn shōu hé gé hòu gè fù liǎng wàn yuán, shōu dào duì yìng yàn shōu dān hòu shí gè gōng zuò rì nèi fù kuǎn.", "zhuyin": "ㄇㄟˇ ㄆㄧ ㄧㄢˋ ㄕㄡ ㄏㄜˊ ㄍㄜˊ ㄏㄡˋ ㄍㄜˋ ㄈㄨˋ ㄌㄧㄤˇ ㄨㄢˋ ㄩㄢˊ， ㄕㄡ ㄉㄠˋ ㄉㄨㄟˋ ㄧㄥˋ ㄧㄢˋ ㄕㄡ ㄉㄢ ㄏㄡˋ ㄕˊ ㄍㄜˋ ㄍㄨㄥ ㄗㄨㄛˋ ㄖˋ ㄋㄟˋ ㄈㄨˋ ㄎㄨㄢˇ。", "feedback": "You quantify both installments and distinguish dispatch from acceptance."},
        ],
        answer: 1,
        repair: {"simplified": "出库和验收之间还有运输和检查。你们能按什么凭证放款？", "traditional": "出庫和驗收之間還有運輸和檢查。你們能按什麼憑證放款？", "translation": "There’s shipping and inspection between dispatch and acceptance. What evidence do you use to release payment?", "pinyin": "chū kù hé yàn shōu zhī jiān hái yǒu yùn shū hé jiǎn chá. nǐ men néng àn shén me píng zhèng fàng kuǎn?", "zhuyin": "ㄔㄨ ㄎㄨˋ ㄏㄜˊ ㄧㄢˋ ㄕㄡ ㄓ ㄐㄧㄢ ㄏㄞˊ ㄧㄡˇ ㄩㄣˋ ㄕㄨ ㄏㄜˊ ㄐㄧㄢˇ ㄔㄚˊ。 ㄋㄧˇ ˙ㄇㄣ ㄋㄥˊ ㄢˋ ㄕㄣˊ ˙ㄇㄜ ㄆㄧㄥˊ ㄓㄥˋ ㄈㄤˋ ㄎㄨㄢˇ？"},
      },
      {
        speaker: "Supplier account manager",
        line: {"simplified": "如果第二批需返工，是不是两笔尾款都要等？", "traditional": "如果第二批需返工，是不是兩筆尾款都要等？", "translation": "If the second batch needs rework, do both balances wait?", "pinyin": "rú guǒ dì èr pī xū fǎn gōng, shì bú shì liǎng bǐ wěi kuǎn dōu yào děng?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄉㄧˋ ㄦˋ ㄆㄧ ㄒㄩ ㄈㄢˇ ㄍㄨㄥ， ㄕˋ ㄅㄨˊ ㄕˋ ㄌㄧㄤˇ ㄅㄧˇ ㄨㄟˇ ㄎㄨㄢˇ ㄉㄡ ㄧㄠˋ ㄉㄥˇ？"},
        choices: [
          {"simplified": "首批合格就按期付首批款，只暂缓第二批的两万元。请把这条和各付款节点写进确认邮件。", "traditional": "首批合格就按期付首批款，只暫緩第二批的兩萬元。請把這條和各付款節點寫進確認郵件。", "translation": "If the first batch passes, we pay it on schedule and hold only the second batch’s ¥20,000. Put that and the milestones in the confirmation email.", "pinyin": "shǒu pī hé gé jiù àn qī fù shǒu pī kuǎn, zhǐ zàn huǎn dì èr pī de liǎng wàn yuán. qǐng bǎ zhè tiáo hé gè fù kuǎn jié diǎn xiě jìn què rèn yóu jiàn.", "zhuyin": "ㄕㄡˇ ㄆㄧ ㄏㄜˊ ㄍㄜˊ ㄐㄧㄡˋ ㄢˋ ㄑㄧ ㄈㄨˋ ㄕㄡˇ ㄆㄧ ㄎㄨㄢˇ， ㄓˇ ㄗㄢˋ ㄏㄨㄢˇ ㄉㄧˋ ㄦˋ ㄆㄧ ˙ㄉㄜ ㄌㄧㄤˇ ㄨㄢˋ ㄩㄢˊ。 ㄑㄧㄥˇ ㄅㄚˇ ㄓㄜˋ ㄊㄧㄠˊ ㄏㄜˊ ㄍㄜˋ ㄈㄨˋ ㄎㄨㄢˇ ㄐㄧㄝˊ ㄉㄧㄢˇ ㄒㄧㄝˇ ㄐㄧㄣˋ ㄑㄩㄝˋ ㄖㄣˋ ㄧㄡˊ ㄐㄧㄢˋ。", "feedback": "The delay affects the disputed batch only. Written confirmation records the exception."},
          {"simplified": "两笔都先暂停，不管首批是否合格。", "traditional": "兩筆都先暫停，不管首批是否合格。", "translation": "Hold both, regardless of whether the first batch passes.", "pinyin": "liǎng bǐ dōu xiān zàn tíng, bù guǎn shǒu pī shì fǒu hé gé.", "zhuyin": "ㄌㄧㄤˇ ㄅㄧˇ ㄉㄡ ㄒㄧㄢ ㄗㄢˋ ㄊㄧㄥˊ， ㄅㄨˋ ㄍㄨㄢˇ ㄕㄡˇ ㄆㄧ ㄕˋ ㄈㄡˇ ㄏㄜˊ ㄍㄜˊ。", "feedback": "That changes the first batch’s accepted milestone and leaves the supplier uncertain about its cash flow."},
        ],
        answer: 0,
        repair: {"simplified": "首批已经合格，也要受第二批返工影响吗？", "traditional": "首批已經合格，也要受第二批返工影響嗎？", "translation": "Should the first batch be affected even if it has passed acceptance?", "pinyin": "shǒu pī yǐ jīng hé gé, yě yào shòu dì èr pī fǎn gōng yǐng xiǎng ma?", "zhuyin": "ㄕㄡˇ ㄆㄧ ㄧˇ ㄐㄧㄥ ㄏㄜˊ ㄍㄜˊ， ㄧㄝˇ ㄧㄠˋ ㄕㄡˋ ㄉㄧˋ ㄦˋ ㄆㄧ ㄈㄢˇ ㄍㄨㄥ ㄧㄥˇ ㄒㄧㄤˇ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "明白。签单付三成，样品获批付两成，两批分别验收后各付四分之一。我发邮件确认。", "traditional": "明白。簽單付三成，樣品獲批付兩成，兩批分別驗收後各付四分之一。我發郵件確認。", "translation": "Understood. Thirty percent at signing, twenty percent after sample approval, and a quarter after each batch passes. I’ll confirm by email.", "pinyin": "míng bái. qiān dān fù sān chéng, yàng pǐn huò pī fù liǎng chéng, liǎng pī fēn bié yàn shōu hòu gè fù sì fēn zhī yī. wǒ fā yóu jiàn què rèn.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ。 ㄑㄧㄢ ㄉㄢ ㄈㄨˋ ㄙㄢ ㄔㄥˊ， ㄧㄤˋ ㄆㄧㄣˇ ㄏㄨㄛˋ ㄆㄧ ㄈㄨˋ ㄌㄧㄤˇ ㄔㄥˊ， ㄌㄧㄤˇ ㄆㄧ ㄈㄣ ㄅㄧㄝˊ ㄧㄢˋ ㄕㄡ ㄏㄡˋ ㄍㄜˋ ㄈㄨˋ ㄙˋ ㄈㄣ ㄓ ㄧ。 ㄨㄛˇ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄑㄩㄝˋ ㄖㄣˋ。"},
    takeaway: "For every installment, name the percentage, trigger, record, and payment window. Distinguish cash already advanced from the balance still due.",
    transfer: {
      prompt: "A new ¥60,000 order allows 20% upfront and 30% after sample approval. Propose how to handle the remaining half if two equal batches pass on different days.",
      sample: {"simplified": "签单付一万二千元，样品获批付一万八千元。剩余三万元分两笔，每批验收合格后各付一万五千元。", "traditional": "簽單付一萬二千元，樣品獲批付一萬八千元。剩餘三萬元分兩筆，每批驗收合格後各付一萬五千元。", "translation": "Pay ¥12,000 at signing and ¥18,000 after sample approval. Split the remaining ¥30,000 into ¥15,000 after each accepted batch.", "pinyin": "qiān dān fù yī wàn èr qiān yuán, yàng pǐn huò pī fù yī wàn bā qiān yuán. shèng yú sān wàn yuán fēn liǎng bǐ, měi pī yàn shōu hé gé hòu gè fù yī wàn wǔ qiān yuán.", "zhuyin": "ㄑㄧㄢ ㄉㄢ ㄈㄨˋ ㄧ ㄨㄢˋ ㄦˋ ㄑㄧㄢ ㄩㄢˊ， ㄧㄤˋ ㄆㄧㄣˇ ㄏㄨㄛˋ ㄆㄧ ㄈㄨˋ ㄧ ㄨㄢˋ ㄅㄚ ㄑㄧㄢ ㄩㄢˊ。 ㄕㄥˋ ㄩˊ ㄙㄢ ㄨㄢˋ ㄩㄢˊ ㄈㄣ ㄌㄧㄤˇ ㄅㄧˇ， ㄇㄟˇ ㄆㄧ ㄧㄢˋ ㄕㄡ ㄏㄜˊ ㄍㄜˊ ㄏㄡˋ ㄍㄜˋ ㄈㄨˋ ㄧ ㄨㄢˋ ㄨˇ ㄑㄧㄢ ㄩㄢˊ。"},
    },
  },
  "hsk-8-change-control": {
    brief: "Your supplier is packing PO 621 in two batches. Batch one is already half packed in revision A. The retail team wants revision B, but quality can only approve a sample Thursday. There are 120 unused A boxes after batch one.",
    role: "Buyer handling a supplier change request",
    objective: "Protect the first shipment, make the second batch conditional on approval, and prevent mixing old and new packaging.",
    reference: {"simplified": "首批：A版，已装一半，周三发\nB版：样品周四审，结果待书面确认\n第二批：周五装箱｜A版余料预计120个", "traditional": "首批：A版，已裝一半，週三發\nB版：樣品週四審，結果待書面確認\n第二批：週五裝箱｜A版餘料預計120個", "label": "Purchase order 621 change note", "translation": "Batch one: revision A, half packed, ships Wednesday.\nB sample reviewed Thursday; written approval pending.\nBatch two packs Friday. Estimated A leftovers: 120."},
    turns: [
      {
        speaker: "Supplier production coordinator",
        line: {"simplified": "零售说要新版。首批已装一半，要不要马上拆开重装？", "traditional": "零售說要新版。首批已裝一半，要不要馬上拆開重裝？", "translation": "Retail wants the new version. Half of batch one is packed. Should we unpack and redo it now?", "pinyin": "líng shòu shuō yào xīn bǎn. shǒu pī yǐ zhuāng yí bàn, yào bù yào mǎ shàng chāi kāi zhòng zhuāng?", "zhuyin": "ㄌㄧㄥˊ ㄕㄡˋ ㄕㄨㄛ ㄧㄠˋ ㄒㄧㄣ ㄅㄢˇ。 ㄕㄡˇ ㄆㄧ ㄧˇ ㄓㄨㄤ ㄧˊ ㄅㄢˋ， ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄇㄚˇ ㄕㄤˋ ㄔㄞ ㄎㄞ ㄓㄨㄥˋ ㄓㄨㄤ？"},
        choices: [
          {"simplified": "先拆开，样品批不批都先把B版装上。", "traditional": "先拆開，樣品批不批都先把B版裝上。", "translation": "Unpack it and use B whether the sample is approved or not.", "pinyin": "xiān chāi kāi, yàng pǐn pī bù pī dōu xiān bǎ B bǎn zhuāng shàng.", "zhuyin": "ㄒㄧㄢ ㄔㄞ ㄎㄞ， ㄧㄤˋ ㄆㄧㄣˇ ㄆㄧ ㄅㄨˋ ㄆㄧ ㄉㄡ ㄒㄧㄢ ㄅㄚˇ B ㄅㄢˇ ㄓㄨㄤ ㄕㄤˋ。", "feedback": "That discards existing work and treats a sample review as a production approval."},
          {"simplified": "首批保留A版并按周三发。新版还没批准，先不要拆箱。", "traditional": "首批保留A版並按週三發。新版還沒批准，先不要拆箱。", "translation": "Keep revision A for batch one and ship Wednesday. The new version isn’t approved, so don’t unpack it.", "pinyin": "shǒu pī bǎo liú A bǎn bìng àn zhōu sān fā. xīn bǎn hái méi pī zhǔn, xiān bú yào chāi xiāng.", "zhuyin": "ㄕㄡˇ ㄆㄧ ㄅㄠˇ ㄌㄧㄡˊ A ㄅㄢˇ ㄅㄧㄥˋ ㄢˋ ㄓㄡ ㄙㄢ ㄈㄚ。 ㄒㄧㄣ ㄅㄢˇ ㄏㄞˊ ㄇㄟˊ ㄆㄧ ㄓㄨㄣˇ， ㄒㄧㄢ ㄅㄨˊ ㄧㄠˋ ㄔㄞ ㄒㄧㄤ。", "feedback": "You protect the shipment already in progress and avoid undocumented rework."},
        ],
        answer: 1,
        repair: {"simplified": "如果周四样品没通过，首批已经换成B版怎么办？", "traditional": "如果週四樣品沒通過，首批已經換成B版怎麼辦？", "translation": "If the sample fails Thursday, what happens to batch one if we’ve already switched it to B?", "pinyin": "rú guǒ zhōu sì yàng pǐn méi tōng guò, shǒu pī yǐ jīng huàn chéng B bǎn zěn me bàn?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄓㄡ ㄙˋ ㄧㄤˋ ㄆㄧㄣˇ ㄇㄟˊ ㄊㄨㄥ ㄍㄨㄛˋ， ㄕㄡˇ ㄆㄧ ㄧˇ ㄐㄧㄥ ㄏㄨㄢˋ ㄔㄥˊ B ㄅㄢˇ ㄗㄣˇ ˙ㄇㄜ ㄅㄢˋ？"},
      },
      {
        speaker: "Supplier production coordinator",
        line: {"simplified": "我们想周四晚先用B版装第二批，以免周五赶不及。可以电话确认吗？", "traditional": "我們想週四晚先用B版裝第二批，以免週五趕不及。可以電話確認嗎？", "translation": "We’d like to pack batch two with B Thursday evening so we can make Friday. Can you approve over the phone?", "pinyin": "wǒ men xiǎng zhōu sì wǎn xiān yòng B bǎn zhuāng dì èr pī, yǐ miǎn zhōu wǔ gǎn bù jí. kě yǐ diàn huà què rèn ma?", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄤˇ ㄓㄡ ㄙˋ ㄨㄢˇ ㄒㄧㄢ ㄩㄥˋ B ㄅㄢˇ ㄓㄨㄤ ㄉㄧˋ ㄦˋ ㄆㄧ， ㄧˇ ㄇㄧㄢˇ ㄓㄡ ㄨˇ ㄍㄢˇ ㄅㄨˋ ㄐㄧˊ。 ㄎㄜˇ ㄧˇ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "请等书面批准。获批后自第二批起整批用B；周五还没获批就先暂停装箱并通知我。", "traditional": "請等書面批准。獲批後自第二批起整批用B；週五還沒獲批就先暫停裝箱並通知我。", "translation": "Wait for written approval. Once approved, switch the entire second batch to B. If it’s still pending Friday, pause packing and tell me.", "pinyin": "qǐng děng shū miàn pī zhǔn. huò pī hòu zì dì èr pī qǐ zhěng pī yòng B； zhōu wǔ hái méi huò pī jiù xiān zàn tíng zhuāng xiāng bìng tōng zhī wǒ.", "zhuyin": "ㄑㄧㄥˇ ㄉㄥˇ ㄕㄨ ㄇㄧㄢˋ ㄆㄧ ㄓㄨㄣˇ。 ㄏㄨㄛˋ ㄆㄧ ㄏㄡˋ ㄗˋ ㄉㄧˋ ㄦˋ ㄆㄧ ㄑㄧˇ ㄓㄥˇ ㄆㄧ ㄩㄥˋ B； ㄓㄡ ㄨˇ ㄏㄞˊ ㄇㄟˊ ㄏㄨㄛˋ ㄆㄧ ㄐㄧㄡˋ ㄒㄧㄢ ㄗㄢˋ ㄊㄧㄥˊ ㄓㄨㄤ ㄒㄧㄤ ㄅㄧㄥˋ ㄊㄨㄥ ㄓ ㄨㄛˇ。", "feedback": "Both the approval trigger and the fallback are explicit."},
          {"simplified": "电话说好就可以，只要以后补一份记录。", "traditional": "電話說好就可以，只要以後補一份記錄。", "translation": "A verbal okay is enough if we add a record later.", "pinyin": "diàn huà shuō hǎo jiù kě yǐ, zhǐ yào yǐ hòu bǔ yī fèn jì lù.", "zhuyin": "ㄉㄧㄢˋ ㄏㄨㄚˋ ㄕㄨㄛ ㄏㄠˇ ㄐㄧㄡˋ ㄎㄜˇ ㄧˇ， ㄓˇ ㄧㄠˋ ㄧˇ ㄏㄡˋ ㄅㄨˇ ㄧ ㄈㄣˋ ㄐㄧˋ ㄌㄨˋ。", "feedback": "The stated release condition is written approval before packing."},
        ],
        answer: 0,
        repair: {"simplified": "品控还没确认。你能说清楚谁批准、什么时候才可以装吗？", "traditional": "品控還沒確認。你能說清楚誰批准、什麼時候才可以裝嗎？", "translation": "Quality hasn’t approved it. Who signs off, and when can we start packing?", "pinyin": "pǐn kòng hái méi què rèn. nǐ néng shuō qīng chǔ shuí pī zhǔn, shén me shí hòu cái kě yǐ zhuāng ma?", "zhuyin": "ㄆㄧㄣˇ ㄎㄨㄥˋ ㄏㄞˊ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ。 ㄋㄧˇ ㄋㄥˊ ㄕㄨㄛ ㄑㄧㄥ ㄔㄨˇ ㄕㄨㄟˊ ㄆㄧ ㄓㄨㄣˇ、 ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄘㄞˊ ㄎㄜˇ ㄧˇ ㄓㄨㄤ ˙ㄇㄚ？"},
      },
      {
        speaker: "Supplier production coordinator",
        line: {"simplified": "首批后剩下一百二十个A版盒，能用在第二批里面吗？", "traditional": "首批後剩下一百二十個A版盒，能用在第二批裡面嗎？", "translation": "There will be 120 A boxes after batch one. Can we use them in batch two?", "pinyin": "shǒu pī hòu shèng xià yì bǎi èr shí gè A bǎn hé, néng yòng zài dì èr pī lǐ miàn ma?", "zhuyin": "ㄕㄡˇ ㄆㄧ ㄏㄡˋ ㄕㄥˋ ㄒㄧㄚˋ ㄧˋ ㄅㄞˇ ㄦˋ ㄕˊ ㄍㄜˋ A ㄅㄢˇ ㄏㄜˊ， ㄋㄥˊ ㄩㄥˋ ㄗㄞˋ ㄉㄧˋ ㄦˋ ㄆㄧ ㄌㄧˇ ㄇㄧㄢˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "把A版用完再换B版，外箱都标B。", "traditional": "把A版用完再換B版，外箱都標B。", "translation": "Use all the A boxes before switching to B, and label every case B.", "pinyin": "bǎ A bǎn yòng wán zài huàn B bǎn, wài xiāng dōu biāo B。", "zhuyin": "ㄅㄚˇ A ㄅㄢˇ ㄩㄥˋ ㄨㄢˊ ㄗㄞˋ ㄏㄨㄢˋ B ㄅㄢˇ， ㄨㄞˋ ㄒㄧㄤ ㄉㄡ ㄅㄧㄠ B。", "feedback": "That mislabels mixed material and undermines traceability."},
          {"simplified": "不能混用。请把余料计数贴A版标识后单独存放，第二批外箱统一标B版。", "traditional": "不能混用。請把餘料計數貼A版標識後單獨存放，第二批外箱統一標B版。", "translation": "Don’t mix revisions. Count and label the leftover A boxes and store them separately. Mark all batch-two cases B.", "pinyin": "bù néng hùn yòng. qǐng bǎ yú liào jì shù tiē A bǎn biāo shí hòu dān dú cún fàng, dì èr pī wài xiāng tǒng yī biāo B bǎn.", "zhuyin": "ㄅㄨˋ ㄋㄥˊ ㄏㄨㄣˋ ㄩㄥˋ。 ㄑㄧㄥˇ ㄅㄚˇ ㄩˊ ㄌㄧㄠˋ ㄐㄧˋ ㄕㄨˋ ㄊㄧㄝ A ㄅㄢˇ ㄅㄧㄠ ㄕˊ ㄏㄡˋ ㄉㄢ ㄉㄨˊ ㄘㄨㄣˊ ㄈㄤˋ， ㄉㄧˋ ㄦˋ ㄆㄧ ㄨㄞˋ ㄒㄧㄤ ㄊㄨㄥˇ ㄧ ㄅㄧㄠ B ㄅㄢˇ。", "feedback": "You specify physical segregation and visible identification at the receiving end."},
        ],
        answer: 1,
        repair: {"simplified": "如果同一批外箱都写B，收货时怎么知道哪些里面是A？", "traditional": "如果同一批外箱都寫B，收貨時怎麼知道哪些裡面是A？", "translation": "If every case says B, how would receiving know which ones contain A?", "pinyin": "rú guǒ tóng yī pī wài xiāng dōu xiě B， shōu huò shí zěn me zhī dào nǎ xiē lǐ miàn shì A？", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄊㄨㄥˊ ㄧ ㄆㄧ ㄨㄞˋ ㄒㄧㄤ ㄉㄡ ㄒㄧㄝˇ B， ㄕㄡ ㄏㄨㄛˋ ㄕˊ ㄗㄣˇ ˙ㄇㄜ ㄓ ㄉㄠˋ ㄋㄚˇ ㄒㄧㄝ ㄌㄧˇ ㄇㄧㄢˋ ㄕˋ A？"},
      },
    ],
    closing: {"simplified": "我会先按A版发首批。第二批等书面批准，余料挂牌隔离，发货前发外箱照片。", "traditional": "我會先按A版發首批。第二批等書面批准，餘料掛牌隔離，發貨前發外箱照片。", "translation": "Batch one goes out as A. We’ll wait for written approval for batch two, segregate the leftovers with labels, and send case photos before dispatch.", "pinyin": "wǒ huì xiān àn A bǎn fā shǒu pī. dì èr pī děng shū miàn pī zhǔn, yú liào guà pái gé lí, fā huò qián fā wài xiāng zhào piàn.", "zhuyin": "ㄨㄛˇ ㄏㄨㄟˋ ㄒㄧㄢ ㄢˋ A ㄅㄢˇ ㄈㄚ ㄕㄡˇ ㄆㄧ。 ㄉㄧˋ ㄦˋ ㄆㄧ ㄉㄥˇ ㄕㄨ ㄇㄧㄢˋ ㄆㄧ ㄓㄨㄣˇ， ㄩˊ ㄌㄧㄠˋ ㄍㄨㄚˋ ㄆㄞˊ ㄍㄜˊ ㄌㄧˊ， ㄈㄚ ㄏㄨㄛˋ ㄑㄧㄢˊ ㄈㄚ ㄨㄞˋ ㄒㄧㄤ ㄓㄠˋ ㄆㄧㄢˋ。"},
    takeaway: "Agree on both ends of the cutoff. Write the last old batch, the first approved new batch, and what receiving should see on the label.",
    transfer: {
      prompt: "A buyer wants revision C at the third batch. The second batch is already packed in B and C’s sample decision is late. State the cutoff and what to do with batch three while approval is pending.",
      sample: {"simplified": "第二批仍按B版发货。C版获书面批准后才从第三批切换；批准未到前，第三批先暂停装箱。", "traditional": "第二批仍按B版發貨。C版獲書面批准後才從第三批切換；批准未到前，第三批先暫停裝箱。", "translation": "Ship batch two as B. Switch starting with batch three only after written approval of C. Until then, pause batch-three packing.", "pinyin": "dì èr pī réng àn B bǎn fā huò.C bǎn huò shū miàn pī zhǔn hòu cái cóng dì sān pī qiè huàn; pī zhǔn wèi dào qián, dì sān pī xiān zàn tíng zhuāng xiāng.", "zhuyin": "ㄉㄧˋ ㄦˋ ㄆㄧ ㄖㄥˊ ㄢˋ B ㄅㄢˇ ㄈㄚ ㄏㄨㄛˋ。C ㄅㄢˇ ㄏㄨㄛˋ ㄕㄨ ㄇㄧㄢˋ ㄆㄧ ㄓㄨㄣˇ ㄏㄡˋ ㄘㄞˊ ㄘㄨㄥˊ ㄉㄧˋ ㄙㄢ ㄆㄧ ㄑㄧㄝˋ ㄏㄨㄢˋ； ㄆㄧ ㄓㄨㄣˇ ㄨㄟˋ ㄉㄠˋ ㄑㄧㄢˊ， ㄉㄧˋ ㄙㄢ ㄆㄧ ㄒㄧㄢ ㄗㄢˋ ㄊㄧㄥˊ ㄓㄨㄤ ㄒㄧㄤ。"},
    },
  },
  "hsk-8-separate-tickets": {
    brief: "It’s 14:20 and your delayed incoming flight is now due at 15:25. The bag tag ends at this airport and you need 45 minutes to collect it and change terminals. Your separate 16:20 flight stops checking passengers in at 15:50. An 18:10 seat is available if you change the ticket online before 15:00.",
    role: "Traveler holding separate tickets",
    objective: "Check whether the original connection works, change the separately booked flight before the seller’s deadline, and confirm how to handle your bag.",
    reference: {"simplified": "前段航班预计15:25到｜行李条到本站\n提取和换航站楼：约45分钟\n后段16:20，15:50截止值机｜另单购买\n18:10有座，原售票渠道15:00前可换", "traditional": "前段航班預計15:25到｜行李條到本站\n提取和換航站樓：約45分鐘\n後段16:20，15:50截止值機｜另單購買\n18:10有座，原售票渠道15:00前可換", "label": "Journey and transfer note", "translation": "Incoming ETA 15:25. Bag tag ends here.\nBaggage and terminal transfer take about 45 minutes.\nSeparate 16:20 flight closes check-in at 15:50.\n18:10 flight has seats. Original seller can change it before 15:00."},
    turns: [
      {
        speaker: "Onward booking agent",
        line: {"simplified": "三点二十五到，下一班四点二十飞，您觉得还能赶上原票吗？", "traditional": "三點二十五到，下一班四點二十飛，您覺得還能趕上原票嗎？", "translation": "Arrive at 15:25 and depart at 16:20. Do you think the original ticket still works?", "pinyin": "sān diǎn èr shí wǔ dào, xià yī bān sì diǎn èr shí fēi, nín jué de hái néng gǎn shàng yuán piào ma?", "zhuyin": "ㄙㄢ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄨˇ ㄉㄠˋ， ㄒㄧㄚˋ ㄧ ㄅㄢ ㄙˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄈㄟ， ㄋㄧㄣˊ ㄐㄩㄝˊ ˙ㄉㄜ ㄏㄞˊ ㄋㄥˊ ㄍㄢˇ ㄕㄤˋ ㄩㄢˊ ㄆㄧㄠˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "取行李和换航站楼要四十五分钟，预计四点十分到柜台，已过了三点五十的值机截止时间。", "traditional": "取行李和換航站樓要四十五分鐘，預計四點十分到櫃檯，已過了三點五十的值機截止時間。", "translation": "Baggage and the terminal move take 45 minutes, so I’d reach the desk at 16:10, after the 15:50 cutoff.", "pinyin": "qǔ xíng lǐ hé huàn háng zhàn lóu yào sì shí wǔ fēn zhōng, yù jì sì diǎn shí fēn dào guì tái, yǐ guò le sān diǎn wǔ shí de zhí jī jié zhǐ shí jiān.", "zhuyin": "ㄑㄩˇ ㄒㄧㄥˊ ㄌㄧˇ ㄏㄜˊ ㄏㄨㄢˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ ㄧㄠˋ ㄙˋ ㄕˊ ㄨˇ ㄈㄣ ㄓㄨㄥ， ㄩˋ ㄐㄧˋ ㄙˋ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄉㄠˋ ㄍㄨㄟˋ ㄊㄞˊ， ㄧˇ ㄍㄨㄛˋ ˙ㄌㄜ ㄙㄢ ㄉㄧㄢˇ ㄨˇ ㄕˊ ˙ㄉㄜ ㄓˊ ㄐㄧ ㄐㄧㄝˊ ㄓˇ ㄕˊ ㄐㄧㄢ。", "feedback": "You compare the desk arrival with the cutoff, not departure with landing."},
          {"simplified": "四点二十才起飞，三点二十五到，时间完全够。", "traditional": "四點二十才起飛，三點二十五到，時間完全夠。", "translation": "It doesn’t depart until 16:20, so arriving at 15:25 is plenty of time.", "pinyin": "sì diǎn èr shí cái qǐ fēi, sān diǎn èr shí wǔ dào, shí jiān wán quán gòu.", "zhuyin": "ㄙˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄘㄞˊ ㄑㄧˇ ㄈㄟ， ㄙㄢ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄨˇ ㄉㄠˋ， ㄕˊ ㄐㄧㄢ ㄨㄢˊ ㄑㄩㄢˊ ㄍㄡˋ。", "feedback": "The true cutoff is 15:50 and you won’t reach the desk before then."},
        ],
        answer: 0,
        repair: {"simplified": "四点二十是起飞时间。算上换楼，您几点能到柜台？", "traditional": "四點二十是起飛時間。算上換樓，您幾點能到櫃檯？", "translation": "16:20 is departure. What time do you reach the desk after the terminal transfer?", "pinyin": "sì diǎn èr shí shì qǐ fēi shí jiān. suàn shàng huàn lóu, nín jǐ diǎn néng dào guì tái?", "zhuyin": "ㄙˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄕˋ ㄑㄧˇ ㄈㄟ ㄕˊ ㄐㄧㄢ。 ㄙㄨㄢˋ ㄕㄤˋ ㄏㄨㄢˋ ㄌㄡˊ， ㄋㄧㄣˊ ㄐㄧˇ ㄉㄧㄢˇ ㄋㄥˊ ㄉㄠˋ ㄍㄨㄟˋ ㄊㄞˊ？"},
      },
      {
        speaker: "Onward booking agent",
        line: {"simplified": "两段是分开买的。您是否要等前段的航司自动改后段？", "traditional": "兩段是分開買的。您是否要等前段的航司自動改後段？", "translation": "The legs were booked separately. Will you wait for the inbound carrier to change the onward leg automatically?", "pinyin": "liǎng duàn shì fēn kāi mǎi de. nín shì fǒu yào děng qián duàn de háng sī zì dòng gǎi hòu duàn?", "zhuyin": "ㄌㄧㄤˇ ㄉㄨㄢˋ ㄕˋ ㄈㄣ ㄎㄞ ㄇㄞˇ ˙ㄉㄜ。 ㄋㄧㄣˊ ㄕˋ ㄈㄡˇ ㄧㄠˋ ㄉㄥˇ ㄑㄧㄢˊ ㄉㄨㄢˋ ˙ㄉㄜ ㄏㄤˊ ㄙ ㄗˋ ㄉㄨㄥˋ ㄍㄞˇ ㄏㄡˋ ㄉㄨㄢˋ？"},
        choices: [
          {"simplified": "我等第一段落地之后再问能不能换。", "traditional": "我等第一段落地之後再問能不能換。", "translation": "I’ll wait until the first leg lands to ask about a change.", "pinyin": "wǒ děng dì yī duàn luò dì zhī hòu zài wèn néng bù néng huàn.", "zhuyin": "ㄨㄛˇ ㄉㄥˇ ㄉㄧˋ ㄧ ㄉㄨㄢˋ ㄌㄨㄛˋ ㄉㄧˋ ㄓ ㄏㄡˋ ㄗㄞˋ ㄨㄣˋ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄏㄨㄢˋ。", "feedback": "A 15:25 arrival misses the 15:00 change window shown in the offer."},
          {"simplified": "不用等。我现在联系后段原售票渠道，三点前确认换到十八点十分，并问清差价。", "traditional": "不用等。我現在聯繫後段原售票渠道，三點前確認換到十八點十分，並問清差價。", "translation": "I won’t wait. I’ll contact the original onward seller now to confirm the 18:10 before three and ask about the fare difference.", "pinyin": "bù yòng děng. wǒ xiàn zài lián xì hòu duàn yuán shòu piào qú dào, sān diǎn qián què rèn huàn dào shí bā diǎn shí fēn, bìng wèn qīng chā jià.", "zhuyin": "ㄅㄨˋ ㄩㄥˋ ㄉㄥˇ。 ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄌㄧㄢˊ ㄒㄧˋ ㄏㄡˋ ㄉㄨㄢˋ ㄩㄢˊ ㄕㄡˋ ㄆㄧㄠˋ ㄑㄩˊ ㄉㄠˋ， ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄑㄩㄝˋ ㄖㄣˋ ㄏㄨㄢˋ ㄉㄠˋ ㄕˊ ㄅㄚ ㄉㄧㄢˇ ㄕˊ ㄈㄣ， ㄅㄧㄥˋ ㄨㄣˋ ㄑㄧㄥ ㄔㄚ ㄐㄧㄚˋ。", "feedback": "You use the right booking channel while the option is still available."},
        ],
        answer: 1,
        repair: {"simplified": "十八点十分有座，但原渠道三点前才接受这项变更。您现在能联系吗？", "traditional": "十八點十分有座，但原渠道三點前才接受這項變更。您現在能聯繫嗎？", "translation": "There is space at 18:10, but the original seller takes this change only before three. Can you contact them now?", "pinyin": "shí bā diǎn shí fēn yǒu zuò, dàn yuán qú dào sān diǎn qián cái jiē shòu zhè xiàng biàn gēng. nín xiàn zài néng lián xì ma?", "zhuyin": "ㄕˊ ㄅㄚ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄧㄡˇ ㄗㄨㄛˋ， ㄉㄢˋ ㄩㄢˊ ㄑㄩˊ ㄉㄠˋ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄘㄞˊ ㄐㄧㄝ ㄕㄡˋ ㄓㄜˋ ㄒㄧㄤˋ ㄅㄧㄢˋ ㄍㄥ。 ㄋㄧㄣˊ ㄒㄧㄢˋ ㄗㄞˋ ㄋㄥˊ ㄌㄧㄢˊ ㄒㄧˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Onward booking agent",
        line: {"simplified": "好，后段已经收到换票确认。行李能直接到最终目的地吗？", "traditional": "好，後段已經收到換票確認。行李能直接到最終目的地嗎？", "translation": "The onward change is confirmed. Can your bag go straight to your final destination?", "pinyin": "hǎo, hòu duàn yǐ jīng shōu dào huàn piào què rèn. xíng lǐ néng zhí jiē dào zuì zhōng mù dì dì ma?", "zhuyin": "ㄏㄠˇ， ㄏㄡˋ ㄉㄨㄢˋ ㄧˇ ㄐㄧㄥ ㄕㄡ ㄉㄠˋ ㄏㄨㄢˋ ㄆㄧㄠˋ ㄑㄩㄝˋ ㄖㄣˋ。 ㄒㄧㄥˊ ㄌㄧˇ ㄋㄥˊ ㄓˊ ㄐㄧㄝ ㄉㄠˋ ㄗㄨㄟˋ ㄓㄨㄥ ㄇㄨˋ ㄉㄧˋ ㄉㄧˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "行李条只到这里。我会先在本场提取，再到新航站楼重新办理托运。", "traditional": "行李條只到這裡。我會先在本場提取，再到新航站樓重新辦理託運。", "translation": "The bag tag ends here. I’ll collect it and check it again at the new terminal.", "pinyin": "xíng lǐ tiáo zhǐ dào zhè lǐ. wǒ huì xiān zài běn chǎng tí qǔ, zài dào xīn háng zhàn lóu chóng xīn bàn lǐ tuō yùn.", "zhuyin": "ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ ㄓˇ ㄉㄠˋ ㄓㄜˋ ㄌㄧˇ。 ㄨㄛˇ ㄏㄨㄟˋ ㄒㄧㄢ ㄗㄞˋ ㄅㄣˇ ㄔㄤˇ ㄊㄧˊ ㄑㄩˇ， ㄗㄞˋ ㄉㄠˋ ㄒㄧㄣ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ ㄔㄨㄥˊ ㄒㄧㄣ ㄅㄢˋ ㄌㄧˇ ㄊㄨㄛ ㄩㄣˋ。", "feedback": "You follow the actual bag tag and budget the transfer time."},
          {"simplified": "我有新机票，所以行李一定已经改到最终目的地了。", "traditional": "我有新機票，所以行李一定已經改到最終目的地了。", "translation": "I have a new ticket, so the bag must have been retagged through to my destination.", "pinyin": "wǒ yǒu xīn jī piào, suǒ yǐ xíng lǐ yí dìng yǐ jīng gǎi dào zuì zhōng mù dì dì le.", "zhuyin": "ㄨㄛˇ ㄧㄡˇ ㄒㄧㄣ ㄐㄧ ㄆㄧㄠˋ， ㄙㄨㄛˇ ㄧˇ ㄒㄧㄥˊ ㄌㄧˇ ㄧˊ ㄉㄧㄥˋ ㄧˇ ㄐㄧㄥ ㄍㄞˇ ㄉㄠˋ ㄗㄨㄟˋ ㄓㄨㄥ ㄇㄨˋ ㄉㄧˋ ㄉㄧˋ ˙ㄌㄜ。", "feedback": "Changing the onward booking doesn’t change the bag tag by itself."},
        ],
        answer: 0,
        repair: {"simplified": "请看一下行李条的目的地。您需要在哪里提取？", "traditional": "請看一下行李條的目的地。您需要在哪裡提取？", "translation": "Check the destination on the bag tag. Where do you collect the bag?", "pinyin": "qǐng kàn yí xià xíng lǐ tiáo de mù dì dì. nín xū yào zài nǎ lǐ tí qǔ?", "zhuyin": "ㄑㄧㄥˇ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ ˙ㄉㄜ ㄇㄨˋ ㄉㄧˋ ㄉㄧˋ。 ㄋㄧㄣˊ ㄒㄩ ㄧㄠˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ ㄊㄧˊ ㄑㄩˇ？"},
      },
    ],
    closing: {"simplified": "已换到十八点十分。请保留新确认单和行李条，取完行李再去后段航站楼。", "traditional": "已換到十八點十分。請保留新確認單和行李條，取完行李再去後段航站樓。", "translation": "You’re booked on the 18:10. Keep the new confirmation and bag tag, and go to the onward terminal after reclaiming your bag.", "pinyin": "yǐ huàn dào shí bā diǎn shí fēn. qǐng bǎo liú xīn què rèn dān hé xíng lǐ tiáo, qǔ wán xíng lǐ zài qù hòu duàn háng zhàn lóu.", "zhuyin": "ㄧˇ ㄏㄨㄢˋ ㄉㄠˋ ㄕˊ ㄅㄚ ㄉㄧㄢˇ ㄕˊ ㄈㄣ。 ㄑㄧㄥˇ ㄅㄠˇ ㄌㄧㄡˊ ㄒㄧㄣ ㄑㄩㄝˋ ㄖㄣˋ ㄉㄢ ㄏㄜˊ ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ， ㄑㄩˇ ㄨㄢˊ ㄒㄧㄥˊ ㄌㄧˇ ㄗㄞˋ ㄑㄩˋ ㄏㄡˋ ㄉㄨㄢˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。"},
    takeaway: "Separate bookings, check-in cutoffs, and bag tags are three distinct checks. A later departure only helps if you can confirm it through the correct seller in time.",
    transfer: {
      prompt: "A replacement train leaves at 20:00, with gate checks closing at 19:45. You arrive at 19:10 and the inter-station transfer takes 40 minutes. Explain the issue before buying.",
      sample: {"simplified": "我十九点五十分才能到检票口，晚于十九点四十五分的截止时间。请帮我查更晚且有确认座位的班次。", "traditional": "我十九點五十分才能到檢票口，晚於十九點四十五分的截止時間。請幫我查更晚且有確認座位的班次。", "translation": "I can’t reach the gate until 19:50, after the 19:45 cutoff. Please find a later service with a confirmed seat.", "pinyin": "wǒ shí jiǔ diǎn wǔ shí fēn cái néng dào jiǎn piào kǒu, wǎn yú shí jiǔ diǎn sì shí wǔ fēn de jié zhǐ shí jiān. qǐng bāng wǒ chá gèng wǎn qiě yǒu què rèn zuò wèi de bān cì.", "zhuyin": "ㄨㄛˇ ㄕˊ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄨˇ ㄕˊ ㄈㄣ ㄘㄞˊ ㄋㄥˊ ㄉㄠˋ ㄐㄧㄢˇ ㄆㄧㄠˋ ㄎㄡˇ， ㄨㄢˇ ㄩˊ ㄕˊ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄨˇ ㄈㄣ ˙ㄉㄜ ㄐㄧㄝˊ ㄓˇ ㄕˊ ㄐㄧㄢ。 ㄑㄧㄥˇ ㄅㄤ ㄨㄛˇ ㄔㄚˊ ㄍㄥˋ ㄨㄢˇ ㄑㄧㄝˇ ㄧㄡˇ ㄑㄩㄝˋ ㄖㄣˋ ㄗㄨㄛˋ ㄨㄟˋ ˙ㄉㄜ ㄅㄢ ㄘˋ。"},
    },
  },
} satisfies Record<string, LessonInteraction>;
