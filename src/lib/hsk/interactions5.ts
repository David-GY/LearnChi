import type { LessonInteraction } from "../interactionTypes";

export const interactions5 = {
  "hsk-5-news": {
    brief: "You run a Saturday market meetup. On Friday, the local paper said both parts of the city’s weekend market would open late on Saturday. A newer city notice updates the hours for one section and confirms Sunday’s schedule. Your friends want details before they leave home.",
    role: "Organizer answering a message in the market group chat",
    objective: "Identify the newer source, give the correct Saturday times for both sections, and share the notice with a clear note about Sunday.",
    reference: {"simplified": "市市场管理处｜周五18:00发布\n本周六：东区11:00开放，西区仍于9:00开放。\n周日：东西两区均于9:00开放。", "traditional": "市市場管理處｜週五18:00發佈\n本週六：東區11:00開放，西區仍於9:00開放。\n週日：東西兩區均於9:00開放。", "label": "Friday evening city market update", "translation": "City Market Office | Published Friday at 6 p.m.\nThis Saturday: east section opens at 11 a.m. The west section still opens at 9 a.m.\nSunday: both sections open at 9 a.m."},
    turns: [
      {
        speaker: "Friend",
        line: {"simplified": "报纸说周六东区和西区都晚开。你是在哪儿看到新消息的？", "traditional": "報紙說週六東區和西區都晚開。你是在哪兒看到新消息的？", "translation": "The paper says both the east and west sections open late on Saturday. Where did you see the update?", "pinyin": "bào zhǐ shuō zhōu liù dōng qū hé xī qū dōu wǎn kāi. nǐ shì zài nǎr kàn dào xīn xiāo xī de?", "zhuyin": "ㄅㄠˋ ㄓˇ ㄕㄨㄛ ㄓㄡ ㄌㄧㄡˋ ㄉㄨㄥ ㄑㄩ ㄏㄜˊ ㄒㄧ ㄑㄩ ㄉㄡ ㄨㄢˇ ㄎㄞ。 ㄋㄧˇ ㄕˋ ㄗㄞˋ ㄋㄚˇㄦ ㄎㄢˋ ㄉㄠˋ ㄒㄧㄣ ㄒㄧㄠ ㄒㄧ ˙ㄉㄜ？"},
        choices: [
          {"simplified": "我看到的是周五早上报纸上的报道。", "traditional": "我看到的是週五早上報紙上的報道。", "translation": "I saw it in Friday morning’s paper.", "pinyin": "wǒ kàn dào de shì zhōu wǔ zǎo shàng bào zhǐ shàng de bào dào.", "zhuyin": "ㄨㄛˇ ㄎㄢˋ ㄉㄠˋ ˙ㄉㄜ ㄕˋ ㄓㄡ ㄨˇ ㄗㄠˇ ㄕㄤˋ ㄅㄠˋ ㄓˇ ㄕㄤˋ ˙ㄉㄜ ㄅㄠˋ ㄉㄠˋ。", "feedback": "That is the older report. Give the publisher and time of the notice you’re using."},
          {"simplified": "我看的是市市场管理处周五傍晚发布的通知。", "traditional": "我看的是市市場管理處週五傍晚發佈的通知。", "translation": "I’m going by the notice the City Market Office posted on Friday evening.", "pinyin": "wǒ kàn de shì shì shì chǎng guǎn lǐ chù zhōu wǔ bàng wǎn fā bù de tōng zhī.", "zhuyin": "ㄨㄛˇ ㄎㄢˋ ˙ㄉㄜ ㄕˋ ㄕˋ ㄕˋ ㄔㄤˇ ㄍㄨㄢˇ ㄌㄧˇ ㄔㄨˋ ㄓㄡ ㄨˇ ㄅㄤˋ ㄨㄢˇ ㄈㄚ ㄅㄨˋ ˙ㄉㄜ ㄊㄨㄥ ㄓ。", "feedback": "The city office and the evening timestamp identify the newer source."},
        ],
        answer: 1,
        repair: {"simplified": "周五傍晚是不是还有一条更新？那条是谁发的？", "traditional": "週五傍晚是不是還有一條更新？那條是誰發的？", "translation": "Wasn’t there another update on Friday evening? Who issued that one?", "pinyin": "zhōu wǔ bàng wǎn shì bú shì hái yǒu yī tiáo gēng xīn? nà tiáo shì shuí fā de?", "zhuyin": "ㄓㄡ ㄨˇ ㄅㄤˋ ㄨㄢˇ ㄕˋ ㄅㄨˊ ㄕˋ ㄏㄞˊ ㄧㄡˇ ㄧ ㄊㄧㄠˊ ㄍㄥ ㄒㄧㄣ？ ㄋㄚˋ ㄊㄧㄠˊ ㄕˋ ㄕㄨㄟˊ ㄈㄚ ˙ㄉㄜ？"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "我九点想到西区买菜，然后去东区。两边周六到底几点开？", "traditional": "我九點想到西區買菜，然後去東區。兩邊週六到底幾點開？", "translation": "I want to buy vegetables in the west section at nine, then go to the east section. When exactly does each one open on Saturday?", "pinyin": "wǒ jiǔ diǎn xiǎng dào xī qū mǎi cài, rán hòu qù dōng qū. liǎng biān zhōu liù dào dǐ jǐ diǎn kāi?", "zhuyin": "ㄨㄛˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄒㄧㄤˇ ㄉㄠˋ ㄒㄧ ㄑㄩ ㄇㄞˇ ㄘㄞˋ， ㄖㄢˊ ㄏㄡˋ ㄑㄩˋ ㄉㄨㄥ ㄑㄩ。 ㄌㄧㄤˇ ㄅㄧㄢ ㄓㄡ ㄌㄧㄡˋ ㄉㄠˋ ㄉㄧˇ ㄐㄧˇ ㄉㄧㄢˇ ㄎㄞ？"},
        choices: [
          {"simplified": "据最新通知，西区还是九点开，东区改到十一点。", "traditional": "據最新通知，西區還是九點開，東區改到十一點。", "translation": "According to the latest notice, the west section still opens at nine and the east section has moved to eleven.", "pinyin": "jù zuì xīn tōng zhī, xī qū hái shì jiǔ diǎn kāi, dōng qū gǎi dào shí yì diǎn.", "zhuyin": "ㄐㄩˋ ㄗㄨㄟˋ ㄒㄧㄣ ㄊㄨㄥ ㄓ， ㄒㄧ ㄑㄩ ㄏㄞˊ ㄕˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄎㄞ， ㄉㄨㄥ ㄑㄩ ㄍㄞˇ ㄉㄠˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ。", "feedback": "This cites the update and keeps the unchanged west section time separate from the new east section time."},
          {"simplified": "据最新通知，西区和东区都是十一点开。", "traditional": "據最新通知，西區和東區都是十一點開。", "translation": "According to the latest notice, both the west and east sections open at eleven.", "pinyin": "jù zuì xīn tōng zhī, xī qū hé dōng qū dōu shì shí yì diǎn kāi.", "zhuyin": "ㄐㄩˋ ㄗㄨㄟˋ ㄒㄧㄣ ㄊㄨㄥ ㄓ， ㄒㄧ ㄑㄩ ㄏㄜˊ ㄉㄨㄥ ㄑㄩ ㄉㄡ ㄕˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄎㄞ。", "feedback": "The notice gives eleven for the east section only. Check the west section’s separate time."},
        ],
        answer: 0,
        repair: {"simplified": "通知上的‘仍于九点开放’说的是哪个区？", "traditional": "通知上的‘仍於九點開放’說的是哪個區？", "translation": "Which section does the notice say ‘still opens at nine’?", "pinyin": "tōng zhī shàng de ‘ réng yú jiǔ diǎn kāi fàng ’ shuō de shì nǎ ge qū?", "zhuyin": "ㄊㄨㄥ ㄓ ㄕㄤˋ ˙ㄉㄜ ‘ ㄖㄥˊ ㄩˊ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄎㄞ ㄈㄤˋ ’ ㄕㄨㄛ ˙ㄉㄜ ㄕˋ ㄋㄚˇ ˙ㄍㄜ ㄑㄩ？"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "还有人打算星期天去。你能把消息发到群里，顺便说一下星期天的时间吗？", "traditional": "還有人打算星期天去。你能把消息發到群裡，順便說一下星期天的時間嗎？", "translation": "Some people plan to go on Sunday. Can you post the update in the group chat and mention Sunday’s hours too?", "pinyin": "hái yǒu rén dǎ suàn xīng qī tiān qù. nǐ néng bǎ xiāo xī fā dào qún lǐ, shùn biàn shuō yí xià xīng qī tiān de shí jiān ma?", "zhuyin": "ㄏㄞˊ ㄧㄡˇ ㄖㄣˊ ㄉㄚˇ ㄙㄨㄢˋ ㄒㄧㄥ ㄑㄧ ㄊㄧㄢ ㄑㄩˋ。 ㄋㄧˇ ㄋㄥˊ ㄅㄚˇ ㄒㄧㄠ ㄒㄧ ㄈㄚ ㄉㄠˋ ㄑㄩㄣˊ ㄌㄧˇ， ㄕㄨㄣˋ ㄅㄧㄢˋ ㄕㄨㄛ ㄧˊ ㄒㄧㄚˋ ㄒㄧㄥ ㄑㄧ ㄊㄧㄢ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我把通知发到群里，提醒大家周日只有东区九点开。", "traditional": "我把通知發到群裡，提醒大家週日只有東區九點開。", "translation": "I’ll post the notice in the chat and tell everyone only the east section opens at nine on Sunday.", "pinyin": "wǒ bǎ tōng zhī fā dào qún lǐ, tí xǐng dà jiā zhōu rì zhǐ yǒu dōng qū jiǔ diǎn kāi.", "zhuyin": "ㄨㄛˇ ㄅㄚˇ ㄊㄨㄥ ㄓ ㄈㄚ ㄉㄠˋ ㄑㄩㄣˊ ㄌㄧˇ， ㄊㄧˊ ㄒㄧㄥˇ ㄉㄚˋ ㄐㄧㄚ ㄓㄡ ㄖˋ ㄓˇ ㄧㄡˇ ㄉㄨㄥ ㄑㄩ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄎㄞ。", "feedback": "The Sunday line says both sections open at nine. Include both when you share the notice."},
          {"simplified": "我把通知发到群里，再补一句：周日东西两区都是九点开。", "traditional": "我把通知發到群裡，再補一句：週日東西兩區都是九點開。", "translation": "I’ll post the notice in the chat and add that both the east and west sections open at nine on Sunday.", "pinyin": "wǒ bǎ tōng zhī fā dào qún lǐ, zài bǔ yī jù: zhōu rì dōng xī liǎng qū dōu shì jiǔ diǎn kāi.", "zhuyin": "ㄨㄛˇ ㄅㄚˇ ㄊㄨㄥ ㄓ ㄈㄚ ㄉㄠˋ ㄑㄩㄣˊ ㄌㄧˇ， ㄗㄞˋ ㄅㄨˇ ㄧ ㄐㄩˋ： ㄓㄡ ㄖˋ ㄉㄨㄥ ㄒㄧ ㄌㄧㄤˇ ㄑㄩ ㄉㄡ ㄕˋ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄎㄞ。", "feedback": "You promise to share the source and accurately relay Sunday’s hours for both sections."},
        ],
        answer: 1,
        repair: {"simplified": "周日那一行说的是一个区，还是两个区？", "traditional": "週日那一行說的是一個區，還是兩個區？", "translation": "Does the Sunday line refer to one section or both?", "pinyin": "zhōu rì nà yī xíng shuō de shì yí ge qū, hái shì liǎng gè qū?", "zhuyin": "ㄓㄡ ㄖˋ ㄋㄚˋ ㄧ ㄒㄧㄥˊ ㄕㄨㄛ ˙ㄉㄜ ㄕˋ ㄧˊ ˙ㄍㄜ ㄑㄩ， ㄏㄞˊ ㄕˋ ㄌㄧㄤˇ ㄍㄜˋ ㄑㄩ？"},
      },
    ],
    closing: {"simplified": "好，我看到了。周六我九点先去西区，十一点以后再去东区。", "traditional": "好，我看到了。週六我九點先去西區，十一點以後再去東區。", "translation": "Great, I see it. On Saturday I’ll go to the west section at nine, then head to the east section after eleven.", "pinyin": "hǎo, wǒ kàn dào le. zhōu liù wǒ jiǔ diǎn xiān qù xī qū, shí yì diǎn yǐ hòu zài qù dōng qū.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄎㄢˋ ㄉㄠˋ ˙ㄌㄜ。 ㄓㄡ ㄌㄧㄡˋ ㄨㄛˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄒㄧㄢ ㄑㄩˋ ㄒㄧ ㄑㄩ， ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄗㄞˋ ㄑㄩˋ ㄉㄨㄥ ㄑㄩ。"},
    takeaway: "Start with 据 and the source, then state the time and location affected. Words such as 只 and 仍 help you keep the scope of the update clear.",
    transfer: {
      prompt: "Yesterday’s post said the entire city pool was closed on Monday. Today’s notice from the city sports center says only the outdoor pool is closed. The indoor pool opens at 8 a.m. on Monday. Update your swimming group and identify the source.",
      sample: {"simplified": "据市体育中心今天发布的通知，周一只有室外游泳池关闭，室内游泳池早上八点照常开放。", "traditional": "據市體育中心今天發佈的通知，週一只有室外游泳池關閉，室內游泳池早上八點照常開放。", "translation": "According to the notice the city sports center posted today, only the outdoor pool is closed on Monday. The indoor pool opens at eight as usual.", "pinyin": "jù shì tǐ yù zhōng xīn jīn tiān fā bù de tōng zhī, zhōu yī zhī yǒu shì wài yóu yǒng chí guān bì, shì nèi yóu yǒng chí zǎo shàng bā diǎn zhào cháng kāi fàng.", "zhuyin": "ㄐㄩˋ ㄕˋ ㄊㄧˇ ㄩˋ ㄓㄨㄥ ㄒㄧㄣ ㄐㄧㄣ ㄊㄧㄢ ㄈㄚ ㄅㄨˋ ˙ㄉㄜ ㄊㄨㄥ ㄓ， ㄓㄡ ㄧ ㄓ ㄧㄡˇ ㄕˋ ㄨㄞˋ ㄧㄡˊ ㄩㄥˇ ㄔˊ ㄍㄨㄢ ㄅㄧˋ， ㄕˋ ㄋㄟˋ ㄧㄡˊ ㄩㄥˇ ㄔˊ ㄗㄠˇ ㄕㄤˋ ㄅㄚ ㄉㄧㄢˇ ㄓㄠˋ ㄔㄤˊ ㄎㄞ ㄈㄤˋ。"},
    },
  },
  "hsk-5-environment": {
    brief: "You’re at a residents’ meeting. You have up to 230 yuan for one month to test a recycling option. Several residents have said they would recycle more if bins were closer to their doors. Management already tracks how much is collected, and the meeting must agree on how to judge the trial.",
    role: "Residents’ representative at a meeting with building management",
    objective: "Explain the cost difference, choose a trial that addresses residents’ access concerns within budget, and agree on one measure of success.",
    reference: {"simplified": "回收方案（每月费用，含清理）\n甲：只在一楼放桶，145元。\n乙：每层放桶，215元。\n本月试行经费：最多230元。", "traditional": "回收方案（每月費用，含清理）\n甲：只在一樓放桶，145元。\n乙：每層放桶，215元。\n本月試行經費：最多230元。", "label": "Monthly recycling cost comparison", "translation": "Recycling plans (monthly cost, including cleaning)\nA: Bins on the ground floor only, 145 yuan.\nB: Bins on every floor, 215 yuan.\nBudget for this month’s trial: up to 230 yuan."},
    turns: [
      {
        speaker: "Property manager",
        line: {"simplified": "先从成本来看，甲、乙两个方案每月差多少钱？", "traditional": "先從成本來看，甲、乙兩個方案每月差多少錢？", "translation": "Let’s start with cost. How much do plans A and B differ per month?", "pinyin": "xiān cóng chéng běn lái kàn, jiǎ, yǐ liǎng gè fāng àn měi yuè chà duō shao qián?", "zhuyin": "ㄒㄧㄢ ㄘㄨㄥˊ ㄔㄥˊ ㄅㄣˇ ㄌㄞˊ ㄎㄢˋ， ㄐㄧㄚˇ、 ㄧˇ ㄌㄧㄤˇ ㄍㄜˋ ㄈㄤ ㄢˋ ㄇㄟˇ ㄩㄝˋ ㄔㄚˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？"},
        choices: [
          {"simplified": "从成本来看，甲方案每月能省七十元，两个价格都包括清理。", "traditional": "從成本來看，甲方案每月能省七十元，兩個價格都包括清理。", "translation": "In terms of cost, plan A saves seventy yuan a month. Both prices include cleaning.", "pinyin": "cóng chéng běn lái kàn, jiǎ fāng àn měi yuè néng shěng qī shí yuán, liǎng gè jià gé dōu bāo kuò qīng lǐ.", "zhuyin": "ㄘㄨㄥˊ ㄔㄥˊ ㄅㄣˇ ㄌㄞˊ ㄎㄢˋ， ㄐㄧㄚˇ ㄈㄤ ㄢˋ ㄇㄟˇ ㄩㄝˋ ㄋㄥˊ ㄕㄥˇ ㄑㄧ ㄕˊ ㄩㄢˊ， ㄌㄧㄤˇ ㄍㄜˋ ㄐㄧㄚˋ ㄍㄜˊ ㄉㄡ ㄅㄠ ㄎㄨㄛˋ ㄑㄧㄥ ㄌㄧˇ。", "feedback": "The difference is seventy yuan, and including cleaning makes it a direct comparison."},
          {"simplified": "甲方案每月能省七十元，不过甲方案的清理费要另外算。", "traditional": "甲方案每月能省七十元，不過甲方案的清理費要另外算。", "translation": "Plan A saves seventy yuan a month, although you have to pay for cleaning separately.", "pinyin": "jiǎ fāng àn měi yuè néng shěng qī shí yuán, bù guò jiǎ fāng àn de qīng lǐ fèi yào lìng wài suàn.", "zhuyin": "ㄐㄧㄚˇ ㄈㄤ ㄢˋ ㄇㄟˇ ㄩㄝˋ ㄋㄥˊ ㄕㄥˇ ㄑㄧ ㄕˊ ㄩㄢˊ， ㄅㄨˋ ㄍㄨㄛˋ ㄐㄧㄚˇ ㄈㄤ ㄢˋ ˙ㄉㄜ ㄑㄧㄥ ㄌㄧˇ ㄈㄟˋ ㄧㄠˋ ㄌㄧㄥˋ ㄨㄞˋ ㄙㄨㄢˋ。", "feedback": "The cost difference is correct. Check the heading to see what both prices include."},
        ],
        answer: 0,
        repair: {"simplified": "你再看一下，表上写的价格包括清理吗？", "traditional": "你再看一下，表上寫的價格包括清理嗎？", "translation": "Can you check again whether the prices on the sheet include cleaning?", "pinyin": "nǐ zài kàn yí xià, biǎo shàng xiě de jià gé bāo kuò qīng lǐ ma?", "zhuyin": "ㄋㄧˇ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄅㄧㄠˇ ㄕㄤˋ ㄒㄧㄝˇ ˙ㄉㄜ ㄐㄧㄚˋ ㄍㄜˊ ㄅㄠ ㄎㄨㄛˋ ㄑㄧㄥ ㄌㄧˇ ˙ㄇㄚ？"},
      },
      {
        speaker: "Property manager",
        line: {"simplified": "有人嫌下楼扔纸和瓶子麻烦。我们最多花二百三十元，应该先试哪个方案？", "traditional": "有人嫌下樓扔紙和瓶子麻煩。我們最多花二百三十元，應該先試哪個方案？", "translation": "Some residents say going downstairs to drop off paper and bottles is a hassle. We can spend up to 230 yuan. Which plan should we try first?", "pinyin": "yǒu rén xián xià lóu rēng zhǐ hé píng zi má fán. wǒ men zuì duō huā èr bǎi sān shí yuán, yīng gāi xiān shì nǎ ge fāng àn?", "zhuyin": "ㄧㄡˇ ㄖㄣˊ ㄒㄧㄢˊ ㄒㄧㄚˋ ㄌㄡˊ ㄖㄥ ㄓˇ ㄏㄜˊ ㄆㄧㄥˊ ˙ㄗ ㄇㄚˊ ㄈㄢˊ。 ㄨㄛˇ ˙ㄇㄣ ㄗㄨㄟˋ ㄉㄨㄛ ㄏㄨㄚ ㄦˋ ㄅㄞˇ ㄙㄢ ㄕˊ ㄩㄢˊ， ㄧㄥ ㄍㄞ ㄒㄧㄢ ㄕˋ ㄋㄚˇ ˙ㄍㄜ ㄈㄤ ㄢˋ？"},
        choices: [
          {"simplified": "我建议试甲方案，只在一楼放桶，这样每月花一百四十五元。", "traditional": "我建議試甲方案，只在一樓放桶，這樣每月花一百四十五元。", "translation": "I suggest trying plan A, with bins only on the ground floor. That costs 145 yuan a month.", "pinyin": "wǒ jiàn yì shì jiǎ fāng àn, zhǐ zài yī lóu fàng tǒng, zhè yàng měi yuè huā yì bǎi sì shí wǔ yuán.", "zhuyin": "ㄨㄛˇ ㄐㄧㄢˋ ㄧˋ ㄕˋ ㄐㄧㄚˇ ㄈㄤ ㄢˋ， ㄓˇ ㄗㄞˋ ㄧ ㄌㄡˊ ㄈㄤˋ ㄊㄨㄥˇ， ㄓㄜˋ ㄧㄤˋ ㄇㄟˇ ㄩㄝˋ ㄏㄨㄚ ㄧˋ ㄅㄞˇ ㄙˋ ㄕˊ ㄨˇ ㄩㄢˊ。", "feedback": "Plan A saves money. The trial can stay within budget while placing bins closer to residents."},
          {"simplified": "从居民的角度来看，我建议先试乙方案。每层都有桶，也没超过二百三十元。", "traditional": "從居民的角度來看，我建議先試乙方案。每層都有桶，也沒超過二百三十元。", "translation": "From the residents’ perspective, I suggest trying plan B first. Every floor gets bins, and it stays within the 230-yuan budget.", "pinyin": "cóng jū mín de jiǎo dù lái kàn, wǒ jiàn yì xiān shì yǐ fāng àn. měi céng dōu yǒu tǒng, yě méi chāo guò èr bǎi sān shí yuán.", "zhuyin": "ㄘㄨㄥˊ ㄐㄩ ㄇㄧㄣˊ ˙ㄉㄜ ㄐㄧㄠˇ ㄉㄨˋ ㄌㄞˊ ㄎㄢˋ， ㄨㄛˇ ㄐㄧㄢˋ ㄧˋ ㄒㄧㄢ ㄕˋ ㄧˇ ㄈㄤ ㄢˋ。 ㄇㄟˇ ㄘㄥˊ ㄉㄡ ㄧㄡˇ ㄊㄨㄥˇ， ㄧㄝˇ ㄇㄟˊ ㄔㄠ ㄍㄨㄛˋ ㄦˋ ㄅㄞˇ ㄙㄢ ㄕˊ ㄩㄢˊ。", "feedback": "Plan B addresses the trip downstairs and leaves fifteen yuan in this month’s budget."},
        ],
        answer: 1,
        repair: {"simplified": "如果想让大家在自己住的楼层就能回收，哪个方案合适？价格超过二百三十元吗？", "traditional": "如果想讓大家在自己住的樓層就能回收，哪個方案合適？價格超過二百三十元嗎？", "translation": "Which plan would let everyone recycle on their own floor? Does it cost more than 230 yuan?", "pinyin": "rú guǒ xiǎng ràng dà jiā zài zì jǐ zhù de lóu céng jiù néng huí shōu, nǎ ge fāng àn hé shì? jià gé chāo guò èr bǎi sān shí yuán ma?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄒㄧㄤˇ ㄖㄤˋ ㄉㄚˋ ㄐㄧㄚ ㄗㄞˋ ㄗˋ ㄐㄧˇ ㄓㄨˋ ˙ㄉㄜ ㄌㄡˊ ㄘㄥˊ ㄐㄧㄡˋ ㄋㄥˊ ㄏㄨㄟˊ ㄕㄡ， ㄋㄚˇ ˙ㄍㄜ ㄈㄤ ㄢˋ ㄏㄜˊ ㄕˋ？ ㄐㄧㄚˋ ㄍㄜˊ ㄔㄠ ㄍㄨㄛˋ ㄦˋ ㄅㄞˇ ㄙㄢ ㄕˊ ㄩㄢˊ ˙ㄇㄚ？"},
      },
      {
        speaker: "Property manager",
        line: {"simplified": "行，试一个月。我们怎么判断这个方案有没有效果？", "traditional": "行，試一個月。我們怎麼判斷這個方案有沒有效果？", "translation": "Okay, a one-month trial. How should we tell if the plan is working?", "pinyin": "xíng, shì yí ge yuè. wǒ men zěn me pàn duàn zhè ge fāng àn yǒu méi yǒu xiào guǒ?", "zhuyin": "ㄒㄧㄥˊ， ㄕˋ ㄧˊ ˙ㄍㄜ ㄩㄝˋ。 ㄨㄛˇ ˙ㄇㄣ ㄗㄣˇ ˙ㄇㄜ ㄆㄢˋ ㄉㄨㄢˋ ㄓㄜˋ ˙ㄍㄜ ㄈㄤ ㄢˋ ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄒㄧㄠˋ ㄍㄨㄛˇ？"},
        choices: [
          {"simplified": "请物业每周统计回收量，月底和上个月的回收总量比一下。", "traditional": "請物業每週統計回收量，月底和上個月的回收總量比一下。", "translation": "Let’s have management track how much is recycled each week, then compare the trial month’s total with last month’s.", "pinyin": "qǐng wù yè měi zhōu tǒng jì huí shōu liàng, yuè dǐ hé shàng gè yuè de huí shōu zǒng liàng bǐ yí xià.", "zhuyin": "ㄑㄧㄥˇ ㄨˋ ㄧㄝˋ ㄇㄟˇ ㄓㄡ ㄊㄨㄥˇ ㄐㄧˋ ㄏㄨㄟˊ ㄕㄡ ㄌㄧㄤˋ， ㄩㄝˋ ㄉㄧˇ ㄏㄜˊ ㄕㄤˋ ㄍㄜˋ ㄩㄝˋ ˙ㄉㄜ ㄏㄨㄟˊ ㄕㄡ ㄗㄨㄥˇ ㄌㄧㄤˋ ㄅㄧˇ ㄧˊ ㄒㄧㄚˋ。", "feedback": "Comparing the monthly totals will show whether the building recycled more during the trial."},
          {"simplified": "请物业月底数一下，看看每层还剩几个回收桶。", "traditional": "請物業月底數一下，看看每層還剩幾個回收桶。", "translation": "Let’s have management count how many recycling bins are left on every floor at the end of the month.", "pinyin": "qǐng wù yè yuè dǐ shù yí xià, kàn kàn měi céng hái shèng jǐ gè huí shōu tǒng.", "zhuyin": "ㄑㄧㄥˇ ㄨˋ ㄧㄝˋ ㄩㄝˋ ㄉㄧˇ ㄕㄨˋ ㄧˊ ㄒㄧㄚˋ， ㄎㄢˋ ㄎㄢˋ ㄇㄟˇ ㄘㄥˊ ㄏㄞˊ ㄕㄥˋ ㄐㄧˇ ㄍㄜˋ ㄏㄨㄟˊ ㄕㄡ ㄊㄨㄥˇ。", "feedback": "Counting bins checks the supplies. Ask for a measure that shows whether residents recycled more."},
        ],
        answer: 0,
        repair: {"simplified": "除了数桶，我们能不能记录一下实际回收了多少？", "traditional": "除了數桶，我們能不能記錄一下實際回收了多少？", "translation": "Besides counting bins, can we record how much we actually collect?", "pinyin": "chú le shù tǒng, wǒ men néng bù néng jì lù yí xià shí jì huí shōu le duō shǎo?", "zhuyin": "ㄔㄨˊ ˙ㄌㄜ ㄕㄨˋ ㄊㄨㄥˇ， ㄨㄛˇ ˙ㄇㄣ ㄋㄥˊ ㄅㄨˋ ㄋㄥˊ ㄐㄧˋ ㄌㄨˋ ㄧˊ ㄒㄧㄚˋ ㄕˊ ㄐㄧˋ ㄏㄨㄟˊ ㄕㄡ ˙ㄌㄜ ㄉㄨㄛ ㄕㄠˇ？"},
      },
    ],
    closing: {"simplified": "好，我们用二百一十五元试行一个月。每周记录回收量，月底比较两个整月的数据。", "traditional": "好，我們用二百一十五元試行一個月。每週記錄回收量，月底比較兩個整月的數據。", "translation": "Okay, we’ll spend 215 yuan on a one-month trial. We’ll record weekly recycling volumes and compare the two full months at the end of the trial.", "pinyin": "hǎo, wǒ men yòng èr bǎi yī shí wǔ yuán shì xíng yí ge yuè. měi zhōu jì lù huí shōu liàng, yuè dǐ bǐ jiào liǎng gè zhěng yuè de shù jù.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ˙ㄇㄣ ㄩㄥˋ ㄦˋ ㄅㄞˇ ㄧ ㄕˊ ㄨˇ ㄩㄢˊ ㄕˋ ㄒㄧㄥˊ ㄧˊ ˙ㄍㄜ ㄩㄝˋ。 ㄇㄟˇ ㄓㄡ ㄐㄧˋ ㄌㄨˋ ㄏㄨㄟˊ ㄕㄡ ㄌㄧㄤˋ， ㄩㄝˋ ㄉㄧˇ ㄅㄧˇ ㄐㄧㄠˋ ㄌㄧㄤˇ ㄍㄜˋ ㄓㄥˇ ㄩㄝˋ ˙ㄉㄜ ㄕㄨˋ ㄐㄩˋ。"},
    takeaway: "Use 从成本来看 to discuss what a proposal costs and 从居民的角度来看 to discuss convenience. Give a concrete figure with each plan and agree on what to track.",
    transfer: {
      prompt: "A single clothes collection point costs 100 yuan per month. Two collection points cost 150 yuan. Your budget is 160 yuan and some residents need a point closer to their entrance. Compare the costs and propose a one-month trial that helps those residents.",
      sample: {"simplified": "从成本来看，只设一个点每月能省五十元。不过两个点离居民更近，也没超预算。我们先试一个月吧。", "traditional": "從成本來看，只設一個點每月能省五十元。不過兩個點離居民更近，也沒超預算。我們先試一個月吧。", "translation": "In terms of cost, one collection point saves fifty yuan a month. Two points are closer to residents and still within budget. Let’s try two for a month.", "pinyin": "cóng chéng běn lái kàn, zhǐ shè yí ge diǎn měi yuè néng shěng wǔ shí yuán. bù guò liǎng gè diǎn lí jū mín gèng jìn, yě méi chāo yù suàn. wǒ men xiān shì yí ge yuè ba.", "zhuyin": "ㄘㄨㄥˊ ㄔㄥˊ ㄅㄣˇ ㄌㄞˊ ㄎㄢˋ， ㄓˇ ㄕㄜˋ ㄧˊ ˙ㄍㄜ ㄉㄧㄢˇ ㄇㄟˇ ㄩㄝˋ ㄋㄥˊ ㄕㄥˇ ㄨˇ ㄕˊ ㄩㄢˊ。 ㄅㄨˋ ㄍㄨㄛˋ ㄌㄧㄤˇ ㄍㄜˋ ㄉㄧㄢˇ ㄌㄧˊ ㄐㄩ ㄇㄧㄣˊ ㄍㄥˋ ㄐㄧㄣˋ， ㄧㄝˇ ㄇㄟˊ ㄔㄠ ㄩˋ ㄙㄨㄢˋ。 ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄢ ㄕˋ ㄧˊ ˙ㄍㄜ ㄩㄝˋ ˙ㄅㄚ。"},
    },
  },
  "hsk-5-complaint": {
    brief: "You work at a shop that sold a customer a desk and a separate assembly service. The desk arrived on time and is fine, but nobody came for the paid assembly. The customer has had the desk assembled by a friend and wants the unused service fee back. You can refund the assembly charge and send a confirmation by 4 p.m. today.",
    role: "Service representative handling a complaint",
    objective: "Acknowledge the missed appointment, confirm the precise refund from the service record, and give the customer a firm confirmation time.",
    reference: {"simplified": "订单5278｜书桌450元，已签收；上门组装费70元，已付，未上门组装。\n可退还未提供的服务费。退款提交后发短信确认。", "traditional": "訂單5278｜書桌450元，已簽收；上門組裝費70元，已付，未上門組裝。\n可退還未提供的服務費。退款提交後發短信確認。", "label": "Shop service record for order 5278", "translation": "Order 5278 | Desk: 450 yuan, received. Home assembly: 70 yuan, paid, service not performed.\nFees for services not performed can be refunded. Send a confirmation text once the refund is submitted."},
    turns: [
      {
        speaker: "Customer",
        line: {"simplified": "我昨天在家等了一下午，没人来装书桌，也没人给我打电话。你们能查一下吗？", "traditional": "我昨天在家等了一下午，沒人來裝書桌，也沒人給我打電話。你們能查一下嗎？", "translation": "I waited at home all afternoon yesterday. Nobody came to assemble the desk or called me. Could you look into it?", "pinyin": "wǒ zuó tiān zài jiā děng le yí xià wǔ, méi rén lái zhuāng shū zhuō, yě méi rén gěi wǒ dǎ diàn huà. nǐ men néng chá yí xià ma?", "zhuyin": "ㄨㄛˇ ㄗㄨㄛˊ ㄊㄧㄢ ㄗㄞˋ ㄐㄧㄚ ㄉㄥˇ ˙ㄌㄜ ㄧˊ ㄒㄧㄚˋ ㄨˇ， ㄇㄟˊ ㄖㄣˊ ㄌㄞˊ ㄓㄨㄤ ㄕㄨ ㄓㄨㄛ， ㄧㄝˇ ㄇㄟˊ ㄖㄣˊ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄋㄧˇ ˙ㄇㄣ ㄋㄥˊ ㄔㄚˊ ㄧˊ ㄒㄧㄚˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "让您等了这么久，真不好意思。我查一下组装服务的记录。", "traditional": "讓您等了這麼久，真不好意思。我查一下組裝服務的記錄。", "translation": "I’m sorry we kept you waiting so long. I’ll check the assembly service record.", "pinyin": "ràng nín děng le zhè me jiǔ, zhēn bù hǎo yì sī. wǒ chá yí xià zǔ zhuāng fú wù de jì lù.", "zhuyin": "ㄖㄤˋ ㄋㄧㄣˊ ㄉㄥˇ ˙ㄌㄜ ㄓㄜˋ ˙ㄇㄜ ㄐㄧㄡˇ， ㄓㄣ ㄅㄨˋ ㄏㄠˇ ㄧˋ ㄙ。 ㄨㄛˇ ㄔㄚˊ ㄧˊ ㄒㄧㄚˋ ㄗㄨˇ ㄓㄨㄤ ㄈㄨˊ ㄨˋ ˙ㄉㄜ ㄐㄧˋ ㄌㄨˋ。", "feedback": "You acknowledge the missed appointment and look up the specific service the customer is asking about."},
          {"simplified": "我可以查送货记录。您是说书桌还没有送到吗？", "traditional": "我可以查送貨記錄。您是說書桌還沒有送到嗎？", "translation": "I can check the delivery record. Are you saying the desk hasn’t been delivered?", "pinyin": "wǒ kě yǐ chá sòng huò jì lù. nín shì shuō shū zhuō hái méi yǒu sòng dào ma?", "zhuyin": "ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄔㄚˊ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄐㄧˋ ㄌㄨˋ。 ㄋㄧㄣˊ ㄕˋ ㄕㄨㄛ ㄕㄨ ㄓㄨㄛ ㄏㄞˊ ㄇㄟˊ ㄧㄡˇ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄇㄚ？", "feedback": "The complaint concerns the missed assembly appointment. Check the assembly part of the order."},
        ],
        answer: 0,
        repair: {"simplified": "书桌已经到了。您能查查为什么没人来组装吗？", "traditional": "書桌已經到了。您能查查為什麼沒人來組裝嗎？", "translation": "The desk is already here. Can you check why nobody came to assemble it?", "pinyin": "shū zhuō yǐ jīng dào le. nín néng zhā zhā wèi shén me méi rén lái zǔ zhuāng ma?", "zhuyin": "ㄕㄨ ㄓㄨㄛ ㄧˇ ㄐㄧㄥ ㄉㄠˋ ˙ㄌㄜ。 ㄋㄧㄣˊ ㄋㄥˊ ㄓㄚ ㄓㄚ ㄨㄟˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄟˊ ㄖㄣˊ ㄌㄞˊ ㄗㄨˇ ㄓㄨㄤ ˙ㄇㄚ？"},
      },
      {
        speaker: "Customer",
        line: {"simplified": "朋友已经帮我装好了。我只想把没用上的服务费退回来，可以吗？", "traditional": "朋友已經幫我裝好了。我只想把沒用上的服務費退回來，可以嗎？", "translation": "A friend has already put it together for me. I just want my money back for the service I didn’t receive. Is that possible?", "pinyin": "péng yǒu yǐ jīng bāng wǒ zhuāng hǎo le. wǒ zhǐ xiǎng bǎ méi yòng shàng de fú wù fèi tuì huí lái, kě yǐ ma?", "zhuyin": "ㄆㄥˊ ㄧㄡˇ ㄧˇ ㄐㄧㄥ ㄅㄤ ㄨㄛˇ ㄓㄨㄤ ㄏㄠˇ ˙ㄌㄜ。 ㄨㄛˇ ㄓˇ ㄒㄧㄤˇ ㄅㄚˇ ㄇㄟˊ ㄩㄥˋ ㄕㄤˋ ˙ㄉㄜ ㄈㄨˊ ㄨˋ ㄈㄟˋ ㄊㄨㄟˋ ㄏㄨㄟˊ ㄌㄞˊ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以。我可以给您退书桌和组装费，一共五百二十元。", "traditional": "可以。我可以給您退書桌和組裝費，一共五百二十元。", "translation": "Yes. I can refund the desk and the assembly, for a total of 520 yuan.", "pinyin": "kě yǐ. wǒ kě yǐ gěi nín tuì shū zhuō hé zǔ zhuāng fèi, yī gòng wǔ bǎi èr shí yuán.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄍㄟˇ ㄋㄧㄣˊ ㄊㄨㄟˋ ㄕㄨ ㄓㄨㄛ ㄏㄜˊ ㄗㄨˇ ㄓㄨㄤ ㄈㄟˋ， ㄧ ㄍㄨㄥˋ ㄨˇ ㄅㄞˇ ㄦˋ ㄕˊ ㄩㄢˊ。", "feedback": "The desk was delivered and the customer is keeping it. State the separate fee for the unperformed service."},
          {"simplified": "可以，记录上写着组装服务没有完成。我可以给您退七十元组装费。", "traditional": "可以，記錄上寫著組裝服務沒有完成。我可以給您退七十元組裝費。", "translation": "Yes. The record says the assembly service wasn’t performed. I can refund the seventy-yuan assembly fee.", "pinyin": "kě yǐ, jì lù shàng xiě zhe zǔ zhuāng fú wù méi yǒu wán chéng. wǒ kě yǐ gěi nín tuì qī shí yuán zǔ zhuāng fèi.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄐㄧˋ ㄌㄨˋ ㄕㄤˋ ㄒㄧㄝˇ ˙ㄓㄜ ㄗㄨˇ ㄓㄨㄤ ㄈㄨˊ ㄨˋ ㄇㄟˊ ㄧㄡˇ ㄨㄢˊ ㄔㄥˊ。 ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄍㄟˇ ㄋㄧㄣˊ ㄊㄨㄟˋ ㄑㄧ ㄕˊ ㄩㄢˊ ㄗㄨˇ ㄓㄨㄤ ㄈㄟˋ。", "feedback": "The service record supports a seventy-yuan refund, which matches the customer’s request."},
        ],
        answer: 1,
        repair: {"simplified": "书桌我留着。服务单上单独收了多少组装费？", "traditional": "書桌我留著。服務單上單獨收了多少組裝費？", "translation": "I’m keeping the desk. How much does the service record list for assembly?", "pinyin": "shū zhuō wǒ liú zhe. fú wù dān shàng dān dú shōu le duō shǎo zǔ zhuāng fèi?", "zhuyin": "ㄕㄨ ㄓㄨㄛ ㄨㄛˇ ㄌㄧㄡˊ ˙ㄓㄜ。 ㄈㄨˊ ㄨˋ ㄉㄢ ㄕㄤˋ ㄉㄢ ㄉㄨˊ ㄕㄡ ˙ㄌㄜ ㄉㄨㄛ ㄕㄠˇ ㄗㄨˇ ㄓㄨㄤ ㄈㄟˋ？"},
      },
      {
        speaker: "Customer",
        line: {"simplified": "好。您什么时候能告诉我退款已经提交了？", "traditional": "好。您什麼時候能告訴我退款已經提交了？", "translation": "Okay. When can you tell me the refund has been submitted?", "pinyin": "hǎo. nín shén me shí hòu néng gào su wǒ tuì kuǎn yǐ jīng tí jiāo le?", "zhuyin": "ㄏㄠˇ。 ㄋㄧㄣˊ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄋㄥˊ ㄍㄠˋ ˙ㄙㄨ ㄨㄛˇ ㄊㄨㄟˋ ㄎㄨㄢˇ ㄧˇ ㄐㄧㄥ ㄊㄧˊ ㄐㄧㄠ ˙ㄌㄜ？"},
        choices: [
          {"simplified": "我会尽快提交退款，今天下午四点前给您发短信确认。", "traditional": "我會盡快提交退款，今天下午四點前給您發短信確認。", "translation": "I’ll submit the refund as soon as possible and text you a confirmation by four this afternoon.", "pinyin": "wǒ huì jǐn kuài tí jiāo tuì kuǎn, jīn tiān xià wǔ sì diǎn qián gěi nín fā duǎn xìn què rèn.", "zhuyin": "ㄨㄛˇ ㄏㄨㄟˋ ㄐㄧㄣˇ ㄎㄨㄞˋ ㄊㄧˊ ㄐㄧㄠ ㄊㄨㄟˋ ㄎㄨㄢˇ， ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄍㄟˇ ㄋㄧㄣˊ ㄈㄚ ㄉㄨㄢˇ ㄒㄧㄣˋ ㄑㄩㄝˋ ㄖㄣˋ。", "feedback": "尽快 commits to prompt action. The four o’clock text deadline gives the customer a specific expectation."},
          {"simplified": "我会尽快处理，钱到账以后您自然就知道了。", "traditional": "我會盡快處理，錢到賬以後您自然就知道了。", "translation": "I’ll handle it as soon as possible. You’ll know once the money reaches your account.", "pinyin": "wǒ huì jǐn kuài chǔ lǐ, qián dào zhàng yǐ hòu nín zì rán jiù zhī dào le.", "zhuyin": "ㄨㄛˇ ㄏㄨㄟˋ ㄐㄧㄣˇ ㄎㄨㄞˋ ㄔㄨˇ ㄌㄧˇ， ㄑㄧㄢˊ ㄉㄠˋ ㄓㄤˋ ㄧˇ ㄏㄡˋ ㄋㄧㄣˊ ㄗˋ ㄖㄢˊ ㄐㄧㄡˋ ㄓ ㄉㄠˋ ˙ㄌㄜ。", "feedback": "The customer is asking when you’ll confirm submission. Give a time and the channel for that message."},
        ],
        answer: 0,
        repair: {"simplified": "我想先知道退款有没有提交。您能说一下几点前发确认短信吗？", "traditional": "我想先知道退款有沒有提交。您能說一下幾點前發確認短信嗎？", "translation": "I’d like to know when the refund has been submitted. Can you tell me by what time you’ll text a confirmation?", "pinyin": "wǒ xiǎng xiān zhī dào tuì kuǎn yǒu méi yǒu tí jiāo. nín néng shuō yí xià jǐ diǎn qián fā què rèn duǎn xìn ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄒㄧㄢ ㄓ ㄉㄠˋ ㄊㄨㄟˋ ㄎㄨㄢˇ ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄊㄧˊ ㄐㄧㄠ。 ㄋㄧㄣˊ ㄋㄥˊ ㄕㄨㄛ ㄧˊ ㄒㄧㄚˋ ㄐㄧˇ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄈㄚ ㄑㄩㄝˋ ㄖㄣˋ ㄉㄨㄢˇ ㄒㄧㄣˋ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "明白了。我留意今天下午四点前的短信。谢谢。", "traditional": "明白了。我留意今天下午四點前的短信。謝謝。", "translation": "Understood. I’ll look out for your text by four this afternoon. Thank you.", "pinyin": "míng bái le. wǒ liú yì jīn tiān xià wǔ sì diǎn qián de duǎn xìn. xiè xie.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ ˙ㄌㄜ。 ㄨㄛˇ ㄌㄧㄡˊ ㄧˋ ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ˙ㄉㄜ ㄉㄨㄢˇ ㄒㄧㄣˋ。 ㄒㄧㄝˋ ˙ㄒㄧㄝ。"},
    takeaway: "State the exact charge you can refund. Use 尽快 for prompt action and commit to a specific time for confirmation.",
    transfer: {
      prompt: "A customer keeps a repaired lamp but picked it up because your shop missed a paid delivery. The delivery charge was 25 yuan. Acknowledge the missed delivery, offer the supported refund, and say you’ll confirm it by noon tomorrow.",
      sample: {"simplified": "没能按时送到，真不好意思。我会尽快给您退还二十五元送货费，明天中午十二点前发短信确认。", "traditional": "沒能按時送到，真不好意思。我會盡快給您退還二十五元送貨費，明天中午十二點前發短信確認。", "translation": "I’m sorry we missed the agreed delivery. I’ll process the twenty-five-yuan delivery refund as soon as possible and text you a confirmation by noon tomorrow.", "pinyin": "méi néng àn shí sòng dào, zhēn bù hǎo yì sī. wǒ huì jǐn kuài gěi nín tuì huán èr shí wǔ yuán sòng huò fèi, míng tiān zhōng wǔ shí èr diǎn qián fā duǎn xìn què rèn.", "zhuyin": "ㄇㄟˊ ㄋㄥˊ ㄢˋ ㄕˊ ㄙㄨㄥˋ ㄉㄠˋ， ㄓㄣ ㄅㄨˋ ㄏㄠˇ ㄧˋ ㄙ。 ㄨㄛˇ ㄏㄨㄟˋ ㄐㄧㄣˇ ㄎㄨㄞˋ ㄍㄟˇ ㄋㄧㄣˊ ㄊㄨㄟˋ ㄏㄨㄢˊ ㄦˋ ㄕˊ ㄨˇ ㄩㄢˊ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄈㄟˋ， ㄇㄧㄥˊ ㄊㄧㄢ ㄓㄨㄥ ㄨˇ ㄕˊ ㄦˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄈㄚ ㄉㄨㄢˇ ㄒㄧㄣˋ ㄑㄩㄝˋ ㄖㄣˋ。"},
    },
  },
  "hsk-5-itinerary": {
    brief: "It’s 10:30 a.m. Your noon train was canceled. You and your friend need to collect tickets for an evening performance by 6:30 p.m. Both coaches go to the same terminal, a fifteen-minute walk from the theater. The show ends around 9 p.m., and your guesthouse can hold the room until 10 p.m. if you call by 5 p.m.",
    role: "Traveler rebooking with a companion",
    objective: "Choose a route that leaves time to collect the tickets, decide when to call about the room, and tell your companion how you’ll handle the evening.",
    reference: {"simplified": "大巴甲：13:00出发，预计17:40到，12:00前订票。\n大巴乙：14:00出发，预计18:20到，13:00前订票。\n剧场：18:30前取票。客栈：19:00以后到，请在17:00前来电，可留房至22:00。", "traditional": "大巴甲：13:00出發，預計17:40到，12:00前訂票。\n大巴乙：14:00出發，預計18:20到，13:00前訂票。\n劇場：18:30前取票。客棧：19:00以後到，請在17:00前來電，可留房至22:00。", "label": "Travel desk and booking messages", "translation": "Coach A: departs 1 p.m., expected at 5:40 p.m., book by noon.\nCoach B: departs 2 p.m., expected at 6:20 p.m., book by 1 p.m.\nTheater: collect tickets by 6:30 p.m. Guesthouse: for arrivals after 7 p.m., call by 5 p.m. to hold the room until 10 p.m."},
    turns: [
      {
        speaker: "Travel companion",
        line: {"simplified": "火车取消了。我更想坐两点的车，午饭不用太赶。来得及取票吗？", "traditional": "火車取消了。我更想坐兩點的車，午飯不用太趕。來得及取票嗎？", "translation": "The train was canceled. I’d rather take the two o’clock coach so we don’t have to rush lunch. Will we make it in time to collect the tickets?", "pinyin": "huǒ chē qǔ xiāo le. wǒ gèng xiǎng zuò liǎng diǎn de chē, wǔ fàn bù yòng tài gǎn. lái de jí qǔ piào ma?", "zhuyin": "ㄏㄨㄛˇ ㄔㄜ ㄑㄩˇ ㄒㄧㄠ ˙ㄌㄜ。 ㄨㄛˇ ㄍㄥˋ ㄒㄧㄤˇ ㄗㄨㄛˋ ㄌㄧㄤˇ ㄉㄧㄢˇ ˙ㄉㄜ ㄔㄜ， ㄨˇ ㄈㄢˋ ㄅㄨˋ ㄩㄥˋ ㄊㄞˋ ㄍㄢˇ。 ㄌㄞˊ ˙ㄉㄜ ㄐㄧˊ ㄑㄩˇ ㄆㄧㄠˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "两点的车六点二十就到，剧场六点半才停止取票，应该来得及。", "traditional": "兩點的車六點二十就到，劇場六點半才停止取票，應該來得及。", "translation": "The two o’clock coach gets in at six twenty, and the theater only stops handing out tickets at six thirty. We should make it.", "pinyin": "liǎng diǎn de chē liù diǎn èr shí jiù dào, jù chǎng liù diǎn bàn cái tíng zhǐ qǔ piào, yīng gāi lái de jí.", "zhuyin": "ㄌㄧㄤˇ ㄉㄧㄢˇ ˙ㄉㄜ ㄔㄜ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄐㄧㄡˋ ㄉㄠˋ， ㄐㄩˋ ㄔㄤˇ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄘㄞˊ ㄊㄧㄥˊ ㄓˇ ㄑㄩˇ ㄆㄧㄠˋ， ㄧㄥ ㄍㄞ ㄌㄞˊ ˙ㄉㄜ ㄐㄧˊ。", "feedback": "Allow fifteen minutes from the terminal to the theater. Which coach still gets you there by six thirty?"},
          {"simplified": "来不及。从车站去剧场还要一刻钟。我们订一点的车吧，中午十二点前就得订好。", "traditional": "來不及。從車站去劇場還要一刻鐘。我們訂一點的車吧，中午十二點前就得訂好。", "translation": "We won’t make it. It’s another fifteen minutes from the terminal to the theater. Let’s take the one o’clock coach. We have to book it by noon.", "pinyin": "lái bù jí. cóng chē zhàn qù jù chǎng hái yào yī kè zhōng. wǒ men dìng yì diǎn de chē ba, zhōng wǔ shí èr diǎn qián jiù dé dìng hǎo.", "zhuyin": "ㄌㄞˊ ㄅㄨˋ ㄐㄧˊ。 ㄘㄨㄥˊ ㄔㄜ ㄓㄢˋ ㄑㄩˋ ㄐㄩˋ ㄔㄤˇ ㄏㄞˊ ㄧㄠˋ ㄧ ㄎㄜˋ ㄓㄨㄥ。 ㄨㄛˇ ˙ㄇㄣ ㄉㄧㄥˋ ㄧˋ ㄉㄧㄢˇ ˙ㄉㄜ ㄔㄜ ˙ㄅㄚ， ㄓㄨㄥ ㄨˇ ㄕˊ ㄦˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄐㄧㄡˋ ㄉㄜˊ ㄉㄧㄥˋ ㄏㄠˇ。", "feedback": "With the earlier coach, the estimated arrival at the theater is 5:55 p.m., leaving 35 minutes before the deadline."},
        ],
        answer: 1,
        repair: {"simplified": "两点的车预计六点二十到车站。再走一刻钟，还赶得上六点半吗？", "traditional": "兩點的車預計六點二十到車站。再走一刻鐘，還趕得上六點半嗎？", "translation": "The two o’clock coach is due at the terminal at six twenty. After another fifteen minutes on foot, can we still make it by six thirty?", "pinyin": "liǎng diǎn de chē yù jì liù diǎn èr shí dào chē zhàn. zài zǒu yī kè zhōng, hái gǎn de shàng liù diǎn bàn ma?", "zhuyin": "ㄌㄧㄤˇ ㄉㄧㄢˇ ˙ㄉㄜ ㄔㄜ ㄩˋ ㄐㄧˋ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄉㄠˋ ㄔㄜ ㄓㄢˋ。 ㄗㄞˋ ㄗㄡˇ ㄧ ㄎㄜˋ ㄓㄨㄥ， ㄏㄞˊ ㄍㄢˇ ˙ㄉㄜ ㄕㄤˋ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Travel companion",
        line: {"simplified": "那我们到了先去剧场，演出结束后再进客栈。房间要提前打电话留吗？", "traditional": "那我們到了先去劇場，演出結束後再進客棧。房間要提前打電話留嗎？", "translation": "Then we’ll go to the theater first and check in at the guesthouse after the performance. Should we call ahead to hold the room?", "pinyin": "nà wǒ men dào le xiān qù jù chǎng, yǎn chū jié shù hòu zài jìn kè zhàn. fáng jiān yào tí qián dǎ diàn huà liú ma?", "zhuyin": "ㄋㄚˋ ㄨㄛˇ ˙ㄇㄣ ㄉㄠˋ ˙ㄌㄜ ㄒㄧㄢ ㄑㄩˋ ㄐㄩˋ ㄔㄤˇ， ㄧㄢˇ ㄔㄨ ㄐㄧㄝˊ ㄕㄨˋ ㄏㄡˋ ㄗㄞˋ ㄐㄧㄣˋ ㄎㄜˋ ㄓㄢˋ。 ㄈㄤˊ ㄐㄧㄢ ㄧㄠˋ ㄊㄧˊ ㄑㄧㄢˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄌㄧㄡˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "要的。一旦订好大巴票，我就给客栈打电话。他们要我们下午五点前联系。", "traditional": "要的。一旦訂好大巴票，我就給客棧打電話。他們要我們下午五點前聯繫。", "translation": "Yes. Once I’ve booked the coach tickets, I’ll call the guesthouse. They need to hear from us by five this afternoon.", "pinyin": "yào de. yí dàn dìng hǎo dà bā piào, wǒ jiù gěi kè zhàn dǎ diàn huà. tā men yào wǒ men xià wǔ wǔ diǎn qián lián xì.", "zhuyin": "ㄧㄠˋ ˙ㄉㄜ。 ㄧˊ ㄉㄢˋ ㄉㄧㄥˋ ㄏㄠˇ ㄉㄚˋ ㄅㄚ ㄆㄧㄠˋ， ㄨㄛˇ ㄐㄧㄡˋ ㄍㄟˇ ㄎㄜˋ ㄓㄢˋ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄊㄚ ˙ㄇㄣ ㄧㄠˋ ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄚˋ ㄨˇ ㄨˇ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄌㄧㄢˊ ㄒㄧˋ。", "feedback": "This puts the call after the booking and safely before the five o’clock deadline."},
          {"simplified": "要的。我们五点四十到车站以后，再从那里给客栈打电话。", "traditional": "要的。我們五點四十到車站以後，再從那裡給客棧打電話。", "translation": "Yes. We’ll call the guesthouse from the terminal once we get there at five forty.", "pinyin": "yào de. wǒ men wǔ diǎn sì shí dào chē zhàn yǐ hòu, zài cóng nà lǐ gěi kè zhàn dǎ diàn huà.", "zhuyin": "ㄧㄠˋ ˙ㄉㄜ。 ㄨㄛˇ ˙ㄇㄣ ㄨˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄉㄠˋ ㄔㄜ ㄓㄢˋ ㄧˇ ㄏㄡˋ， ㄗㄞˋ ㄘㄨㄥˊ ㄋㄚˋ ㄌㄧˇ ㄍㄟˇ ㄎㄜˋ ㄓㄢˋ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "The guesthouse needs the call before five. Waiting until you reach the terminal would be too late."},
        ],
        answer: 0,
        repair: {"simplified": "车还没到，留房的时间就过了吧？我们最晚几点联系客栈？", "traditional": "車還沒到，留房的時間就過了吧？我們最晚幾點聯繫客棧？", "translation": "Won’t the room-hold deadline pass before the coach gets in? What’s the latest we can call the guesthouse?", "pinyin": "chē hái méi dào, liú fáng de shí jiān jiù guò le ba? wǒ men zuì wǎn jǐ diǎn lián xì kè zhàn?", "zhuyin": "ㄔㄜ ㄏㄞˊ ㄇㄟˊ ㄉㄠˋ， ㄌㄧㄡˊ ㄈㄤˊ ˙ㄉㄜ ㄕˊ ㄐㄧㄢ ㄐㄧㄡˋ ㄍㄨㄛˋ ˙ㄌㄜ ˙ㄅㄚ？ ㄨㄛˇ ˙ㄇㄣ ㄗㄨㄟˋ ㄨㄢˇ ㄐㄧˇ ㄉㄧㄢˇ ㄌㄧㄢˊ ㄒㄧˋ ㄎㄜˋ ㄓㄢˋ？"},
      },
      {
        speaker: "Travel companion",
        line: {"simplified": "行。下车以后，我们先去客栈放行李，还是直接去取票？", "traditional": "行。下車以後，我們先去客棧放行李，還是直接去取票？", "translation": "Okay. When we get off the coach, should we drop our bags at the guesthouse or go straight to collect the tickets?", "pinyin": "xíng. xià chē yǐ hòu, wǒ men xiān qù kè zhàn fàng xíng lǐ, hái shì zhí jiē qù qǔ piào?", "zhuyin": "ㄒㄧㄥˊ。 ㄒㄧㄚˋ ㄔㄜ ㄧˇ ㄏㄡˋ， ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄢ ㄑㄩˋ ㄎㄜˋ ㄓㄢˋ ㄈㄤˋ ㄒㄧㄥˊ ㄌㄧˇ， ㄏㄞˊ ㄕˋ ㄓˊ ㄐㄧㄝ ㄑㄩˋ ㄑㄩˇ ㄆㄧㄠˋ？"},
        choices: [
          {"simplified": "先去客栈放行李吧，到了以后再决定什么时候取票。", "traditional": "先去客棧放行李吧，到了以後再決定什麼時候取票。", "translation": "Let’s drop our bags at the guesthouse first and then decide when to get the tickets.", "pinyin": "xiān qù kè zhàn fàng xíng lǐ ba, dào le yǐ hòu zài jué dìng shén me shí hòu qǔ piào.", "zhuyin": "ㄒㄧㄢ ㄑㄩˋ ㄎㄜˋ ㄓㄢˋ ㄈㄤˋ ㄒㄧㄥˊ ㄌㄧˇ ˙ㄅㄚ， ㄉㄠˋ ˙ㄌㄜ ㄧˇ ㄏㄡˋ ㄗㄞˋ ㄐㄩㄝˊ ㄉㄧㄥˋ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄑㄩˇ ㄆㄧㄠˋ。", "feedback": "An extra stop uses time you may need for the 6:30 pickup. Protect the deadline in the plan you give your companion."},
          {"simplified": "先直接去剧场，六点半前把票取了。等演出结束，再去客栈办理入住。", "traditional": "先直接去劇場，六點半前把票取了。等演出結束，再去客棧辦理入住。", "translation": "Let’s go straight to the theater and collect the tickets by six thirty. We’ll check in at the guesthouse after the show.", "pinyin": "xiān zhí jiē qù jù chǎng, liù diǎn bàn qián bǎ piào qǔ le. děng yǎn chū jié shù, zài qù kè zhàn bàn lǐ rù zhù.", "zhuyin": "ㄒㄧㄢ ㄓˊ ㄐㄧㄝ ㄑㄩˋ ㄐㄩˋ ㄔㄤˇ， ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄑㄧㄢˊ ㄅㄚˇ ㄆㄧㄠˋ ㄑㄩˇ ˙ㄌㄜ。 ㄉㄥˇ ㄧㄢˇ ㄔㄨ ㄐㄧㄝˊ ㄕㄨˋ， ㄗㄞˋ ㄑㄩˋ ㄎㄜˋ ㄓㄢˋ ㄅㄢˋ ㄌㄧˇ ㄖㄨˋ ㄓㄨˋ。", "feedback": "The ticket collection comes first because it has the earlier deadline. You can check in after the performance once the room hold is confirmed."},
        ],
        answer: 1,
        repair: {"simplified": "如果大巴晚到十分钟，先去哪儿才能尽量赶上取票？", "traditional": "如果大巴晚到十分鐘，先去哪兒才能儘量趕上取票？", "translation": "If the coach arrives ten minutes late, where should we go first to give ourselves the best chance of collecting the tickets in time?", "pinyin": "rú guǒ dà bā wǎn dào shí fēn zhōng, xiān qù nǎr cái néng jǐn liàng gǎn shàng qǔ piào?", "zhuyin": "ㄖㄨˊ ㄍㄨㄛˇ ㄉㄚˋ ㄅㄚ ㄨㄢˇ ㄉㄠˋ ㄕˊ ㄈㄣ ㄓㄨㄥ， ㄒㄧㄢ ㄑㄩˋ ㄋㄚˇㄦ ㄘㄞˊ ㄋㄥˊ ㄐㄧㄣˇ ㄌㄧㄤˋ ㄍㄢˇ ㄕㄤˋ ㄑㄩˇ ㄆㄧㄠˋ？"},
      },
    ],
    closing: {"simplified": "好，先订一点的大巴，再给客栈打电话。到了就直接去剧场。", "traditional": "好，先訂一點的大巴，再給客棧打電話。到了就直接去劇場。", "translation": "Great. We’ll book the one o’clock coach first, call the guesthouse, and go straight to the theater when we arrive.", "pinyin": "hǎo, xiān dìng yì diǎn de dà bā, zài gěi kè zhàn dǎ diàn huà. dào le jiù zhí jiē qù jù chǎng.", "zhuyin": "ㄏㄠˇ， ㄒㄧㄢ ㄉㄧㄥˋ ㄧˋ ㄉㄧㄢˇ ˙ㄉㄜ ㄉㄚˋ ㄅㄚ， ㄗㄞˋ ㄍㄟˇ ㄎㄜˋ ㄓㄢˋ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄉㄠˋ ˙ㄌㄜ ㄐㄧㄡˋ ㄓˊ ㄐㄧㄝ ㄑㄩˋ ㄐㄩˋ ㄔㄤˇ。"},
    takeaway: "Compare the complete trip with the earliest deadline. Use 一旦…就… to tell your companion which action you’ll take as soon as a new booking is confirmed.",
    transfer: {
      prompt: "Your coach was canceled. The only replacement arrives at 8:10 p.m., and the hostel is fifteen minutes from the terminal. The hostel holds your room until 8 p.m. unless you message by 6 p.m. Tell your friend what you’ll do once you have the ticket and what arrival time you’ll give the hostel.",
      sample: {"simplified": "一旦订到新的车票，我就会在下午六点前给旅馆发消息，请他们帮我们留房。我会告诉他们，我们预计晚上八点二十五分到旅馆。", "traditional": "一旦訂到新的車票，我就會在下午六點前給旅館發消息，請他們幫我們留房。我會告訴他們，我們預計晚上八點二十五分到旅館。", "translation": "Once I get the new ticket, I’ll message the hostel by six to ask them to hold our room. I’ll tell them we expect to reach the hostel at 8:25 p.m.", "pinyin": "yí dàn dìng dào xīn de chē piào, wǒ jiù huì zài xià wǔ liù diǎn qián gěi lǚ guǎn fā xiāo xi, qǐng tā men bāng wǒ men liú fáng. wǒ huì gào su tā men, wǒ men yù jì wǎn shàng bā diǎn èr shí wǔ fēn dào lǚ guǎn.", "zhuyin": "ㄧˊ ㄉㄢˋ ㄉㄧㄥˋ ㄉㄠˋ ㄒㄧㄣ ˙ㄉㄜ ㄔㄜ ㄆㄧㄠˋ， ㄨㄛˇ ㄐㄧㄡˋ ㄏㄨㄟˋ ㄗㄞˋ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄡˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄍㄟˇ ㄌㄩˇ ㄍㄨㄢˇ ㄈㄚ ㄒㄧㄠ ˙ㄒㄧ， ㄑㄧㄥˇ ㄊㄚ ˙ㄇㄣ ㄅㄤ ㄨㄛˇ ˙ㄇㄣ ㄌㄧㄡˊ ㄈㄤˊ。 ㄨㄛˇ ㄏㄨㄟˋ ㄍㄠˋ ˙ㄙㄨ ㄊㄚ ˙ㄇㄣ， ㄨㄛˇ ˙ㄇㄣ ㄩˋ ㄐㄧˋ ㄨㄢˇ ㄕㄤˋ ㄅㄚ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄨˇ ㄈㄣ ㄉㄠˋ ㄌㄩˇ ㄍㄨㄢˇ。"},
    },
  },
} satisfies Record<string, LessonInteraction>;
