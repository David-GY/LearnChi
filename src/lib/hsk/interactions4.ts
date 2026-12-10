import type { LessonInteraction } from "../interactionTypes";

export const interactions4 = {
  "hsk-4-meetings": {
    brief: "A Friday client review is coming up. The project team has two copies of the report with different prices, and Sales needs a checked copy by Wednesday at 3 p.m. You are wrapping up a short internal meeting.",
    role: "Project lead",
    objective: "Identify the report to check, agree on a deadline, and specify who handles unresolved prices.",
    reference: {"simplified": "客户答复：星期五\n销售部收报告：星期三下午三点前\n要检查：第二版，第三页的价格表", "traditional": "客戶答覆：星期五\n銷售部收報告：星期三下午三點前\n要檢查：第二版，第三頁的價格表", "label": "Meeting notes", "translation": "Client reply due Friday.\nSales needs the report before 3 p.m. Wednesday.\nCheck the price table on page 3 of version 2."},
    turns: [
      {
        speaker: "Colleague",
        line: {"simplified": "我这里有两个版本。你要我检查哪一份？", "traditional": "我這裡有兩個版本。你要我檢查哪一份？", "translation": "I have two versions here. Which one do you want me to check?", "pinyin": "wǒ zhè lǐ yǒu liǎng gè bǎn běn. nǐ yào wǒ jiǎn chá nǎ yī fèn?", "zhuyin": "ㄨㄛˇ ㄓㄜˋ ㄌㄧˇ ㄧㄡˇ ㄌㄧㄤˇ ㄍㄜˋ ㄅㄢˇ ㄅㄣˇ。 ㄋㄧˇ ㄧㄠˋ ㄨㄛˇ ㄐㄧㄢˇ ㄔㄚˊ ㄋㄚˇ ㄧ ㄈㄣˋ？"},
        choices: [
          {"simplified": "请把第二版第三页的价格表再检查一遍。", "traditional": "請把第二版第三頁的價格表再檢查一遍。", "translation": "Please check the price table on page three of version two again.", "pinyin": "qǐng bǎ dì èr bǎn dì sān yè de jià gé biǎo zài jiǎn chá yí biàn.", "zhuyin": "ㄑㄧㄥˇ ㄅㄚˇ ㄉㄧˋ ㄦˋ ㄅㄢˇ ㄉㄧˋ ㄙㄢ ㄧㄝˋ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ ㄅㄧㄠˇ ㄗㄞˋ ㄐㄧㄢˇ ㄔㄚˊ ㄧˊ ㄅㄧㄢˋ。", "feedback": "You name the version and page, so your colleague can start without guessing."},
          {"simplified": "请把第一版先发给销售部。", "traditional": "請把第一版先發給銷售部。", "translation": "Please send the first version to Sales first.", "pinyin": "qǐng bǎ dì yī bǎn xiān fā gěi xiāo shòu bù.", "zhuyin": "ㄑㄧㄥˇ ㄅㄚˇ ㄉㄧˋ ㄧ ㄅㄢˇ ㄒㄧㄢ ㄈㄚ ㄍㄟˇ ㄒㄧㄠ ㄕㄡˋ ㄅㄨˋ。", "feedback": "The meeting notes call for checking version two. Sending the old copy could spread the wrong prices."},
        ],
        answer: 0,
        repair: {"simplified": "第一版还是第二版？我们刚才改的是第二版吧？", "traditional": "第一版還是第二版？我們剛才改的是第二版吧？", "translation": "Version one or two? We just revised the second one, right?", "pinyin": "dì yī bǎn hái shì dì èr bǎn? wǒ men gāng cái gǎi de shì dì èr bǎn ba?", "zhuyin": "ㄉㄧˋ ㄧ ㄅㄢˇ ㄏㄞˊ ㄕˋ ㄉㄧˋ ㄦˋ ㄅㄢˇ？ ㄨㄛˇ ˙ㄇㄣ ㄍㄤ ㄘㄞˊ ㄍㄞˇ ˙ㄉㄜ ㄕˋ ㄉㄧˋ ㄦˋ ㄅㄢˇ ˙ㄅㄚ？"},
      },
      {
        speaker: "Colleague",
        line: {"simplified": "好。周三下午四点发给销售部，来得及吗？", "traditional": "好。週三下午四點發給銷售部，來得及嗎？", "translation": "Okay. Is sending it to Sales at four on Wednesday afternoon soon enough?", "pinyin": "hǎo. zhōu sān xià wǔ sì diǎn fā gěi xiāo shòu bù, lái de jí ma?", "zhuyin": "ㄏㄠˇ。 ㄓㄡ ㄙㄢ ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄈㄚ ㄍㄟˇ ㄒㄧㄠ ㄕㄡˋ ㄅㄨˋ， ㄌㄞˊ ˙ㄉㄜ ㄐㄧˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以，周三下班前发就行。", "traditional": "可以，週三下班前發就行。", "translation": "Sure. Any time before the end of Wednesday is fine.", "pinyin": "kě yǐ, zhōu sān xià bān qián fā jiù xíng.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄓㄡ ㄙㄢ ㄒㄧㄚˋ ㄅㄢ ㄑㄧㄢˊ ㄈㄚ ㄐㄧㄡˋ ㄒㄧㄥˊ。", "feedback": "That leaves room for a four o’clock send, which is after the deadline in the notes."},
          {"simplified": "四点来不及。你能不能在周三下午两点发给我？我检查一下，三点前发给销售部。", "traditional": "四點來不及。你能不能在週三下午兩點發給我？我檢查一下，三點前發給銷售部。", "translation": "Four will be too late. Could you send it to me at two on Wednesday? I’ll check it and send it to Sales before three.", "pinyin": "sì diǎn lái bù jí. nǐ néng bù néng zài zhōu sān xià wǔ liǎng diǎn fā gěi wǒ? wǒ jiǎn chá yí xià, sān diǎn qián fā gěi xiāo shòu bù.", "zhuyin": "ㄙˋ ㄉㄧㄢˇ ㄌㄞˊ ㄅㄨˋ ㄐㄧˊ。 ㄋㄧˇ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄗㄞˋ ㄓㄡ ㄙㄢ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄈㄚ ㄍㄟˇ ㄨㄛˇ？ ㄨㄛˇ ㄐㄧㄢˇ ㄔㄚˊ ㄧˊ ㄒㄧㄚˋ， ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄈㄚ ㄍㄟˇ ㄒㄧㄠ ㄕㄡˋ ㄅㄨˋ。", "feedback": "You leave an hour to check the report and make the handoff chain clear."},
        ],
        answer: 1,
        repair: {"simplified": "销售部不是三点前就要吗？我先发给谁？", "traditional": "銷售部不是三點前就要嗎？我先發給誰？", "translation": "Doesn’t Sales need it before three? Who should I send it to first?", "pinyin": "xiāo shòu bù bú shì sān diǎn qián jiù yào ma? wǒ xiān fā gěi shuí?", "zhuyin": "ㄒㄧㄠ ㄕㄡˋ ㄅㄨˋ ㄅㄨˊ ㄕˋ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄐㄧㄡˋ ㄧㄠˋ ˙ㄇㄚ？ ㄨㄛˇ ㄒㄧㄢ ㄈㄚ ㄍㄟˇ ㄕㄨㄟˊ？"},
      },
      {
        speaker: "Colleague",
        line: {"simplified": "如果有一个价格还没确认，我是先问客户，还是先告诉你？", "traditional": "如果有一個價格還沒確認，我是先問客戶，還是先告訴你？", "translation": "If one price still hasn’t been confirmed, should I ask the client or tell you first?", "pinyin": "rú guǒ yǒu yí ge jià gé hái méi què rèn, wǒ shì xiān wèn kè hù, hái shì xiān gào su nǐ?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄧㄡˇ ㄧˊ ˙ㄍㄜ ㄐㄧㄚˋ ㄍㄜˊ ㄏㄞˊ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ， ㄨㄛˇ ㄕˋ ㄒㄧㄢ ㄨㄣˋ ㄎㄜˋ ㄏㄨˋ， ㄏㄞˊ ㄕˋ ㄒㄧㄢ ㄍㄠˋ ˙ㄙㄨ ㄋㄧˇ？"},
        choices: [
          {"simplified": "先告诉我哪一项有问题。我联系客户，确认以后再发。", "traditional": "先告訴我哪一項有問題。我聯繫客戶，確認以後再發。", "translation": "Tell me which item has a problem first. I’ll contact the client and send it after we confirm.", "pinyin": "xiān gào su wǒ nǎ yī xiàng yǒu wèn tí. wǒ lián xì kè hù, què rèn yǐ hòu zài fā.", "zhuyin": "ㄒㄧㄢ ㄍㄠˋ ˙ㄙㄨ ㄨㄛˇ ㄋㄚˇ ㄧ ㄒㄧㄤˋ ㄧㄡˇ ㄨㄣˋ ㄊㄧˊ。 ㄨㄛˇ ㄌㄧㄢˊ ㄒㄧˋ ㄎㄜˋ ㄏㄨˋ， ㄑㄩㄝˋ ㄖㄣˋ ㄧˇ ㄏㄡˋ ㄗㄞˋ ㄈㄚ。", "feedback": "One person owns the client contact, and the unchecked figure stays out of the version you send."},
          {"simplified": "先把有问题的价格发给客户，让他们自己看。", "traditional": "先把有問題的價格發給客戶，讓他們自己看。", "translation": "Send the problematic price to the client first and let them look at it themselves.", "pinyin": "xiān bǎ yǒu wèn tí de jià gé fā gěi kè hù, ràng tā men zì jǐ kàn.", "zhuyin": "ㄒㄧㄢ ㄅㄚˇ ㄧㄡˇ ㄨㄣˋ ㄊㄧˊ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ ㄈㄚ ㄍㄟˇ ㄎㄜˋ ㄏㄨˋ， ㄖㄤˋ ㄊㄚ ˙ㄇㄣ ㄗˋ ㄐㄧˇ ㄎㄢˋ。", "feedback": "That sends the unresolved figure outside the team. Give your colleague an internal escalation step."},
        ],
        answer: 0,
        repair: {"simplified": "客户会不会以为这就是最后的价格？我们要不要先核对一下？", "traditional": "客戶會不會以為這就是最後的價格？我們要不要先核對一下？", "translation": "Might the client think that’s the final price? Should we check it first?", "pinyin": "kè hù huì bú huì yǐ wéi zhè jiù shì zuì hòu de jià gé? wǒ men yào bù yào xiān hé duì yí xià?", "zhuyin": "ㄎㄜˋ ㄏㄨˋ ㄏㄨㄟˋ ㄅㄨˊ ㄏㄨㄟˋ ㄧˇ ㄨㄟˊ ㄓㄜˋ ㄐㄧㄡˋ ㄕˋ ㄗㄨㄟˋ ㄏㄡˋ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ？ ㄨㄛˇ ˙ㄇㄣ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄒㄧㄢ ㄏㄜˊ ㄉㄨㄟˋ ㄧˊ ㄒㄧㄚˋ？"},
      },
    ],
    closing: {"simplified": "那就这样：周三两点发给你。有没确认的价格，我先告诉你。", "traditional": "那就這樣：週三兩點發給你。有沒確認的價格，我先告訴你。", "translation": "Agreed. I’ll send it to you at two on Wednesday. If a price hasn’t been confirmed, I’ll tell you first.", "pinyin": "nà jiù zhè yàng: zhōu sān liǎng diǎn fā gěi nǐ. yǒu méi què rèn de jià gé, wǒ xiān gào su nǐ.", "zhuyin": "ㄋㄚˋ ㄐㄧㄡˋ ㄓㄜˋ ㄧㄤˋ： ㄓㄡ ㄙㄢ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄈㄚ ㄍㄟˇ ㄋㄧˇ。 ㄧㄡˇ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ， ㄨㄛˇ ㄒㄧㄢ ㄍㄠˋ ˙ㄙㄨ ㄋㄧˇ。"},
    takeaway: "A useful meeting close names the version, owner, recipient, and deadline. In 把价格表再检查一遍, 再 goes after the known object and before the action.",
    transfer: {
      prompt: "Sales moves its deadline to noon on Tuesday. Ask for page 3 of version 2 by 11 a.m. and ask your colleague to flag any price that is still uncertain.",
      sample: {"simplified": "请把第二版第三页再检查一遍，周二上午十一点前发给我。有没确认的价格，请先告诉我。", "traditional": "請把第二版第三頁再檢查一遍，週二上午十一點前發給我。有沒確認的價格，請先告訴我。", "translation": "Please check page three of version two again and send it to me before eleven on Tuesday. Tell me about any price that hasn’t been confirmed.", "pinyin": "qǐng bǎ dì èr bǎn dì sān yè zài jiǎn chá yí biàn, zhōu èr shàng wǔ shí yì diǎn qián fā gěi wǒ. yǒu méi què rèn de jià gé, qǐng xiān gào su wǒ.", "zhuyin": "ㄑㄧㄥˇ ㄅㄚˇ ㄉㄧˋ ㄦˋ ㄅㄢˇ ㄉㄧˋ ㄙㄢ ㄧㄝˋ ㄗㄞˋ ㄐㄧㄢˇ ㄔㄚˊ ㄧˊ ㄅㄧㄢˋ， ㄓㄡ ㄦˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄈㄚ ㄍㄟˇ ㄨㄛˇ。 ㄧㄡˇ ㄇㄟˊ ㄑㄩㄝˋ ㄖㄣˋ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ， ㄑㄧㄥˇ ㄒㄧㄢ ㄍㄠˋ ˙ㄙㄨ ㄨㄛˇ。"},
    },
  },
  "hsk-4-housing": {
    brief: "You are viewing a small apartment after work. The listing shows ¥3,200 a month, but you have ¥6,500 available today. The landlord can hand over the keys this weekend if you agree on the costs and move-in details.",
    role: "Prospective tenant",
    objective: "Check the move-in total, identify separately billed utilities, and agree on a handover record.",
    reference: {"simplified": "月租：3200元，押金：3200元\n网络费已包括；水电费另付\n周六可以交钥匙", "traditional": "月租：3200元，押金：3200元\n網絡費已包括；水電費另付\n週六可以交鑰匙", "label": "Apartment listing", "translation": "Rent ¥3,200/month. Deposit ¥3,200.\nInternet included. Water and electricity separate.\nKeys available Saturday."},
    turns: [
      {
        speaker: "Landlord",
        line: {"simplified": "今天可以签合同。你准备先付多少钱？", "traditional": "今天可以簽合同。你準備先付多少錢？", "translation": "We can sign the contract today. How much are you planning to pay up front?", "pinyin": "jīn tiān kě yǐ qiān hé tóng. nǐ zhǔn bèi xiān fù duō shao qián?", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄎㄜˇ ㄧˇ ㄑㄧㄢ ㄏㄜˊ ㄊㄨㄥˊ。 ㄋㄧˇ ㄓㄨㄣˇ ㄅㄟˋ ㄒㄧㄢ ㄈㄨˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？"},
        choices: [
          {"simplified": "我先付三千二百元，押金已经包括在里面了，对吗？", "traditional": "我先付三千二百元，押金已經包括在裡面了，對嗎？", "translation": "I pay ¥3,200 up front, including the deposit, right?", "pinyin": "wǒ xiān fù sān qiān èr bǎi yuán, yā jīn yǐ jīng bāo kuò zài lǐ miàn le, duì ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄢ ㄈㄨˋ ㄙㄢ ㄑㄧㄢ ㄦˋ ㄅㄞˇ ㄩㄢˊ， ㄧㄚ ㄐㄧㄣ ㄧˇ ㄐㄧㄥ ㄅㄠ ㄎㄨㄛˋ ㄗㄞˋ ㄌㄧˇ ㄇㄧㄢˋ ˙ㄌㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "The ad lists the deposit separately. Add both amounts before confirming that you have enough."},
          {"simplified": "不仅要付第一个月的房租，还要付押金，一共六千四百元，对吗？", "traditional": "不僅要付第一個月的房租，還要付押金，一共六千四百元，對嗎？", "translation": "I pay both the first month’s rent and the deposit, ¥6,400 in total. Is that right?", "pinyin": "bù jǐn yào fù dì yí ge yuè de fáng zū, hái yào fù yā jīn, yī gòng liù qiān sì bǎi yuán, duì ma?", "zhuyin": "ㄅㄨˋ ㄐㄧㄣˇ ㄧㄠˋ ㄈㄨˋ ㄉㄧˋ ㄧˊ ˙ㄍㄜ ㄩㄝˋ ˙ㄉㄜ ㄈㄤˊ ㄗㄨ， ㄏㄞˊ ㄧㄠˋ ㄈㄨˋ ㄧㄚ ㄐㄧㄣ， ㄧ ㄍㄨㄥˋ ㄌㄧㄡˋ ㄑㄧㄢ ㄙˋ ㄅㄞˇ ㄩㄢˊ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "You distinguish rent from the deposit and confirm the total before paying."},
        ],
        answer: 1,
        repair: {"simplified": "三千二是一个月的房租。押金另外付，你再算一下。", "traditional": "三千二是一個月的房租。押金另外付，你再算一下。", "translation": "¥3,200 is one month’s rent. The deposit is separate. Can you check the total again?", "pinyin": "sān qiān èr shì yí ge yuè de fáng zū. yā jīn lìng wài fù, nǐ zài suàn yí xià.", "zhuyin": "ㄙㄢ ㄑㄧㄢ ㄦˋ ㄕˋ ㄧˊ ˙ㄍㄜ ㄩㄝˋ ˙ㄉㄜ ㄈㄤˊ ㄗㄨ。 ㄧㄚ ㄐㄧㄣ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ， ㄋㄧˇ ㄗㄞˋ ㄙㄨㄢˋ ㄧˊ ㄒㄧㄚˋ。"},
      },
      {
        speaker: "Landlord",
        line: {"simplified": "对。网络已经包括了，水电费另外付。你还有什么想问的？", "traditional": "對。網絡已經包括了，水電費另外付。你還有什麼想問的？", "translation": "Right. Internet is included, and water and electricity are separate. Anything else you’d like to ask?", "pinyin": "duì. wǎng luò yǐ jīng bāo kuò le, shuǐ diàn fèi lìng wài fù. nǐ hái yǒu shén me xiǎng wèn de?", "zhuyin": "ㄉㄨㄟˋ。 ㄨㄤˇ ㄌㄨㄛˋ ㄧˇ ㄐㄧㄥ ㄅㄠ ㄎㄨㄛˋ ˙ㄌㄜ， ㄕㄨㄟˇ ㄉㄧㄢˋ ㄈㄟˋ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ。 ㄋㄧˇ ㄏㄞˊ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄒㄧㄤˇ ㄨㄣˋ ˙ㄉㄜ？"},
        choices: [
          {"simplified": "水电费按什么算？交钥匙的时候，我们可以一起记下水表和电表的数字吗？", "traditional": "水電費按什麼算？交鑰匙的時候，我們可以一起記下水錶和電錶的數字嗎？", "translation": "How are water and electricity billed? Can we write down the meter readings together when you give me the keys?", "pinyin": "shuǐ diàn fèi àn shén me suàn? jiāo yào shi de shí hòu, wǒ men kě yǐ yì qǐ jì xià shuǐ biǎo hé diàn biǎo de shù zì ma?", "zhuyin": "ㄕㄨㄟˇ ㄉㄧㄢˋ ㄈㄟˋ ㄢˋ ㄕㄣˊ ˙ㄇㄜ ㄙㄨㄢˋ？ ㄐㄧㄠ ㄧㄠˋ ˙ㄕ ˙ㄉㄜ ㄕˊ ㄏㄡˋ， ㄨㄛˇ ˙ㄇㄣ ㄎㄜˇ ㄧˇ ㄧˋ ㄑㄧˇ ㄐㄧˋ ㄒㄧㄚˋ ㄕㄨㄟˇ ㄅㄧㄠˇ ㄏㄜˊ ㄉㄧㄢˋ ㄅㄧㄠˇ ˙ㄉㄜ ㄕㄨˋ ㄗˋ ˙ㄇㄚ？", "feedback": "A starting reading gives both of you a reference for your first utilities bill."},
          {"simplified": "既然包括网络，水电费也不用另外付吧？", "traditional": "既然包括網絡，水電費也不用另外付吧？", "translation": "Since internet is included, I won’t have to pay water and electricity separately either, right?", "pinyin": "jì rán bāo kuò wǎng luò, shuǐ diàn fèi yě bù yòng lìng wài fù ba?", "zhuyin": "ㄐㄧˋ ㄖㄢˊ ㄅㄠ ㄎㄨㄛˋ ㄨㄤˇ ㄌㄨㄛˋ， ㄕㄨㄟˇ ㄉㄧㄢˋ ㄈㄟˋ ㄧㄝˇ ㄅㄨˋ ㄩㄥˋ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ ˙ㄅㄚ？", "feedback": "The landlord just said water and electricity are separate. Ask how those separate charges will be calculated."},
        ],
        answer: 0,
        repair: {"simplified": "网络和水电是分开算的。你是想问每个月怎么付水电费吗？", "traditional": "網絡和水電是分開算的。你是想問每個月怎麼付水電費嗎？", "translation": "Internet and utilities are handled separately. Are you asking how to pay the utilities each month?", "pinyin": "wǎng luò hé shuǐ diàn shì fēn kāi suàn de. nǐ shì xiǎng wèn měi gè yuè zěn me fù shuǐ diàn fèi ma?", "zhuyin": "ㄨㄤˇ ㄌㄨㄛˋ ㄏㄜˊ ㄕㄨㄟˇ ㄉㄧㄢˋ ㄕˋ ㄈㄣ ㄎㄞ ㄙㄨㄢˋ ˙ㄉㄜ。 ㄋㄧˇ ㄕˋ ㄒㄧㄤˇ ㄨㄣˋ ㄇㄟˇ ㄍㄜˋ ㄩㄝˋ ㄗㄣˇ ˙ㄇㄜ ㄈㄨˋ ㄕㄨㄟˇ ㄉㄧㄢˋ ㄈㄟˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Landlord",
        line: {"simplified": "可以。那周六上午十点交钥匙。还有什么要写进合同？", "traditional": "可以。那週六上午十點交鑰匙。還有什麼要寫進合同？", "translation": "Sure. I’ll hand over the keys at ten on Saturday. What else should go in the contract?", "pinyin": "kě yǐ. nà zhōu liù shàng wǔ shí diǎn jiāo yào shi. hái yǒu shén me yào xiě jìn hé tóng?", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄋㄚˋ ㄓㄡ ㄌㄧㄡˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄐㄧㄠ ㄧㄠˋ ˙ㄕ。 ㄏㄞˊ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄧㄠˋ ㄒㄧㄝˇ ㄐㄧㄣˋ ㄏㄜˊ ㄊㄨㄥˊ？"},
        choices: [
          {"simplified": "费用都差不多，我们口头说好就可以。", "traditional": "費用都差不多，我們口頭說好就可以。", "translation": "The costs are roughly what I expected. A verbal agreement is enough.", "pinyin": "fèi yòng dōu chà bu duō, wǒ men kǒu tóu shuō hǎo jiù kě yǐ.", "zhuyin": "ㄈㄟˋ ㄩㄥˋ ㄉㄡ ㄔㄚˋ ˙ㄅㄨ ㄉㄨㄛ， ㄨㄛˇ ˙ㄇㄣ ㄎㄡˇ ㄊㄡˊ ㄕㄨㄛ ㄏㄠˇ ㄐㄧㄡˋ ㄎㄜˇ ㄧˇ。", "feedback": "That leaves the deposit and separate utilities ambiguous. Ask for the costs and deposit-return conditions in writing."},
          {"simplified": "请写清楚房租、押金和水电费，还要写什么时候退押金。", "traditional": "請寫清楚房租、押金和水電費，還要寫什麼時候退押金。", "translation": "Please list the rent, deposit, and utility charges clearly, and state when the deposit will be returned.", "pinyin": "qǐng xiě qīng chǔ fáng zū, yā jīn hé shuǐ diàn fèi, hái yào xiě shén me shí hòu tuì yā jīn.", "zhuyin": "ㄑㄧㄥˇ ㄒㄧㄝˇ ㄑㄧㄥ ㄔㄨˇ ㄈㄤˊ ㄗㄨ、 ㄧㄚ ㄐㄧㄣ ㄏㄜˊ ㄕㄨㄟˇ ㄉㄧㄢˋ ㄈㄟˋ， ㄏㄞˊ ㄧㄠˋ ㄒㄧㄝˇ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄊㄨㄟˋ ㄧㄚ ㄐㄧㄣ。", "feedback": "You ask to write down the terms most likely to cause confusion later."},
        ],
        answer: 1,
        repair: {"simplified": "押金怎么退，我们还没说清楚。你想在签字前确认一下吗？", "traditional": "押金怎麼退，我們還沒說清楚。你想在簽字前確認一下嗎？", "translation": "We haven’t clarified how the deposit is returned. Would you like to confirm that before signing?", "pinyin": "yā jīn zěn me tuì, wǒ men hái méi shuō qīng chǔ. nǐ xiǎng zài qiān zì qián què rèn yí xià ma?", "zhuyin": "ㄧㄚ ㄐㄧㄣ ㄗㄣˇ ˙ㄇㄜ ㄊㄨㄟˋ， ㄨㄛˇ ˙ㄇㄣ ㄏㄞˊ ㄇㄟˊ ㄕㄨㄛ ㄑㄧㄥ ㄔㄨˇ。 ㄋㄧˇ ㄒㄧㄤˇ ㄗㄞˋ ㄑㄧㄢ ㄗˋ ㄑㄧㄢˊ ㄑㄩㄝˋ ㄖㄣˋ ㄧˊ ㄒㄧㄚˋ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "好，我先把这几项写进去发给你。你看完，我们周六再签。", "traditional": "好，我先把這幾項寫進去發給你。你看完，我們週六再籤。", "translation": "I’ll write those items up and send them to you. Once you’ve read them, we can sign on Saturday.", "pinyin": "hǎo, wǒ xiān bǎ zhè jǐ xiàng xiě jìn qù fā gěi nǐ. nǐ kàn wán, wǒ men zhōu liù zài qiān.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢ ㄅㄚˇ ㄓㄜˋ ㄐㄧˇ ㄒㄧㄤˋ ㄒㄧㄝˇ ㄐㄧㄣˋ ㄑㄩˋ ㄈㄚ ㄍㄟˇ ㄋㄧˇ。 ㄋㄧˇ ㄎㄢˋ ㄨㄢˊ， ㄨㄛˇ ˙ㄇㄣ ㄓㄡ ㄌㄧㄡˋ ㄗㄞˋ ㄑㄧㄢ。"},
    takeaway: "Ask 已经包括了吗？ about a charge. If you hear 另付, ask how it is calculated and whether the arrangement can be written down.",
    transfer: {
      prompt: "A different listing costs ¥2,800 per month with a ¥2,800 deposit. Internet is separate. Confirm the first payment and ask how much internet costs.",
      sample: {"simplified": "第一个月的房租加押金，一共五千六百元，对吗？网络费每个月多少钱？", "traditional": "第一個月的房租加押金，一共五千六百元，對嗎？網絡費每個月多少錢？", "translation": "The first month’s rent plus deposit is ¥5,600, right? How much is internet each month?", "pinyin": "dì yí ge yuè de fáng zū jiā yā jīn, yī gòng wǔ qiān liù bǎi yuán, duì ma? wǎng luò fèi měi gè yuè duō shao qián?", "zhuyin": "ㄉㄧˋ ㄧˊ ˙ㄍㄜ ㄩㄝˋ ˙ㄉㄜ ㄈㄤˊ ㄗㄨ ㄐㄧㄚ ㄧㄚ ㄐㄧㄣ， ㄧ ㄍㄨㄥˋ ㄨˇ ㄑㄧㄢ ㄌㄧㄡˋ ㄅㄞˇ ㄩㄢˊ， ㄉㄨㄟˋ ˙ㄇㄚ？ ㄨㄤˇ ㄌㄨㄛˋ ㄈㄟˋ ㄇㄟˇ ㄍㄜˋ ㄩㄝˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？"},
    },
  },
  "hsk-4-relationships": {
    brief: "A former colleague invites you to a Saturday dinner in the group chat and needs a headcount by Friday. You finish work too late to join. You can do coffee near their office on Tuesday after 7 p.m.",
    role: "Invited friend",
    objective: "Give a clear answer for the headcount, then make a specific alternative plan.",
    reference: {"simplified": "周六 18:30｜在南门饭店聚餐\n订桌：周五中午前确认人数", "traditional": "週六 18:30｜在南門飯店聚餐\n訂桌：週五中午前確認人數", "label": "Group chat invitation", "translation": "Saturday 6:30 p.m. dinner at South Gate Restaurant.\nHeadcount due by Friday noon."},
    turns: [
      {
        speaker: "Friend",
        line: {"simplified": "我明天中午要订桌。周六晚上要不要算上你？", "traditional": "我明天中午要訂桌。週六晚上要不要算上你？", "translation": "I need to book the table by noon tomorrow. Should I include you for Saturday evening?", "pinyin": "wǒ míng tiān zhōng wǔ yào dìng zhuō. zhōu liù wǎn shàng yào bù yào suàn shàng nǐ?", "zhuyin": "ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄓㄨㄥ ㄨˇ ㄧㄠˋ ㄉㄧㄥˋ ㄓㄨㄛ。 ㄓㄡ ㄌㄧㄡˋ ㄨㄢˇ ㄕㄤˋ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄙㄨㄢˋ ㄕㄤˋ ㄋㄧˇ？"},
        choices: [
          {"simplified": "尽管我很想来，但是周六要加班。这次不用算我，谢谢你邀请我！", "traditional": "儘管我很想來，但是週六要加班。這次不用算我，謝謝你邀請我！", "translation": "I’d love to come, but I’m working overtime on Saturday. Don’t count me this time. Thanks for inviting me!", "pinyin": "jǐn guǎn wǒ hěn xiǎng lái, dàn shì zhōu liù yào jiā bān. zhè cì bù yòng suàn wǒ, xiè xie nǐ yāo qǐng wǒ!", "zhuyin": "ㄐㄧㄣˇ ㄍㄨㄢˇ ㄨㄛˇ ㄏㄣˇ ㄒㄧㄤˇ ㄌㄞˊ， ㄉㄢˋ ㄕˋ ㄓㄡ ㄌㄧㄡˋ ㄧㄠˋ ㄐㄧㄚ ㄅㄢ。 ㄓㄜˋ ㄘˋ ㄅㄨˋ ㄩㄥˋ ㄙㄨㄢˋ ㄨㄛˇ， ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄋㄧˇ ㄧㄠ ㄑㄧㄥˇ ㄨㄛˇ！", "feedback": "This gives your friend a clear headcount without making them chase an answer."},
          {"simplified": "我周六可能来，你先把我算上吧。", "traditional": "我週六可能來，你先把我算上吧。", "translation": "I might come on Saturday. Count me in for now.", "pinyin": "wǒ zhōu liù kě néng lái, nǐ xiān bǎ wǒ suàn shàng ba.", "zhuyin": "ㄨㄛˇ ㄓㄡ ㄌㄧㄡˋ ㄎㄜˇ ㄋㄥˊ ㄌㄞˊ， ㄋㄧˇ ㄒㄧㄢ ㄅㄚˇ ㄨㄛˇ ㄙㄨㄢˋ ㄕㄤˋ ˙ㄅㄚ。", "feedback": "You already know you will be working. This holds a seat that your friend is trying to count accurately."},
        ],
        answer: 0,
        repair: {"simplified": "我需要报个确定的人数。你这次能来，还是不能来？", "traditional": "我需要報個確定的人數。你這次能來，還是不能來？", "translation": "I need a definite headcount. Can you make it this time or not?", "pinyin": "wǒ xū yào bào gè què dìng de rén shù. nǐ zhè cì néng lái, hái shì bù néng lái?", "zhuyin": "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄅㄠˋ ㄍㄜˋ ㄑㄩㄝˋ ㄉㄧㄥˋ ˙ㄉㄜ ㄖㄣˊ ㄕㄨˋ。 ㄋㄧˇ ㄓㄜˋ ㄘˋ ㄋㄥˊ ㄌㄞˊ， ㄏㄞˊ ㄕˋ ㄅㄨˋ ㄋㄥˊ ㄌㄞˊ？"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "没关系。下周找个时间见面？我周一晚上也有空。", "traditional": "沒關係。下週找個時間見面？我週一晚上也有空。", "translation": "No problem. Shall we meet next week? I’m also free Monday night.", "pinyin": "méi guān xi. xià zhōu zhǎo gè shí jiān jiàn miàn? wǒ zhōu yī wǎn shàng yě yǒu kòng.", "zhuyin": "ㄇㄟˊ ㄍㄨㄢ ˙ㄒㄧ。 ㄒㄧㄚˋ ㄓㄡ ㄓㄠˇ ㄍㄜˋ ㄕˊ ㄐㄧㄢ ㄐㄧㄢˋ ㄇㄧㄢˋ？ ㄨㄛˇ ㄓㄡ ㄧ ㄨㄢˇ ㄕㄤˋ ㄧㄝˇ ㄧㄡˇ ㄎㄨㄥˋ。"},
        choices: [
          {"simplified": "周一晚上没问题，就那天吧。", "traditional": "週一晚上沒問題，就那天吧。", "translation": "Monday night is fine. Let’s do that.", "pinyin": "zhōu yī wǎn shàng méi wèn tí, jiù nà tiān ba.", "zhuyin": "ㄓㄡ ㄧ ㄨㄢˇ ㄕㄤˋ ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ， ㄐㄧㄡˋ ㄋㄚˋ ㄊㄧㄢ ˙ㄅㄚ。", "feedback": "Monday sounds convenient for your friend, but the time you can commit to is Tuesday after seven."},
          {"simplified": "周一我没空。周二晚上七点半，在你公司附近喝咖啡怎么样？", "traditional": "週一我沒空。週二晚上七點半，在你公司附近喝咖啡怎麼樣？", "translation": "I’m busy on Monday. How about coffee near your office at 7:30 on Tuesday?", "pinyin": "zhōu yī wǒ méi kòng. zhōu èr wǎn shàng qī diǎn bàn, zài nǐ gōng sī fù jìn hē kā fēi zěn me yàng?", "zhuyin": "ㄓㄡ ㄧ ㄨㄛˇ ㄇㄟˊ ㄎㄨㄥˋ。 ㄓㄡ ㄦˋ ㄨㄢˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ， ㄗㄞˋ ㄋㄧˇ ㄍㄨㄥ ㄙ ㄈㄨˋ ㄐㄧㄣˋ ㄏㄜ ㄎㄚ ㄈㄟ ㄗㄣˇ ˙ㄇㄜ ㄧㄤˋ？", "feedback": "You counter with a time and location that actually work."},
        ],
        answer: 1,
        repair: {"simplified": "你确定周一有空吗？如果不行，我们可以另约一天。", "traditional": "你確定週一有空嗎？如果不行，我們可以另約一天。", "translation": "Are you sure you’re free Monday? We can pick another day if it doesn’t work.", "pinyin": "nǐ què dìng zhōu yī yǒu kòng ma? rú guǒ bù xíng, wǒ men kě yǐ lìng yuē yī tiān.", "zhuyin": "ㄋㄧˇ ㄑㄩㄝˋ ㄉㄧㄥˋ ㄓㄡ ㄧ ㄧㄡˇ ㄎㄨㄥˋ ˙ㄇㄚ？ ㄖㄨˊ ㄍㄨㄛˇ ㄅㄨˋ ㄒㄧㄥˊ， ㄨㄛˇ ˙ㄇㄣ ㄎㄜˇ ㄧˇ ㄌㄧㄥˋ ㄩㄝ ㄧ ㄊㄧㄢ。"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "七点半可以。是在我公司楼下那家咖啡店吗？", "traditional": "七點半可以。是在我公司樓下那家咖啡店嗎？", "translation": "Seven thirty works. Do you mean the café downstairs from my office?", "pinyin": "qī diǎn bàn kě yǐ. shì zài wǒ gōng sī lóu xià nà jiā kā fēi diàn ma?", "zhuyin": "ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ ㄎㄜˇ ㄧˇ。 ㄕˋ ㄗㄞˋ ㄨㄛˇ ㄍㄨㄥ ㄙ ㄌㄡˊ ㄒㄧㄚˋ ㄋㄚˋ ㄐㄧㄚ ㄎㄚ ㄈㄟ ㄉㄧㄢˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "对，周二晚上七点半，公司楼下那家咖啡店见。", "traditional": "對，週二晚上七點半，公司樓下那家咖啡店見。", "translation": "Yes. See you Tuesday at 7:30 p.m. at the café downstairs from your office.", "pinyin": "duì, zhōu èr wǎn shàng qī diǎn bàn, gōng sī lóu xià nà jiā kā fēi diàn jiàn.", "zhuyin": "ㄉㄨㄟˋ， ㄓㄡ ㄦˋ ㄨㄢˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ， ㄍㄨㄥ ㄙ ㄌㄡˊ ㄒㄧㄚˋ ㄋㄚˋ ㄐㄧㄚ ㄎㄚ ㄈㄟ ㄉㄧㄢˋ ㄐㄧㄢˋ。", "feedback": "Repeating the time and venue gives both of you the same plan."},
          {"simplified": "对，周二晚上七点半，南门饭店见。", "traditional": "對，週二晚上七點半，南門飯店見。", "translation": "Yes. See you Tuesday at 7:30 p.m. at South Gate Restaurant.", "pinyin": "duì, zhōu èr wǎn shàng qī diǎn bàn, nán mén fàn diàn jiàn.", "zhuyin": "ㄉㄨㄟˋ， ㄓㄡ ㄦˋ ㄨㄢˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ， ㄋㄢˊ ㄇㄣˊ ㄈㄢˋ ㄉㄧㄢˋ ㄐㄧㄢˋ。", "feedback": "South Gate Restaurant is the Saturday group venue. Your friend is confirming a different place for Tuesday."},
        ],
        answer: 0,
        repair: {"simplified": "南门饭店是周六的地方。周二我们是在咖啡店见，对吗？", "traditional": "南門飯店是週六的地方。週二我們是在咖啡店見，對嗎？", "translation": "South Gate Restaurant is for Saturday. We’re meeting at the café on Tuesday, right?", "pinyin": "nán mén fàn diàn shì zhōu liù de dì fāng. zhōu èr wǒ men shì zài kā fēi diàn jiàn, duì ma?", "zhuyin": "ㄋㄢˊ ㄇㄣˊ ㄈㄢˋ ㄉㄧㄢˋ ㄕˋ ㄓㄡ ㄌㄧㄡˋ ˙ㄉㄜ ㄉㄧˋ ㄈㄤ。 ㄓㄡ ㄦˋ ㄨㄛˇ ˙ㄇㄣ ㄕˋ ㄗㄞˋ ㄎㄚ ㄈㄟ ㄉㄧㄢˋ ㄐㄧㄢˋ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "好，周二七点半见！周六我就不把你算进人数了。", "traditional": "好，週二七點半見！週六我就不把你算進人數了。", "translation": "Great, see you Tuesday at seven thirty. I’ll leave you out of the Saturday headcount.", "pinyin": "hǎo, zhōu èr qī diǎn bàn jiàn! zhōu liù wǒ jiù bù bǎ nǐ suàn jìn rén shù le.", "zhuyin": "ㄏㄠˇ， ㄓㄡ ㄦˋ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ ㄐㄧㄢˋ！ ㄓㄡ ㄌㄧㄡˋ ㄨㄛˇ ㄐㄧㄡˋ ㄅㄨˋ ㄅㄚˇ ㄋㄧˇ ㄙㄨㄢˋ ㄐㄧㄣˋ ㄖㄣˊ ㄕㄨˋ ˙ㄌㄜ。"},
    takeaway: "In a group booking, 不用算我 gives the host a definite headcount. Add a specific alternative when you genuinely want to meet another time.",
    transfer: {
      prompt: "A friend needs a Sunday brunch headcount today. You’re picking up family on Sunday, but can meet Wednesday at 6:30 p.m. Decline and suggest the new time.",
      sample: {"simplified": "谢谢你邀请我！周日我要去接家人，这次不用算我。周三晚上六点半见面怎么样？", "traditional": "謝謝你邀請我！週日我要去接家人，這次不用算我。週三晚上六點半見面怎麼樣？", "translation": "Thanks for inviting me! I’m picking up family on Sunday, so don’t count me this time. How about meeting at 6:30 on Wednesday?", "pinyin": "xiè xie nǐ yāo qǐng wǒ! zhōu rì wǒ yào qù jiē jiā rén, zhè cì bù yòng suàn wǒ. zhōu sān wǎn shàng liù diǎn bàn jiàn miàn zěn me yàng?", "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄋㄧˇ ㄧㄠ ㄑㄧㄥˇ ㄨㄛˇ！ ㄓㄡ ㄖˋ ㄨㄛˇ ㄧㄠˋ ㄑㄩˋ ㄐㄧㄝ ㄐㄧㄚ ㄖㄣˊ， ㄓㄜˋ ㄘˋ ㄅㄨˋ ㄩㄥˋ ㄙㄨㄢˋ ㄨㄛˇ。 ㄓㄡ ㄙㄢ ㄨㄢˇ ㄕㄤˋ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄐㄧㄢˋ ㄇㄧㄢˋ ㄗㄣˇ ˙ㄇㄜ ㄧㄤˋ？"},
    },
  },
  "hsk-4-delays": {
    brief: "At the transfer desk in Changsha, you learn that your first flight’s late arrival cost you your connection to Guangzhou. You’d prefer to arrive tonight, but tomorrow before 10 a.m. still works. You checked one bag and have the baggage receipt.",
    role: "Passenger on a missed connection",
    objective: "Explain which flight you missed, accept a flight that arrives in time, and confirm the bag handling and boarding details.",
    reference: {"simplified": "长沙 → 广州｜原航班 17:10（已起飞）\n托运行李：1件｜保留行李条\n最晚到达：明天上午十点", "traditional": "長沙 → 廣州｜原航班 17:10（已起飛）\n托運行李：1件｜保留行李條\n最晚到達：明天上午十點", "label": "Your booking and baggage receipt", "translation": "Changsha → Guangzhou. Original flight 17:10, already departed.\nOne checked bag. Baggage receipt retained.\nLatest arrival tomorrow at 10 a.m."},
    turns: [
      {
        speaker: "Transfer agent",
        line: {"simplified": "您好，您是要改哪一段的航班？", "traditional": "您好，您是要改哪一段的航班？", "translation": "Hello. Which leg of the trip do you need to change?", "pinyin": "nín hǎo, nín shì yào gǎi nǎ yī duàn de háng bān?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄕˋ ㄧㄠˋ ㄍㄞˇ ㄋㄚˇ ㄧ ㄉㄨㄢˋ ˙ㄉㄜ ㄏㄤˊ ㄅㄢ？"},
        choices: [
          {"simplified": "我要改去长沙的航班。飞机还没起飞。", "traditional": "我要改去長沙的航班。飛機還沒起飛。", "translation": "I need to change my flight to Changsha. The plane hasn’t taken off yet.", "pinyin": "wǒ yào gǎi qù cháng shā de háng bān. fēi jī hái méi qǐ fēi.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄍㄞˇ ㄑㄩˋ ㄔㄤˊ ㄕㄚ ˙ㄉㄜ ㄏㄤˊ ㄅㄢ。 ㄈㄟ ㄐㄧ ㄏㄞˊ ㄇㄟˊ ㄑㄧˇ ㄈㄟ。", "feedback": "You are already in Changsha, and the Guangzhou flight has departed. Name the correct leg and explain the delay."},
          {"simplified": "前一班飞机晚点了，我没赶上今天十七点十分去广州的航班。能帮我改签吗？", "traditional": "前一班飛機晚點了，我沒趕上今天十七點十分去廣州的航班。能幫我改簽嗎？", "translation": "My first flight was late and I missed the 17:10 flight to Guangzhou. Could you rebook me?", "pinyin": "qián yī bān fēi jī wǎn diǎn le, wǒ méi gǎn shàng jīn tiān shí qī diǎn shí fēn qù guǎng zhōu de háng bān. néng bāng wǒ gǎi qiān ma?", "zhuyin": "ㄑㄧㄢˊ ㄧ ㄅㄢ ㄈㄟ ㄐㄧ ㄨㄢˇ ㄉㄧㄢˇ ˙ㄌㄜ， ㄨㄛˇ ㄇㄟˊ ㄍㄢˇ ㄕㄤˋ ㄐㄧㄣ ㄊㄧㄢ ㄕˊ ㄑㄧ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄑㄩˋ ㄍㄨㄤˇ ㄓㄡ ˙ㄉㄜ ㄏㄤˊ ㄅㄢ。 ㄋㄥˊ ㄅㄤ ㄨㄛˇ ㄍㄞˇ ㄑㄧㄢ ˙ㄇㄚ？", "feedback": "The destination, original time, and reason let the agent identify the affected connection."},
        ],
        answer: 1,
        repair: {"simplified": "您现在已经在长沙。没赶上的是去广州的那一班吗？", "traditional": "您現在已經在長沙。沒趕上的是去廣州的那一班嗎？", "translation": "You’re already in Changsha. Was the flight you missed the one to Guangzhou?", "pinyin": "nín xiàn zài yǐ jīng zài cháng shā. méi gǎn shàng de shì qù guǎng zhōu de nà yī bān ma?", "zhuyin": "ㄋㄧㄣˊ ㄒㄧㄢˋ ㄗㄞˋ ㄧˇ ㄐㄧㄥ ㄗㄞˋ ㄔㄤˊ ㄕㄚ。 ㄇㄟˊ ㄍㄢˇ ㄕㄤˋ ˙ㄉㄜ ㄕˋ ㄑㄩˋ ㄍㄨㄤˇ ㄓㄡ ˙ㄉㄜ ㄋㄚˋ ㄧ ㄅㄢ ˙ㄇㄚ？"},
      },
      {
        speaker: "Transfer agent",
        line: {"simplified": "今晚的航班满了。明早七点十分的八点半到，九点半的十一点到。您选哪班？", "traditional": "今晚的航班滿了。明早七點十分的八點半到，九點半的十一點到。您選哪班？", "translation": "Tonight’s flight is full. The 7:10 tomorrow arrives at 8:30, and the 9:30 arrives at 11. Which works?", "pinyin": "jīn wǎn de háng bān mǎn le. míng zǎo qī diǎn shí fēn de bā diǎn bàn dào, jiǔ diǎn bàn de shí yì diǎn dào. nín xuǎn nǎ bān?", "zhuyin": "ㄐㄧㄣ ㄨㄢˇ ˙ㄉㄜ ㄏㄤˊ ㄅㄢ ㄇㄢˇ ˙ㄌㄜ。 ㄇㄧㄥˊ ㄗㄠˇ ㄑㄧ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ˙ㄉㄜ ㄅㄚ ㄉㄧㄢˇ ㄅㄢˋ ㄉㄠˋ， ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ ˙ㄉㄜ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄉㄠˋ。 ㄋㄧㄣˊ ㄒㄩㄢˇ ㄋㄚˇ ㄅㄢ？"},
        choices: [
          {"simplified": "要是七点十分的还有座位，我就选这班。我十点前要到广州。", "traditional": "要是七點十分的還有座位，我就選這班。我十點前要到廣州。", "translation": "If the 7:10 still has seats, I’ll take it. I need to be in Guangzhou before ten.", "pinyin": "yào shì qī diǎn shí fēn de hái yǒu zuò wèi, wǒ jiù xuǎn zhè bān. wǒ shí diǎn qián yào dào guǎng zhōu.", "zhuyin": "ㄧㄠˋ ㄕˋ ㄑㄧ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ˙ㄉㄜ ㄏㄞˊ ㄧㄡˇ ㄗㄨㄛˋ ㄨㄟˋ， ㄨㄛˇ ㄐㄧㄡˋ ㄒㄩㄢˇ ㄓㄜˋ ㄅㄢ。 ㄨㄛˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄧㄠˋ ㄉㄠˋ ㄍㄨㄤˇ ㄓㄡ。", "feedback": "Your choice meets the arrival deadline. The departure time alone doesn’t answer that question."},
          {"simplified": "我选九点半的。九点半比十点早。", "traditional": "我選九點半的。九點半比十點早。", "translation": "I’ll take the 9:30. Nine thirty is before ten.", "pinyin": "wǒ xuǎn jiǔ diǎn bàn de. jiǔ diǎn bàn bǐ shí diǎn zǎo.", "zhuyin": "ㄨㄛˇ ㄒㄩㄢˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ ˙ㄉㄜ。 ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ ㄅㄧˇ ㄕˊ ㄉㄧㄢˇ ㄗㄠˇ。", "feedback": "Nine thirty is the departure. That flight lands at eleven, after your deadline."},
        ],
        answer: 0,
        repair: {"simplified": "九点半是出发时间，到广州是十一点。您最晚几点要到？", "traditional": "九點半是出發時間，到廣州是十一點。您最晚幾點要到？", "translation": "Nine thirty is departure. You’d get to Guangzhou at eleven. What’s your latest arrival time?", "pinyin": "jiǔ diǎn bàn shì chū fā shí jiān, dào guǎng zhōu shì shí yì diǎn. nín zuì wǎn jǐ diǎn yào dào?", "zhuyin": "ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ ㄕˋ ㄔㄨ ㄈㄚ ㄕˊ ㄐㄧㄢ， ㄉㄠˋ ㄍㄨㄤˇ ㄓㄡ ㄕˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ。 ㄋㄧㄣˊ ㄗㄨㄟˋ ㄨㄢˇ ㄐㄧˇ ㄉㄧㄢˇ ㄧㄠˋ ㄉㄠˋ？"},
      },
      {
        speaker: "Transfer agent",
        line: {"simplified": "七点十分还有座位。您托运了吗？有行李条的话，我可以查一下。", "traditional": "七點十分還有座位。您託運了嗎？有行李條的話，我可以查一下。", "translation": "The 7:10 has seats. Did you check a bag? If you have the receipt, I can look it up.", "pinyin": "qī diǎn shí fēn hái yǒu zuò wèi. nín tuō yùn le ma? yǒu xíng lǐ tiáo de huà, wǒ kě yǐ chá yí xià.", "zhuyin": "ㄑㄧ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄏㄞˊ ㄧㄡˇ ㄗㄨㄛˋ ㄨㄟˋ。 ㄋㄧㄣˊ ㄊㄨㄛ ㄩㄣˋ ˙ㄌㄜ ˙ㄇㄚ？ ㄧㄡˇ ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ ˙ㄉㄜ ㄏㄨㄚˋ， ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄔㄚˊ ㄧˊ ㄒㄧㄚˋ。"},
        choices: [
          {"simplified": "有，不过不用查了。我应该会在广州看到它。", "traditional": "有，不過不用查了。我應該會在廣州看到它。", "translation": "Yes, but there’s no need to check. I should see it in Guangzhou.", "pinyin": "yǒu, bù guò bù yòng chá le. wǒ yīng gāi huì zài guǎng zhōu kàn dào tā.", "zhuyin": "ㄧㄡˇ， ㄅㄨˋ ㄍㄨㄛˋ ㄅㄨˋ ㄩㄥˋ ㄔㄚˊ ˙ㄌㄜ。 ㄨㄛˇ ㄧㄥ ㄍㄞ ㄏㄨㄟˋ ㄗㄞˋ ㄍㄨㄤˇ ㄓㄡ ㄎㄢˋ ㄉㄠˋ ㄊㄚ。", "feedback": "A changed ticket doesn’t tell you where the bag is. Use the receipt to confirm how it will be handled."},
          {"simplified": "托运了一件，这是行李条。请问要在这里取，还是可以直接在广州取？新的登机口在哪里看？", "traditional": "託運了一件，這是行李條。請問要在這裡取，還是可以直接在廣州取？新的登機口在哪裡看？", "translation": "I checked one bag. Here’s the receipt. Do I collect it here or in Guangzhou? Where do I check the new gate?", "pinyin": "tuō yùn le yī jiàn, zhè shì xíng lǐ tiáo. qǐng wèn yào zài zhè lǐ qǔ, hái shì kě yǐ zhí jiē zài guǎng zhōu qǔ? xīn de dēng jī kǒu zài nǎ lǐ kàn?", "zhuyin": "ㄊㄨㄛ ㄩㄣˋ ˙ㄌㄜ ㄧ ㄐㄧㄢˋ， ㄓㄜˋ ㄕˋ ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ。 ㄑㄧㄥˇ ㄨㄣˋ ㄧㄠˋ ㄗㄞˋ ㄓㄜˋ ㄌㄧˇ ㄑㄩˇ， ㄏㄞˊ ㄕˋ ㄎㄜˇ ㄧˇ ㄓˊ ㄐㄧㄝ ㄗㄞˋ ㄍㄨㄤˇ ㄓㄡ ㄑㄩˇ？ ㄒㄧㄣ ˙ㄉㄜ ㄉㄥ ㄐㄧ ㄎㄡˇ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ ㄎㄢˋ？", "feedback": "You give the agent something to look up and ask separately about baggage and the gate."},
        ],
        answer: 1,
        repair: {"simplified": "改签后不一定跟原来一样。可以先给我看看行李条吗？", "traditional": "改簽後不一定跟原來一樣。可以先給我看看行李條嗎？", "translation": "Things may be different after rebooking. Could you show me the receipt first?", "pinyin": "gǎi qiān hòu bù yí dìng gēn yuán lái yí yàng. kě yǐ xiān gěi wǒ kàn kàn xíng lǐ tiáo ma?", "zhuyin": "ㄍㄞˇ ㄑㄧㄢ ㄏㄡˋ ㄅㄨˋ ㄧˊ ㄉㄧㄥˋ ㄍㄣ ㄩㄢˊ ㄌㄞˊ ㄧˊ ㄧㄤˋ。 ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄍㄟˇ ㄨㄛˇ ㄎㄢˋ ㄎㄢˋ ㄒㄧㄥˊ ㄌㄧˇ ㄊㄧㄠˊ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "查到了，这件行李会转到新航班。请收好新的登机牌，明早再看机场屏幕上的登机口。", "traditional": "查到了，這件行李會轉到新航班。請收好新的登機牌，明早再看機場屏幕上的登機口。", "translation": "I’ve checked: this bag will be moved to the new flight. Keep the new boarding pass and check the airport screen for the gate tomorrow morning.", "pinyin": "chá dào le, zhè jiàn xíng lǐ huì zhuǎn dào xīn háng bān. qǐng shōu hǎo xīn de dēng jī pái, míng zǎo zài kàn jī chǎng píng mù shàng de dēng jī kǒu.", "zhuyin": "ㄔㄚˊ ㄉㄠˋ ˙ㄌㄜ， ㄓㄜˋ ㄐㄧㄢˋ ㄒㄧㄥˊ ㄌㄧˇ ㄏㄨㄟˋ ㄓㄨㄢˇ ㄉㄠˋ ㄒㄧㄣ ㄏㄤˊ ㄅㄢ。 ㄑㄧㄥˇ ㄕㄡ ㄏㄠˇ ㄒㄧㄣ ˙ㄉㄜ ㄉㄥ ㄐㄧ ㄆㄞˊ， ㄇㄧㄥˊ ㄗㄠˇ ㄗㄞˋ ㄎㄢˋ ㄐㄧ ㄔㄤˇ ㄆㄧㄥˊ ㄇㄨˋ ㄕㄤˋ ˙ㄉㄜ ㄉㄥ ㄐㄧ ㄎㄡˇ。"},
    takeaway: "Ask 几点出发？ and 几点到？ separately. Show the baggage receipt and ask where to collect the bag, since the answer depends on the booking and the carrier’s handling.",
    transfer: {
      prompt: "You have been booked onto a 12:40 flight, but you must arrive before 2 p.m. Ask when it lands and whether you need to collect your checked bag here.",
      sample: {"simplified": "十二点四十分的航班几点到？我下午两点以前要到。我的托运行李需要在这里取吗？", "traditional": "十二點四十分的航班幾點到？我下午兩點以前要到。我的托運行李需要在這裡取嗎？", "translation": "What time does the 12:40 flight land? I need to arrive before 2 p.m. Do I need to collect my checked bag here?", "pinyin": "shí èr diǎn sì shí fēn de háng bān jǐ diǎn dào? wǒ xià wǔ liǎng diǎn yǐ qián yào dào. wǒ de tuō yùn xíng lǐ xū yào zài zhè lǐ qǔ ma?", "zhuyin": "ㄕˊ ㄦˋ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄈㄣ ˙ㄉㄜ ㄏㄤˊ ㄅㄢ ㄐㄧˇ ㄉㄧㄢˇ ㄉㄠˋ？ ㄨㄛˇ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄧˇ ㄑㄧㄢˊ ㄧㄠˋ ㄉㄠˋ。 ㄨㄛˇ ˙ㄉㄜ ㄊㄨㄛ ㄩㄣˋ ㄒㄧㄥˊ ㄌㄧˇ ㄒㄩ ㄧㄠˋ ㄗㄞˋ ㄓㄜˋ ㄌㄧˇ ㄑㄩˇ ˙ㄇㄚ？"},
    },
  },
  "hsk-4-negotiation": {
    brief: "You are sourcing 100 storage boxes for a shop opening. Your budget is ¥1,800 including delivery, and everything needs to arrive by Thursday at 4 p.m. The supplier sent a preliminary quote with a separate delivery charge and a free-shipping threshold.",
    role: "Shop buyer",
    objective: "Work out the delivered price, propose a workable quantity, and get the price and deadline confirmed in writing.",
    reference: {"simplified": "货品：收纳盒｜数量：100件\n单价：17元｜运费：150元\n普通报价：满120件免运费\n预计送到：星期四上午", "traditional": "貨品：收納盒｜數量：100件\n單價：17元｜運費：150元\n普通報價：滿120件免運費\n預計送到：星期四上午", "label": "Supplier’s quote", "translation": "Storage boxes, 100 units.\n¥17 per unit plus ¥150 shipping.\nStandard offer: free shipping from 120 units.\nEstimated delivery Thursday morning."},
    turns: [
      {
        speaker: "Supplier",
        line: {"simplified": "一百件，单价十七元。这个价格对您来说可以吗？", "traditional": "一百件，單價十七元。這個價格對您來說可以嗎？", "translation": "For 100 units, the unit price is seventeen yuan. Does that price work for you?", "pinyin": "yì bǎi jiàn, dān jià shí qī yuán. zhè ge jià gé duì nín lái shuō kě yǐ ma?", "zhuyin": "ㄧˋ ㄅㄞˇ ㄐㄧㄢˋ， ㄉㄢ ㄐㄧㄚˋ ㄕˊ ㄑㄧ ㄩㄢˊ。 ㄓㄜˋ ˙ㄍㄜ ㄐㄧㄚˋ ㄍㄜˊ ㄉㄨㄟˋ ㄋㄧㄣˊ ㄌㄞˊ ㄕㄨㄛ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "加上一百五十元运费，一共一千八百五十元，超过了我们的预算。运费还能谈吗？", "traditional": "加上一百五十元運費，一共一千八百五十元，超過了我們的預算。運費還能談嗎？", "translation": "With the ¥150 delivery fee, that comes to ¥1,850, which is over budget. Can we discuss shipping?", "pinyin": "jiā shàng yì bǎi wǔ shí yuán yùn fèi, yī gòng yī qiān bā bǎi wǔ shí yuán, chāo guò le wǒ men de yù suàn. yùn fèi hái néng tán ma?", "zhuyin": "ㄐㄧㄚ ㄕㄤˋ ㄧˋ ㄅㄞˇ ㄨˇ ㄕˊ ㄩㄢˊ ㄩㄣˋ ㄈㄟˋ， ㄧ ㄍㄨㄥˋ ㄧ ㄑㄧㄢ ㄅㄚ ㄅㄞˇ ㄨˇ ㄕˊ ㄩㄢˊ， ㄔㄠ ㄍㄨㄛˋ ˙ㄌㄜ ㄨㄛˇ ˙ㄇㄣ ˙ㄉㄜ ㄩˋ ㄙㄨㄢˋ。 ㄩㄣˋ ㄈㄟˋ ㄏㄞˊ ㄋㄥˊ ㄊㄢˊ ˙ㄇㄚ？", "feedback": "You compare the delivered total with the budget and name which part could change."},
          {"simplified": "没问题，总价是一千七百元，我现在就确认。", "traditional": "沒問題，總價是一千七百元，我現在就確認。", "translation": "No problem. The total is ¥1,700. I’ll confirm now.", "pinyin": "méi wèn tí, zǒng jià shì yī qiān qī bǎi yuán, wǒ xiàn zài jiù què rèn.", "zhuyin": "ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ， ㄗㄨㄥˇ ㄐㄧㄚˋ ㄕˋ ㄧ ㄑㄧㄢ ㄑㄧ ㄅㄞˇ ㄩㄢˊ， ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄐㄧㄡˋ ㄑㄩㄝˋ ㄖㄣˋ。", "feedback": "¥1,700 is the goods subtotal. The quote adds ¥150 for delivery."},
        ],
        answer: 0,
        repair: {"simplified": "一千七百元只算货。您看到下面的一百五十元运费了吗？", "traditional": "一千七百元只算貨。您看到下面的一百五十元運費了嗎？", "translation": "¥1,700 is just for the goods. Did you see the ¥150 shipping charge below it?", "pinyin": "yī qiān qī bǎi yuán zhǐ suàn huò. nín kàn dào xià miàn de yì bǎi wǔ shí yuán yùn fèi le ma?", "zhuyin": "ㄧ ㄑㄧㄢ ㄑㄧ ㄅㄞˇ ㄩㄢˊ ㄓˇ ㄙㄨㄢˋ ㄏㄨㄛˋ。 ㄋㄧㄣˊ ㄎㄢˋ ㄉㄠˋ ㄒㄧㄚˋ ㄇㄧㄢˋ ˙ㄉㄜ ㄧˋ ㄅㄞˇ ㄨˇ ㄕˊ ㄩㄢˊ ㄩㄣˋ ㄈㄟˋ ˙ㄌㄜ ˙ㄇㄚ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "按原价，一百二十件可以免运费。您想多订二十件吗？", "traditional": "按原價，一百二十件可以免運費。您想多訂二十件嗎？", "translation": "At our original price, 120 units qualify for free shipping. Do you want to add twenty?", "pinyin": "àn yuán jià, yì bǎi èr shí jiàn kě yǐ miǎn yùn fèi. nín xiǎng duō dìng èr shí jiàn ma?", "zhuyin": "ㄢˋ ㄩㄢˊ ㄐㄧㄚˋ， ㄧˋ ㄅㄞˇ ㄦˋ ㄕˊ ㄐㄧㄢˋ ㄎㄜˇ ㄧˇ ㄇㄧㄢˇ ㄩㄣˋ ㄈㄟˋ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄉㄨㄛ ㄉㄧㄥˋ ㄦˋ ㄕˊ ㄐㄧㄢˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "好，只要免运费，一百二十件就一定更便宜。", "traditional": "好，只要免運費，一百二十件就一定更便宜。", "translation": "Sure. As long as delivery is free, 120 units must be cheaper.", "pinyin": "hǎo, zhǐ yào miǎn yùn fèi, yì bǎi èr shí jiàn jiù yí dìng gèng pián yi.", "zhuyin": "ㄏㄠˇ， ㄓˇ ㄧㄠˋ ㄇㄧㄢˇ ㄩㄣˋ ㄈㄟˋ， ㄧˋ ㄅㄞˇ ㄦˋ ㄕˊ ㄐㄧㄢˋ ㄐㄧㄡˋ ㄧˊ ㄉㄧㄥˋ ㄍㄥˋ ㄆㄧㄢˊ ˙ㄧ。", "feedback": "At ¥17 each, 120 units cost ¥2,040. The free shipping does not bring this option within budget."},
          {"simplified": "一百二十件太多，总价也超了。我们还是订一百件，运费能不能降到一百元？", "traditional": "一百二十件太多，總價也超了。我們還是訂一百件，運費能不能降到一百元？", "translation": "One hundred and twenty is too many and costs more than our budget. Can we stay at 100 units and reduce shipping to ¥100?", "pinyin": "yì bǎi èr shí jiàn tài duō, zǒng jià yě chāo le. wǒ men hái shì dìng yì bǎi jiàn, yùn fèi néng bù néng jiàng dào yì bǎi yuán?", "zhuyin": "ㄧˋ ㄅㄞˇ ㄦˋ ㄕˊ ㄐㄧㄢˋ ㄊㄞˋ ㄉㄨㄛ， ㄗㄨㄥˇ ㄐㄧㄚˋ ㄧㄝˇ ㄔㄠ ˙ㄌㄜ。 ㄨㄛˇ ˙ㄇㄣ ㄏㄞˊ ㄕˋ ㄉㄧㄥˋ ㄧˋ ㄅㄞˇ ㄐㄧㄢˋ， ㄩㄣˋ ㄈㄟˋ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄐㄧㄤˋ ㄉㄠˋ ㄧˋ ㄅㄞˇ ㄩㄢˊ？", "feedback": "You keep the needed quantity and make a specific counteroffer. ¥1,700 plus ¥100 meets the budget."},
        ],
        answer: 1,
        repair: {"simplified": "一百二十件的货款是两千零四十元。这个总价可以吗？", "traditional": "一百二十件的貨款是兩千零四十元。這個總價可以嗎？", "translation": "The goods total for 120 is ¥2,040. Does that work?", "pinyin": "yì bǎi èr shí jiàn de huò kuǎn shì liǎng qiān líng sì shí yuán. zhè ge zǒng jià kě yǐ ma?", "zhuyin": "ㄧˋ ㄅㄞˇ ㄦˋ ㄕˊ ㄐㄧㄢˋ ˙ㄉㄜ ㄏㄨㄛˋ ㄎㄨㄢˇ ㄕˋ ㄌㄧㄤˇ ㄑㄧㄢ ㄌㄧㄥˊ ㄙˋ ㄕˊ ㄩㄢˊ。 ㄓㄜˋ ˙ㄍㄜ ㄗㄨㄥˇ ㄐㄧㄚˋ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "运费可以降到一百元，周四下午三点前能送到。现在为您安排吗？", "traditional": "運費可以降到一百元，週四下午三點前能送到。現在為您安排嗎？", "translation": "I can reduce delivery to ¥100, and it can arrive before three Thursday afternoon. Should I arrange it now?", "pinyin": "yùn fèi kě yǐ jiàng dào yì bǎi yuán, zhōu sì xià wǔ sān diǎn qián néng sòng dào. xiàn zài wèi nín ān pái ma?", "zhuyin": "ㄩㄣˋ ㄈㄟˋ ㄎㄜˇ ㄧˇ ㄐㄧㄤˋ ㄉㄠˋ ㄧˋ ㄅㄞˇ ㄩㄢˊ， ㄓㄡ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ。 ㄒㄧㄢˋ ㄗㄞˋ ㄨㄟˋ ㄋㄧㄣˊ ㄢ ㄆㄞˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "既然周四三点前能送到，我们就订一百件。请先发邮件确认总价一千八百元，包括运费。", "traditional": "既然週四三點前能送到，我們就訂一百件。請先發郵件確認總價一千八百元，包括運費。", "translation": "Since you can deliver before three on Thursday, we’ll order 100 units. Please first email confirmation of ¥1,800 total, including delivery.", "pinyin": "jì rán zhōu sì sān diǎn qián néng sòng dào, wǒ men jiù dìng yì bǎi jiàn. qǐng xiān fā yóu jiàn què rèn zǒng jià yī qiān bā bǎi yuán, bāo kuò yùn fèi.", "zhuyin": "ㄐㄧˋ ㄖㄢˊ ㄓㄡ ㄙˋ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ， ㄨㄛˇ ˙ㄇㄣ ㄐㄧㄡˋ ㄉㄧㄥˋ ㄧˋ ㄅㄞˇ ㄐㄧㄢˋ。 ㄑㄧㄥˇ ㄒㄧㄢ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄑㄩㄝˋ ㄖㄣˋ ㄗㄨㄥˇ ㄐㄧㄚˋ ㄧ ㄑㄧㄢ ㄅㄚ ㄅㄞˇ ㄩㄢˊ， ㄅㄠ ㄎㄨㄛˋ ㄩㄣˋ ㄈㄟˋ。", "feedback": "You confirm the quantity, shipping-inclusive price, and actual arrival deadline before the order proceeds."},
          {"simplified": "那就定了，邮件只写每件十七元就可以。", "traditional": "那就定了，郵件只寫每件十七元就可以。", "translation": "Then it’s settled. The email only needs to say ¥17 per unit.", "pinyin": "nà jiù dìng le, yóu jiàn zhǐ xiě měi jiàn shí qī yuán jiù kě yǐ.", "zhuyin": "ㄋㄚˋ ㄐㄧㄡˋ ㄉㄧㄥˋ ˙ㄌㄜ， ㄧㄡˊ ㄐㄧㄢˋ ㄓˇ ㄒㄧㄝˇ ㄇㄟˇ ㄐㄧㄢˋ ㄕˊ ㄑㄧ ㄩㄢˊ ㄐㄧㄡˋ ㄎㄜˇ ㄧˇ。", "feedback": "The price alone leaves the agreed delivery fee and arrival time open. Confirm the complete agreement."},
        ],
        answer: 0,
        repair: {"simplified": "邮件里要不要写清楚运费和送到的时间？", "traditional": "郵件裡要不要寫清楚運費和送到的時間？", "translation": "Should the email state the delivery charge and arrival time?", "pinyin": "yóu jiàn lǐ yào bù yào xiě qīng chǔ yùn fèi hé sòng dào de shí jiān?", "zhuyin": "ㄧㄡˊ ㄐㄧㄢˋ ㄌㄧˇ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄒㄧㄝˇ ㄑㄧㄥ ㄔㄨˇ ㄩㄣˋ ㄈㄟˋ ㄏㄜˊ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ？"},
      },
    ],
    closing: {"simplified": "好的。邮件会写一百件、含运费一千八百元、周四下午三点前送到。您回复以后我们安排。", "traditional": "好的。郵件會寫一百件、含運費一千八百元、週四下午三點前送到。您回覆以後我們安排。", "translation": "Okay. The email will say 100 units, ¥1,800 including delivery, arriving before 3 p.m. Thursday. We’ll arrange it once you reply.", "pinyin": "hǎo de. yóu jiàn huì xiě yì bǎi jiàn, hán yùn fèi yī qiān bā bǎi yuán, zhōu sì xià wǔ sān diǎn qián sòng dào. nín huí fù yǐ hòu wǒ men ān pái.", "zhuyin": "ㄏㄠˇ ˙ㄉㄜ。 ㄧㄡˊ ㄐㄧㄢˋ ㄏㄨㄟˋ ㄒㄧㄝˇ ㄧˋ ㄅㄞˇ ㄐㄧㄢˋ、 ㄏㄢˊ ㄩㄣˋ ㄈㄟˋ ㄧ ㄑㄧㄢ ㄅㄚ ㄅㄞˇ ㄩㄢˊ、 ㄓㄡ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄙㄨㄥˋ ㄉㄠˋ。 ㄋㄧㄣˊ ㄏㄨㄟˊ ㄈㄨˋ ㄧˇ ㄏㄡˋ ㄨㄛˇ ˙ㄇㄣ ㄢ ㄆㄞˊ。"},
    takeaway: "Separate 单价, 运费, and 总价. Ask 什么时候能送到？ when receiving the goods on time matters, since 发货 refers to sending them out.",
    transfer: {
      prompt: "A new quote says 80 items at ¥20 each, with ¥120 shipping and Friday delivery. Your all-in budget is ¥1,700. Make a counteroffer for shipping and confirm when the goods must arrive.",
      sample: {"simplified": "八十件是一千六百元，加运费就超过预算了。运费能不能降到一百元？我们需要周五下午三点前收到。", "traditional": "八十件是一千六百元，加運費就超過預算了。運費能不能降到一百元？我們需要週五下午三點前收到。", "translation": "Eighty units cost ¥1,600. Shipping puts us over budget. Could you reduce shipping to ¥100? We need them by 3 p.m. Friday.", "pinyin": "bā shí jiàn shì yī qiān liù bǎi yuán, jiā yùn fèi jiù chāo guò yù suàn le. yùn fèi néng bù néng jiàng dào yì bǎi yuán? wǒ men xū yào zhōu wǔ xià wǔ sān diǎn qián shōu dào.", "zhuyin": "ㄅㄚ ㄕˊ ㄐㄧㄢˋ ㄕˋ ㄧ ㄑㄧㄢ ㄌㄧㄡˋ ㄅㄞˇ ㄩㄢˊ， ㄐㄧㄚ ㄩㄣˋ ㄈㄟˋ ㄐㄧㄡˋ ㄔㄠ ㄍㄨㄛˋ ㄩˋ ㄙㄨㄢˋ ˙ㄌㄜ。 ㄩㄣˋ ㄈㄟˋ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄐㄧㄤˋ ㄉㄠˋ ㄧˋ ㄅㄞˇ ㄩㄢˊ？ ㄨㄛˇ ˙ㄇㄣ ㄒㄩ ㄧㄠˋ ㄓㄡ ㄨˇ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄕㄡ ㄉㄠˋ。"},
    },
  },
  "hsk-4-complaint": {
    brief: "Your shop ordered five cartons under order 806, but only three arrived. The packing slip still lists five. You need the remaining stock by noon tomorrow, and a replacement arriving later won’t help this order.",
    role: "Buyer receiving stock",
    objective: "Report the shortage with an order number, provide evidence, and agree on a remedy that fits the deadline.",
    reference: {"simplified": "订单号：806\n送货单：5箱｜实际收到：3箱\n有照片：送货单、收到的3箱", "traditional": "訂單號：806\n送貨單：5箱｜實際收到：3箱\n有照片：送貨單、收到的3箱", "label": "Packing slip and receiving note", "translation": "Order 806.\nPacking slip: 5 cartons. Counted: 3 cartons.\nPhotos available: packing slip and all 3 received cartons."},
    turns: [
      {
        speaker: "Customer service",
        line: {"simplified": "您好，您能告诉我订单号和少了什么吗？", "traditional": "您好，您能告訴我訂單號和少了什麼嗎？", "translation": "Hello. Can you tell me the order number and what was missing?", "pinyin": "nín hǎo, nín néng gào su wǒ dìng dān hào hé shǎo le shén me ma?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄋㄥˊ ㄍㄠˋ ˙ㄙㄨ ㄨㄛˇ ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ ㄏㄜˊ ㄕㄠˇ ˙ㄌㄜ ㄕㄣˊ ˙ㄇㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "八零六号订单。不是质量问题，是少了两箱。送货单上写着五箱，实际只收到三箱。", "traditional": "八零六號訂單。不是質量問題，是少了兩箱。送貨單上寫著五箱，實際只收到三箱。", "translation": "Order 806. The issue is two missing cartons. The slip says five, but we received three.", "pinyin": "bā líng liù hào dìng dān. bú shì zhì liàng wèn tí, shì shǎo le liǎng xiāng. sòng huò dān shàng xiě zhe wǔ xiāng, shí jì zhǐ shōu dào sān xiāng.", "zhuyin": "ㄅㄚ ㄌㄧㄥˊ ㄌㄧㄡˋ ㄏㄠˋ ㄉㄧㄥˋ ㄉㄢ。 ㄅㄨˊ ㄕˋ ㄓˋ ㄌㄧㄤˋ ㄨㄣˋ ㄊㄧˊ， ㄕˋ ㄕㄠˇ ˙ㄌㄜ ㄌㄧㄤˇ ㄒㄧㄤ。 ㄙㄨㄥˋ ㄏㄨㄛˋ ㄉㄢ ㄕㄤˋ ㄒㄧㄝˇ ˙ㄓㄜ ㄨˇ ㄒㄧㄤ， ㄕˊ ㄐㄧˋ ㄓˇ ㄕㄡ ㄉㄠˋ ㄙㄢ ㄒㄧㄤ。", "feedback": "The order number and expected versus received quantities give the agent a discrepancy they can investigate."},
          {"simplified": "八零六号订单，三箱的质量不太好。", "traditional": "八零六號訂單，三箱的質量不太好。", "translation": "For order 806, the three cartons aren’t very good quality.", "pinyin": "bā líng liù hào dìng dān, sān xiāng de zhì liàng bù tài hǎo.", "zhuyin": "ㄅㄚ ㄌㄧㄥˊ ㄌㄧㄡˋ ㄏㄠˋ ㄉㄧㄥˋ ㄉㄢ， ㄙㄢ ㄒㄧㄤ ˙ㄉㄜ ㄓˋ ㄌㄧㄤˋ ㄅㄨˋ ㄊㄞˋ ㄏㄠˇ。", "feedback": "A quality complaint sends the agent down the wrong path. Explain the missing quantity instead."},
        ],
        answer: 0,
        repair: {"simplified": "您说的是货坏了，还是收到的数量不对？", "traditional": "您說的是貨壞了，還是收到的數量不對？", "translation": "Do you mean the goods were damaged, or that the quantity was wrong?", "pinyin": "nín shuō de shì huò huài le, hái shì shōu dào de shù liàng bú duì?", "zhuyin": "ㄋㄧㄣˊ ㄕㄨㄛ ˙ㄉㄜ ㄕˋ ㄏㄨㄛˋ ㄏㄨㄞˋ ˙ㄌㄜ， ㄏㄞˊ ㄕˋ ㄕㄡ ㄉㄠˋ ˙ㄉㄜ ㄕㄨˋ ㄌㄧㄤˋ ㄅㄨˊ ㄉㄨㄟˋ？"},
      },
      {
        speaker: "Customer service",
        line: {"simplified": "我们需要看一下送货单和收到的箱子。您可以一起发过来吗？", "traditional": "我們需要看一下送貨單和收到的箱子。您可以一起發過來嗎？", "translation": "We need to see the packing slip and the cartons you received. Can you send both?", "pinyin": "wǒ men xū yào kàn yí xià sòng huò dān hé shōu dào de xiāng zi. nín kě yǐ yì qǐ fā guò lái ma?", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄒㄩ ㄧㄠˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄉㄢ ㄏㄜˊ ㄕㄡ ㄉㄠˋ ˙ㄉㄜ ㄒㄧㄤ ˙ㄗ。 ㄋㄧㄣˊ ㄎㄜˇ ㄧˇ ㄧˋ ㄑㄧˇ ㄈㄚ ㄍㄨㄛˋ ㄌㄞˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我只发订单号，照片就不发了。", "traditional": "我只發訂單號，照片就不發了。", "translation": "I’ll send just the order number and leave out the photos.", "pinyin": "wǒ zhǐ fā dìng dān hào, zhào piān jiù bù fā le.", "zhuyin": "ㄨㄛˇ ㄓˇ ㄈㄚ ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ， ㄓㄠˋ ㄆㄧㄢ ㄐㄧㄡˋ ㄅㄨˋ ㄈㄚ ˙ㄌㄜ。", "feedback": "The agent already has the order number. Send both requested photos so they can compare the paperwork with what arrived."},
          {"simplified": "可以。我现在把送货单和收到的三箱照片都发给您。", "traditional": "可以。我現在把送貨單和收到的三箱照片都發給您。", "translation": "Yes. I’ll send you photos of the packing slip and the three cartons now.", "pinyin": "kě yǐ. wǒ xiàn zài bǎ sòng huò dān hé shōu dào de sān xiāng zhào piān dōu fā gěi nín.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄅㄚˇ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄉㄢ ㄏㄜˊ ㄕㄡ ㄉㄠˋ ˙ㄉㄜ ㄙㄢ ㄒㄧㄤ ㄓㄠˋ ㄆㄧㄢ ㄉㄡ ㄈㄚ ㄍㄟˇ ㄋㄧㄣˊ。", "feedback": "The evidence matches both sides of the discrepancy."},
        ],
        answer: 1,
        repair: {"simplified": "订单已经找到了。为了核对数量，能把那两张照片也发来吗？", "traditional": "訂單已經找到了。為了核對數量，能把那兩張照片也發來嗎？", "translation": "I’ve found the order. Could you also send the two photos so we can check the count?", "pinyin": "dìng dān yǐ jīng zhǎo dào le. wèi le hé duì shù liàng, néng bǎ nà liǎng zhāng zhào piān yě fā lái ma?", "zhuyin": "ㄉㄧㄥˋ ㄉㄢ ㄧˇ ㄐㄧㄥ ㄓㄠˇ ㄉㄠˋ ˙ㄌㄜ。 ㄨㄟˋ ˙ㄌㄜ ㄏㄜˊ ㄉㄨㄟˋ ㄕㄨˋ ㄌㄧㄤˋ， ㄋㄥˊ ㄅㄚˇ ㄋㄚˋ ㄌㄧㄤˇ ㄓㄤ ㄓㄠˋ ㄆㄧㄢ ㄧㄝˇ ㄈㄚ ㄌㄞˊ ˙ㄇㄚ？"},
      },
      {
        speaker: "Customer service",
        line: {"simplified": "查到了，确实少了两箱。可以明天发出，后天上午送到，您觉得可以吗？", "traditional": "查到了，確實少了兩箱。可以明天發出，後天上午送到，您覺得可以嗎？", "translation": "I’ve checked. Two cartons were missing. We can ship tomorrow and deliver the day after tomorrow in the morning. Does that work?", "pinyin": "chá dào le, què shí shǎo le liǎng xiāng. kě yǐ míng tiān fā chū, hòu tiān shàng wǔ sòng dào, nín jué de kě yǐ ma?", "zhuyin": "ㄔㄚˊ ㄉㄠˋ ˙ㄌㄜ， ㄑㄩㄝˋ ㄕˊ ㄕㄠˇ ˙ㄌㄜ ㄌㄧㄤˇ ㄒㄧㄤ。 ㄎㄜˇ ㄧˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄈㄚ ㄔㄨ， ㄏㄡˋ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄙㄨㄥˋ ㄉㄠˋ， ㄋㄧㄣˊ ㄐㄩㄝˊ ˙ㄉㄜ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我明天中午就要用，后天太晚了。如果明天中午以前送不到，请退这两箱的钱。", "traditional": "我明天中午就要用，後天太晚了。如果明天中午以前送不到，請退這兩箱的錢。", "translation": "I need them by noon tomorrow, so the day after tomorrow is too late. If you can’t deliver by noon tomorrow, please refund the two cartons.", "pinyin": "wǒ míng tiān zhōng wǔ jiù yào yòng, hòu tiān tài wǎn le. rú guǒ míng tiān zhōng wǔ yǐ qián sòng bú dào, qǐng tuì zhè liǎng xiāng de qián.", "zhuyin": "ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄓㄨㄥ ㄨˇ ㄐㄧㄡˋ ㄧㄠˋ ㄩㄥˋ， ㄏㄡˋ ㄊㄧㄢ ㄊㄞˋ ㄨㄢˇ ˙ㄌㄜ。 ㄖㄨˊ ㄍㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄓㄨㄥ ㄨˇ ㄧˇ ㄑㄧㄢˊ ㄙㄨㄥˋ ㄅㄨˊ ㄉㄠˋ， ㄑㄧㄥˇ ㄊㄨㄟˋ ㄓㄜˋ ㄌㄧㄤˇ ㄒㄧㄤ ˙ㄉㄜ ㄑㄧㄢˊ。", "feedback": "You distinguish dispatch from delivery and ask for a fallback that matches your need."},
          {"simplified": "可以，明天发出就行，我中午前能收到。", "traditional": "可以，明天發出就行，我中午前能收到。", "translation": "Yes, shipping tomorrow is fine. I’ll receive them before noon.", "pinyin": "kě yǐ, míng tiān fā chū jiù xíng, wǒ zhōng wǔ qián néng shōu dào.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄇㄧㄥˊ ㄊㄧㄢ ㄈㄚ ㄔㄨ ㄐㄧㄡˋ ㄒㄧㄥˊ， ㄨㄛˇ ㄓㄨㄥ ㄨˇ ㄑㄧㄢˊ ㄋㄥˊ ㄕㄡ ㄉㄠˋ。", "feedback": "The agent said they would arrive the day after tomorrow. Tomorrow’s dispatch does not solve your midday deadline."},
        ],
        answer: 0,
        repair: {"simplified": "明天是发出的时间，后天才送到。您还需要补发吗？", "traditional": "明天是發出的時間，後天才送到。您還需要補發嗎？", "translation": "Tomorrow is the dispatch date. Arrival is the day after tomorrow. Do you still want a replacement shipment?", "pinyin": "míng tiān shì fā chū de shí jiān, hòu tiān cái sòng dào. nín hái xū yào bǔ fā ma?", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄕˋ ㄈㄚ ㄔㄨ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ， ㄏㄡˋ ㄊㄧㄢ ㄘㄞˊ ㄙㄨㄥˋ ㄉㄠˋ。 ㄋㄧㄣˊ ㄏㄞˊ ㄒㄩ ㄧㄠˋ ㄅㄨˇ ㄈㄚ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "明天中午前送不到。我为您办理两箱的退款，办好后会发消息确认。", "traditional": "明天中午前送不到。我為您辦理兩箱的退款，辦好後會發消息確認。", "translation": "We can’t deliver by noon tomorrow. I’ll process a refund for the two cartons and message you when it’s confirmed.", "pinyin": "míng tiān zhōng wǔ qián sòng bú dào. wǒ wèi nín bàn lǐ liǎng xiāng de tuì kuǎn, bàn hǎo hòu huì fā xiāo xi què rèn.", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄓㄨㄥ ㄨˇ ㄑㄧㄢˊ ㄙㄨㄥˋ ㄅㄨˊ ㄉㄠˋ。 ㄨㄛˇ ㄨㄟˋ ㄋㄧㄣˊ ㄅㄢˋ ㄌㄧˇ ㄌㄧㄤˇ ㄒㄧㄤ ˙ㄉㄜ ㄊㄨㄟˋ ㄎㄨㄢˇ， ㄅㄢˋ ㄏㄠˇ ㄏㄡˋ ㄏㄨㄟˋ ㄈㄚ ㄒㄧㄠ ˙ㄒㄧ ㄑㄩㄝˋ ㄖㄣˋ。"},
    takeaway: "Start with the order number, ordered quantity, and received quantity. Before saying yes to a replacement, check whether the date refers to 发出 (dispatch) or 送到 (delivery).",
    transfer: {
      prompt: "Order 915 lists twelve boxes. Eight arrived, and replacements are fine if they arrive by Friday afternoon. Report the discrepancy and state your condition.",
      sample: {"simplified": "九一五号订单写着十二箱，可是只收到八箱，少了四箱。如果周五下午以前能送到，请补发四箱。", "traditional": "九一五號訂單寫著十二箱，可是只收到八箱，少了四箱。如果週五下午以前能送到，請補發四箱。", "translation": "Order 915 shows twelve boxes, but we received eight, so four are missing. Please send the missing four if they can arrive before Friday afternoon.", "pinyin": "jiǔ yī wǔ hào dìng dān xiě zhe shí èr xiāng, kě shì zhǐ shōu dào bā xiāng, shǎo le sì xiāng. rú guǒ zhōu wǔ xià wǔ yǐ qián néng sòng dào, qǐng bǔ fā sì xiāng.", "zhuyin": "ㄐㄧㄡˇ ㄧ ㄨˇ ㄏㄠˋ ㄉㄧㄥˋ ㄉㄢ ㄒㄧㄝˇ ˙ㄓㄜ ㄕˊ ㄦˋ ㄒㄧㄤ， ㄎㄜˇ ㄕˋ ㄓˇ ㄕㄡ ㄉㄠˋ ㄅㄚ ㄒㄧㄤ， ㄕㄠˇ ˙ㄌㄜ ㄙˋ ㄒㄧㄤ。 ㄖㄨˊ ㄍㄨㄛˇ ㄓㄡ ㄨˇ ㄒㄧㄚˋ ㄨˇ ㄧˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ， ㄑㄧㄥˇ ㄅㄨˇ ㄈㄚ ㄙˋ ㄒㄧㄤ。"},
    },
  },
  "hsk-4-split-shipment": {
    brief: "Your supplier calls on Monday about an order of 100 cartons. You need at least 60 in your office by 10 a.m. Thursday for a packing job. The rest can arrive by noon on Friday.",
    role: "Buyer answering a supplier’s call",
    objective: "Give your Thursday minimum, verify when the first delivery will arrive, and confirm both deliveries in writing.",
    reference: {"simplified": "纸箱共100个｜周四上午10点前至少收到60个｜剩下的周五中午前到就行", "traditional": "紙箱共100個｜週四上午10點前至少收到60個｜剩下的週五中午前到就行", "label": "Packing team’s order note", "translation": "100 cartons total | Receive at least 60 by 10 a.m. Thursday | The rest can arrive by noon Friday"},
    turns: [
      {
        speaker: "Supplier",
        line: {"simplified": "您好，我提前跟您说一声，一百个纸箱不能一起送到。您最少要先收到多少个？", "traditional": "您好，我提前跟您說一聲，一百個紙箱不能一起送到。您最少要先收到多少個？", "translation": "Hello, I wanted to let you know in advance that the 100 cartons can't all arrive together. How many do you need to receive first, at a minimum?", "pinyin": "nín hǎo, wǒ tí qián gēn nín shuō yī shēng, yì bǎi gè zhǐ xiāng bù néng yì qǐ sòng dào. nín zuì shǎo yào xiān shōu dào duō shǎo gè?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄊㄧˊ ㄑㄧㄢˊ ㄍㄣ ㄋㄧㄣˊ ㄕㄨㄛ ㄧ ㄕㄥ， ㄧˋ ㄅㄞˇ ㄍㄜˋ ㄓˇ ㄒㄧㄤ ㄅㄨˋ ㄋㄥˊ ㄧˋ ㄑㄧˇ ㄙㄨㄥˋ ㄉㄠˋ。 ㄋㄧㄣˊ ㄗㄨㄟˋ ㄕㄠˇ ㄧㄠˋ ㄒㄧㄢ ㄕㄡ ㄉㄠˋ ㄉㄨㄛ ㄕㄠˇ ㄍㄜˋ？"},
        choices: [
          {"simplified": "周四上午十点前，我们至少要收到六十个。", "traditional": "週四上午十點前，我們至少要收到六十個。", "translation": "We need to receive at least 60 by ten on Thursday morning.", "pinyin": "zhōu sì shàng wǔ shí diǎn qián, wǒ men zhì shǎo yào shōu dào liù shí gè.", "zhuyin": "ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ， ㄨㄛˇ ˙ㄇㄣ ㄓˋ ㄕㄠˇ ㄧㄠˋ ㄕㄡ ㄉㄠˋ ㄌㄧㄡˋ ㄕˊ ㄍㄜˋ。", "feedback": "This gives both the minimum quantity and the exact arrival deadline."},
          {"simplified": "周四上午十点前，先收到五十个就行。", "traditional": "週四上午十點前，先收到五十個就行。", "translation": "Receiving 50 by ten on Thursday morning would be enough.", "pinyin": "zhōu sì shàng wǔ shí diǎn qián, xiān shōu dào wǔ shí gè jiù xíng.", "zhuyin": "ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ， ㄒㄧㄢ ㄕㄡ ㄉㄠˋ ㄨˇ ㄕˊ ㄍㄜˋ ㄐㄧㄡˋ ㄒㄧㄥˊ。", "feedback": "Fifty would leave the packing team ten cartons short. Use 至少要 to give the actual minimum."},
        ],
        answer: 0,
        repair: {"simplified": "请再看一下，周四上午十点前，您那边至少需要多少个？", "traditional": "請再看一下，週四上午十點前，您那邊至少需要多少個？", "translation": "Could you check how many you need by ten on Thursday morning?", "pinyin": "qǐng zài kàn yí xià, zhōu sì shàng wǔ shí diǎn qián, nín nà biān zhì shǎo xū yào duō shǎo gè?", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ， ㄋㄧㄣˊ ㄋㄚˋ ㄅㄧㄢ ㄓˋ ㄕㄠˇ ㄒㄩ ㄧㄠˋ ㄉㄨㄛ ㄕㄠˇ ㄍㄜˋ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "我可以周三先寄出七十个。这个数量够吗？", "traditional": "我可以週三先寄出七十個。這個數量夠嗎？", "translation": "I can send out 70 on Wednesday. Is that enough?", "pinyin": "wǒ kě yǐ zhōu sān xiān jì chū qī shí gè. zhè ge shù liàng gòu ma?", "zhuyin": "ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄓㄡ ㄙㄢ ㄒㄧㄢ ㄐㄧˋ ㄔㄨ ㄑㄧ ㄕˊ ㄍㄜˋ。 ㄓㄜˋ ˙ㄍㄜ ㄕㄨˋ ㄌㄧㄤˋ ㄍㄡˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "够了。周三寄出就行。", "traditional": "夠了。週三寄出就行。", "translation": "That's enough. Sending them Wednesday is fine.", "pinyin": "gòu le. zhōu sān jì chū jiù xíng.", "zhuyin": "ㄍㄡˋ ˙ㄌㄜ。 ㄓㄡ ㄙㄢ ㄐㄧˋ ㄔㄨ ㄐㄧㄡˋ ㄒㄧㄥˊ。", "feedback": "The quantity works. Ask when the cartons will reach your office so you can check the deadline."},
          {"simplified": "七十个够了。请问周四上午十点前能送到我们办公室吗？", "traditional": "七十個夠了。請問週四上午十點前能送到我們辦公室嗎？", "translation": "Seventy is enough. Can they reach our office by ten on Thursday morning?", "pinyin": "qī shí gè gòu le. qǐng wèn zhōu sì shàng wǔ shí diǎn qián néng sòng dào wǒ men bàn gōng shì ma?", "zhuyin": "ㄑㄧ ㄕˊ ㄍㄜˋ ㄍㄡˋ ˙ㄌㄜ。 ㄑㄧㄥˇ ㄨㄣˋ ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ ㄨㄛˇ ˙ㄇㄣ ㄅㄢˋ ㄍㄨㄥ ㄕˋ ˙ㄇㄚ？", "feedback": "You accept the quantity and check the arrival time before agreeing to the plan."},
        ],
        answer: 1,
        repair: {"simplified": "周三是寄出的时间。您要不要再确认一下送到的时间？", "traditional": "週三是寄出的時間。您要不要再確認一下送到的時間？", "translation": "Wednesday is when we send them out. Would you like to check when they'll arrive?", "pinyin": "zhōu sān shì jì chū de shí jiān. nín yào bù yào zài què rèn yí xià sòng dào de shí jiān?", "zhuyin": "ㄓㄡ ㄙㄢ ㄕˋ ㄐㄧˋ ㄔㄨ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ。 ㄋㄧㄣˊ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄗㄞˋ ㄑㄩㄝˋ ㄖㄣˋ ㄧˊ ㄒㄧㄚˋ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "可以，七十个周四上午九点送到。剩下的周五上午十一点送到。这样可以吗？", "traditional": "可以，七十個週四上午九點送到。剩下的週五上午十一點送到。這樣可以嗎？", "translation": "Yes, 70 will arrive at nine on Thursday morning. The rest will arrive at eleven on Friday morning. Does that work?", "pinyin": "kě yǐ, qī shí gè zhōu sì shàng wǔ jiǔ diǎn sòng dào. shèng xià de zhōu wǔ shàng wǔ shí yì diǎn sòng dào. zhè yàng kě yǐ ma?", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄑㄧ ㄕˊ ㄍㄜˋ ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄙㄨㄥˋ ㄉㄠˋ。 ㄕㄥˋ ㄒㄧㄚˋ ˙ㄉㄜ ㄓㄡ ㄨˇ ㄕㄤˋ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄙㄨㄥˋ ㄉㄠˋ。 ㄓㄜˋ ㄧㄤˋ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以。七十个周四上午九点到，三十个周五上午十一点到。请把两次的数量和时间发邮件给我。", "traditional": "可以。七十個週四上午九點到，三十個週五上午十一點到。請把兩次的數量和時間發郵件給我。", "translation": "Yes. Seventy at nine Thursday morning, and 30 at eleven Friday morning. Please email me the quantity and timing for both deliveries.", "pinyin": "kě yǐ. qī shí gè zhōu sì shàng wǔ jiǔ diǎn dào, sān shí gè zhōu wǔ shàng wǔ shí yì diǎn dào. qǐng bǎ liǎng cì de shù liàng hé shí jiān fā yóu jiàn gěi wǒ.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄑㄧ ㄕˊ ㄍㄜˋ ㄓㄡ ㄙˋ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄉㄠˋ， ㄙㄢ ㄕˊ ㄍㄜˋ ㄓㄡ ㄨˇ ㄕㄤˋ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄉㄠˋ。 ㄑㄧㄥˇ ㄅㄚˇ ㄌㄧㄤˇ ㄘˋ ˙ㄉㄜ ㄕㄨˋ ㄌㄧㄤˋ ㄏㄜˊ ㄕˊ ㄐㄧㄢ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄍㄟˇ ㄨㄛˇ。", "feedback": "Both arrivals meet your deadlines. Repeating the quantities and times gives the supplier a clear schedule to put in the email."},
          {"simplified": "可以。周四九点到七十个，周五十一点再到四十个。请发邮件给我。", "traditional": "可以。週四九點到七十個，週五十一點再到四十個。請發郵件給我。", "translation": "Yes. Seventy at nine Thursday, and another 40 at eleven Friday. Please email me.", "pinyin": "kě yǐ. zhōu sì jiǔ diǎn dào qī shí gè, zhōu wǔ shí yì diǎn zài dào sì shí gè. qǐng fā yóu jiàn gěi wǒ.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄓㄡ ㄙˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄉㄠˋ ㄑㄧ ㄕˊ ㄍㄜˋ， ㄓㄡ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄗㄞˋ ㄉㄠˋ ㄙˋ ㄕˊ ㄍㄜˋ。 ㄑㄧㄥˇ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄍㄟˇ ㄨㄛˇ。", "feedback": "Your order was for 100 cartons. Subtract the 70 in the first delivery to check the second quantity."},
        ],
        answer: 0,
        repair: {"simplified": "一共一百个，周四先到七十个。那周五还要送多少个？", "traditional": "一共一百個，週四先到七十個。那週五還要送多少個？", "translation": "There are 100 total, with 70 arriving Thursday. So how many should we deliver Friday?", "pinyin": "yī gòng yì bǎi gè, zhōu sì xiān dào qī shí gè. nà zhōu wǔ hái yào sòng duō shǎo gè?", "zhuyin": "ㄧ ㄍㄨㄥˋ ㄧˋ ㄅㄞˇ ㄍㄜˋ， ㄓㄡ ㄙˋ ㄒㄧㄢ ㄉㄠˋ ㄑㄧ ㄕˊ ㄍㄜˋ。 ㄋㄚˋ ㄓㄡ ㄨˇ ㄏㄞˊ ㄧㄠˋ ㄙㄨㄥˋ ㄉㄨㄛ ㄕㄠˇ ㄍㄜˋ？"},
      },
    ],
    closing: {"simplified": "好，我马上发邮件，两次送到的时间和数量都会写清楚。", "traditional": "好，我馬上發郵件，兩次送到的時間和數量都會寫清楚。", "translation": "Okay, I'll email you right away with the arrival time and quantity for both deliveries.", "pinyin": "hǎo, wǒ mǎ shàng fā yóu jiàn, liǎng cì sòng dào de shí jiān hé shù liàng dū huì xiě qīng chǔ.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄇㄚˇ ㄕㄤˋ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ， ㄌㄧㄤˇ ㄘˋ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ ㄏㄜˊ ㄕㄨˋ ㄌㄧㄤˋ ㄉㄨ ㄏㄨㄟˋ ㄒㄧㄝˇ ㄑㄧㄥ ㄔㄨˇ。"},
    takeaway: "Use 至少要收到 to give your minimum by a deadline. Repeat how many will 送到 on each date before asking for written confirmation.",
    transfer: {
      prompt: "You ordered 48 boxes. You need at least 18 by 3 p.m. Tuesday. A first delivery of exactly 18 works, and the remaining boxes can arrive Wednesday morning. Reply with the two quantities and request an email.",
      sample: {"simplified": "周二下午三点前我们至少要收到十八箱。先送十八箱，剩下的三十箱周三上午到就行。请发邮件说明一下。", "traditional": "週二下午三點前我們至少要收到十八箱。先送十八箱，剩下的三十箱週三上午到就行。請發郵件說明一下。", "translation": "We need to receive at least 18 boxes by three on Tuesday. Deliver 18 first. The remaining 30 can arrive Wednesday morning. Please put that in an email.", "pinyin": "zhōu èr xià wǔ sān diǎn qián wǒ men zhì shǎo yào shōu dào shí bā xiāng. xiān sòng shí bā xiāng, shèng xià de sān shí xiāng zhōu sān shàng wǔ dào jiù xíng. qǐng fā yóu jiàn shuō míng yí xià.", "zhuyin": "ㄓㄡ ㄦˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄨㄛˇ ˙ㄇㄣ ㄓˋ ㄕㄠˇ ㄧㄠˋ ㄕㄡ ㄉㄠˋ ㄕˊ ㄅㄚ ㄒㄧㄤ。 ㄒㄧㄢ ㄙㄨㄥˋ ㄕˊ ㄅㄚ ㄒㄧㄤ， ㄕㄥˋ ㄒㄧㄚˋ ˙ㄉㄜ ㄙㄢ ㄕˊ ㄒㄧㄤ ㄓㄡ ㄙㄢ ㄕㄤˋ ㄨˇ ㄉㄠˋ ㄐㄧㄡˋ ㄒㄧㄥˊ。 ㄑㄧㄥˇ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄕㄨㄛ ㄇㄧㄥˊ ㄧˊ ㄒㄧㄚˋ。"},
    },
  },
  "hsk-4-reservation-change": {
    brief: "It’s 4:30 p.m. on August 9. Your train was moved to tomorrow morning, so you can no longer use the first night of your hotel booking. You can check in tomorrow and still leave on August 11.",
    role: "Traveler calling the hotel",
    objective: "Move only your check-in date, ask about this booking’s fee and change deadline, and confirm the revised one-night total.",
    reference: {"simplified": "云桥宾馆｜订房号码 H308｜8月9日入住，8月11日退房｜每晚320元", "traditional": "雲橋賓館｜訂房號碼 H308｜8月9日入住，8月11日退房｜每晚320元", "label": "Original booking confirmation", "translation": "Yunqiao Hotel | Booking H308 | Check in August 9, check out August 11 | 320 yuan per night"},
    turns: [
      {
        speaker: "Desk clerk",
        line: {"simplified": "您好，云桥宾馆。请问您的订房号码是多少？您想怎么改？", "traditional": "您好，雲橋賓館。請問您的訂房號碼是多少？您想怎麼改？", "translation": "Hello, Yunqiao Hotel. What is your booking number, and what would you like to change?", "pinyin": "nín hǎo, yún qiáo bīn guǎn. qǐng wèn nín de dìng fáng hào mǎ shì duō shǎo? nín xiǎng zěn me gǎi?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄩㄣˊ ㄑㄧㄠˊ ㄅㄧㄣ ㄍㄨㄢˇ。 ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄉㄧㄥˋ ㄈㄤˊ ㄏㄠˋ ㄇㄚˇ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？ ㄋㄧㄣˊ ㄒㄧㄤˇ ㄗㄣˇ ˙ㄇㄜ ㄍㄞˇ？"},
        choices: [
          {"simplified": "订房号码是H308。我想把入住和退房都推迟一天。", "traditional": "訂房號碼是H308。我想把入住和退房都推遲一天。", "translation": "The booking is H308. I'd like to move check-in and checkout back one day.", "pinyin": "dìng fáng hào mǎ shì H sān líng bā. wǒ xiǎng bǎ rù zhù hé tuì fáng dōu tuī chí yī tiān.", "zhuyin": "ㄉㄧㄥˋ ㄈㄤˊ ㄏㄠˋ ㄇㄚˇ ㄕˋ H ㄙㄢ ㄌㄧㄥˊ ㄅㄚ。 ㄨㄛˇ ㄒㄧㄤˇ ㄅㄚˇ ㄖㄨˋ ㄓㄨˋ ㄏㄜˊ ㄊㄨㄟˋ ㄈㄤˊ ㄉㄡ ㄊㄨㄟ ㄔˊ ㄧ ㄊㄧㄢ。", "audioText": "订房号码是H三零八。我想把入住和退房都推迟一天。", "feedback": "Moving both dates adds a night you won't use. Specify the new check-in and keep August 11 as checkout."},
          {"simplified": "订房号码是H308。火车改到明早了，我想只把入住改到八月十日，退房日期还是十一日。", "traditional": "訂房號碼是H308。火車改到明早了，我想只把入住改到八月十日，退房日期還是十一日。", "translation": "The booking is H308. My train was moved to tomorrow morning. I'd like to move just check-in to August 10 and still check out on the 11th.", "pinyin": "dìng fáng hào mǎ shì H sān líng bā. huǒ chē gǎi dào míng zǎo le, wǒ xiǎng zhǐ bǎ rù zhù gǎi dào bā yuè shí rì, tuì fáng rì qī hái shì shí yī rì.", "zhuyin": "ㄉㄧㄥˋ ㄈㄤˊ ㄏㄠˋ ㄇㄚˇ ㄕˋ H ㄙㄢ ㄌㄧㄥˊ ㄅㄚ。 ㄏㄨㄛˇ ㄔㄜ ㄍㄞˇ ㄉㄠˋ ㄇㄧㄥˊ ㄗㄠˇ ˙ㄌㄜ， ㄨㄛˇ ㄒㄧㄤˇ ㄓˇ ㄅㄚˇ ㄖㄨˋ ㄓㄨˋ ㄍㄞˇ ㄉㄠˋ ㄅㄚ ㄩㄝˋ ㄕˊ ㄖˋ， ㄊㄨㄟˋ ㄈㄤˊ ㄖˋ ㄑㄧ ㄏㄞˊ ㄕˋ ㄕˊ ㄧ ㄖˋ。", "audioText": "订房号码是H三零八。火车改到明早了，我想只把入住改到八月十日，退房日期还是十一日。", "feedback": "The clerk can find your booking and change the right date."},
        ],
        answer: 1,
        repair: {"simplified": "我查到了。您十日入住，退房日期还是十一日，对吗？", "traditional": "我查到了。您十日入住，退房日期還是十一日，對嗎？", "translation": "I found it. You'll check in on the 10th and still check out on the 11th, right?", "pinyin": "wǒ chá dào le. nín shí rì rù zhù, tuì fáng rì qī hái shì shí yī rì, duì ma?", "zhuyin": "ㄨㄛˇ ㄔㄚˊ ㄉㄠˋ ˙ㄌㄜ。 ㄋㄧㄣˊ ㄕˊ ㄖˋ ㄖㄨˋ ㄓㄨˋ， ㄊㄨㄟˋ ㄈㄤˊ ㄖˋ ㄑㄧ ㄏㄞˊ ㄕˋ ㄕˊ ㄧ ㄖˋ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Desk clerk",
        line: {"simplified": "可以，十日还有房。请问您还有什么想先问清楚的吗？", "traditional": "可以，十日還有房。請問您還有什麼想先問清楚的嗎？", "translation": "Yes, we have a room on the 10th. Is there anything you'd like to check first?", "pinyin": "kě yǐ, shí rì hái yǒu fáng. qǐng wèn nín hái yǒu shén me xiǎng xiān wèn qīng chǔ de ma?", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄕˊ ㄖˋ ㄏㄞˊ ㄧㄡˇ ㄈㄤˊ。 ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄏㄞˊ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄒㄧㄤˇ ㄒㄧㄢ ㄨㄣˋ ㄑㄧㄥ ㄔㄨˇ ˙ㄉㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "改这次订房要付费吗？最晚几点能免费改？", "traditional": "改這次訂房要付費嗎？最晚幾點能免費改？", "translation": "Is there a fee to change this booking? What's the latest I can change it for free?", "pinyin": "gǎi zhè cì dìng fáng yào fù fèi ma? zuì wǎn jǐ diǎn néng miǎn fèi gǎi?", "zhuyin": "ㄍㄞˇ ㄓㄜˋ ㄘˋ ㄉㄧㄥˋ ㄈㄤˊ ㄧㄠˋ ㄈㄨˋ ㄈㄟˋ ˙ㄇㄚ？ ㄗㄨㄟˋ ㄨㄢˇ ㄐㄧˇ ㄉㄧㄢˇ ㄋㄥˊ ㄇㄧㄢˇ ㄈㄟˋ ㄍㄞˇ？", "feedback": "You ask about the change fee and get a deadline you can act on."},
          {"simplified": "我明天到了再改吧，应该不用付费。", "traditional": "我明天到了再改吧，應該不用付費。", "translation": "I'll change it when I arrive tomorrow. It should be free.", "pinyin": "wǒ míng tiān dào le zài gǎi ba, yīng gāi bù yòng fù fèi.", "zhuyin": "ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄉㄠˋ ˙ㄌㄜ ㄗㄞˋ ㄍㄞˇ ˙ㄅㄚ， ㄧㄥ ㄍㄞ ㄅㄨˋ ㄩㄥˋ ㄈㄨˋ ㄈㄟˋ。", "feedback": "Ask about the fee and deadline before assuming you can wait until tomorrow."},
        ],
        answer: 0,
        repair: {"simplified": "明天再改的话，费用可能不一样。您想先问一下这次订房的规定吗？", "traditional": "明天再改的話，費用可能不一樣。您想先問一下這次訂房的規定嗎？", "translation": "The cost could be different if you change it tomorrow. Would you like to check the terms of this booking first?", "pinyin": "míng tiān zài gǎi de huà, fèi yòng kě néng bù yí yàng. nín xiǎng xiān wèn yí xià zhè cì dìng fáng de guī dìng ma?", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄗㄞˋ ㄍㄞˇ ˙ㄉㄜ ㄏㄨㄚˋ， ㄈㄟˋ ㄩㄥˋ ㄎㄜˇ ㄋㄥˊ ㄅㄨˋ ㄧˊ ㄧㄤˋ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄒㄧㄢ ㄨㄣˋ ㄧˊ ㄒㄧㄚˋ ㄓㄜˋ ㄘˋ ㄉㄧㄥˋ ㄈㄤˊ ˙ㄉㄜ ㄍㄨㄟ ㄉㄧㄥˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Desk clerk",
        line: {"simplified": "这次订房今天下午六点前改免费。现在改的话，房费还是每晚三百二十元。您现在要改吗？", "traditional": "這次訂房今天下午六點前改免費。現在改的話，房費還是每晚三百二十元。您現在要改嗎？", "translation": "For this booking, changes are free until six this evening. If you change it now, the rate is still 320 yuan per night. Shall I change it now?", "pinyin": "zhè cì dìng fáng jīn tiān xià wǔ liù diǎn qián gǎi miǎn fèi. xiàn zài gǎi de huà, fáng fèi hái shì měi wǎn sān bǎi èr shí yuán. nín xiàn zài yào gǎi ma?", "zhuyin": "ㄓㄜˋ ㄘˋ ㄉㄧㄥˋ ㄈㄤˊ ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄍㄞˇ ㄇㄧㄢˇ ㄈㄟˋ。 ㄒㄧㄢˋ ㄗㄞˋ ㄍㄞˇ ˙ㄉㄜ ㄏㄨㄚˋ， ㄈㄤˊ ㄈㄟˋ ㄏㄞˊ ㄕˋ ㄇㄟˇ ㄨㄢˇ ㄙㄢ ㄅㄞˇ ㄦˋ ㄕˊ ㄩㄢˊ。 ㄋㄧㄣˊ ㄒㄧㄢˋ ㄗㄞˋ ㄧㄠˋ ㄍㄞˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "现在改吧。还是两晚，一共六百四十元，对吗？", "traditional": "現在改吧。還是兩晚，一共六百四十元，對嗎？", "translation": "Please change it now. It will still be two nights, 640 yuan total, right?", "pinyin": "xiàn zài gǎi ba. hái shì liǎng wǎn, yī gòng liù bǎi sì shí yuán, duì ma?", "zhuyin": "ㄒㄧㄢˋ ㄗㄞˋ ㄍㄞˇ ˙ㄅㄚ。 ㄏㄞˊ ㄕˋ ㄌㄧㄤˇ ㄨㄢˇ， ㄧ ㄍㄨㄥˋ ㄌㄧㄡˋ ㄅㄞˇ ㄙˋ ㄕˊ ㄩㄢˊ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "Check the new dates. August 10 to 11 is one night, and there's no change fee before six."},
          {"simplified": "请现在帮我改吧。十日入住，十一日退房，住一晚，一共三百二十元，对吗？", "traditional": "請現在幫我改吧。十日入住，十一日退房，住一晚，一共三百二十元，對嗎？", "translation": "Please change it now. Check in on the 10th, check out on the 11th, and stay one night for 320 yuan total, correct?", "pinyin": "qǐng xiàn zài bāng wǒ gǎi ba. shí rì rù zhù, shí yī rì tuì fáng, zhù yī wǎn, yī gòng sān bǎi èr shí yuán, duì ma?", "zhuyin": "ㄑㄧㄥˇ ㄒㄧㄢˋ ㄗㄞˋ ㄅㄤ ㄨㄛˇ ㄍㄞˇ ˙ㄅㄚ。 ㄕˊ ㄖˋ ㄖㄨˋ ㄓㄨˋ， ㄕˊ ㄧ ㄖˋ ㄊㄨㄟˋ ㄈㄤˊ， ㄓㄨˋ ㄧ ㄨㄢˇ， ㄧ ㄍㄨㄥˋ ㄙㄢ ㄅㄞˇ ㄦˋ ㄕˊ ㄩㄢˊ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "You approve the change before six and confirm the new dates and total."},
        ],
        answer: 1,
        repair: {"simplified": "十日住进来，十一日退房。这样是几晚？", "traditional": "十日住進來，十一日退房。這樣是幾晚？", "translation": "Check-in is on the 10th and checkout is on the 11th. How many nights is that?", "pinyin": "shí rì zhù jìn lái, shí yī rì tuì fáng. zhè yàng shì jǐ wǎn?", "zhuyin": "ㄕˊ ㄖˋ ㄓㄨˋ ㄐㄧㄣˋ ㄌㄞˊ， ㄕˊ ㄧ ㄖˋ ㄊㄨㄟˋ ㄈㄤˊ。 ㄓㄜˋ ㄧㄤˋ ㄕˋ ㄐㄧˇ ㄨㄢˇ？"},
      },
    ],
    closing: {"simplified": "对，已经改好了，一共三百二十元。新的订房信息会发到您手机上。", "traditional": "對，已經改好了，一共三百二十元。新的訂房信息會發到您手機上。", "translation": "Yes, I've changed it. The total is 320 yuan. We'll send the updated booking details to your phone.", "pinyin": "duì, yǐ jīng gǎi hǎo le, yī gòng sān bǎi èr shí yuán. xīn de dìng fáng xìn xī huì fā dào nín shǒu jī shàng.", "zhuyin": "ㄉㄨㄟˋ， ㄧˇ ㄐㄧㄥ ㄍㄞˇ ㄏㄠˇ ˙ㄌㄜ， ㄧ ㄍㄨㄥˋ ㄙㄢ ㄅㄞˇ ㄦˋ ㄕˊ ㄩㄢˊ。 ㄒㄧㄣ ˙ㄉㄜ ㄉㄧㄥˋ ㄈㄤˊ ㄒㄧㄣˋ ㄒㄧ ㄏㄨㄟˋ ㄈㄚ ㄉㄠˋ ㄋㄧㄣˊ ㄕㄡˇ ㄐㄧ ㄕㄤˋ。"},
    takeaway: "Use 只把入住改到 to move the check-in date. Repeat the checkout date and count the nights before confirming the new total.",
    transfer: {
      prompt: "Your original booking is May 6–9. Move check-in to May 7, keep checkout on May 9, and ask what time the free change period ends for your booking.",
      sample: {"simplified": "我想只把入住改到五月七日，九日退房。请问这次订房最晚几点可以免费改？", "traditional": "我想只把入住改到五月七日，九日退房。請問這次訂房最晚幾點可以免費改？", "translation": "I'd like to move just check-in to May 7 and check out on the 9th. What's the latest I can change this booking for free?", "pinyin": "wǒ xiǎng zhǐ bǎ rù zhù gǎi dào wǔ yuè qī rì, jiǔ rì tuì fáng. qǐng wèn zhè cì dìng fáng zuì wǎn jǐ diǎn kě yǐ miǎn fèi gǎi?", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄓˇ ㄅㄚˇ ㄖㄨˋ ㄓㄨˋ ㄍㄞˇ ㄉㄠˋ ㄨˇ ㄩㄝˋ ㄑㄧ ㄖˋ， ㄐㄧㄡˇ ㄖˋ ㄊㄨㄟˋ ㄈㄤˊ。 ㄑㄧㄥˇ ㄨㄣˋ ㄓㄜˋ ㄘˋ ㄉㄧㄥˋ ㄈㄤˊ ㄗㄨㄟˋ ㄨㄢˇ ㄐㄧˇ ㄉㄧㄢˇ ㄎㄜˇ ㄧˇ ㄇㄧㄢˇ ㄈㄟˋ ㄍㄞˇ？"},
    },
  },
} satisfies Record<string, LessonInteraction>;
