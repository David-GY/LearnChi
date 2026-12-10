import type { LessonInteraction } from "../interactionTypes";

export const interactions9 = {
  "hsk-9-diplomacy": {
    brief: "Two sister-city teams plan a public exchange event. One delegation needs a press item Wednesday; the other can release a jointly approved agenda but needs until Friday to review program details. Only the date and public venue are already jointly confirmed.",
    role: "Delegation liaison",
    objective: "Agree on a useful Wednesday release, keep draft items conditional, and set the approval step for the joint statement.",
    reference: {"simplified": "已确认：活动日期、公开会场\n周三：一方需要发布简讯\n周五前：节目细节待两边审阅\n照片与预算数字：尚未授权公开", "traditional": "已確認：活動日期、公開會場\n週三：一方需要發佈簡訊\n週五前：節目細節待兩邊審閱\n照片與預算數字：尚未授權公開", "label": "Joint release checklist", "translation": "Confirmed: event date and public venue.\nOne side needs a Wednesday press item.\nProgram details under review on both sides until Friday.\nPhotos and budget figures unauthorized for release."},
    turns: [
      {
        speaker: "Partner delegation liaison",
        line: {"simplified": "我们周三必须有一条新闻。你们是不是希望所有内容都推迟到周五？", "traditional": "我們週三必須有一條新聞。你們是不是希望所有內容都推遲到週五？", "translation": "We need a news item Wednesday. Do you want to hold everything until Friday?", "pinyin": "wǒ men zhōu sān bì xū yǒu yī tiáo xīn wén. nǐ men shì bú shì xī wàng suǒ yǒu nèi róng dōu tuī chí dào zhōu wǔ?", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄓㄡ ㄙㄢ ㄅㄧˋ ㄒㄩ ㄧㄡˇ ㄧ ㄊㄧㄠˊ ㄒㄧㄣ ㄨㄣˊ。 ㄋㄧˇ ˙ㄇㄣ ㄕˋ ㄅㄨˊ ㄕˋ ㄒㄧ ㄨㄤˋ ㄙㄨㄛˇ ㄧㄡˇ ㄋㄟˋ ㄖㄨㄥˊ ㄉㄡ ㄊㄨㄟ ㄔˊ ㄉㄠˋ ㄓㄡ ㄨˇ？"},
        choices: [
          {"simplified": "理解你们周三的时限。在不公开工作稿的情况下，可以先发布已确认的活动日期和会场。", "traditional": "理解你們週三的時限。在不公開工作稿的情況下，可以先發布已確認的活動日期和會場。", "translation": "We understand the Wednesday deadline. We can release the confirmed date and venue without publishing the working draft.", "pinyin": "lǐ jiě nǐ men zhōu sān de shí xiàn. zài bù gōng kāi gōng zuò gǎo de qíng kuàng xià, kě yǐ xiān fā bù yǐ què rèn de huó dòng rì qī hé huì chǎng.", "zhuyin": "ㄌㄧˇ ㄐㄧㄝˇ ㄋㄧˇ ˙ㄇㄣ ㄓㄡ ㄙㄢ ˙ㄉㄜ ㄕˊ ㄒㄧㄢˋ。 ㄗㄞˋ ㄅㄨˋ ㄍㄨㄥ ㄎㄞ ㄍㄨㄥ ㄗㄨㄛˋ ㄍㄠˇ ˙ㄉㄜ ㄑㄧㄥˊ ㄎㄨㄤˋ ㄒㄧㄚˋ， ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄈㄚ ㄅㄨˋ ㄧˇ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄉㄜ ㄏㄨㄛˊ ㄉㄨㄥˋ ㄖˋ ㄑㄧ ㄏㄜˊ ㄏㄨㄟˋ ㄔㄤˇ。", "feedback": "You acknowledge the time constraint and make a concrete enough offer for a bulletin."},
          {"simplified": "周三完全不能发任何东西，等节目信息都定了再谈。", "traditional": "週三完全不能發任何東西，等節目信息都定了再談。", "translation": "Nothing at all can go out Wednesday. Let’s talk once all program details are settled.", "pinyin": "zhōu sān wán quán bù néng fā rèn hé dōng xī, děng jié mù xìn xī dōu dìng le zài tán.", "zhuyin": "ㄓㄡ ㄙㄢ ㄨㄢˊ ㄑㄩㄢˊ ㄅㄨˋ ㄋㄥˊ ㄈㄚ ㄖㄣˋ ㄏㄜˊ ㄉㄨㄥ ㄒㄧ， ㄉㄥˇ ㄐㄧㄝˊ ㄇㄨˋ ㄒㄧㄣˋ ㄒㄧ ㄉㄡ ㄉㄧㄥˋ ˙ㄌㄜ ㄗㄞˋ ㄊㄢˊ。", "feedback": "That rejects the already available overlap and leaves the press deadline unmet."},
        ],
        answer: 0,
        repair: {"simplified": "日期和会场已经确认了，也不能先发这两项吗？", "traditional": "日期和會場已經確認了，也不能先發這兩項嗎？", "translation": "The date and venue are confirmed. Can those two things go out first?", "pinyin": "rì qī hé huì chǎng yǐ jīng què rèn le, yě bù néng xiān fā zhè liǎng xiàng ma?", "zhuyin": "ㄖˋ ㄑㄧ ㄏㄜˊ ㄏㄨㄟˋ ㄔㄤˇ ㄧˇ ㄐㄧㄥ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄌㄜ， ㄧㄝˇ ㄅㄨˋ ㄋㄥˊ ㄒㄧㄢ ㄈㄚ ㄓㄜˋ ㄌㄧㄤˇ ㄒㄧㄤˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Partner delegation liaison",
        line: {"simplified": "那能把预算数字和活动照片放到一起吗？这样更好报道。", "traditional": "那能把預算數字和活動照片放到一起嗎？這樣更好報道。", "translation": "Could we add the budget figures and photos? That would make the item more useful.", "pinyin": "nà néng bǎ yù suàn shù zì hé huó dòng zhào piān fàng dào yì qǐ ma? zhè yàng gèng hǎo bào dào.", "zhuyin": "ㄋㄚˋ ㄋㄥˊ ㄅㄚˇ ㄩˋ ㄙㄨㄢˋ ㄕㄨˋ ㄗˋ ㄏㄜˊ ㄏㄨㄛˊ ㄉㄨㄥˋ ㄓㄠˋ ㄆㄧㄢ ㄈㄤˋ ㄉㄠˋ ㄧˋ ㄑㄧˇ ˙ㄇㄚ？ ㄓㄜˋ ㄧㄤˋ ㄍㄥˋ ㄏㄠˇ ㄅㄠˋ ㄉㄠˋ。"},
        choices: [
          {"simplified": "可以先发照片和预算，随后说明仍可能更改。", "traditional": "可以先發照片和預算，隨後說明仍可能更改。", "translation": "Release the photos and budget now and then say they might change.", "pinyin": "kě yǐ xiān fā zhào piān hé yù suàn, suí hòu shuō míng réng kě néng gēng gǎi.", "zhuyin": "ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄈㄚ ㄓㄠˋ ㄆㄧㄢ ㄏㄜˊ ㄩˋ ㄙㄨㄢˋ， ㄙㄨㄟˊ ㄏㄡˋ ㄕㄨㄛ ㄇㄧㄥˊ ㄖㄥˊ ㄎㄜˇ ㄋㄥˊ ㄍㄥ ㄍㄞˇ。", "feedback": "A later qualification doesn’t give publication authorization."},
          {"simplified": "预算和照片还未获得授权。周三可写‘细节正在讨论’，等双方审定后再决定是否补发。", "traditional": "預算和照片還未獲得授權。週三可寫‘細節正在討論’，等雙方審定後再決定是否補發。", "translation": "The budget and photos aren’t authorized. On Wednesday we can say details are under discussion, then decide about a supplement after joint review.", "pinyin": "yù suàn hé zhào piān hái wèi huò dé shòu quán. zhōu sān kě xiě ‘ xì jié zhèng zài tǎo lùn ’， děng shuāng fāng shěn dìng hòu zài jué dìng shì fǒu bǔ fā.", "zhuyin": "ㄩˋ ㄙㄨㄢˋ ㄏㄜˊ ㄓㄠˋ ㄆㄧㄢ ㄏㄞˊ ㄨㄟˋ ㄏㄨㄛˋ ㄉㄜˊ ㄕㄡˋ ㄑㄩㄢˊ。 ㄓㄡ ㄙㄢ ㄎㄜˇ ㄒㄧㄝˇ ‘ ㄒㄧˋ ㄐㄧㄝˊ ㄓㄥˋ ㄗㄞˋ ㄊㄠˇ ㄌㄨㄣˋ ’， ㄉㄥˇ ㄕㄨㄤ ㄈㄤ ㄕㄣˇ ㄉㄧㄥˋ ㄏㄡˋ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ ㄕˋ ㄈㄡˇ ㄅㄨˇ ㄈㄚ。", "feedback": "You avoid disclosing two unresolved items and offer wording that can be published."},
        ],
        answer: 1,
        repair: {"simplified": "这两项的公开授权还没拿到。能用一句不涉及数字和图片的话吗？", "traditional": "這兩項的公開授權還沒拿到。能用一句不涉及數字和圖片的話嗎？", "translation": "We don’t have release authorization for either item. Can we use a sentence without figures or images?", "pinyin": "zhè liǎng xiàng de gōng kāi shòu quán hái méi ná dào. néng yòng yī jù bù shè jí shù zì hé tú piàn de huà ma?", "zhuyin": "ㄓㄜˋ ㄌㄧㄤˇ ㄒㄧㄤˋ ˙ㄉㄜ ㄍㄨㄥ ㄎㄞ ㄕㄡˋ ㄑㄩㄢˊ ㄏㄞˊ ㄇㄟˊ ㄋㄚˊ ㄉㄠˋ。 ㄋㄥˊ ㄩㄥˋ ㄧ ㄐㄩˋ ㄅㄨˋ ㄕㄜˋ ㄐㄧˊ ㄕㄨˋ ㄗˋ ㄏㄜˊ ㄊㄨˊ ㄆㄧㄢˋ ˙ㄉㄜ ㄏㄨㄚˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Partner delegation liaison",
        line: {"simplified": "怎么确保两边周三发出的版本一致？", "traditional": "怎麼確保兩邊週三發出的版本一致？", "translation": "How can we make sure both sides release the same wording on Wednesday?", "pinyin": "zěn me què bǎo liǎng biān zhōu sān fā chū de bǎn běn yí zhì?", "zhuyin": "ㄗㄣˇ ˙ㄇㄜ ㄑㄩㄝˋ ㄅㄠˇ ㄌㄧㄤˇ ㄅㄧㄢ ㄓㄡ ㄙㄢ ㄈㄚ ㄔㄨ ˙ㄉㄜ ㄅㄢˇ ㄅㄣˇ ㄧˊ ㄓˋ？"},
        choices: [
          {"simplified": "周二下班前互发最后一版，两位联络人书面确认后再发。未确认的句子先不列入。", "traditional": "週二下班前互發最後一版，兩位聯絡人書面確認後再發。未確認的句子先不列入。", "translation": "Exchange the final version by end of Tuesday. Publish after both liaisons confirm it in writing and leave out any text still unconfirmed.", "pinyin": "zhōu èr xià bān qián hù fā zuì hòu yī bǎn, liǎng wèi lián luò rén shū miàn què rèn hòu zài fā. wèi què rèn de jù zi xiān bù liè rù.", "zhuyin": "ㄓㄡ ㄦˋ ㄒㄧㄚˋ ㄅㄢ ㄑㄧㄢˊ ㄏㄨˋ ㄈㄚ ㄗㄨㄟˋ ㄏㄡˋ ㄧ ㄅㄢˇ， ㄌㄧㄤˇ ㄨㄟˋ ㄌㄧㄢˊ ㄌㄨㄛˋ ㄖㄣˊ ㄕㄨ ㄇㄧㄢˋ ㄑㄩㄝˋ ㄖㄣˋ ㄏㄡˋ ㄗㄞˋ ㄈㄚ。 ㄨㄟˋ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄉㄜ ㄐㄩˋ ˙ㄗ ㄒㄧㄢ ㄅㄨˋ ㄌㄧㄝˋ ㄖㄨˋ。", "feedback": "You turn shared intent into a concrete publication check and fallback."},
          {"simplified": "各自按自己的版本发，出现差异再修正。", "traditional": "各自按自己的版本發，出現差異再修正。", "translation": "Publish our own versions and correct any differences afterward.", "pinyin": "gè zì àn zì jǐ de bǎn běn fā, chū xiàn chā yì zài xiū zhèng.", "zhuyin": "ㄍㄜˋ ㄗˋ ㄢˋ ㄗˋ ㄐㄧˇ ˙ㄉㄜ ㄅㄢˇ ㄅㄣˇ ㄈㄚ， ㄔㄨ ㄒㄧㄢˋ ㄔㄚ ㄧˋ ㄗㄞˋ ㄒㄧㄡ ㄓㄥˋ。", "feedback": "A public discrepancy could be interpreted as a substantive disagreement. Agree on the text first."},
        ],
        answer: 0,
        repair: {"simplified": "如果两边说法不同，哪个版本算共同发布的？", "traditional": "如果兩邊說法不同，哪個版本算共同發佈的？", "translation": "If the versions differ, which one counts as the joint release?", "pinyin": "rú guǒ liǎng biān shuō fǎ bù tóng, nǎ ge bǎn běn suàn gòng tóng fā bù de?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄌㄧㄤˇ ㄅㄧㄢ ㄕㄨㄛ ㄈㄚˇ ㄅㄨˋ ㄊㄨㄥˊ， ㄋㄚˇ ˙ㄍㄜ ㄅㄢˇ ㄅㄣˇ ㄙㄨㄢˋ ㄍㄨㄥˋ ㄊㄨㄥˊ ㄈㄚ ㄅㄨˋ ˙ㄉㄜ？"},
      },
    ],
    closing: {"simplified": "好，周二确认联合稿，周三先发日期和会场。节目细节等审定后另行沟通。", "traditional": "好，週二確認聯合稿，週三先發日期和會場。節目細節等審定後另行溝通。", "translation": "Agreed. Confirm the joint text Tuesday and release the date and venue Wednesday. Discuss the program details separately after review.", "pinyin": "hǎo, zhōu èr què rèn lián hé gǎo, zhōu sān xiān fā rì qī hé huì chǎng. jié mù xì jié děng shěn dìng hòu lìng xíng gōu tōng.", "zhuyin": "ㄏㄠˇ， ㄓㄡ ㄦˋ ㄑㄩㄝˋ ㄖㄣˋ ㄌㄧㄢˊ ㄏㄜˊ ㄍㄠˇ， ㄓㄡ ㄙㄢ ㄒㄧㄢ ㄈㄚ ㄖˋ ㄑㄧ ㄏㄜˊ ㄏㄨㄟˋ ㄔㄤˇ。 ㄐㄧㄝˊ ㄇㄨˋ ㄒㄧˋ ㄐㄧㄝˊ ㄉㄥˇ ㄕㄣˇ ㄉㄧㄥˋ ㄏㄡˋ ㄌㄧㄥˋ ㄒㄧㄥˊ ㄍㄡ ㄊㄨㄥ。"},
    takeaway: "Separate shared facts, pending wording, and material that needs approval. An agreed text and deadline make 一致 something the teams can verify.",
    transfer: {
      prompt: "A partner wants to announce an unapproved speaker, but the event date is approved. Offer publishable language and a deadline for checking the speaker.",
      sample: {"simplified": "在不公开未确认嘉宾姓名的情况下，可先公布活动日期。请双方周四中午前复核嘉宾名单，确认后再补发。", "traditional": "在不公開未確認嘉賓姓名的情況下，可先公佈活動日期。請雙方週四中午前複核嘉賓名單，確認後再補發。", "translation": "We can announce the date without naming unconfirmed guests. Please have both sides review the guest list by Thursday noon and publish an update after confirmation.", "pinyin": "zài bù gōng kāi wèi què rèn jiā bīn xìng míng de qíng kuàng xià, kě xiān gōng bù huó dòng rì qī. qǐng shuāng fāng zhōu sì zhōng wǔ qián fù hé jiā bīn míng dān, què rèn hòu zài bǔ fā.", "zhuyin": "ㄗㄞˋ ㄅㄨˋ ㄍㄨㄥ ㄎㄞ ㄨㄟˋ ㄑㄩㄝˋ ㄖㄣˋ ㄐㄧㄚ ㄅㄧㄣ ㄒㄧㄥˋ ㄇㄧㄥˊ ˙ㄉㄜ ㄑㄧㄥˊ ㄎㄨㄤˋ ㄒㄧㄚˋ， ㄎㄜˇ ㄒㄧㄢ ㄍㄨㄥ ㄅㄨˋ ㄏㄨㄛˊ ㄉㄨㄥˋ ㄖˋ ㄑㄧ。 ㄑㄧㄥˇ ㄕㄨㄤ ㄈㄤ ㄓㄡ ㄙˋ ㄓㄨㄥ ㄨˇ ㄑㄧㄢˊ ㄈㄨˋ ㄏㄜˊ ㄐㄧㄚ ㄅㄧㄣ ㄇㄧㄥˊ ㄉㄢ， ㄑㄩㄝˋ ㄖㄣˋ ㄏㄡˋ ㄗㄞˋ ㄅㄨˇ ㄈㄚ。"},
    },
  },
  "hsk-9-legal": {
    brief: "Your volunteer group rented a hall with key return due at 21:00. The venue charged ¥50 after recording a 21:03 system entry, but the group says keys were handed over before nine. Both sides have agreed to check the attendant’s slip before the bill is finalized.",
    role: "Community group treasurer",
    objective: "Explain the scope of the fee clause, identify the right record, and propose a conditional resolution.",
    reference: {"simplified": "第2条：基本费用包含例行清扫\n附件A：21:00后交还钥匙，超时费50元\n系统录入：21:03｜待核验：值班员签收时间", "traditional": "第2條：基本費用包含例行清掃\n附件A：21:00後交還鑰匙，超時費50元\n系統錄入：21:03｜待核驗：值班員簽收時間", "label": "Fictional venue agreement and receipt", "translation": "Clause 2: routine cleaning is included in the base fee.\nAppendix A: keys returned after 21:00 incur a ¥50 overtime charge.\nSystem entry 21:03. Attendant receipt time still to be checked."},
    turns: [
      {
        speaker: "Venue representative",
        line: {"simplified": "协议里的‘费用包含例行清扫’，是否也包含超时使用费？", "traditional": "協議裡的‘費用包含例行清掃’，是否也包含超時使用費？", "translation": "Does the clause saying the fee includes routine cleaning also cover overtime?", "pinyin": "xié yì lǐ de ‘ fèi yòng bāo hán lì xíng qīng sǎo ’， shì fǒu yě bāo hán chāo shí shǐ yòng fèi?", "zhuyin": "ㄒㄧㄝˊ ㄧˋ ㄌㄧˇ ˙ㄉㄜ ‘ ㄈㄟˋ ㄩㄥˋ ㄅㄠ ㄏㄢˊ ㄌㄧˋ ㄒㄧㄥˊ ㄑㄧㄥ ㄙㄠˇ ’， ㄕˋ ㄈㄡˇ ㄧㄝˇ ㄅㄠ ㄏㄢˊ ㄔㄠ ㄕˊ ㄕˇ ㄩㄥˋ ㄈㄟˋ？"},
        choices: [
          {"simplified": "既然写了包含清扫，任何额外收费都没有依据。", "traditional": "既然寫了包含清掃，任何額外收費都沒有依據。", "translation": "Since it says cleaning is included, no extra fees can have any basis.", "pinyin": "jì rán xiě le bāo hán qīng sǎo, rèn hé é wài shōu fèi dōu méi yǒu yī jù.", "zhuyin": "ㄐㄧˋ ㄖㄢˊ ㄒㄧㄝˇ ˙ㄌㄜ ㄅㄠ ㄏㄢˊ ㄑㄧㄥ ㄙㄠˇ， ㄖㄣˋ ㄏㄜˊ ㄜˊ ㄨㄞˋ ㄕㄡ ㄈㄟˋ ㄉㄡ ㄇㄟˊ ㄧㄡˇ ㄧ ㄐㄩˋ。", "feedback": "The cleaning clause does not address the separately defined overtime charge."},
          {"simplified": "两项费用的适用条件不同。例行清扫已包含，超过约定时间交还钥匙才适用附件A。", "traditional": "兩項費用的適用條件不同。例行清掃已包含，超過約定時間交還鑰匙才適用附件A。", "translation": "The conditions differ. Cleaning is included, and Appendix A applies only when keys are returned after the agreed time.", "pinyin": "liǎng xiàng fèi yòng de shì yòng tiáo jiàn bù tóng. lì xíng qīng sǎo yǐ bāo hán, chāo guò yuē dìng shí jiān jiāo huán yào shi cái shì yòng fù jiàn A。", "zhuyin": "ㄌㄧㄤˇ ㄒㄧㄤˋ ㄈㄟˋ ㄩㄥˋ ˙ㄉㄜ ㄕˋ ㄩㄥˋ ㄊㄧㄠˊ ㄐㄧㄢˋ ㄅㄨˋ ㄊㄨㄥˊ。 ㄌㄧˋ ㄒㄧㄥˊ ㄑㄧㄥ ㄙㄠˇ ㄧˇ ㄅㄠ ㄏㄢˊ， ㄔㄠ ㄍㄨㄛˋ ㄩㄝ ㄉㄧㄥˋ ㄕˊ ㄐㄧㄢ ㄐㄧㄠ ㄏㄨㄢˊ ㄧㄠˋ ˙ㄕ ㄘㄞˊ ㄕˋ ㄩㄥˋ ㄈㄨˋ ㄐㄧㄢˋ A。", "feedback": "You identify the specific fee and the fact that triggers it."},
        ],
        answer: 1,
        repair: {"simplified": "附件A另列超时费。发生什么情况时才会触发这一项？", "traditional": "附件A另列超時費。發生什麼情況時才會觸發這一項？", "translation": "Appendix A separately lists overtime. What actually triggers that charge?", "pinyin": "fù jiàn A lìng liè chāo shí fèi. fā shēng shén me qíng kuàng shí cái huì chù fā zhè yī xiàng?", "zhuyin": "ㄈㄨˋ ㄐㄧㄢˋ A ㄌㄧㄥˋ ㄌㄧㄝˋ ㄔㄠ ㄕˊ ㄈㄟˋ。 ㄈㄚ ㄕㄥ ㄕㄣˊ ˙ㄇㄜ ㄑㄧㄥˊ ㄎㄨㄤˋ ㄕˊ ㄘㄞˊ ㄏㄨㄟˋ ㄔㄨˋ ㄈㄚ ㄓㄜˋ ㄧ ㄒㄧㄤˋ？"},
      },
      {
        speaker: "Venue representative",
        line: {"simplified": "系统录入是九点零三。我们是不是已经可以认定超时？", "traditional": "系統錄入是九點零三。我們是不是已經可以認定超時？", "translation": "The system entry is 9:03. Can we already conclude the return was late?", "pinyin": "xì tǒng lù rù shì jiǔ diǎn líng sān. wǒ men shì bú shì yǐ jīng kě yǐ rèn dìng chāo shí?", "zhuyin": "ㄒㄧˋ ㄊㄨㄥˇ ㄌㄨˋ ㄖㄨˋ ㄕˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄙㄢ。 ㄨㄛˇ ˙ㄇㄣ ㄕˋ ㄅㄨˊ ㄕˋ ㄧˇ ㄐㄧㄥ ㄎㄜˇ ㄧˇ ㄖㄣˋ ㄉㄧㄥˋ ㄔㄠ ㄕˊ？"},
        choices: [
          {"simplified": "录入时间不一定是交还时间。有鉴于此，请先调出值班员签收的记录。", "traditional": "錄入時間不一定是交還時間。有鑑於此，請先調出值班員簽收的記錄。", "translation": "Data entry time may differ from return time. In light of that, please pull the attendant’s receipt record first.", "pinyin": "lù rù shí jiān bù yí dìng shì jiāo huán shí jiān. yǒu jiàn yú cǐ, qǐng xiān diào chū zhí bān yuán qiān shōu de jì lù.", "zhuyin": "ㄌㄨˋ ㄖㄨˋ ㄕˊ ㄐㄧㄢ ㄅㄨˋ ㄧˊ ㄉㄧㄥˋ ㄕˋ ㄐㄧㄠ ㄏㄨㄢˊ ㄕˊ ㄐㄧㄢ。 ㄧㄡˇ ㄐㄧㄢˋ ㄩˊ ㄘˇ， ㄑㄧㄥˇ ㄒㄧㄢ ㄉㄧㄠˋ ㄔㄨ ㄓˊ ㄅㄢ ㄩㄢˊ ㄑㄧㄢ ㄕㄡ ˙ㄉㄜ ㄐㄧˋ ㄌㄨˋ。", "feedback": "You identify why the existing timestamp is inconclusive and name the needed record."},
          {"simplified": "系统显示九点零三，所以实际一定是九点零三。", "traditional": "系統顯示九點零三，所以實際一定是九點零三。", "translation": "The system shows 9:03, so the return itself must have been at 9:03.", "pinyin": "xì tǒng xiǎn shì jiǔ diǎn líng sān, suǒ yǐ shí jì yí dìng shì jiǔ diǎn líng sān.", "zhuyin": "ㄒㄧˋ ㄊㄨㄥˇ ㄒㄧㄢˇ ㄕˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄙㄢ， ㄙㄨㄛˇ ㄧˇ ㄕˊ ㄐㄧˋ ㄧˊ ㄉㄧㄥˋ ㄕˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄌㄧㄥˊ ㄙㄢ。", "feedback": "The agreement refers to the actual handover. A later system entry cannot settle it alone."},
        ],
        answer: 0,
        repair: {"simplified": "如果值班员先收钥匙，几分钟后才录入，哪个时间更符合附件条件？", "traditional": "如果值班員先收鑰匙，幾分鐘後才錄入，哪個時間更符合附件條件？", "translation": "If the attendant received the key and entered it a few minutes later, which time fits the appendix?", "pinyin": "rú guǒ zhí bān yuán xiān shōu yào shi, jǐ fēn zhōng hòu cái lù rù, nǎ ge shí jiān gèng fú hé fù jiàn tiáo jiàn?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄓˊ ㄅㄢ ㄩㄢˊ ㄒㄧㄢ ㄕㄡ ㄧㄠˋ ˙ㄕ， ㄐㄧˇ ㄈㄣ ㄓㄨㄥ ㄏㄡˋ ㄘㄞˊ ㄌㄨˋ ㄖㄨˋ， ㄋㄚˇ ˙ㄍㄜ ㄕˊ ㄐㄧㄢ ㄍㄥˋ ㄈㄨˊ ㄏㄜˊ ㄈㄨˋ ㄐㄧㄢˋ ㄊㄧㄠˊ ㄐㄧㄢˋ？"},
      },
      {
        speaker: "Venue representative",
        line: {"simplified": "签收单找到了，写的是八点五十八，值班员在旁边签字了。你们建议怎么办？", "traditional": "簽收單找到了，寫的是八點五十八，值班員在旁邊簽字了。你們建議怎麼辦？", "translation": "We found the slip. It says 8:58 and has the attendant’s signature. What do you propose?", "pinyin": "qiān shōu dān zhǎo dào le, xiě de shì bā diǎn wǔ shí bā, zhí bān yuán zài páng biān qiān zì le. nǐ men jiàn yì zěn me bàn?", "zhuyin": "ㄑㄧㄢ ㄕㄡ ㄉㄢ ㄓㄠˇ ㄉㄠˋ ˙ㄌㄜ， ㄒㄧㄝˇ ˙ㄉㄜ ㄕˋ ㄅㄚ ㄉㄧㄢˇ ㄨˇ ㄕˊ ㄅㄚ， ㄓˊ ㄅㄢ ㄩㄢˊ ㄗㄞˋ ㄆㄤˊ ㄅㄧㄢ ㄑㄧㄢ ㄗˋ ˙ㄌㄜ。 ㄋㄧˇ ˙ㄇㄣ ㄐㄧㄢˋ ㄧˋ ㄗㄣˇ ˙ㄇㄜ ㄅㄢˋ？"},
        choices: [
          {"simplified": "请退回整个场地费用，因为系统有误。", "traditional": "請退回整個場地費用，因為系統有誤。", "translation": "Refund the entire venue fee because the system entry was wrong.", "pinyin": "qǐng tuì huí zhěng gè chǎng dì fèi yòng, yīn wèi xì tǒng yǒu wù.", "zhuyin": "ㄑㄧㄥˇ ㄊㄨㄟˋ ㄏㄨㄟˊ ㄓㄥˇ ㄍㄜˋ ㄔㄤˇ ㄉㄧˋ ㄈㄟˋ ㄩㄥˋ， ㄧㄣ ㄨㄟˋ ㄒㄧˋ ㄊㄨㄥˇ ㄧㄡˇ ㄨˋ。", "feedback": "The evidence affects the overtime charge. It doesn’t show the base fee was incorrect."},
          {"simplified": "如果双方确认这张签收单对应本次活动，请撤销五十元超时费，并把更正后的单据发给我们。", "traditional": "如果雙方確認這張簽收單對應本次活動，請撤銷五十元超時費，並把更正後的單據發給我們。", "translation": "If both sides confirm this slip is for our event, please remove the ¥50 charge and send us the corrected receipt.", "pinyin": "rú guǒ shuāng fāng què rèn zhè zhāng qiān shōu dān duì yìng běn cì huó dòng, qǐng chè xiāo wǔ shí yuán chāo shí fèi, bìng bǎ gēng zhèng hòu de dān jù fā gěi wǒ men.", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄕㄨㄤ ㄈㄤ ㄑㄩㄝˋ ㄖㄣˋ ㄓㄜˋ ㄓㄤ ㄑㄧㄢ ㄕㄡ ㄉㄢ ㄉㄨㄟˋ ㄧㄥˋ ㄅㄣˇ ㄘˋ ㄏㄨㄛˊ ㄉㄨㄥˋ， ㄑㄧㄥˇ ㄔㄜˋ ㄒㄧㄠ ㄨˇ ㄕˊ ㄩㄢˊ ㄔㄠ ㄕˊ ㄈㄟˋ， ㄅㄧㄥˋ ㄅㄚˇ ㄍㄥ ㄓㄥˋ ㄏㄡˋ ˙ㄉㄜ ㄉㄢ ㄐㄩˋ ㄈㄚ ㄍㄟˇ ㄨㄛˇ ˙ㄇㄣ。", "feedback": "You tie the remedy to the verified record and ask for a corrected document."},
        ],
        answer: 1,
        repair: {"simplified": "目前核对的是五十元超时费。你要改的是哪一项单据？", "traditional": "目前核對的是五十元超時費。你要改的是哪一項單據？", "translation": "We’re reviewing the ¥50 overtime fee. Which line should the corrected receipt change?", "pinyin": "mù qián hé duì de shì wǔ shí yuán chāo shí fèi. nǐ yào gǎi de shì nǎ yī xiàng dān jù?", "zhuyin": "ㄇㄨˋ ㄑㄧㄢˊ ㄏㄜˊ ㄉㄨㄟˋ ˙ㄉㄜ ㄕˋ ㄨˇ ㄕˊ ㄩㄢˊ ㄔㄠ ㄕˊ ㄈㄟˋ。 ㄋㄧˇ ㄧㄠˋ ㄍㄞˇ ˙ㄉㄜ ㄕˋ ㄋㄚˇ ㄧ ㄒㄧㄤˋ ㄉㄢ ㄐㄩˋ？"},
      },
    ],
    closing: {"simplified": "确认是本次活动的签收单。我们取消超时费，今天发更正后的单据。", "traditional": "確認是本次活動的簽收單。我們取消超時費，今天發更正後的單據。", "translation": "It is the signed slip for your event. We’ll remove the charge and send the corrected receipt today.", "pinyin": "què rèn shì běn cì huó dòng de qiān shōu dān. wǒ men qǔ xiāo chāo shí fèi, jīn tiān fā gēng zhèng hòu de dān jù.", "zhuyin": "ㄑㄩㄝˋ ㄖㄣˋ ㄕˋ ㄅㄣˇ ㄘˋ ㄏㄨㄛˊ ㄉㄨㄥˋ ˙ㄉㄜ ㄑㄧㄢ ㄕㄡ ㄉㄢ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˇ ㄒㄧㄠ ㄔㄠ ㄕˊ ㄈㄟˋ， ㄐㄧㄣ ㄊㄧㄢ ㄈㄚ ㄍㄥ ㄓㄥˋ ㄏㄡˋ ˙ㄉㄜ ㄉㄢ ㄐㄩˋ。"},
    takeaway: "Refer to the exact clause and verify the fact that triggers it before stating a remedy. 有鉴于此 makes the link from evidence to request explicit.",
    transfer: {
      prompt: "A different agreement separately charges ¥80 for damaged equipment. The venue’s invoice lists ¥80 but gives no item or damage record. Ask for the evidence and frame when the fee would apply.",
      sample: {"simplified": "附件只对设备损坏另计费用。请先提供设备名称和损坏记录；核对之前，暂不确认这笔八十元费用。", "traditional": "附件只對設備損壞另計費用。請先提供設備名稱和損壞記錄；核對之前，暫不確認這筆八十元費用。", "translation": "The appendix separately charges only for damaged equipment. Please give us the item name and damage record first. We’ll hold off confirming the ¥80 charge until we check.", "pinyin": "fù jiàn zhǐ duì shè bèi sǔn huài lìng jì fèi yòng. qǐng xiān tí gōng shè bèi míng chēng hé sǔn huài jì lù; hé duì zhī qián, zàn bù què rèn zhè bǐ bā shí yuán fèi yòng.", "zhuyin": "ㄈㄨˋ ㄐㄧㄢˋ ㄓˇ ㄉㄨㄟˋ ㄕㄜˋ ㄅㄟˋ ㄙㄨㄣˇ ㄏㄨㄞˋ ㄌㄧㄥˋ ㄐㄧˋ ㄈㄟˋ ㄩㄥˋ。 ㄑㄧㄥˇ ㄒㄧㄢ ㄊㄧˊ ㄍㄨㄥ ㄕㄜˋ ㄅㄟˋ ㄇㄧㄥˊ ㄔㄥ ㄏㄜˊ ㄙㄨㄣˇ ㄏㄨㄞˋ ㄐㄧˋ ㄌㄨˋ； ㄏㄜˊ ㄉㄨㄟˋ ㄓ ㄑㄧㄢˊ， ㄗㄢˋ ㄅㄨˋ ㄑㄩㄝˋ ㄖㄣˋ ㄓㄜˋ ㄅㄧˇ ㄅㄚ ㄕˊ ㄩㄢˊ ㄈㄟˋ ㄩㄥˋ。"},
    },
  },
  "hsk-9-leadership": {
    brief: "An ordering-system pilot has run at two stores on weekdays. Company leadership wants a broader launch by the end of the month. Weekend order volumes are higher, and stores can keep the old workflow available for one more week.",
    role: "Rollout lead",
    objective: "Defend a phased decision and agree on a weekend threshold, who can stop, and what stores do if it is reached.",
    reference: {"simplified": "已试点：2家门店，只有工作日数据\n建议：周五再加2家，覆盖周末高峰\n暂停条件草案：任一门店单日漏单达3笔\n旧流程可并行保留一周", "traditional": "已試點：2家門店，只有工作日數據\n建議：週五再加2家，覆蓋週末高峰\n暫停條件草案：任一門店單日漏單達3筆\n舊流程可並行保留一週", "label": "Rollout decision note", "translation": "Pilot: two stores, weekday data only.\nProposed: add two Friday and observe the weekend peak.\nDraft pause trigger: any store hits three missed orders in a day.\nOld workflow can stay available one week."},
    turns: [
      {
        speaker: "Operations executive",
        line: {"simplified": "工作日已经稳定。要不要周五把其他门店一次切过去？", "traditional": "工作日已經穩定。要不要週五把其他門店一次切過去？", "translation": "Weekdays are stable already. Should we switch all other stores on Friday?", "pinyin": "gōng zuò rì yǐ jīng wěn dìng. yào bù yào zhōu wǔ bǎ qí tā mén diàn yī cì qiè guò qù?", "zhuyin": "ㄍㄨㄥ ㄗㄨㄛˋ ㄖˋ ㄧˇ ㄐㄧㄥ ㄨㄣˇ ㄉㄧㄥˋ。 ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄓㄡ ㄨˇ ㄅㄚˇ ㄑㄧˊ ㄊㄚ ㄇㄣˊ ㄉㄧㄢˋ ㄧ ㄘˋ ㄑㄧㄝˋ ㄍㄨㄛˋ ㄑㄩˋ？"},
        choices: [
          {"simplified": "归根结底还是要稳定接单。周五先加两家，用周末高峰验证，再由评审决定下一批。", "traditional": "歸根結底還是要穩定接單。週五先加兩家，用週末高峰驗證，再由評審決定下一批。", "translation": "Ultimately we need reliable order intake. Add two on Friday, validate weekend performance, then decide on the next cohort at review.", "pinyin": "guī gēn jié dǐ hái shì yào wěn dìng jiē dān. zhōu wǔ xiān jiā liǎng jiā, yòng zhōu mò gāo fēng yàn zhèng, zài yóu píng shěn jué dìng xià yī pī.", "zhuyin": "ㄍㄨㄟ ㄍㄣ ㄐㄧㄝˊ ㄉㄧˇ ㄏㄞˊ ㄕˋ ㄧㄠˋ ㄨㄣˇ ㄉㄧㄥˋ ㄐㄧㄝ ㄉㄢ。 ㄓㄡ ㄨˇ ㄒㄧㄢ ㄐㄧㄚ ㄌㄧㄤˇ ㄐㄧㄚ， ㄩㄥˋ ㄓㄡ ㄇㄛˋ ㄍㄠ ㄈㄥ ㄧㄢˋ ㄓㄥˋ， ㄗㄞˋ ㄧㄡˊ ㄆㄧㄥˊ ㄕㄣˇ ㄐㄩㄝˊ ㄉㄧㄥˋ ㄒㄧㄚˋ ㄧ ㄆㄧ。", "feedback": "You show forward movement while addressing the missing operating evidence."},
          {"simplified": "直接全部切换吧，工作日没问题，周末也一定没问题。", "traditional": "直接全部切換吧，工作日沒問題，週末也一定沒問題。", "translation": "Switch everyone. Weekdays were fine, so weekends will definitely be fine.", "pinyin": "zhí jiē quán bù qiè huàn ba, gōng zuò rì mò wèn tí, zhōu mò yě yí dìng méi wèn tí.", "zhuyin": "ㄓˊ ㄐㄧㄝ ㄑㄩㄢˊ ㄅㄨˋ ㄑㄧㄝˋ ㄏㄨㄢˋ ˙ㄅㄚ， ㄍㄨㄥ ㄗㄨㄛˋ ㄖˋ ㄇㄛˋ ㄨㄣˋ ㄊㄧˊ， ㄓㄡ ㄇㄛˋ ㄧㄝˇ ㄧˊ ㄉㄧㄥˋ ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ。", "feedback": "The evidence does not cover weekend load. That conclusion overstates what the pilot showed."},
        ],
        answer: 0,
        repair: {"simplified": "周末的订单量跟工作日不同。有没有小范围验证的安排？", "traditional": "週末的訂單量跟工作日不同。有沒有小範圍驗證的安排？", "translation": "Weekend order volumes differ. Is there a way to test on a smaller scale?", "pinyin": "zhōu mò de dìng dān liàng gēn gōng zuò rì bù tóng. yǒu méi yǒu xiǎo fàn wéi yàn zhèng de ān pái?", "zhuyin": "ㄓㄡ ㄇㄛˋ ˙ㄉㄜ ㄉㄧㄥˋ ㄉㄢ ㄌㄧㄤˋ ㄍㄣ ㄍㄨㄥ ㄗㄨㄛˋ ㄖˋ ㄅㄨˋ ㄊㄨㄥˊ。 ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄒㄧㄠˇ ㄈㄢˋ ㄨㄟˊ ㄧㄢˋ ㄓㄥˋ ˙ㄉㄜ ㄢ ㄆㄞˊ？"},
      },
      {
        speaker: "Operations executive",
        line: {"simplified": "如果周六一家门店漏单三笔，需要等我周一开完会再停吗？", "traditional": "如果週六一家門店漏單三筆，需要等我週一開完會再停嗎？", "translation": "If one store misses three orders Saturday, do we wait for my meeting Monday to stop?", "pinyin": "rú guǒ zhōu liù yī jiā mén diàn lòu dān sān bǐ, xū yào děng wǒ zhōu yī kāi wán huì zài tíng ma?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄓㄡ ㄌㄧㄡˋ ㄧ ㄐㄧㄚ ㄇㄣˊ ㄉㄧㄢˋ ㄌㄡˋ ㄉㄢ ㄙㄢ ㄅㄧˇ， ㄒㄩ ㄧㄠˋ ㄉㄥˇ ㄨㄛˇ ㄓㄡ ㄧ ㄎㄞ ㄨㄢˊ ㄏㄨㄟˋ ㄗㄞˋ ㄊㄧㄥˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "先照常扩店，等所有门店的数据汇总后再决定。", "traditional": "先照常擴店，等所有門店的數據彙總後再決定。", "translation": "Keep expanding until all store data is aggregated.", "pinyin": "xiān zhào cháng kuò diàn, děng suǒ yǒu mén diàn de shù jù huì zǒng hòu zài jué dìng.", "zhuyin": "ㄒㄧㄢ ㄓㄠˋ ㄔㄤˊ ㄎㄨㄛˋ ㄉㄧㄢˋ， ㄉㄥˇ ㄙㄨㄛˇ ㄧㄡˇ ㄇㄣˊ ㄉㄧㄢˋ ˙ㄉㄜ ㄕㄨˋ ㄐㄩˋ ㄏㄨㄟˋ ㄗㄨㄥˇ ㄏㄡˋ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ。", "feedback": "That delays action after the agreed trigger and can expose more stores to the same issue."},
          {"simplified": "不等周一。达到三笔时，运营值班主管立即暂停扩店，并通知该批门店切回原流程。", "traditional": "不等週一。達到三筆時，運營值班主管立即暫停擴店，並通知該批門店切回原流程。", "translation": "Don’t wait until Monday. At three missed orders, the duty operations lead pauses expansion immediately and tells this cohort to return to the old process.", "pinyin": "bù děng zhōu yī. dá dào sān bǐ shí, yùn yíng zhí bān zhǔ guǎn lì jí zàn tíng kuò diàn, bìng tōng zhī gāi pī mén diàn qiè huí yuán liú chéng.", "zhuyin": "ㄅㄨˋ ㄉㄥˇ ㄓㄡ ㄧ。 ㄉㄚˊ ㄉㄠˋ ㄙㄢ ㄅㄧˇ ㄕˊ， ㄩㄣˋ ㄧㄥˊ ㄓˊ ㄅㄢ ㄓㄨˇ ㄍㄨㄢˇ ㄌㄧˋ ㄐㄧˊ ㄗㄢˋ ㄊㄧㄥˊ ㄎㄨㄛˋ ㄉㄧㄢˋ， ㄅㄧㄥˋ ㄊㄨㄥ ㄓ ㄍㄞ ㄆㄧ ㄇㄣˊ ㄉㄧㄢˋ ㄑㄧㄝˋ ㄏㄨㄟˊ ㄩㄢˊ ㄌㄧㄡˊ ㄔㄥˊ。", "feedback": "You assign immediate decision authority and an action that matches the trigger."},
        ],
        answer: 1,
        repair: {"simplified": "既然单店达到三笔就触发暂停，谁在周末当班能执行？", "traditional": "既然單店達到三筆就觸發暫停，誰在週末當班能執行？", "translation": "If three missed orders at one store triggers a pause, who on duty can act over the weekend?", "pinyin": "jì rán dān diàn dá dào sān bǐ jiù chù fā zàn tíng, shuí zài zhōu mò dāng bān néng zhí xíng?", "zhuyin": "ㄐㄧˋ ㄖㄢˊ ㄉㄢ ㄉㄧㄢˋ ㄉㄚˊ ㄉㄠˋ ㄙㄢ ㄅㄧˇ ㄐㄧㄡˋ ㄔㄨˋ ㄈㄚ ㄗㄢˋ ㄊㄧㄥˊ， ㄕㄨㄟˊ ㄗㄞˋ ㄓㄡ ㄇㄛˋ ㄉㄤ ㄅㄢ ㄋㄥˊ ㄓˊ ㄒㄧㄥˊ？"},
      },
      {
        speaker: "Operations executive",
        line: {"simplified": "切回时已经在新系统里接到的订单怎么处理？", "traditional": "切回時已經在新系統裡接到的訂單怎麼處理？", "translation": "When switching back, what happens to orders already accepted in the new system?", "pinyin": "qiè huí shí yǐ jīng zài xīn xì tǒng lǐ jiē dào de dìng dān zěn me chǔ lǐ?", "zhuyin": "ㄑㄧㄝˋ ㄏㄨㄟˊ ㄕˊ ㄧˇ ㄐㄧㄥ ㄗㄞˋ ㄒㄧㄣ ㄒㄧˋ ㄊㄨㄥˇ ㄌㄧˇ ㄐㄧㄝ ㄉㄠˋ ˙ㄉㄜ ㄉㄧㄥˋ ㄉㄢ ㄗㄣˇ ˙ㄇㄜ ㄔㄨˇ ㄌㄧˇ？"},
        choices: [
          {"simplified": "先导出并核对已接订单，指定一人处理这批订单，再通知门店用旧流程接新单。周二复盘。", "traditional": "先導出並核對已接訂單，指定一人處理這批訂單，再通知門店用舊流程接新單。週二覆盤。", "translation": "Export and verify accepted orders first. Name one person to handle them, then tell stores to use the old workflow for new orders. Review Tuesday.", "pinyin": "xiān dǎo chū bìng hé duì yǐ jiē dìng dān, zhǐ dìng yī rén chǔ lǐ zhè pī dìng dān, zài tōng zhī mén diàn yòng jiù liú chéng jiē xīn dān. zhōu èr fù pán.", "zhuyin": "ㄒㄧㄢ ㄉㄠˇ ㄔㄨ ㄅㄧㄥˋ ㄏㄜˊ ㄉㄨㄟˋ ㄧˇ ㄐㄧㄝ ㄉㄧㄥˋ ㄉㄢ， ㄓˇ ㄉㄧㄥˋ ㄧ ㄖㄣˊ ㄔㄨˇ ㄌㄧˇ ㄓㄜˋ ㄆㄧ ㄉㄧㄥˋ ㄉㄢ， ㄗㄞˋ ㄊㄨㄥ ㄓ ㄇㄣˊ ㄉㄧㄢˋ ㄩㄥˋ ㄐㄧㄡˋ ㄌㄧㄡˊ ㄔㄥˊ ㄐㄧㄝ ㄒㄧㄣ ㄉㄢ。 ㄓㄡ ㄦˋ ㄈㄨˋ ㄆㄢˊ。", "feedback": "You distinguish in-flight orders from new orders and prevent both loss and double entry."},
          {"simplified": "让门店把新旧系统里的订单全部重新录入，问题自然就解决了。", "traditional": "讓門店把新舊系統裡的訂單全部重新錄入，問題自然就解決了。", "translation": "Have stores re-enter every order from both systems. That will take care of it.", "pinyin": "ràng mén diàn bǎ xīn jiù xì tǒng lǐ de dìng dān quán bù chóng xīn lù rù, wèn tí zì rán jiù jiě jué le.", "zhuyin": "ㄖㄤˋ ㄇㄣˊ ㄉㄧㄢˋ ㄅㄚˇ ㄒㄧㄣ ㄐㄧㄡˋ ㄒㄧˋ ㄊㄨㄥˇ ㄌㄧˇ ˙ㄉㄜ ㄉㄧㄥˋ ㄉㄢ ㄑㄩㄢˊ ㄅㄨˋ ㄔㄨㄥˊ ㄒㄧㄣ ㄌㄨˋ ㄖㄨˋ， ㄨㄣˋ ㄊㄧˊ ㄗˋ ㄖㄢˊ ㄐㄧㄡˋ ㄐㄧㄝˇ ㄐㄩㄝˊ ˙ㄌㄜ。", "feedback": "Re-entering every order can duplicate accepted orders and obscures ownership."},
        ],
        answer: 0,
        repair: {"simplified": "哪些订单已经接到了？切回以后，谁负责核对它们？", "traditional": "哪些訂單已經接到了？切回以後，誰負責核對它們？", "translation": "Which orders were already accepted, and who will reconcile them after switching back?", "pinyin": "nǎ xiē dìng dān yǐ jīng jiē dào le? qiè huí yǐ hòu, shuí fù zé hé duì tā men?", "zhuyin": "ㄋㄚˇ ㄒㄧㄝ ㄉㄧㄥˋ ㄉㄢ ㄧˇ ㄐㄧㄥ ㄐㄧㄝ ㄉㄠˋ ˙ㄌㄜ？ ㄑㄧㄝˋ ㄏㄨㄟˊ ㄧˇ ㄏㄡˋ， ㄕㄨㄟˊ ㄈㄨˋ ㄗㄜˊ ㄏㄜˊ ㄉㄨㄟˋ ㄊㄚ ˙ㄇㄣ？"},
      },
    ],
    closing: {"simplified": "同意周五只加两家。值班主管守三笔线，保留旧流程，周二按周末数据复审。", "traditional": "同意週五只加兩家。值班主管守三筆線，保留舊流程，週二按週末數據複審。", "translation": "Agreed. Add just two stores Friday. The duty lead acts at three missed orders, keeps the fallback, and reviews the weekend data Tuesday.", "pinyin": "tóng yì zhōu wǔ zhǐ jiā liǎng jiā. zhí bān zhǔ guǎn shǒu sān bǐ xiàn, bǎo liú jiù liú chéng, zhōu èr àn zhōu mò shù jù fù shěn.", "zhuyin": "ㄊㄨㄥˊ ㄧˋ ㄓㄡ ㄨˇ ㄓˇ ㄐㄧㄚ ㄌㄧㄤˇ ㄐㄧㄚ。 ㄓˊ ㄅㄢ ㄓㄨˇ ㄍㄨㄢˇ ㄕㄡˇ ㄙㄢ ㄅㄧˇ ㄒㄧㄢˋ， ㄅㄠˇ ㄌㄧㄡˊ ㄐㄧㄡˋ ㄌㄧㄡˊ ㄔㄥˊ， ㄓㄡ ㄦˋ ㄢˋ ㄓㄡ ㄇㄛˋ ㄕㄨˋ ㄐㄩˋ ㄈㄨˋ ㄕㄣˇ。"},
    takeaway: "A staged decision has an owner, an observable threshold, and a defined action. When switching workflows, separate work already accepted from new work.",
    transfer: {
      prompt: "One pilot store reports duplicate orders instead of missed orders. Define a stop condition and explain what to do with orders already accepted.",
      sample: {"simplified": "若同一门店一天出现两笔重复订单，就由值班主管暂停扩店。先核对已接订单并去重，再切回旧流程处理新单。", "traditional": "若同一門店一天出現兩筆重複訂單，就由值班主管暫停擴店。先核對已接訂單並去重，再切回舊流程處理新單。", "translation": "If one store produces two duplicate orders in a day, the duty lead pauses expansion. Reconcile and deduplicate accepted orders first, then use the old process for new orders.", "pinyin": "ruò tóng yī mén diàn yī tiān chū xiàn liǎng bǐ chóng fù dìng dān, jiù yóu zhí bān zhǔ guǎn zàn tíng kuò diàn. xiān hé duì yǐ jiē dìng dān bìng qù zhòng, zài qiè huí jiù liú chéng chǔ lǐ xīn dān.", "zhuyin": "ㄖㄨㄛˋ ㄊㄨㄥˊ ㄧ ㄇㄣˊ ㄉㄧㄢˋ ㄧ ㄊㄧㄢ ㄔㄨ ㄒㄧㄢˋ ㄌㄧㄤˇ ㄅㄧˇ ㄔㄨㄥˊ ㄈㄨˋ ㄉㄧㄥˋ ㄉㄢ， ㄐㄧㄡˋ ㄧㄡˊ ㄓˊ ㄅㄢ ㄓㄨˇ ㄍㄨㄢˇ ㄗㄢˋ ㄊㄧㄥˊ ㄎㄨㄛˋ ㄉㄧㄢˋ。 ㄒㄧㄢ ㄏㄜˊ ㄉㄨㄟˋ ㄧˇ ㄐㄧㄝ ㄉㄧㄥˋ ㄉㄢ ㄅㄧㄥˋ ㄑㄩˋ ㄓㄨㄥˋ， ㄗㄞˋ ㄑㄧㄝˋ ㄏㄨㄟˊ ㄐㄧㄡˋ ㄌㄧㄡˊ ㄔㄥˊ ㄔㄨˇ ㄌㄧˇ ㄒㄧㄣ ㄉㄢ。"},
    },
  },
  "hsk-9-disruption-briefing": {
    brief: "A 14:00 direct shuttle for 14 travelers has been canceled. Six replacement seats at 14:20 reach the venue around 14:50. Four travelers must check in by 15:00 and two accompanying interpreters need to stay with them. Eight others can arrive by 16:00. A second vehicle is still unconfirmed.",
    role: "Group trip coordinator",
    objective: "Use the six seats fairly, keep the waiting group in one place, and communicate a timed fallback without making a false promise.",
    reference: {"simplified": "首车14:20北门出发｜确认6座｜预计14:50到\n15:00前登记：4人＋2名随行口译\n16:00前登记：8人\n第二辆车待确认｜14:10更新", "traditional": "首車14:20北門出發｜確認6座｜預計14:50到\n15:00前登記：4人＋2名隨行口譯\n16:00前登記：8人\n第二輛車待確認｜14:10更新", "label": "Dispatch board", "translation": "First vehicle 14:20 North Gate. Six seats confirmed. ETA 14:50.\n15:00 check-in: four travelers and two accompanying interpreters.\n16:00 check-in: eight travelers.\nSecond vehicle pending. Update 14:10."},
    turns: [
      {
        speaker: "Dispatch liaison",
        line: {"simplified": "首车只有六座。按排队顺序坐，还是按登记时间安排？", "traditional": "首車只有六座。按排隊順序坐，還是按登記時間安排？", "translation": "The first vehicle has six seats. First come, first served, or allocate by check-in time?", "pinyin": "shǒu chē zhǐ yǒu liù zuò. àn pái duì shùn xù zuò, hái shì àn dēng jì shí jiān ān pái?", "zhuyin": "ㄕㄡˇ ㄔㄜ ㄓˇ ㄧㄡˇ ㄌㄧㄡˋ ㄗㄨㄛˋ。 ㄢˋ ㄆㄞˊ ㄉㄨㄟˋ ㄕㄨㄣˋ ㄒㄩˋ ㄗㄨㄛˋ， ㄏㄞˊ ㄕˋ ㄢˋ ㄉㄥ ㄐㄧˋ ㄕˊ ㄐㄧㄢ ㄢ ㄆㄞˊ？"},
        choices: [
          {"simplified": "四位旅客先走，另外两座给排在最前面的两位，口译后面再走。", "traditional": "四位旅客先走，另外兩座給排在最前面的兩位，口譯後面再走。", "translation": "Send the four travelers and the two people at the front of the line; the interpreters can go later.", "pinyin": "sì wèi lǚ kè xiān zǒu, lìng wài liǎng zuò gěi pái zài zuì qián miàn de liǎng wèi, kǒu yì hòu miàn zài zǒu.", "zhuyin": "ㄙˋ ㄨㄟˋ ㄌㄩˇ ㄎㄜˋ ㄒㄧㄢ ㄗㄡˇ， ㄌㄧㄥˋ ㄨㄞˋ ㄌㄧㄤˇ ㄗㄨㄛˋ ㄍㄟˇ ㄆㄞˊ ㄗㄞˋ ㄗㄨㄟˋ ㄑㄧㄢˊ ㄇㄧㄢˋ ˙ㄉㄜ ㄌㄧㄤˇ ㄨㄟˋ， ㄎㄡˇ ㄧˋ ㄏㄡˋ ㄇㄧㄢˋ ㄗㄞˋ ㄗㄡˇ。", "feedback": "This fills all six seats but separates the interpreters from the group that needs them."},
          {"simplified": "四位旅客三点前要登记，两名随行口译必须一起到。六个确认位给这组，其余八位等第二个方案。", "traditional": "四位旅客三點前要登記，兩名隨行口譯必須一起到。六個確認位給這組，其餘八位等第二個方案。", "translation": "Four travelers must check in by three and both interpreters need to arrive with them. Give this group the six confirmed seats and keep the other eight for the second option.", "pinyin": "sì wèi lǚ kè sān diǎn qián yào dēng jì, liǎng míng suí xíng kǒu yì bì xū yì qǐ dào. liù gè què rèn wèi gěi zhè zǔ, qí yú bā wèi děng dì èr gè fāng àn.", "zhuyin": "ㄙˋ ㄨㄟˋ ㄌㄩˇ ㄎㄜˋ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄧㄠˋ ㄉㄥ ㄐㄧˋ， ㄌㄧㄤˇ ㄇㄧㄥˊ ㄙㄨㄟˊ ㄒㄧㄥˊ ㄎㄡˇ ㄧˋ ㄅㄧˋ ㄒㄩ ㄧˋ ㄑㄧˇ ㄉㄠˋ。 ㄌㄧㄡˋ ㄍㄜˋ ㄑㄩㄝˋ ㄖㄣˋ ㄨㄟˋ ㄍㄟˇ ㄓㄜˋ ㄗㄨˇ， ㄑㄧˊ ㄩˊ ㄅㄚ ㄨㄟˋ ㄉㄥˇ ㄉㄧˋ ㄦˋ ㄍㄜˋ ㄈㄤ ㄢˋ。", "feedback": "The allocation meets the earliest deadline and keeps people who need to work together on the same transfer."},
        ],
        answer: 1,
        repair: {"simplified": "四位旅客登记时需要谁在场？把口译留下会不会影响三点的登记？", "traditional": "四位旅客登記時需要誰在場？把口譯留下會不會影響三點的登記？", "translation": "Who needs to be at the four travelers’ check-in? Would leaving the interpreters behind interfere with it?", "pinyin": "sì wèi lǚ kè dēng jì shí xū yào shuí zài chǎng? bǎ kǒu yì liú xià huì bú huì yǐng xiǎng sān diǎn de dēng jì?", "zhuyin": "ㄙˋ ㄨㄟˋ ㄌㄩˇ ㄎㄜˋ ㄉㄥ ㄐㄧˋ ㄕˊ ㄒㄩ ㄧㄠˋ ㄕㄨㄟˊ ㄗㄞˋ ㄔㄤˇ？ ㄅㄚˇ ㄎㄡˇ ㄧˋ ㄌㄧㄡˊ ㄒㄧㄚˋ ㄏㄨㄟˋ ㄅㄨˊ ㄏㄨㄟˋ ㄧㄥˇ ㄒㄧㄤˇ ㄙㄢ ㄉㄧㄢˇ ˙ㄉㄜ ㄉㄥ ㄐㄧˋ？"},
      },
      {
        speaker: "Dispatch liaison",
        line: {"simplified": "另一辆车还没确定。候补的八位也到北门等吗？", "traditional": "另一輛車還沒確定。候補的八位也到北門等嗎？", "translation": "The other vehicle is unconfirmed. Should the eight waiting passengers go to North Gate too?", "pinyin": "lìng yī liàng chē hái méi què dìng. hòu bǔ de bā wèi yě dào běi mén děng ma?", "zhuyin": "ㄌㄧㄥˋ ㄧ ㄌㄧㄤˋ ㄔㄜ ㄏㄞˊ ㄇㄟˊ ㄑㄩㄝˋ ㄉㄧㄥˋ。 ㄏㄡˋ ㄅㄨˇ ˙ㄉㄜ ㄅㄚ ㄨㄟˋ ㄧㄝˇ ㄉㄠˋ ㄅㄟˇ ㄇㄣˊ ㄉㄥˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "先请八位留在大厅服务台旁，只有拿到首车座位的六位去北门。十四点十分我再通报。", "traditional": "先請八位留在大廳服務檯旁，只有拿到首車座位的六位去北門。十四點十分我再通報。", "translation": "Ask the eight to wait by the lobby desk. Only the six with first-vehicle seats go to North Gate. I’ll update everyone at 14:10.", "pinyin": "xiān qǐng bā wèi liú zài dà tīng fú wù tái páng, zhǐ yǒu ná dào shǒu chē zuò wèi de liù wèi qù běi mén. shí sì diǎn shí fēn wǒ zài tōng bào.", "zhuyin": "ㄒㄧㄢ ㄑㄧㄥˇ ㄅㄚ ㄨㄟˋ ㄌㄧㄡˊ ㄗㄞˋ ㄉㄚˋ ㄊㄧㄥ ㄈㄨˊ ㄨˋ ㄊㄞˊ ㄆㄤˊ， ㄓˇ ㄧㄡˇ ㄋㄚˊ ㄉㄠˋ ㄕㄡˇ ㄔㄜ ㄗㄨㄛˋ ㄨㄟˋ ˙ㄉㄜ ㄌㄧㄡˋ ㄨㄟˋ ㄑㄩˋ ㄅㄟˇ ㄇㄣˊ。 ㄕˊ ㄙˋ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄨㄛˇ ㄗㄞˋ ㄊㄨㄥ ㄅㄠˋ。", "feedback": "Separate meeting points give the second group a staffed place to wait without crowding the first departure."},
          {"simplified": "都去北门，看到什么车就自己去问。", "traditional": "都去北門，看到什麼車就自己去問。", "translation": "Everyone go to North Gate and ask any vehicle you see.", "pinyin": "dōu qù běi mén, kàn dào shén me chē jiù zì jǐ qù wèn.", "zhuyin": "ㄉㄡ ㄑㄩˋ ㄅㄟˇ ㄇㄣˊ， ㄎㄢˋ ㄉㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄔㄜ ㄐㄧㄡˋ ㄗˋ ㄐㄧˇ ㄑㄩˋ ㄨㄣˋ。", "feedback": "That risks splitting the waiting group and sending someone to a vehicle they aren’t booked on."},
        ],
        answer: 0,
        repair: {"simplified": "现在北门只确认了首车。其余八位集中在哪里才能一起收到通知？", "traditional": "現在北門只確認了首車。其餘八位集中在哪裡才能一起收到通知？", "translation": "North Gate is only confirmed for the first vehicle. Where should the other eight wait together to get the update?", "pinyin": "xiàn zài běi mén zhǐ què rèn le shǒu chē. qí yú bā wèi jí zhōng zài nǎ lǐ cái néng yì qǐ shōu dào tōng zhī?", "zhuyin": "ㄒㄧㄢˋ ㄗㄞˋ ㄅㄟˇ ㄇㄣˊ ㄓˇ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄌㄜ ㄕㄡˇ ㄔㄜ。 ㄑㄧˊ ㄩˊ ㄅㄚ ㄨㄟˋ ㄐㄧˊ ㄓㄨㄥ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ ㄘㄞˊ ㄋㄥˊ ㄧˋ ㄑㄧˇ ㄕㄡ ㄉㄠˋ ㄊㄨㄥ ㄓ？"},
      },
      {
        speaker: "Dispatch liaison",
        line: {"simplified": "十四点十分到了，第二辆车仍在调度。现在怎么向大厅里的人说明？", "traditional": "十四點十分到了，第二輛車仍在調度。現在怎麼向大廳裡的人說明？", "translation": "It’s 14:10 and dispatch is still arranging the second vehicle. What should we tell the lobby group now?", "pinyin": "shí sì diǎn shí fēn dào le, dì èr liàng chē réng zài diào dù. xiàn zài zěn me xiàng dà tīng lǐ de rén shuō míng?", "zhuyin": "ㄕˊ ㄙˋ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄉㄠˋ ˙ㄌㄜ， ㄉㄧˋ ㄦˋ ㄌㄧㄤˋ ㄔㄜ ㄖㄥˊ ㄗㄞˋ ㄉㄧㄠˋ ㄉㄨˋ。 ㄒㄧㄢˋ ㄗㄞˋ ㄗㄣˇ ˙ㄇㄜ ㄒㄧㄤˋ ㄉㄚˋ ㄊㄧㄥ ㄌㄧˇ ˙ㄉㄜ ㄖㄣˊ ㄕㄨㄛ ㄇㄧㄥˊ？"},
        choices: [
          {"simplified": "告诉大家第二辆车马上从北门开，让他们现在过去。", "traditional": "告訴大家第二輛車馬上從北門開，讓他們現在過去。", "translation": "Tell everyone the second vehicle is leaving North Gate soon so they should head there now.", "pinyin": "gào su dà jiā dì èr liàng chē mǎ shàng cóng běi mén kāi, ràng tā men xiàn zài guò qù.", "zhuyin": "ㄍㄠˋ ˙ㄙㄨ ㄉㄚˋ ㄐㄧㄚ ㄉㄧˋ ㄦˋ ㄌㄧㄤˋ ㄔㄜ ㄇㄚˇ ㄕㄤˋ ㄘㄨㄥˊ ㄅㄟˇ ㄇㄣˊ ㄎㄞ， ㄖㄤˋ ㄊㄚ ˙ㄇㄣ ㄒㄧㄢˋ ㄗㄞˋ ㄍㄨㄛˋ ㄑㄩˋ。", "feedback": "Dispatch hasn’t confirmed a vehicle or pickup point. Keep the group together and give a reliable next update."},
          {"simplified": "目前已确认首车安排，第二辆车及发车点尚待核实。请继续在服务台等，十四点二十分前更新，并同时核对可赶上四点登记的备用车。", "traditional": "目前已確認首車安排，第二輛車及發車點尚待核實。請繼續在服務檯等，十四點二十分前更新，並同時核對可趕上四點登記的備用車。", "translation": "The first vehicle is confirmed; the second vehicle and pickup location are still unverified. Wait by the desk. We’ll update by 14:20 and check backup vehicles that can make the four o’clock deadline.", "pinyin": "mù qián yǐ què rèn shǒu chē ān pái, dì èr liàng chē jí fā chē diǎn shàng dài hé shí. qǐng jì xù zài fú wù tái děng, shí sì diǎn èr shí fēn qián gēng xīn, bìng tóng shí hé duì kě gǎn shàng sì diǎn dēng jì de bèi yòng chē.", "zhuyin": "ㄇㄨˋ ㄑㄧㄢˊ ㄧˇ ㄑㄩㄝˋ ㄖㄣˋ ㄕㄡˇ ㄔㄜ ㄢ ㄆㄞˊ， ㄉㄧˋ ㄦˋ ㄌㄧㄤˋ ㄔㄜ ㄐㄧˊ ㄈㄚ ㄔㄜ ㄉㄧㄢˇ ㄕㄤˋ ㄉㄞˋ ㄏㄜˊ ㄕˊ。 ㄑㄧㄥˇ ㄐㄧˋ ㄒㄩˋ ㄗㄞˋ ㄈㄨˊ ㄨˋ ㄊㄞˊ ㄉㄥˇ， ㄕˊ ㄙˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄈㄣ ㄑㄧㄢˊ ㄍㄥ ㄒㄧㄣ， ㄅㄧㄥˋ ㄊㄨㄥˊ ㄕˊ ㄏㄜˊ ㄉㄨㄟˋ ㄎㄜˇ ㄍㄢˇ ㄕㄤˋ ㄙˋ ㄉㄧㄢˇ ㄉㄥ ㄐㄧˋ ˙ㄉㄜ ㄅㄟˋ ㄩㄥˋ ㄔㄜ。", "feedback": "You separate facts from promises and give a new checkpoint linked to the later deadline."},
        ],
        answer: 1,
        repair: {"simplified": "车和上车点都没确认。能不能先说明什么已定、什么时候再更新？", "traditional": "車和上車點都沒確認。能不能先說明什麼已定、什麼時候再更新？", "translation": "Neither vehicle nor pickup point is confirmed. Can you say what we know and when you’ll update them?", "pinyin": "chē hé shàng chē diǎn dōu méi què rèn. néng bù néng xiān shuō míng shén me yǐ dìng, shén me shí hòu zài gēng xīn?", "zhuyin": "ㄔㄜ ㄏㄜˊ ㄕㄤˋ ㄔㄜ ㄉㄧㄢˇ ㄉㄡ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ。 ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄒㄧㄢ ㄕㄨㄛ ㄇㄧㄥˊ ㄕㄣˊ ˙ㄇㄜ ㄧˇ ㄉㄧㄥˋ、 ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄗㄞˋ ㄍㄥ ㄒㄧㄣ？"},
      },
    ],
    closing: {"simplified": "我会留在大厅服务台通知八位。首车照常去北门，备用方案确认后再安排下一组。", "traditional": "我會留在大廳服務檯通知八位。首車照常去北門，備用方案確認後再安排下一組。", "translation": "I’ll stay at the lobby desk to update the eight. The first group uses North Gate, and we’ll move the next group once the backup is confirmed.", "pinyin": "wǒ huì liú zài dà tīng fú wù tái tōng zhī bā wèi. shǒu chē zhào cháng qù běi mén, bèi yòng fāng àn què rèn hòu zài ān pái xià yī zǔ.", "zhuyin": "ㄨㄛˇ ㄏㄨㄟˋ ㄌㄧㄡˊ ㄗㄞˋ ㄉㄚˋ ㄊㄧㄥ ㄈㄨˊ ㄨˋ ㄊㄞˊ ㄊㄨㄥ ㄓ ㄅㄚ ㄨㄟˋ。 ㄕㄡˇ ㄔㄜ ㄓㄠˋ ㄔㄤˊ ㄑㄩˋ ㄅㄟˇ ㄇㄣˊ， ㄅㄟˋ ㄩㄥˋ ㄈㄤ ㄢˋ ㄑㄩㄝˋ ㄖㄣˋ ㄏㄡˋ ㄗㄞˋ ㄢ ㄆㄞˊ ㄒㄧㄚˋ ㄧ ㄗㄨˇ。"},
    takeaway: "Use 已确认, 预计, and 尚待确认 for three different levels of certainty. Tell each group where to wait and when the next update will come even if there is no new vehicle yet.",
    transfer: {
      prompt: "Four confirmed seats leave South Gate at 16:25. A larger vehicle may arrive by 17:00 but dispatch has not confirmed. Draft a bilingual-ready update assigning a waiting area and a 16:30 update.",
      sample: {"simplified": "南门十六点二十五分的车已确认四座。大车预计十七点前到，但尚未确认。其余旅客请在大厅服务台旁等候，十六点半再次更新。", "traditional": "南門十六點二十五分的車已確認四座。大車預計十七點前到，但尚未確認。其餘旅客請在大廳服務檯旁等候，十六點半再次更新。", "translation": "Four seats are confirmed on the 16:25 from South Gate. The larger vehicle is estimated before 17:00 but remains unconfirmed. Please wait by the lobby desk for another update at 16:30.", "pinyin": "nán mén shí liù diǎn èr shí wǔ fēn de chē yǐ què rèn sì zuò. dà chē yù jì shí qī diǎn qián dào, dàn shàng wèi què rèn. qí yú lǚ kè qǐng zài dà tīng fú wù tái páng děng hòu, shí liù diǎn bàn zài cì gēng xīn.", "zhuyin": "ㄋㄢˊ ㄇㄣˊ ㄕˊ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄨˇ ㄈㄣ ˙ㄉㄜ ㄔㄜ ㄧˇ ㄑㄩㄝˋ ㄖㄣˋ ㄙˋ ㄗㄨㄛˋ。 ㄉㄚˋ ㄔㄜ ㄩˋ ㄐㄧˋ ㄕˊ ㄑㄧ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄉㄠˋ， ㄉㄢˋ ㄕㄤˋ ㄨㄟˋ ㄑㄩㄝˋ ㄖㄣˋ。 ㄑㄧˊ ㄩˊ ㄌㄩˇ ㄎㄜˋ ㄑㄧㄥˇ ㄗㄞˋ ㄉㄚˋ ㄊㄧㄥ ㄈㄨˊ ㄨˋ ㄊㄞˊ ㄆㄤˊ ㄉㄥˇ ㄏㄡˋ， ㄕˊ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄗㄞˋ ㄘˋ ㄍㄥ ㄒㄧㄣ。"},
    },
  },
} satisfies Record<string, LessonInteraction>;
