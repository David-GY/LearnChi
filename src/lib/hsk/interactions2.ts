import type { LessonInteraction } from "../interactionTypes";

export const interactions2 = {
  "hsk-2-schedule": {
    brief: "Your neighbor wants to borrow your spare bike pump on Wednesday. You leave home at 7:20 a.m. and get off work at 5:30 p.m., so you plan to take the pump downstairs as soon as you get home.",
    role: "Neighbor lending a bike pump",
    objective: "Tell your neighbor when you leave and finish work, then agree on what you’ll do when you get home.",
    reference: {"simplified": "星期三　早上七点二十出门　下午五点半下班", "traditional": "星期三　早上七點二十出門　下午五點半下班", "label": "Wednesday calendar", "translation": "Wednesday · Leave home at 7:20 a.m. · Get off work at 5:30 p.m."},
    turns: [
      {
        speaker: "Neighbor",
        line: {"simplified": "我星期三早上七点半来拿，可以吗？", "traditional": "我星期三早上七點半來拿，可以嗎？", "translation": "Can I come get it at 7:30 on Wednesday morning?", "pinyin": "wǒ xīng qī sān zǎo shàng qī diǎn bàn lái ná, kě yǐ ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄥ ㄑㄧ ㄙㄢ ㄗㄠˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ ㄌㄞˊ ㄋㄚˊ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我七点二十就出门了。晚上可以吗？", "traditional": "我七點二十就出門了。晚上可以嗎？", "translation": "I leave at 7:20. Would the evening work?", "pinyin": "wǒ qī diǎn èr shí jiù chū mén le. wǎn shàng kě yǐ ma?", "zhuyin": "ㄨㄛˇ ㄑㄧ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄐㄧㄡˋ ㄔㄨ ㄇㄣˊ ˙ㄌㄜ。 ㄨㄢˇ ㄕㄤˋ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？", "feedback": "Give your departure time and offer the evening so your neighbor can make a different plan."},
          {"simplified": "可以，你七点半来吧。", "traditional": "可以，你七點半來吧。", "translation": "Sure, come at 7:30.", "pinyin": "kě yǐ, nǐ qī diǎn bàn lái ba.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄋㄧˇ ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ ㄌㄞˊ ˙ㄅㄚ。", "feedback": "You’ll already be out at 7:30. Give your departure time and ask about the evening."},
        ],
        answer: 0,
        repair: {"simplified": "七点半你还在家吗？要不我晚上来？", "traditional": "七點半你還在家嗎？要不我晚上來？", "translation": "Will you still be home at 7:30? How about I come in the evening?", "pinyin": "qī diǎn bàn nǐ hái zài jiā ma? yào bù wǒ wǎn shàng lái?", "zhuyin": "ㄑㄧ ㄉㄧㄢˇ ㄅㄢˋ ㄋㄧˇ ㄏㄞˊ ㄗㄞˋ ㄐㄧㄚ ˙ㄇㄚ？ ㄧㄠˋ ㄅㄨˋ ㄨㄛˇ ㄨㄢˇ ㄕㄤˋ ㄌㄞˊ？"},
      },
      {
        speaker: "Neighbor",
        line: {"simplified": "晚上也行。你几点下班？", "traditional": "晚上也行。你幾點下班？", "translation": "The evening works too. What time do you finish work?", "pinyin": "wǎn shàng yě xíng. nǐ jǐ diǎn xià bān?", "zhuyin": "ㄨㄢˇ ㄕㄤˋ ㄧㄝˇ ㄒㄧㄥˊ。 ㄋㄧˇ ㄐㄧˇ ㄉㄧㄢˇ ㄒㄧㄚˋ ㄅㄢ？"},
        choices: [
          {"simplified": "我下午五点半到家。", "traditional": "我下午五點半到家。", "translation": "I get home at 5:30 p.m.", "pinyin": "wǒ xià wǔ wǔ diǎn bàn dào jiā.", "zhuyin": "ㄨㄛˇ ㄒㄧㄚˋ ㄨˇ ㄨˇ ㄉㄧㄢˇ ㄅㄢˋ ㄉㄠˋ ㄐㄧㄚ。", "feedback": "Five thirty is when you finish work. Use 下班 to give that time without promising when you’ll arrive home."},
          {"simplified": "我下午五点半下班。", "traditional": "我下午五點半下班。", "translation": "I finish work at 5:30 p.m.", "pinyin": "wǒ xià wǔ wǔ diǎn bàn xià bān.", "zhuyin": "ㄨㄛˇ ㄒㄧㄚˋ ㄨˇ ㄨˇ ㄉㄧㄢˇ ㄅㄢˋ ㄒㄧㄚˋ ㄅㄢ。", "feedback": "下班 gives your neighbor the time you finish work."},
        ],
        answer: 1,
        repair: {"simplified": "五点半到家？你是几点下班？", "traditional": "五點半到家？你是幾點下班？", "translation": "Home at 5:30? What time do you finish work?", "pinyin": "wǔ diǎn bàn dào jiā? nǐ shì jǐ diǎn xià bān?", "zhuyin": "ㄨˇ ㄉㄧㄢˇ ㄅㄢˋ ㄉㄠˋ ㄐㄧㄚ？ ㄋㄧˇ ㄕˋ ㄐㄧˇ ㄉㄧㄢˇ ㄒㄧㄚˋ ㄅㄢ？"},
      },
      {
        speaker: "Neighbor",
        line: {"simplified": "那你回家以后，能拿到楼下来吗？", "traditional": "那你回家以後，能拿到樓下來嗎？", "translation": "Could you bring it downstairs when you get home?", "pinyin": "nà nǐ huí jiā yǐ hòu, néng ná dào lóu xià lái ma?", "zhuyin": "ㄋㄚˋ ㄋㄧˇ ㄏㄨㄟˊ ㄐㄧㄚ ㄧˇ ㄏㄡˋ， ㄋㄥˊ ㄋㄚˊ ㄉㄠˋ ㄌㄡˊ ㄒㄧㄚˋ ㄌㄞˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以，我一到家就拿下来。", "traditional": "可以，我一到家就拿下來。", "translation": "Sure, I’ll bring it down as soon as I get home.", "pinyin": "kě yǐ, wǒ yī dào jiā jiù ná xià lái.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄨㄛˇ ㄧ ㄉㄠˋ ㄐㄧㄚ ㄐㄧㄡˋ ㄋㄚˊ ㄒㄧㄚˋ ㄌㄞˊ。", "feedback": "一到家就 gives your neighbor a clear cue for when you’ll bring it down."},
          {"simplified": "可以，我一下班就拿下来。", "traditional": "可以，我一下班就拿下來。", "translation": "Sure, I’ll bring it down as soon as I finish work.", "pinyin": "kě yǐ, wǒ yí xià bān jiù ná xià lái.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄨㄛˇ ㄧˊ ㄒㄧㄚˋ ㄅㄢ ㄐㄧㄡˋ ㄋㄚˊ ㄒㄧㄚˋ ㄌㄞˊ。", "feedback": "The pump is at home. Use 一到家 to link bringing it downstairs to your arrival."},
        ],
        answer: 0,
        repair: {"simplified": "你下班还要回家吧？你到家以后拿下来就行。", "traditional": "你下班還要回家吧？你到家以後拿下來就行。", "translation": "You still have to get home from work, right? Just bring it down once you’re home.", "pinyin": "nǐ xià bān hái yào huí jiā ba? nǐ dào jiā yǐ hòu ná xià lái jiù xíng.", "zhuyin": "ㄋㄧˇ ㄒㄧㄚˋ ㄅㄢ ㄏㄞˊ ㄧㄠˋ ㄏㄨㄟˊ ㄐㄧㄚ ˙ㄅㄚ？ ㄋㄧˇ ㄉㄠˋ ㄐㄧㄚ ㄧˇ ㄏㄡˋ ㄋㄚˊ ㄒㄧㄚˋ ㄌㄞˊ ㄐㄧㄡˋ ㄒㄧㄥˊ。"},
      },
    ],
    closing: {"simplified": "好，你下来前给我发个消息，我也下楼。", "traditional": "好，你下來前給我發個消息，我也下樓。", "translation": "Okay, text me before you come down and I’ll head downstairs too.", "pinyin": "hǎo, nǐ xià lái qián gěi wǒ fā gè xiāo xī, wǒ yě xià lóu.", "zhuyin": "ㄏㄠˇ， ㄋㄧˇ ㄒㄧㄚˋ ㄌㄞˊ ㄑㄧㄢˊ ㄍㄟˇ ㄨㄛˇ ㄈㄚ ㄍㄜˋ ㄒㄧㄠ ㄒㄧ， ㄨㄛˇ ㄧㄝˇ ㄒㄧㄚˋ ㄌㄡˊ。"},
    takeaway: "Use 一到家就 when you can tie your next action to getting home. It’s useful when your commute makes an exact arrival time hard to give.",
    transfer: {
      prompt: "On Friday, you leave home at 7:10 a.m. and finish class at 4:20 p.m. Tell your roommate both times and say you’ll call as soon as class ends.",
      sample: {"simplified": "星期五我早上七点十分出门，下午四点二十下课。我一下课就给你打电话。", "traditional": "星期五我早上七點十分出門，下午四點二十下課。我一下課就給你打電話。", "translation": "On Friday I leave at 7:10 a.m. and finish class at 4:20 p.m. I’ll call you as soon as class ends.", "pinyin": "xīng qī wǔ wǒ zǎo shàng qī diǎn shí fēn chū mén, xià wǔ sì diǎn èr shí xià kè. wǒ yí xià kè jiù gěi nǐ dǎ diàn huà.", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄨˇ ㄨㄛˇ ㄗㄠˇ ㄕㄤˋ ㄑㄧ ㄉㄧㄢˇ ㄕˊ ㄈㄣ ㄔㄨ ㄇㄣˊ， ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄒㄧㄚˋ ㄎㄜˋ。 ㄨㄛˇ ㄧˊ ㄒㄧㄚˋ ㄎㄜˋ ㄐㄧㄡˋ ㄍㄟˇ ㄋㄧˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    },
  },
  "hsk-2-shopping": {
    brief: "You’re buying black pants for your first café shift tomorrow. You have 100 yuan and need a pair that fits today, since you can’t come back for alterations.",
    role: "Shopper buying pants for work",
    objective: "Check length and price, then buy a pair you can wear tomorrow within your budget.",
    reference: {"simplified": "A款：89元　B款：109元", "traditional": "A款：89元　B款：109元", "label": "Tags on two pairs of black pants", "translation": "Style A · 89 yuan. Style B · 109 yuan."},
    turns: [
      {
        speaker: "Shop assistant",
        line: {"simplified": "这两条都是黑色的。您想先看哪条？", "traditional": "這兩條都是黑色的。您想先看哪條？", "translation": "Both pairs are black. Which would you like to look at first?", "pinyin": "zhè liǎng tiáo dōu shì hēi sè de. nín xiǎng xiān kàn nǎ tiáo?", "zhuyin": "ㄓㄜˋ ㄌㄧㄤˇ ㄊㄧㄠˊ ㄉㄡ ㄕˋ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄒㄧㄢ ㄎㄢˋ ㄋㄚˇ ㄊㄧㄠˊ？"},
        choices: [
          {"simplified": "我想先试一百零九块的。", "traditional": "我想先試一百零九塊的。", "translation": "I’d like to try the 109-yuan pair first.", "pinyin": "wǒ xiǎng xiān shì yì bǎi líng jiǔ kuài de.", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄒㄧㄢ ㄕˋ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄐㄧㄡˇ ㄎㄨㄞˋ ˙ㄉㄜ。", "feedback": "The 109-yuan pair is over budget. Start with the pair you can afford."},
          {"simplified": "我想先试八十九块的。", "traditional": "我想先試八十九塊的。", "translation": "I’d like to try the 89-yuan pair first.", "pinyin": "wǒ xiǎng xiān shì bā shí jiǔ kuài de.", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄒㄧㄢ ㄕˋ ㄅㄚ ㄕˊ ㄐㄧㄡˇ ㄎㄨㄞˋ ˙ㄉㄜ。", "feedback": "试 lets the assistant know you want to try on the pair within your budget."},
        ],
        answer: 1,
        repair: {"simplified": "这条一百零九块。您要不要先试那条便宜的？", "traditional": "這條一百零九塊。您要不要先試那條便宜的？", "translation": "This pair is 109 yuan. Would you like to try the cheaper pair first?", "pinyin": "zhè tiáo yì bǎi líng jiǔ kuài. nín yào bù yào xiān shì nà tiáo pián yi de?", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄐㄧㄡˇ ㄎㄨㄞˋ。 ㄋㄧㄣˊ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄒㄧㄢ ㄕˋ ㄋㄚˋ ㄊㄧㄠˊ ㄆㄧㄢˊ ˙ㄧ ˙ㄉㄜ？"},
      },
      {
        speaker: "Shop assistant",
        line: {"simplified": "这条有点儿长吧？我再给您拿一条。", "traditional": "這條有點兒長吧？我再給您拿一條。", "translation": "This pair looks a little long, doesn’t it? I’ll get you another pair.", "pinyin": "zhè tiáo yǒu diǎnr zhǎng ba? wǒ zài gěi nín ná yī tiáo.", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄧㄡˇ ㄉㄧㄢˇㄦ ㄓㄤˇ ˙ㄅㄚ？ ㄨㄛˇ ㄗㄞˋ ㄍㄟˇ ㄋㄧㄣˊ ㄋㄚˊ ㄧ ㄊㄧㄠˊ。"},
        choices: [
          {"simplified": "有比这条短一点儿的吗？", "traditional": "有比這條短一點兒的嗎？", "translation": "Do you have a pair a little shorter than these?", "pinyin": "yǒu bǐ zhè tiáo duǎn yì diǎnr de ma?", "zhuyin": "ㄧㄡˇ ㄅㄧˇ ㄓㄜˋ ㄊㄧㄠˊ ㄉㄨㄢˇ ㄧˋ ㄉㄧㄢˇㄦ ˙ㄉㄜ ˙ㄇㄚ？", "feedback": "比这条短一点儿 tells the assistant which fit problem to fix."},
          {"simplified": "有比这条长一点儿的吗？", "traditional": "有比這條長一點兒的嗎？", "translation": "Do you have a pair a little longer than these?", "pinyin": "yǒu bǐ zhè tiáo cháng yì diǎnr de ma?", "zhuyin": "ㄧㄡˇ ㄅㄧˇ ㄓㄜˋ ㄊㄧㄠˊ ㄔㄤˊ ㄧˋ ㄉㄧㄢˇㄦ ˙ㄉㄜ ˙ㄇㄚ？", "feedback": "The pair you tried is already too long. Ask for a shorter pair with 短一点儿."},
        ],
        answer: 0,
        repair: {"simplified": "这条已经有点儿长了。您想试短一点儿的吗？", "traditional": "這條已經有點兒長了。您想試短一點兒的嗎？", "translation": "These are already a little long. Would you like to try a shorter pair?", "pinyin": "zhè tiáo yǐ jīng yǒu diǎnr zhǎng le. nín xiǎng shì duǎn yì diǎnr de ma?", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄧˇ ㄐㄧㄥ ㄧㄡˇ ㄉㄧㄢˇㄦ ㄓㄤˇ ˙ㄌㄜ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄕˋ ㄉㄨㄢˇ ㄧˋ ㄉㄧㄢˇㄦ ˙ㄉㄜ ˙ㄇㄚ？"},
      },
      {
        speaker: "Shop assistant",
        line: {"simplified": "这条短一点儿，也是八十九块。您试试。", "traditional": "這條短一點兒，也是八十九塊。您試試。", "translation": "This pair is a little shorter and is also 89 yuan. Give them a try.", "pinyin": "zhè tiáo duǎn yì diǎnr, yě shì bā shí jiǔ kuài. nín shì shì.", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄉㄨㄢˇ ㄧˋ ㄉㄧㄢˇㄦ， ㄧㄝˇ ㄕˋ ㄅㄚ ㄕˊ ㄐㄧㄡˇ ㄎㄨㄞˋ。 ㄋㄧㄣˊ ㄕˋ ㄕˋ。"},
        choices: [
          {"simplified": "这条正好。我还是要一百零九块的。", "traditional": "這條正好。我還是要一百零九塊的。", "translation": "These fit just right. I’ll take the 109-yuan pair after all.", "pinyin": "zhè tiáo zhèng hǎo. wǒ hái shì yào yì bǎi líng jiǔ kuài de.", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄓㄥˋ ㄏㄠˇ。 ㄨㄛˇ ㄏㄞˊ ㄕˋ ㄧㄠˋ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄐㄧㄡˇ ㄎㄨㄞˋ ˙ㄉㄜ。", "feedback": "You’ve found a pair that fits for 89 yuan. Choose the pair you just tried to stay within 100."},
          {"simplified": "这条正好，那我就要这条八十九块的。", "traditional": "這條正好，那我就要這條八十九塊的。", "translation": "These fit just right. I’ll take this 89-yuan pair.", "pinyin": "zhè tiáo zhèng hǎo, nà wǒ jiù yào zhè tiáo bā shí jiǔ kuài de.", "zhuyin": "ㄓㄜˋ ㄊㄧㄠˊ ㄓㄥˋ ㄏㄠˇ， ㄋㄚˋ ㄨㄛˇ ㄐㄧㄡˋ ㄧㄠˋ ㄓㄜˋ ㄊㄧㄠˊ ㄅㄚ ㄕˊ ㄐㄧㄡˇ ㄎㄨㄞˋ ˙ㄉㄜ。", "feedback": "我就要这条 points to the pair you’re wearing and confirms your choice."},
        ],
        answer: 1,
        repair: {"simplified": "您刚试的这条是八十九块。您要这条，还是一百零九块的？", "traditional": "您剛試的這條是八十九塊。您要這條，還是一百零九塊的？", "translation": "The pair you just tried is 89 yuan. Would you like this pair or the 109-yuan pair?", "pinyin": "nín gāng shì de zhè tiáo shì bā shí jiǔ kuài. nín yào zhè tiáo, hái shì yì bǎi líng jiǔ kuài de?", "zhuyin": "ㄋㄧㄣˊ ㄍㄤ ㄕˋ ˙ㄉㄜ ㄓㄜˋ ㄊㄧㄠˊ ㄕˋ ㄅㄚ ㄕˊ ㄐㄧㄡˇ ㄎㄨㄞˋ。 ㄋㄧㄣˊ ㄧㄠˋ ㄓㄜˋ ㄊㄧㄠˊ， ㄏㄞˊ ㄕˋ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄐㄧㄡˇ ㄎㄨㄞˋ ˙ㄉㄜ？"},
      },
    ],
    closing: {"simplified": "好，八十九块。我给您装起来。", "traditional": "好，八十九塊。我給您裝起來。", "translation": "Okay, 89 yuan. I’ll bag them for you.", "pinyin": "hǎo, bā shí jiǔ kuài. wǒ gěi nín zhuāng qǐ lái.", "zhuyin": "ㄏㄠˇ， ㄅㄚ ㄕˊ ㄐㄧㄡˇ ㄎㄨㄞˋ。 ㄨㄛˇ ㄍㄟˇ ㄋㄧㄣˊ ㄓㄨㄤ ㄑㄧˇ ㄌㄞˊ。"},
    takeaway: "At a fitting room, 有比这条短一点儿的吗？ gives the assistant a specific pair and the change you want.",
    transfer: {
      prompt: "Two shirts fit for your shift. The blue one costs 75 yuan and the white one costs 95. You have 80 yuan. Compare their prices and tell the assistant which one you’ll take.",
      sample: {"simplified": "蓝色的比白色的便宜。我就要蓝色的。", "traditional": "藍色的比白色的便宜。我就要藍色的。", "translation": "The blue one is cheaper than the white one. I’ll take the blue one.", "pinyin": "lán sè de bǐ bái sè de pián yi. wǒ jiù yào lán sè de.", "zhuyin": "ㄌㄢˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄧˇ ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄆㄧㄢˊ ˙ㄧ。 ㄨㄛˇ ㄐㄧㄡˋ ㄧㄠˋ ㄌㄢˊ ㄙㄜˋ ˙ㄉㄜ。"},
    },
  },
  "hsk-2-route": {
    brief: "You’re in a station concourse on your way to a library event. The library is closed for repairs, and the event has moved to a school on the same bus route.",
    role: "Traveler going to the library event",
    objective: "Repeat the way to Line 2, confirm where to change to the bus, and name the correct stop.",
    reference: {"simplified": "今天图书馆不开门。活动在青河学校，坐6路车到青河学校站。", "traditional": "今天圖書館不開門。活動在青河學校，坐6路車到青河學校站。", "label": "Event organizer’s message", "translation": "The library is closed today. The event is at Qinghe School. Take bus 6 to Qinghe School stop."},
    turns: [
      {
        speaker: "Station assistant",
        line: {"simplified": "二号线在那边。过了商店往右走。", "traditional": "二號線在那邊。過了商店往右走。", "translation": "Line 2 is over there. Go past the shop and turn right.", "pinyin": "èr hào xiàn zài nà biān. guò le shāng diàn wǎng yòu zǒu.", "zhuyin": "ㄦˋ ㄏㄠˋ ㄒㄧㄢˋ ㄗㄞˋ ㄋㄚˋ ㄅㄧㄢ。 ㄍㄨㄛˋ ˙ㄌㄜ ㄕㄤ ㄉㄧㄢˋ ㄨㄤˇ ㄧㄡˋ ㄗㄡˇ。"},
        choices: [
          {"simplified": "过了商店往右走，对吗？", "traditional": "過了商店往右走，對嗎？", "translation": "I turn right after the shop, right?", "pinyin": "guò le shāng diàn wǎng yòu zǒu, duì ma?", "zhuyin": "ㄍㄨㄛˋ ˙ㄌㄜ ㄕㄤ ㄉㄧㄢˋ ㄨㄤˇ ㄧㄡˋ ㄗㄡˇ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "Repeat both the landmark and the direction so the assistant can check them."},
          {"simplified": "到商店就往左走，对吗？", "traditional": "到商店就往左走，對嗎？", "translation": "I turn left when I get to the shop, right?", "pinyin": "dào shāng diàn jiù wǎng zuǒ zǒu, duì ma?", "zhuyin": "ㄉㄠˋ ㄕㄤ ㄉㄧㄢˋ ㄐㄧㄡˋ ㄨㄤˇ ㄗㄨㄛˇ ㄗㄡˇ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "Walk past the shop first, then turn right. Repeat 过了商店往右走."},
        ],
        answer: 0,
        repair: {"simplified": "先走过商店。过了商店往右走。", "traditional": "先走過商店。過了商店往右走。", "translation": "Walk past the shop first. Turn right once you’re past it.", "pinyin": "xiān zǒu guò shāng diàn. guò le shāng diàn wǎng yòu zǒu.", "zhuyin": "ㄒㄧㄢ ㄗㄡˇ ㄍㄨㄛˋ ㄕㄤ ㄉㄧㄢˋ。 ㄍㄨㄛˋ ˙ㄌㄜ ㄕㄤ ㄉㄧㄢˋ ㄨㄤˇ ㄧㄡˋ ㄗㄡˇ。"},
      },
      {
        speaker: "Station assistant",
        line: {"simplified": "对。坐二号线到青河站，从B口出去坐6路车。", "traditional": "對。坐二號線到青河站，從B口出去坐6路車。", "translation": "Right. Take Line 2 to Qinghe Station and take Exit B for bus 6.", "pinyin": "duì. zuò èr hào xiàn dào qīng hé zhàn, cóng B kǒu chū qù zuò liù lù chē.", "zhuyin": "ㄉㄨㄟˋ。 ㄗㄨㄛˋ ㄦˋ ㄏㄠˋ ㄒㄧㄢˋ ㄉㄠˋ ㄑㄧㄥ ㄏㄜˊ ㄓㄢˋ， ㄘㄨㄥˊ B ㄎㄡˇ ㄔㄨ ㄑㄩˋ ㄗㄨㄛˋ ㄌㄧㄡˋ ㄌㄨˋ ㄔㄜ。", "audioText": "对。坐二号线到青河站，从B口出去坐六路车。"},
        choices: [
          {"simplified": "我在青河站下车，从A口出去坐6路车，对吗？", "traditional": "我在青河站下車，從A口出去坐6路車，對嗎？", "translation": "I get off at Qinghe Station and take Exit A for bus 6, right?", "pinyin": "wǒ zài qīng hé zhàn xià chē, cóng A kǒu chū qù zuò liù lù chē, duì ma?", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄑㄧㄥ ㄏㄜˊ ㄓㄢˋ ㄒㄧㄚˋ ㄔㄜ， ㄘㄨㄥˊ A ㄎㄡˇ ㄔㄨ ㄑㄩˋ ㄗㄨㄛˋ ㄌㄧㄡˋ ㄌㄨˋ ㄔㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？", "audioText": "我在青河站下车，从A口出去坐六路车，对吗？", "feedback": "Qinghe is your transfer station. Use Exit B to reach bus 6."},
          {"simplified": "我在青河站下车，从B口出去坐6路车，对吗？", "traditional": "我在青河站下車，從B口出去坐6路車，對嗎？", "translation": "I get off at Qinghe Station and take Exit B for bus 6, right?", "pinyin": "wǒ zài qīng hé zhàn xià chē, cóng B kǒu chū qù zuò liù lù chē, duì ma?", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄑㄧㄥ ㄏㄜˊ ㄓㄢˋ ㄒㄧㄚˋ ㄔㄜ， ㄘㄨㄥˊ B ㄎㄡˇ ㄔㄨ ㄑㄩˋ ㄗㄨㄛˋ ㄌㄧㄡˋ ㄌㄨˋ ㄔㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？", "audioText": "我在青河站下车，从B口出去坐六路车，对吗？", "feedback": "Confirming the exit along with the station helps you find the bus after you get off the train."},
        ],
        answer: 1,
        repair: {"simplified": "青河站对了。要走B口，6路车在那边。", "traditional": "青河站對了。要走B口，6路車在那邊。", "translation": "Qinghe Station is right. Use Exit B. That’s where bus 6 stops.", "pinyin": "qīng hé zhàn duì le. yào zǒu B kǒu, liù lù chē zài nà biān.", "zhuyin": "ㄑㄧㄥ ㄏㄜˊ ㄓㄢˋ ㄉㄨㄟˋ ˙ㄌㄜ。 ㄧㄠˋ ㄗㄡˇ B ㄎㄡˇ， ㄌㄧㄡˋ ㄌㄨˋ ㄔㄜ ㄗㄞˋ ㄋㄚˋ ㄅㄧㄢ。", "audioText": "青河站对了。要走B口，六路车在那边。"},
      },
      {
        speaker: "Station assistant",
        line: {"simplified": "对。6路车到图书馆，也到青河学校。您在哪儿下？", "traditional": "對。6路車到圖書館，也到青河學校。您在哪兒下？", "translation": "Right. Bus 6 stops at the library and at Qinghe School. Where are you getting off?", "pinyin": "duì. liù lù chē dào tú shū guǎn, yě dào qīng hé xué xiào. nín zài nǎr xià?", "zhuyin": "ㄉㄨㄟˋ。 ㄌㄧㄡˋ ㄌㄨˋ ㄔㄜ ㄉㄠˋ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ， ㄧㄝˇ ㄉㄠˋ ㄑㄧㄥ ㄏㄜˊ ㄒㄩㄝˊ ㄒㄧㄠˋ。 ㄋㄧㄣˊ ㄗㄞˋ ㄋㄚˇㄦ ㄒㄧㄚˋ？", "audioText": "对。六路车到图书馆，也到青河学校。您在哪儿下？"},
        choices: [
          {"simplified": "我在青河学校站下车。今天活动在学校。", "traditional": "我在青河學校站下車。今天活動在學校。", "translation": "I’m getting off at Qinghe School. The event is at the school today.", "pinyin": "wǒ zài qīng hé xué xiào zhàn xià chē. jīn tiān huó dòng zài xué xiào.", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄑㄧㄥ ㄏㄜˊ ㄒㄩㄝˊ ㄒㄧㄠˋ ㄓㄢˋ ㄒㄧㄚˋ ㄔㄜ。 ㄐㄧㄣ ㄊㄧㄢ ㄏㄨㄛˊ ㄉㄨㄥˋ ㄗㄞˋ ㄒㄩㄝˊ ㄒㄧㄠˋ。", "feedback": "You used the organizer’s message to confirm the stop for today’s event."},
          {"simplified": "我在图书馆站下车。今天活动在图书馆。", "traditional": "我在圖書館站下車。今天活動在圖書館。", "translation": "I’m getting off at the library. The event is at the library today.", "pinyin": "wǒ zài tú shū guǎn zhàn xià chē. jīn tiān huó dòng zài tú shū guǎn.", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ ㄓㄢˋ ㄒㄧㄚˋ ㄔㄜ。 ㄐㄧㄣ ㄊㄧㄢ ㄏㄨㄛˊ ㄉㄨㄥˋ ㄗㄞˋ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ。", "feedback": "The message says the library is closed today. Confirm Qinghe School as your stop."},
        ],
        answer: 0,
        repair: {"simplified": "是今天的活动吗？图书馆今天不开门。您看一下手机上的地址。", "traditional": "是今天的活動嗎？圖書館今天不開門。您看一下手機上的地址。", "translation": "Is this for today’s event? The library is closed today. Check the address on your phone.", "pinyin": "shì jīn tiān de huó dòng ma? tú shū guǎn jīn tiān bù kāi mén. nín kàn yí xià shǒu jī shàng de dì zhǐ.", "zhuyin": "ㄕˋ ㄐㄧㄣ ㄊㄧㄢ ˙ㄉㄜ ㄏㄨㄛˊ ㄉㄨㄥˋ ˙ㄇㄚ？ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ ㄐㄧㄣ ㄊㄧㄢ ㄅㄨˋ ㄎㄞ ㄇㄣˊ。 ㄋㄧㄣˊ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄕㄡˇ ㄐㄧ ㄕㄤˋ ˙ㄉㄜ ㄉㄧˋ ㄓˇ。"},
      },
    ],
    closing: {"simplified": "那就对了。下车就是学校大门。", "traditional": "那就對了。下車就是學校大門。", "translation": "That’s right. The school gate is right by the stop.", "pinyin": "nà jiù duì le. xià chē jiù shì xué xiào dà mén.", "zhuyin": "ㄋㄚˋ ㄐㄧㄡˋ ㄉㄨㄟˋ ˙ㄌㄜ。 ㄒㄧㄚˋ ㄔㄜ ㄐㄧㄡˋ ㄕˋ ㄒㄩㄝˊ ㄒㄧㄠˋ ㄉㄚˋ ㄇㄣˊ。"},
    takeaway: "After hearing directions, repeat the landmark and the turn together. From the same station, A口 and B口 can bring you out on different streets.",
    transfer: {
      prompt: "Tell a friend to turn left past the bakery, take Line 1 to Donghe Station, and use Exit C for bus 8 to the sports center.",
      sample: {"simplified": "过了面包店往左走。坐一号线到东河站，从C口出去坐8路车，到体育馆下车。", "traditional": "過了麵包店往左走。坐一號線到東河站，從C口出去坐8路車，到體育館下車。", "translation": "Turn left after the bakery. Take Line 1 to Donghe Station, use Exit C for bus 8, and get off at the sports center.", "pinyin": "guò le miàn bāo diàn wǎng zuǒ zǒu. zuò yī hào xiàn dào dōng hé zhàn, cóng C kǒu chū qù zuò bā lù chē, dào tǐ yù guǎn xià chē.", "zhuyin": "ㄍㄨㄛˋ ˙ㄌㄜ ㄇㄧㄢˋ ㄅㄠ ㄉㄧㄢˋ ㄨㄤˇ ㄗㄨㄛˇ ㄗㄡˇ。 ㄗㄨㄛˋ ㄧ ㄏㄠˋ ㄒㄧㄢˋ ㄉㄠˋ ㄉㄨㄥ ㄏㄜˊ ㄓㄢˋ， ㄘㄨㄥˊ C ㄎㄡˇ ㄔㄨ ㄑㄩˋ ㄗㄨㄛˋ ㄅㄚ ㄌㄨˋ ㄔㄜ， ㄉㄠˋ ㄊㄧˇ ㄩˋ ㄍㄨㄢˇ ㄒㄧㄚˋ ㄔㄜ。", "audioText": "过了面包店往左走。坐一号线到东河站，从C口出去坐八路车，到体育馆下车。"},
    },
  },
  "hsk-2-meetings": {
    brief: "You’re arranging a short meeting to walk through a new delivery list with a coworker. You’re free Thursday at 10:30 or 11:30 a.m., but the coworker needs to leave the building by noon.",
    role: "Coworker arranging a delivery review",
    objective: "Offer both available times and agree on a room you can use at the chosen time.",
    reference: {"simplified": "二楼208室：10:30有人用，11:30可以用。三楼305室：10:30可以用，11:30有人用。", "traditional": "二樓208室：10:30有人用，11:30可以用。三樓305室：10:30可以用，11:30有人用。", "label": "Thursday room schedule", "translation": "Room 208, second floor · Occupied at 10:30, free at 11:30. Room 305, third floor · Free at 10:30, occupied at 11:30."},
    turns: [
      {
        speaker: "Coworker",
        line: {"simplified": "星期四开个会吧。我们上午几点见？", "traditional": "星期四開個會吧。我們上午幾點見？", "translation": "Let’s meet on Thursday. What time should we meet that morning?", "pinyin": "xīng qī sì kāi gè huì ba. wǒ men shàng wǔ jǐ diǎn jiàn?", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄙˋ ㄎㄞ ㄍㄜˋ ㄏㄨㄟˋ ˙ㄅㄚ。 ㄨㄛˇ ˙ㄇㄣ ㄕㄤˋ ㄨˇ ㄐㄧˇ ㄉㄧㄢˇ ㄐㄧㄢˋ？"},
        choices: [
          {"simplified": "星期四下午两点还是三点？", "traditional": "星期四下午兩點還是三點？", "translation": "Two or three on Thursday afternoon?", "pinyin": "xīng qī sì xià wǔ liǎng diǎn hái shì sān diǎn?", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄏㄞˊ ㄕˋ ㄙㄢ ㄉㄧㄢˇ？", "feedback": "You need two morning options so your coworker can leave by noon."},
          {"simplified": "星期四上午十点半还是十一点半？", "traditional": "星期四上午十點半還是十一點半？", "translation": "Ten thirty or eleven thirty on Thursday morning?", "pinyin": "xīng qī sì shàng wǔ shí diǎn bàn hái shì shí yì diǎn bàn?", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ㄏㄞˊ ㄕˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ？", "feedback": "还是 offers a choice between the two times you can make."},
        ],
        answer: 1,
        repair: {"simplified": "我中午要走。上午十点半或者十一点半，你有空吗？", "traditional": "我中午要走。上午十點半或者十一點半，你有空嗎？", "translation": "I have to leave at noon. Are you free at 10:30 or 11:30 in the morning?", "pinyin": "wǒ zhōng wǔ yào zǒu. shàng wǔ shí diǎn bàn huò zhě shí yì diǎn bàn, nǐ yǒu kòng ma?", "zhuyin": "ㄨㄛˇ ㄓㄨㄥ ㄨˇ ㄧㄠˋ ㄗㄡˇ。 ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ㄏㄨㄛˋ ㄓㄜˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ， ㄋㄧˇ ㄧㄡˇ ㄎㄨㄥˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Coworker",
        line: {"simplified": "我十一点半有空。我们去哪儿开会？", "traditional": "我十一點半有空。我們去哪兒開會？", "translation": "I’m free at 11:30. Where should we meet?", "pinyin": "wǒ shí yì diǎn bàn yǒu kòng. wǒ men qù nǎr kāi huì?", "zhuyin": "ㄨㄛˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ ㄧㄡˇ ㄎㄨㄥˋ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˋ ㄋㄚˇㄦ ㄎㄞ ㄏㄨㄟˋ？"},
        choices: [
          {"simplified": "去二楼208室吧。十一点半可以用。", "traditional": "去二樓208室吧。十一點半可以用。", "translation": "Let’s use room 208 on the second floor. It’s free at 11:30.", "pinyin": "qù èr lóu èr líng bā shì ba. shí yì diǎn bàn kě yǐ yòng.", "zhuyin": "ㄑㄩˋ ㄦˋ ㄌㄡˊ ㄦˋ ㄌㄧㄥˊ ㄅㄚ ㄕˋ ˙ㄅㄚ。 ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ ㄎㄜˇ ㄧˇ ㄩㄥˋ。", "audioText": "去二楼二零八室吧。十一点半可以用。", "feedback": "The schedule shows that room 208 is free at the time you agreed to."},
          {"simplified": "去三楼305室吧。十一点半可以用。", "traditional": "去三樓305室吧。十一點半可以用。", "translation": "Let’s use room 305 on the third floor. It’s free at 11:30.", "pinyin": "qù sān lóu sān líng wǔ shì ba. shí yì diǎn bàn kě yǐ yòng.", "zhuyin": "ㄑㄩˋ ㄙㄢ ㄌㄡˊ ㄙㄢ ㄌㄧㄥˊ ㄨˇ ㄕˋ ˙ㄅㄚ。 ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ ㄎㄜˇ ㄧˇ ㄩㄥˋ。", "audioText": "去三楼三零五室吧。十一点半可以用。", "feedback": "Room 305 is occupied at 11:30. Check the other room at the chosen time."},
        ],
        answer: 0,
        repair: {"simplified": "305室十一点半有人用。二楼还有空的房间吗？", "traditional": "305室十一點半有人用。二樓還有空的房間嗎？", "translation": "Room 305 is occupied at 11:30. Is there a free room on the second floor?", "pinyin": "sān líng wǔ shì shí yì diǎn bàn yǒu rén yòng. èr lóu hái yǒu kòng de fáng jiān ma?", "zhuyin": "ㄙㄢ ㄌㄧㄥˊ ㄨˇ ㄕˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ ㄧㄡˇ ㄖㄣˊ ㄩㄥˋ。 ㄦˋ ㄌㄡˊ ㄏㄞˊ ㄧㄡˇ ㄎㄨㄥˋ ˙ㄉㄜ ㄈㄤˊ ㄐㄧㄢ ˙ㄇㄚ？", "audioText": "三零五室十一点半有人用。二楼还有空的房间吗？"},
      },
      {
        speaker: "Coworker",
        line: {"simplified": "好，我记一下。咱们星期几、几点、在哪儿见？", "traditional": "好，我記一下。咱們星期幾、幾點、在哪兒見？", "translation": "Okay, I’ll write it down. What day, time, and room are we meeting in?", "pinyin": "hǎo, wǒ jì yí xià. zán men xīng qī jǐ, jǐ diǎn, zài nǎr jiàn?", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄐㄧˋ ㄧˊ ㄒㄧㄚˋ。 ㄗㄢˊ ˙ㄇㄣ ㄒㄧㄥ ㄑㄧ ㄐㄧˇ、 ㄐㄧˇ ㄉㄧㄢˇ、 ㄗㄞˋ ㄋㄚˇㄦ ㄐㄧㄢˋ？"},
        choices: [
          {"simplified": "星期四上午十点半，二楼208室见。", "traditional": "星期四上午十點半，二樓208室見。", "translation": "See you Thursday at 10:30 a.m. in room 208 on the second floor.", "pinyin": "xīng qī sì shàng wǔ shí diǎn bàn, èr lóu èr líng bā shì jiàn.", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ， ㄦˋ ㄌㄡˊ ㄦˋ ㄌㄧㄥˊ ㄅㄚ ㄕˋ ㄐㄧㄢˋ。", "audioText": "星期四上午十点半，二楼二零八室见。", "feedback": "Your coworker chose 11:30. Repeat the agreed time with the day and room."},
          {"simplified": "星期四上午十一点半，二楼208室见。", "traditional": "星期四上午十一點半，二樓208室見。", "translation": "See you Thursday at 11:30 a.m. in room 208 on the second floor.", "pinyin": "xīng qī sì shàng wǔ shí yì diǎn bàn, èr lóu èr líng bā shì jiàn.", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄙˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ， ㄦˋ ㄌㄡˊ ㄦˋ ㄌㄧㄥˊ ㄅㄚ ㄕˋ ㄐㄧㄢˋ。", "audioText": "星期四上午十一点半，二楼二零八室见。", "feedback": "The full confirmation gives your coworker everything to add to their calendar."},
        ],
        answer: 1,
        repair: {"simplified": "我说的是十一点半。星期四十一点半在208室，对吧？", "traditional": "我說的是十一點半。星期四十一點半在208室，對吧？", "translation": "I meant 11:30. Thursday at 11:30 in room 208, right?", "pinyin": "wǒ shuō de shì shí yì diǎn bàn. xīng qī sì shí yì diǎn bàn zài èr líng bā shì, duì ba?", "zhuyin": "ㄨㄛˇ ㄕㄨㄛ ˙ㄉㄜ ㄕˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ。 ㄒㄧㄥ ㄑㄧ ㄙˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄅㄢˋ ㄗㄞˋ ㄦˋ ㄌㄧㄥˊ ㄅㄚ ㄕˋ， ㄉㄨㄟˋ ˙ㄅㄚ？", "audioText": "我说的是十一点半。星期四十一点半在二零八室，对吧？"},
      },
    ],
    closing: {"simplified": "好，记下了。我带单子来。", "traditional": "好，記下了。我帶單子來。", "translation": "Got it. I’ll bring the list.", "pinyin": "hǎo, jì xià le. wǒ dài dān zi lái.", "zhuyin": "ㄏㄠˇ， ㄐㄧˋ ㄒㄧㄚˋ ˙ㄌㄜ。 ㄨㄛˇ ㄉㄞˋ ㄉㄢ ˙ㄗ ㄌㄞˊ。"},
    takeaway: "Use 还是 while the time is open. Once you agree, put the day, time, and room in one confirmation.",
    transfer: {
      prompt: "Offer Tuesday at 9:30 or 10:30 a.m. Your coworker chooses 9:30 and room 412 on the fourth floor. Ask the question, then confirm the meeting details.",
      sample: {"simplified": "星期二上午九点半还是十点半？好，星期二上午九点半，四楼412室见。", "traditional": "星期二上午九點半還是十點半？好，星期二上午九點半，四樓412室見。", "translation": "Tuesday at 9:30 or 10:30 a.m.? Great, see you Tuesday at 9:30 a.m. in room 412 on the fourth floor.", "pinyin": "xīng qī èr shàng wǔ jiǔ diǎn bàn hái shì shí diǎn bàn? hǎo, xīng qī èr shàng wǔ jiǔ diǎn bàn, sì lóu sì yī èr shì jiàn.", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄦˋ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ ㄏㄞˊ ㄕˋ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ？ ㄏㄠˇ， ㄒㄧㄥ ㄑㄧ ㄦˋ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄅㄢˋ， ㄙˋ ㄌㄡˊ ㄙˋ ㄧ ㄦˋ ㄕˋ ㄐㄧㄢˋ。", "audioText": "星期二上午九点半还是十点半？好，星期二上午九点半，四楼四一二室见。"},
    },
  },
  "hsk-2-contacts": {
    brief: "You’re helping set up a workshop and a supplier is holding a spare power cable for you. Tomorrow’s setup ends at 10:15 a.m., so agree on when you can call to arrange pickup.",
    role: "Workshop assistant meeting a supplier",
    objective: "Ask for the supplier’s mobile number and confirm who will make the follow-up call and when.",
    reference: {"simplified": "你好，我是李明。请你明天上午十点以后给我打电话。线还在我这儿。", "traditional": "你好，我是李明。請你明天上午十點以後給我打電話。線還在我這兒。", "label": "Supplier’s follow-up text", "translation": "Hi, it’s Li Ming. Please call me tomorrow after 10 a.m. I still have the cable."},
    turns: [
      {
        speaker: "Li Ming, supplier",
        line: {"simplified": "我叫李明。明天有事可以给我打电话。", "traditional": "我叫李明。明天有事可以給我打電話。", "translation": "I’m Li Ming. Give me a call tomorrow if you need anything.", "pinyin": "wǒ jiào lǐ míng. míng tiān yǒu shì kě yǐ gěi wǒ dǎ diàn huà.", "zhuyin": "ㄨㄛˇ ㄐㄧㄠˋ ㄌㄧˇ ㄇㄧㄥˊ。 ㄇㄧㄥˊ ㄊㄧㄢ ㄧㄡˇ ㄕˋ ㄎㄜˇ ㄧˇ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
        choices: [
          {"simplified": "请问，您的手机号是多少？", "traditional": "請問，您的手機號是多少？", "translation": "Could I ask for your mobile number?", "pinyin": "qǐng wèn, nín de shǒu jī hào shì duō shǎo?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄋㄧㄣˊ ˙ㄉㄜ ㄕㄡˇ ㄐㄧ ㄏㄠˋ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？", "feedback": "请问 and 您 make the request courteous, and 手机号 specifies the number you need."},
          {"simplified": "您知道我的手机号吗？", "traditional": "您知道我的手機號嗎？", "translation": "Do you know my mobile number?", "pinyin": "nín zhī dào wǒ de shǒu jī hào ma?", "zhuyin": "ㄋㄧㄣˊ ㄓ ㄉㄠˋ ㄨㄛˇ ˙ㄉㄜ ㄕㄡˇ ㄐㄧ ㄏㄠˋ ˙ㄇㄚ？", "feedback": "Ask for the supplier’s number with 您的手机号 so you can place the call tomorrow."},
        ],
        answer: 0,
        repair: {"simplified": "还不知道。你先记一下我的手机号吧？", "traditional": "還不知道。你先記一下我的手機號吧？", "translation": "I don’t yet. Want to write down my mobile number first?", "pinyin": "hái bù zhī dào. nǐ xiān jì yí xià wǒ de shǒu jī hào ba?", "zhuyin": "ㄏㄞˊ ㄅㄨˋ ㄓ ㄉㄠˋ。 ㄋㄧˇ ㄒㄧㄢ ㄐㄧˋ ㄧˊ ㄒㄧㄚˋ ㄨㄛˇ ˙ㄉㄜ ㄕㄡˇ ㄐㄧ ㄏㄠˋ ˙ㄅㄚ？"},
      },
      {
        speaker: "Li Ming, by text",
        line: {"simplified": "你好，我是李明。请你明天上午十点以后给我打电话。", "traditional": "你好，我是李明。請你明天上午十點以後給我打電話。", "translation": "Hi, it’s Li Ming. Please call me tomorrow after 10 a.m.", "pinyin": "nǐ hǎo, wǒ shì lǐ míng. qǐng nǐ míng tiān shàng wǔ shí diǎn yǐ hòu gěi wǒ dǎ diàn huà.", "zhuyin": "ㄋㄧˇ ㄏㄠˇ， ㄨㄛˇ ㄕˋ ㄌㄧˇ ㄇㄧㄥˊ。 ㄑㄧㄥˇ ㄋㄧˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
        choices: [
          {"simplified": "好的，我明天等您给我打电话。", "traditional": "好的，我明天等您給我打電話。", "translation": "Okay, I’ll wait for your call tomorrow.", "pinyin": "hǎo de, wǒ míng tiān děng nín gěi wǒ dǎ diàn huà.", "zhuyin": "ㄏㄠˇ ˙ㄉㄜ， ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄉㄥˇ ㄋㄧㄣˊ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "请你 and 给我 tell you Li Ming wants you to call him. Confirm that you’ll make the call."},
          {"simplified": "好的，我明天上午十点以后给您打电话。", "traditional": "好的，我明天上午十點以後給您打電話。", "translation": "Okay, I’ll call you tomorrow after 10 a.m.", "pinyin": "hǎo de, wǒ míng tiān shàng wǔ shí diǎn yǐ hòu gěi nín dǎ diàn huà.", "zhuyin": "ㄏㄠˇ ˙ㄉㄜ， ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "Your reply keeps the call on your side and repeats the time window from the message."},
        ],
        answer: 1,
        repair: {"simplified": "麻烦你给我打电话。我上午十点以后有空。", "traditional": "麻煩你給我打電話。我上午十點以後有空。", "translation": "Please give me a call. I’m free after 10 in the morning.", "pinyin": "má fán nǐ gěi wǒ dǎ diàn huà. wǒ shàng wǔ shí diǎn yǐ hòu yǒu kòng.", "zhuyin": "ㄇㄚˊ ㄈㄢˊ ㄋㄧˇ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄨㄛˇ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄧㄡˇ ㄎㄨㄥˋ。"},
      },
      {
        speaker: "Li Ming, by text",
        line: {"simplified": "好。你十点以后几点方便？", "traditional": "好。你十點以後幾點方便？", "translation": "Great. What time after 10 works for you?", "pinyin": "hǎo. nǐ shí diǎn yǐ hòu jǐ diǎn fāng biàn?", "zhuyin": "ㄏㄠˇ。 ㄋㄧˇ ㄕˊ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄐㄧˇ ㄉㄧㄢˇ ㄈㄤ ㄅㄧㄢˋ？"},
        choices: [
          {"simplified": "上午十点一刻方便，我给您打电话。", "traditional": "上午十點一刻方便，我給您打電話。", "translation": "10:15 a.m. works for me. I’ll call you.", "pinyin": "shàng wǔ shí diǎn yī kè fāng biàn, wǒ gěi nín dǎ diàn huà.", "zhuyin": "ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄈㄤ ㄅㄧㄢˋ， ㄨㄛˇ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "十点一刻 gives a specific time after 10 when you can make the call."},
          {"simplified": "上午九点一刻方便，我给您打电话。", "traditional": "上午九點一刻方便，我給您打電話。", "translation": "9:15 a.m. works for me. I’ll call you.", "pinyin": "shàng wǔ jiǔ diǎn yī kè fāng biàn, wǒ gěi nín dǎ diàn huà.", "zhuyin": "ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄈㄤ ㄅㄧㄢˋ， ㄨㄛˇ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "Li Ming is available after 10. Use 十点一刻 to offer 10:15."},
        ],
        answer: 0,
        repair: {"simplified": "九点一刻我没空。十点以后可以吗？", "traditional": "九點一刻我沒空。十點以後可以嗎？", "translation": "I’m busy at 9:15. Can you call after 10?", "pinyin": "jiǔ diǎn yī kè wǒ méi kòng. shí diǎn yǐ hòu kě yǐ ma?", "zhuyin": "ㄐㄧㄡˇ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄨㄛˇ ㄇㄟˊ ㄎㄨㄥˋ。 ㄕˊ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "好，明天上午十点一刻等你电话。", "traditional": "好，明天上午十點一刻等你電話。", "translation": "Okay, I’ll expect your call at 10:15 tomorrow morning.", "pinyin": "hǎo, míng tiān shàng wǔ shí diǎn yī kè děng nǐ diàn huà.", "zhuyin": "ㄏㄠˇ， ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄉㄥˇ ㄋㄧˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    takeaway: "In 给我打电话, 我 is the person receiving the call. When you agree to call, say 我给您打电话.",
    transfer: {
      prompt: "A new coworker asks you to call tomorrow after 3 p.m. You can call at 3:30 and still need their mobile number. Ask for it and confirm when you’ll call.",
      sample: {"simplified": "请问，您的手机号是多少？我明天下午三点半给您打电话。", "traditional": "請問，您的手機號是多少？我明天下午三點半給您打電話。", "translation": "Could I ask for your mobile number? I’ll call you at 3:30 tomorrow afternoon.", "pinyin": "qǐng wèn, nín de shǒu jī hào shì duō shǎo? wǒ míng tiān xià wǔ sān diǎn bàn gěi nín dǎ diàn huà.", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄋㄧㄣˊ ˙ㄉㄜ ㄕㄡˇ ㄐㄧ ㄏㄠˋ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？ ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄅㄢˋ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    },
  },
  "hsk-2-hotel": {
    brief: "You’re checking in for one night at Xiaoqiao Hotel. Your colleague Wang Ning booked the room for you, and you have the confirmation and your own passport. You leave at 7:15 tomorrow morning and want to know if there’s time for breakfast.",
    role: "Guest checking in on a work trip",
    objective: "Give the name on the reservation and confirm your floor and the breakfast start time.",
    reference: {"simplified": "小桥酒店　订房人：王宁　一间房，住一晚　含早餐", "traditional": "小橋酒店　訂房人：王寧　一間房，住一晚　含早餐", "label": "Booking confirmation", "translation": "Xiaoqiao Hotel · Booked by Wang Ning · One room, one night · Breakfast included."},
    turns: [
      {
        speaker: "Receptionist",
        line: {"simplified": "您好！请问您订房间了吗？", "traditional": "您好！請問您訂房間了嗎？", "translation": "Hello! Have you booked a room?", "pinyin": "nín hǎo! qǐng wèn nín dìng fáng jiān le ma?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ！ ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄉㄧㄥˋ ㄈㄤˊ ㄐㄧㄢ ˙ㄌㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我还没订。现在还有房间吗？", "traditional": "我還沒訂。現在還有房間嗎？", "translation": "I haven’t booked yet. Do you have any rooms available?", "pinyin": "wǒ hái méi dìng. xiàn zài hái yǒu fáng jiān ma?", "zhuyin": "ㄨㄛˇ ㄏㄞˊ ㄇㄟˊ ㄉㄧㄥˋ。 ㄒㄧㄢˋ ㄗㄞˋ ㄏㄞˊ ㄧㄡˇ ㄈㄤˊ ㄐㄧㄢ ˙ㄇㄚ？", "feedback": "You already have a reservation. Say 已经订了 and give the name shown on it."},
          {"simplified": "我已经订了。是王宁订的。", "traditional": "我已經訂了。是王寧訂的。", "translation": "I have a reservation. Wang Ning made the booking.", "pinyin": "wǒ yǐ jīng dìng le. shì wáng níng dìng de.", "zhuyin": "ㄨㄛˇ ㄧˇ ㄐㄧㄥ ㄉㄧㄥˋ ˙ㄌㄜ。 ㄕˋ ㄨㄤˊ ㄋㄧㄥˊ ㄉㄧㄥˋ ˙ㄉㄜ。", "feedback": "是王宁订的 gives the receptionist the name to look up without saying that it’s your own."},
        ],
        answer: 1,
        repair: {"simplified": "您手机里有订房信息吗？是谁订的？", "traditional": "您手機裡有訂房信息嗎？是誰訂的？", "translation": "Do you have a booking confirmation on your phone? Who booked it?", "pinyin": "nín shǒu jī lǐ yǒu dìng fáng xìn xī ma? shì shuí dìng de?", "zhuyin": "ㄋㄧㄣˊ ㄕㄡˇ ㄐㄧ ㄌㄧˇ ㄧㄡˇ ㄉㄧㄥˋ ㄈㄤˊ ㄒㄧㄣˋ ㄒㄧ ˙ㄇㄚ？ ㄕˋ ㄕㄨㄟˊ ㄉㄧㄥˋ ˙ㄉㄜ？"},
      },
      {
        speaker: "Receptionist",
        line: {"simplified": "找到了。请给我看一下您的证件。您的房间是306，在三楼。", "traditional": "找到了。請給我看一下您的證件。您的房間是306，在三樓。", "translation": "I found it. May I see your ID? You’re in room 306, on the third floor.", "pinyin": "zhǎo dào le. qǐng gěi wǒ kàn yí xià nín de zhèng jiàn. nín de fáng jiān shì sān líng liù, zài sān lóu.", "zhuyin": "ㄓㄠˇ ㄉㄠˋ ˙ㄌㄜ。 ㄑㄧㄥˇ ㄍㄟˇ ㄨㄛˇ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄓㄥˋ ㄐㄧㄢˋ。 ㄋㄧㄣˊ ˙ㄉㄜ ㄈㄤˊ ㄐㄧㄢ ㄕˋ ㄙㄢ ㄌㄧㄥˊ ㄌㄧㄡˋ， ㄗㄞˋ ㄙㄢ ㄌㄡˊ。", "audioText": "找到了。请给我看一下您的证件。您的房间是三零六，在三楼。"},
        choices: [
          {"simplified": "这是我的护照。三楼306，对吗？", "traditional": "這是我的護照。三樓306，對嗎？", "translation": "Here’s my passport. Room 306 on the third floor, right?", "pinyin": "zhè shì wǒ de hù zhào. sān lóu sān líng liù, duì ma?", "zhuyin": "ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄏㄨˋ ㄓㄠˋ。 ㄙㄢ ㄌㄡˊ ㄙㄢ ㄌㄧㄥˊ ㄌㄧㄡˋ， ㄉㄨㄟˋ ˙ㄇㄚ？", "audioText": "这是我的护照。三楼三零六，对吗？", "feedback": "You hand over your own ID and repeat the floor and room number before heading up."},
          {"simplified": "这是我的护照。三楼309，对吗？", "traditional": "這是我的護照。三樓309，對嗎？", "translation": "Here’s my passport. Room 309 on the third floor, right?", "pinyin": "zhè shì wǒ de hù zhào. sān lóu sān líng jiǔ, duì ma?", "zhuyin": "ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄏㄨˋ ㄓㄠˋ。 ㄙㄢ ㄌㄡˊ ㄙㄢ ㄌㄧㄥˊ ㄐㄧㄡˇ， ㄉㄨㄟˋ ˙ㄇㄚ？", "audioText": "这是我的护照。三楼三零九，对吗？", "feedback": "The floor is right. The room number ends in six, so repeat 306."},
        ],
        answer: 0,
        repair: {"simplified": "三楼对了。是306，最后是六。", "traditional": "三樓對了。是306，最後是六。", "translation": "The third floor is right. It’s 306. The last digit is six.", "pinyin": "sān lóu duì le. shì sān líng liù, zuì hòu shì liù.", "zhuyin": "ㄙㄢ ㄌㄡˊ ㄉㄨㄟˋ ˙ㄌㄜ。 ㄕˋ ㄙㄢ ㄌㄧㄥˊ ㄌㄧㄡˋ， ㄗㄨㄟˋ ㄏㄡˋ ㄕˋ ㄌㄧㄡˋ。", "audioText": "三楼对了。是三零六，最后是六。"},
      },
      {
        speaker: "Receptionist",
        line: {"simplified": "对，306。早餐在一楼，六点半到九点。", "traditional": "對，306。早餐在一樓，六點半到九點。", "translation": "That’s right, 306. Breakfast is on the first floor, from 6:30 to 9.", "pinyin": "duì, sān líng liù. zǎo cān zài yī lóu, liù diǎn bàn dào jiǔ diǎn.", "zhuyin": "ㄉㄨㄟˋ， ㄙㄢ ㄌㄧㄥˊ ㄌㄧㄡˋ。 ㄗㄠˇ ㄘㄢ ㄗㄞˋ ㄧ ㄌㄡˊ， ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄉㄠˋ ㄐㄧㄡˇ ㄉㄧㄢˇ。", "audioText": "对，三零六。早餐在一楼，六点半到九点。"},
        choices: [
          {"simplified": "我七点一刻要出门。九点才开始吗？", "traditional": "我七點一刻要出門。九點才開始嗎？", "translation": "I have to leave at 7:15. Does breakfast only start at nine?", "pinyin": "wǒ qī diǎn yī kè yào chū mén. jiǔ diǎn cái kāi shǐ ma?", "zhuyin": "ㄨㄛˇ ㄑㄧ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄧㄠˋ ㄔㄨ ㄇㄣˊ。 ㄐㄧㄡˇ ㄉㄧㄢˇ ㄘㄞˊ ㄎㄞ ㄕˇ ˙ㄇㄚ？", "feedback": "六点半到九点 gives a window starting at 6:30. Ask whether you can come at the start so you can leave at 7:15."},
          {"simplified": "我七点一刻要出门，六点半就能来吃吗？", "traditional": "我七點一刻要出門，六點半就能來吃嗎？", "translation": "I have to leave at 7:15. Can I come down to eat at 6:30?", "pinyin": "wǒ qī diǎn yī kè yào chū mén, liù diǎn bàn jiù néng lái chī ma?", "zhuyin": "ㄨㄛˇ ㄑㄧ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄧㄠˋ ㄔㄨ ㄇㄣˊ， ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄐㄧㄡˋ ㄋㄥˊ ㄌㄞˊ ㄔ ˙ㄇㄚ？", "feedback": "You confirmed the earliest time you can eat and explained why it matters."},
        ],
        answer: 1,
        repair: {"simplified": "六点半开始，九点结束。您可以早点儿来。", "traditional": "六點半開始，九點結束。您可以早點兒來。", "translation": "It starts at 6:30 and ends at nine. You can come early.", "pinyin": "liù diǎn bàn kāi shǐ, jiǔ diǎn jié shù. nín kě yǐ zǎo diǎnr lái.", "zhuyin": "ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄎㄞ ㄕˇ， ㄐㄧㄡˇ ㄉㄧㄢˇ ㄐㄧㄝˊ ㄕㄨˋ。 ㄋㄧㄣˊ ㄎㄜˇ ㄧˇ ㄗㄠˇ ㄉㄧㄢˇㄦ ㄌㄞˊ。"},
      },
    ],
    closing: {"simplified": "可以，六点半在一楼就能吃。", "traditional": "可以，六點半在一樓就能吃。", "translation": "Yes, you can eat on the first floor starting at 6:30.", "pinyin": "kě yǐ, liù diǎn bàn zài yī lóu jiù néng chī.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄌㄧㄡˋ ㄉㄧㄢˇ ㄅㄢˋ ㄗㄞˋ ㄧ ㄌㄡˊ ㄐㄧㄡˋ ㄋㄥˊ ㄔ。"},
    takeaway: "Use 是王宁订的 when someone else made your reservation. When timing matters, repeat the start of the breakfast window as a short confirmation question.",
    transfer: {
      prompt: "Your sister Chen Ying booked the room. At this hotel, breakfast runs from 7 to 9:30 a.m. Give the name on the booking and ask if you can eat at seven before leaving at 7:40.",
      sample: {"simplified": "我已经订了，是陈英订的。我七点四十要出门，七点就能来吃早饭吗？", "traditional": "我已經訂了，是陳英訂的。我七點四十要出門，七點就能來吃早飯嗎？", "translation": "I have a reservation. Chen Ying made the booking. I have to leave at 7:40. Can I come down for breakfast at seven?", "pinyin": "wǒ yǐ jīng dìng le, shì chén yīng dìng de. wǒ qī diǎn sì shí yào chū mén, qī diǎn jiù néng lái chī zǎo fàn ma?", "zhuyin": "ㄨㄛˇ ㄧˇ ㄐㄧㄥ ㄉㄧㄥˋ ˙ㄌㄜ， ㄕˋ ㄔㄣˊ ㄧㄥ ㄉㄧㄥˋ ˙ㄉㄜ。 ㄨㄛˇ ㄑㄧ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄧㄠˋ ㄔㄨ ㄇㄣˊ， ㄑㄧ ㄉㄧㄢˇ ㄐㄧㄡˋ ㄋㄥˊ ㄌㄞˊ ㄔ ㄗㄠˇ ㄈㄢˋ ˙ㄇㄚ？"},
    },
  },
  "hsk-2-stock-call": {
    brief: "You need eighteen red notebooks for a class. Call the shop to check stock. You can get there at 1 p.m. or 4 p.m. today, and the notebooks must be at the class by 5 p.m.",
    role: "Buyer checking stock by phone",
    objective: "Check that the shop has at least eighteen red notebooks and agree on a pickup time.",
    reference: {"simplified": "红色的本子：十八本｜今天下午一点或四点去拿｜下午五点上课", "traditional": "紅色的本子：十八本｜今天下午一點或四點去拿｜下午五點上課", "label": "Class shopping note", "translation": "Red notebooks: 18 | Pick up at 1 p.m. or 4 p.m. today | Class at 5 p.m."},
    turns: [
      {
        speaker: "Shop assistant",
        line: {"simplified": "您好，这里是小河书店。您要买什么？", "traditional": "您好，這裡是小河書店。您要買什麼？", "translation": "Hello, this is Xiaohe Bookstore. What would you like to buy?", "pinyin": "nín hǎo, zhè lǐ shì xiǎo hé shū diàn. nín yào mǎi shén me?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄓㄜˋ ㄌㄧˇ ㄕˋ ㄒㄧㄠˇ ㄏㄜˊ ㄕㄨ ㄉㄧㄢˋ。 ㄋㄧㄣˊ ㄧㄠˋ ㄇㄞˇ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "请问，红色的本子还有多少本？", "traditional": "請問，紅色的本子還有多少本？", "translation": "How many red notebooks do you still have?", "pinyin": "qǐng wèn, hóng sè de běn zi hái yǒu duō shǎo běn?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄣˇ ˙ㄗ ㄏㄞˊ ㄧㄡˇ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ？", "feedback": "This checks both the color and the available quantity."},
          {"simplified": "请问，黑色的本子还有多少本？", "traditional": "請問，黑色的本子還有多少本？", "translation": "How many black notebooks do you still have?", "pinyin": "qǐng wèn, hēi sè de běn zi hái yǒu duō shǎo běn?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄅㄣˇ ˙ㄗ ㄏㄞˊ ㄧㄡˇ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ？", "feedback": "Ask about the color on your shopping note."},
        ],
        answer: 0,
        repair: {"simplified": "您想买红色的，还是黑色的？", "traditional": "您想買紅色的，還是黑色的？", "translation": "Do you want red ones or black ones?", "pinyin": "nín xiǎng mǎi hóng sè de, hái shì hēi sè de?", "zhuyin": "ㄋㄧㄣˊ ㄒㄧㄤˇ ㄇㄞˇ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ， ㄏㄞˊ ㄕˋ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ？"},
      },
      {
        speaker: "Shop assistant",
        line: {"simplified": "红色的还有二十本。您要几本？", "traditional": "紅色的還有二十本。您要幾本？", "translation": "We still have twenty red ones. How many would you like?", "pinyin": "hóng sè de hái yǒu èr shí běn. nín yào jǐ běn?", "zhuyin": "ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ ㄏㄞˊ ㄧㄡˇ ㄦˋ ㄕˊ ㄅㄣˇ。 ㄋㄧㄣˊ ㄧㄠˋ ㄐㄧˇ ㄅㄣˇ？"},
        choices: [
          {"simplified": "我要十六本红色的。", "traditional": "我要十六本紅色的。", "translation": "I'd like sixteen red ones.", "pinyin": "wǒ yào shí liù běn hóng sè de.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄕˊ ㄌㄧㄡˋ ㄅㄣˇ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ。", "feedback": "Match the number on the class shopping note so everyone gets a notebook."},
          {"simplified": "我要十八本红色的。", "traditional": "我要十八本紅色的。", "translation": "I'd like eighteen red ones.", "pinyin": "wǒ yào shí bā běn hóng sè de.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄕˊ ㄅㄚ ㄅㄣˇ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ。", "feedback": "Eighteen is the number you need, and the shop has enough."},
        ],
        answer: 1,
        repair: {"simplified": "十六本吗？您再看一下要多少本。", "traditional": "十六本嗎？您再看一下要多少本。", "translation": "Sixteen? Could you check how many you need?", "pinyin": "shí liù běn ma? nín zài kàn yí xià yào duō shǎo běn.", "zhuyin": "ㄕˊ ㄌㄧㄡˋ ㄅㄣˇ ˙ㄇㄚ？ ㄋㄧㄣˊ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄧㄠˋ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ。"},
      },
      {
        speaker: "Shop assistant",
        line: {"simplified": "好。今天下午两点到五点我们有人在店里。您几点来拿？", "traditional": "好。今天下午兩點到五點我們有人在店裡。您幾點來拿？", "translation": "Okay. Someone will be at the shop from 2 to 5 this afternoon. What time will you pick them up?", "pinyin": "hǎo. jīn tiān xià wǔ liǎng diǎn dào wǔ diǎn wǒ men yǒu rén zài diàn lǐ. nín jǐ diǎn lái ná?", "zhuyin": "ㄏㄠˇ。 ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄉㄠˋ ㄨˇ ㄉㄧㄢˇ ㄨㄛˇ ˙ㄇㄣ ㄧㄡˇ ㄖㄣˊ ㄗㄞˋ ㄉㄧㄢˋ ㄌㄧˇ。 ㄋㄧㄣˊ ㄐㄧˇ ㄉㄧㄢˇ ㄌㄞˊ ㄋㄚˊ？"},
        choices: [
          {"simplified": "我下午四点来拿，可以吗？", "traditional": "我下午四點來拿，可以嗎？", "translation": "Can I pick them up at four this afternoon?", "pinyin": "wǒ xià wǔ sì diǎn lái ná, kě yǐ ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄌㄞˊ ㄋㄚˊ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？", "feedback": "Four is within the pickup window and gives you time before class."},
          {"simplified": "我下午一点来拿，可以吗？", "traditional": "我下午一點來拿，可以嗎？", "translation": "Can I pick them up at one this afternoon?", "pinyin": "wǒ xià wǔ yì diǎn lái ná, kě yǐ ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄚˋ ㄨˇ ㄧˋ ㄉㄧㄢˇ ㄌㄞˊ ㄋㄚˊ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？", "feedback": "The shop said someone will be there starting at two. Try your other available time."},
        ],
        answer: 0,
        repair: {"simplified": "下午一点店里没人。您下午还能几点来？", "traditional": "下午一點店裡沒人。您下午還能幾點來？", "translation": "No one will be at the shop at one. What other time can you come this afternoon?", "pinyin": "xià wǔ yì diǎn diàn lǐ méi rén. nín xià wǔ hái néng jǐ diǎn lái?", "zhuyin": "ㄒㄧㄚˋ ㄨˇ ㄧˋ ㄉㄧㄢˇ ㄉㄧㄢˋ ㄌㄧˇ ㄇㄟˊ ㄖㄣˊ。 ㄋㄧㄣˊ ㄒㄧㄚˋ ㄨˇ ㄏㄞˊ ㄋㄥˊ ㄐㄧˇ ㄉㄧㄢˇ ㄌㄞˊ？"},
      },
    ],
    closing: {"simplified": "好，十八本红色的。下午四点见。", "traditional": "好，十八本紅色的。下午四點見。", "translation": "Okay, eighteen red ones. See you at four this afternoon.", "pinyin": "hǎo, shí bā běn hóng sè de. xià wǔ sì diǎn jiàn.", "zhuyin": "ㄏㄠˇ， ㄕˊ ㄅㄚ ㄅㄣˇ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ。 ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄐㄧㄢˋ。"},
    takeaway: "Use 还有多少本 to check how many are left and 几点来拿 to arrange pickup.",
    transfer: {
      prompt: "You need twelve white notebooks. Ask how many the shop has left and whether you can pick up twelve tomorrow at 11 a.m.",
      sample: {"simplified": "请问，白色的本子还有多少本？我想买十二本，明天上午十一点来拿，可以吗？", "traditional": "請問，白色的本子還有多少本？我想買十二本，明天上午十一點來拿，可以嗎？", "translation": "How many white notebooks do you still have? I'd like twelve. Can I pick them up tomorrow at eleven in the morning?", "pinyin": "qǐng wèn, bái sè de běn zi hái yǒu duō shǎo běn? wǒ xiǎng mǎi shí èr běn, míng tiān shàng wǔ shí yì diǎn lái ná, kě yǐ ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄣˇ ˙ㄗ ㄏㄞˊ ㄧㄡˇ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ？ ㄨㄛˇ ㄒㄧㄤˇ ㄇㄞˇ ㄕˊ ㄦˋ ㄅㄣˇ， ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄌㄞˊ ㄋㄚˊ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
    },
  },
  "hsk-2-airport-shuttle": {
    brief: "You’re at the shuttle desk inside the bus station. You need to reach the airport by 9:15 a.m. and have one large bag. Two shuttles leave from different stops.",
    role: "Passenger choosing an airport shuttle",
    objective: "Choose the shuttle that reaches the airport on time, verify the boarding stop, and ask if the bus can take your bag.",
    reference: {"simplified": "八点二十开，九点到｜汽车站东门上车\n八点五十开，九点半到｜火车站上车", "traditional": "八點二十開，九點到｜汽車站東門上車\n八點五十開，九點半到｜火車站上車", "label": "Shuttle departures", "translation": "Leaves 8:20, arrives 9:00 | Board at the bus station's east entrance\nLeaves 8:50, arrives 9:30 | Board at the train station"},
    turns: [
      {
        speaker: "Ticket clerk",
        line: {"simplified": "您好，您想坐几点的机场班车？", "traditional": "您好，您想坐幾點的機場班車？", "translation": "Hello, what time would you like to take the airport shuttle?", "pinyin": "nín hǎo, nín xiǎng zuò jǐ diǎn de jī chǎng bān chē?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄒㄧㄤˇ ㄗㄨㄛˋ ㄐㄧˇ ㄉㄧㄢˇ ˙ㄉㄜ ㄐㄧ ㄔㄤˇ ㄅㄢ ㄔㄜ？"},
        choices: [
          {"simplified": "我想坐八点五十的车。", "traditional": "我想坐八點五十的車。", "translation": "I'd like the 8:50 shuttle.", "pinyin": "wǒ xiǎng zuò bā diǎn wǔ shí de chē.", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄗㄨㄛˋ ㄅㄚ ㄉㄧㄢˇ ㄨˇ ㄕˊ ˙ㄉㄜ ㄔㄜ。", "feedback": "Check the arrival time. The 8:50 shuttle will get there at 9:30."},
          {"simplified": "我想坐八点二十的车。", "traditional": "我想坐八點二十的車。", "translation": "I'd like the 8:20 shuttle.", "pinyin": "wǒ xiǎng zuò bā diǎn èr shí de chē.", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄗㄨㄛˋ ㄅㄚ ㄉㄧㄢˇ ㄦˋ ㄕˊ ˙ㄉㄜ ㄔㄜ。", "feedback": "The 8:20 shuttle reaches the airport by 9:15."},
        ],
        answer: 1,
        repair: {"simplified": "您九点一刻要到机场，对吗？哪一班九点到？", "traditional": "您九點一刻要到機場，對嗎？哪一班九點到？", "translation": "You need to be at the airport at 9:15, right? Which shuttle arrives at nine?", "pinyin": "nín jiǔ diǎn yī kè yào dào jī chǎng, duì ma? nǎ yī bān jiǔ diǎn dào?", "zhuyin": "ㄋㄧㄣˊ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄧ ㄎㄜˋ ㄧㄠˋ ㄉㄠˋ ㄐㄧ ㄔㄤˇ， ㄉㄨㄟˋ ˙ㄇㄚ？ ㄋㄚˇ ㄧ ㄅㄢ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄉㄠˋ？"},
      },
      {
        speaker: "Ticket clerk",
        line: {"simplified": "好，八点二十。您知道在哪儿上车吗？", "traditional": "好，八點二十。您知道在哪兒上車嗎？", "translation": "Okay, the 8:20. Do you know where to board?", "pinyin": "hǎo, bā diǎn èr shí. nín zhī dào zài nǎr shàng chē ma?", "zhuyin": "ㄏㄠˇ， ㄅㄚ ㄉㄧㄢˇ ㄦˋ ㄕˊ。 ㄋㄧㄣˊ ㄓ ㄉㄠˋ ㄗㄞˋ ㄋㄚˇㄦ ㄕㄤˋ ㄔㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我在汽车站东门上车，对吗？", "traditional": "我在汽車站東門上車，對嗎？", "translation": "I board at the bus station's east entrance, right?", "pinyin": "wǒ zài qì chē zhàn dōng mén shàng chē, duì ma?", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄑㄧˋ ㄔㄜ ㄓㄢˋ ㄉㄨㄥ ㄇㄣˊ ㄕㄤˋ ㄔㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "You check the boarding point for the shuttle you chose."},
          {"simplified": "我在火车站上车，对吗？", "traditional": "我在火車站上車，對嗎？", "translation": "I board at the train station, right?", "pinyin": "wǒ zài huǒ chē zhàn shàng chē, duì ma?", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄏㄨㄛˇ ㄔㄜ ㄓㄢˋ ㄕㄤˋ ㄔㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "The later shuttle leaves from the train station. Check the stop for 8:20."},
        ],
        answer: 0,
        repair: {"simplified": "火车站那班八点五十开。八点二十的车在哪儿上？", "traditional": "火車站那班八點五十開。八點二十的車在哪兒上？", "translation": "The train station shuttle leaves at 8:50. Where do you board the 8:20?", "pinyin": "huǒ chē zhàn nà bān bā diǎn wǔ shí kāi. bā diǎn èr shí de chē zài nǎr shàng?", "zhuyin": "ㄏㄨㄛˇ ㄔㄜ ㄓㄢˋ ㄋㄚˋ ㄅㄢ ㄅㄚ ㄉㄧㄢˇ ㄨˇ ㄕˊ ㄎㄞ。 ㄅㄚ ㄉㄧㄢˇ ㄦˋ ㄕˊ ˙ㄉㄜ ㄔㄜ ㄗㄞˋ ㄋㄚˇㄦ ㄕㄤˋ？"},
      },
      {
        speaker: "Ticket clerk",
        line: {"simplified": "对，在东门上车。您还有什么要问的吗？", "traditional": "對，在東門上車。您還有什麼要問的嗎？", "translation": "Yes, board at the east entrance. Is there anything else you'd like to ask?", "pinyin": "duì, zài dōng mén shàng chē. nín hái yǒu shén me yào wèn de ma?", "zhuyin": "ㄉㄨㄟˋ， ㄗㄞˋ ㄉㄨㄥ ㄇㄣˊ ㄕㄤˋ ㄔㄜ。 ㄋㄧㄣˊ ㄏㄞˊ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄧㄠˋ ㄨㄣˋ ˙ㄉㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "请问，我能坐在前面吗？", "traditional": "請問，我能坐在前面嗎？", "translation": "Excuse me, can I sit near the front?", "pinyin": "qǐng wèn, wǒ néng zuò zài qián miàn ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄨㄛˇ ㄋㄥˊ ㄗㄨㄛˋ ㄗㄞˋ ㄑㄧㄢˊ ㄇㄧㄢˋ ˙ㄇㄚ？", "feedback": "Check that the shuttle can take the large bag you’re carrying."},
          {"simplified": "请问，我能拿这个大包上车吗？", "traditional": "請問，我能拿這個大包上車嗎？", "translation": "Excuse me, can I bring this big bag on board?", "pinyin": "qǐng wèn, wǒ néng ná zhè ge dà bāo shàng chē ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄨㄛˇ ㄋㄥˊ ㄋㄚˊ ㄓㄜˋ ˙ㄍㄜ ㄉㄚˋ ㄅㄠ ㄕㄤˋ ㄔㄜ ˙ㄇㄚ？", "feedback": "The clerk can tell you whether this shuttle has room for your bag."},
        ],
        answer: 1,
        repair: {"simplified": "这么大的包，您也要带去机场吗？", "traditional": "這麼大的包，您也要帶去機場嗎？", "translation": "Are you bringing that large bag to the airport too?", "pinyin": "zhè me dà de bāo, nín yě yào dài qù jī chǎng ma?", "zhuyin": "ㄓㄜˋ ˙ㄇㄜ ㄉㄚˋ ˙ㄉㄜ ㄅㄠ， ㄋㄧㄣˊ ㄧㄝˇ ㄧㄠˋ ㄉㄞˋ ㄑㄩˋ ㄐㄧ ㄔㄤˇ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "可以。请先给司机看看您的大包。", "traditional": "可以。請先給司機看看您的大包。", "translation": "Yes. Please show your large bag to the driver first.", "pinyin": "kě yǐ. qǐng xiān gěi sī jī kàn kàn nín de dà bāo.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄑㄧㄥˇ ㄒㄧㄢ ㄍㄟˇ ㄙ ㄐㄧ ㄎㄢˋ ㄎㄢˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄉㄚˋ ㄅㄠ。"},
    takeaway: "Check when the shuttle arrives and where to board. Use 能…吗 to ask about your bag.",
    transfer: {
      prompt: "You want the 10:30 shuttle from the north entrance. Confirm where to board and ask if you may bring two bags.",
      sample: {"simplified": "我坐十点半的车。在北门上车，对吗？我能拿两个包上车吗？", "traditional": "我坐十點半的車。在北門上車，對嗎？我能拿兩個包上車嗎？", "translation": "I'm taking the 10:30 shuttle. I board at the north entrance, right? Can I bring two bags on board?", "pinyin": "wǒ zuò shí diǎn bàn de chē. zài běi mén shàng chē, duì ma? wǒ néng ná liǎng gè bāo shàng chē ma?", "zhuyin": "ㄨㄛˇ ㄗㄨㄛˋ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ˙ㄉㄜ ㄔㄜ。 ㄗㄞˋ ㄅㄟˇ ㄇㄣˊ ㄕㄤˋ ㄔㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？ ㄨㄛˇ ㄋㄥˊ ㄋㄚˊ ㄌㄧㄤˇ ㄍㄜˋ ㄅㄠ ㄕㄤˋ ㄔㄜ ˙ㄇㄚ？"},
    },
  },
} satisfies Record<string, LessonInteraction>;
