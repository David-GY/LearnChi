import type { LessonInteraction } from "../interactionTypes";

export const interactions1 = {
  "hsk-1-introductions": {
    brief: "You’re working the front desk at 9:55 a.m., and a visitor says she has a 10 a.m. appointment. Two people surnamed Li are due at the same time, so you need her full name to send her to the right person.",
    role: "Front desk receptionist",
    objective: "Ask for the visitor’s full name, confirm which floor her host is on, and introduce yourself.",
    reference: {"simplified": "10:00　李兰｜刘老师（一楼）\n10:00　李雪｜赵老师（二楼）", "traditional": "10:00　李蘭｜劉老師（一樓）\n10:00　李雪｜趙老師（二樓）", "label": "Visitor list", "translation": "10:00 Li Lan — Teacher Liu (first floor)\n10:00 Li Xue — Teacher Zhao (second floor)"},
    turns: [
      {
        speaker: "Visitor",
        line: {"simplified": "您好，我十点有约。", "traditional": "您好，我十點有約。", "translation": "Hello, I have an appointment at ten.", "pinyin": "nín hǎo, wǒ shí diǎn yǒu yuē.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄕˊ ㄉㄧㄢˇ ㄧㄡˇ ㄩㄝ。"},
        choices: [
          {"simplified": "您好，请问您贵姓？", "traditional": "您好，請問您貴姓？", "translation": "Hello, may I ask your surname?", "pinyin": "nín hǎo, qǐng wèn nín guì xìng?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄍㄨㄟˋ ㄒㄧㄥˋ？", "feedback": "贵姓 is polite. Both visitors are surnamed Li, so ask for her full name to find the right appointment."},
          {"simplified": "您好，请问您叫什么名字？", "traditional": "您好，請問您叫什麼名字？", "translation": "Hello, may I ask your name?", "pinyin": "nín hǎo, qǐng wèn nín jiào shén me míng zi?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？", "feedback": "叫什么名字 asks for the full name you need to look up the appointment."},
        ],
        answer: 1,
        repair: {"simplified": "我姓李。要说全名吗？", "traditional": "我姓李。要說全名嗎？", "translation": "My surname is Li. Would you like my full name?", "pinyin": "wǒ xìng lǐ. yào shuō quán míng ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄥˋ ㄌㄧˇ。 ㄧㄠˋ ㄕㄨㄛ ㄑㄩㄢˊ ㄇㄧㄥˊ ˙ㄇㄚ？"},
      },
      {
        speaker: "Visitor",
        line: {"simplified": "我叫李雪。我找赵老师。", "traditional": "我叫李雪。我找趙老師。", "translation": "I’m Li Xue. I’m here to see Teacher Zhao.", "pinyin": "wǒ jiào lǐ xuě. wǒ zhǎo zhào lǎo shī.", "zhuyin": "ㄨㄛˇ ㄐㄧㄠˋ ㄌㄧˇ ㄒㄩㄝˇ。 ㄨㄛˇ ㄓㄠˇ ㄓㄠˋ ㄌㄠˇ ㄕ。"},
        choices: [
          {"simplified": "赵老师在二楼。您先在这儿坐一下。", "traditional": "趙老師在二樓。您先在這兒坐一下。", "translation": "Teacher Zhao is on the second floor. Please have a seat here for a moment.", "pinyin": "zhào lǎo shī zài èr lóu. nín xiān zài zhèr zuò yí xià.", "zhuyin": "ㄓㄠˋ ㄌㄠˇ ㄕ ㄗㄞˋ ㄦˋ ㄌㄡˊ。 ㄋㄧㄣˊ ㄒㄧㄢ ㄗㄞˋ ㄓㄜˋㄦ ㄗㄨㄛˋ ㄧˊ ㄒㄧㄚˋ。", "feedback": "Li Xue’s appointment is with Teacher Zhao on the second floor. You give her the location and tell her where to wait."},
          {"simplified": "刘老师在一楼。您先在这儿坐一下。", "traditional": "劉老師在一樓。您先在這兒坐一下。", "translation": "Teacher Liu is on the first floor. Please have a seat here for a moment.", "pinyin": "liú lǎo shī zài yī lóu. nín xiān zài zhèr zuò yí xià.", "zhuyin": "ㄌㄧㄡˊ ㄌㄠˇ ㄕ ㄗㄞˋ ㄧ ㄌㄡˊ。 ㄋㄧㄣˊ ㄒㄧㄢ ㄗㄞˋ ㄓㄜˋㄦ ㄗㄨㄛˋ ㄧˊ ㄒㄧㄚˋ。", "feedback": "That’s the other appointment. Match 李雪 to 赵老师 on the visitor list."},
        ],
        answer: 0,
        repair: {"simplified": "我是李雪。我找赵老师。", "traditional": "我是李雪。我找趙老師。", "translation": "I’m Li Xue. I’m here for Teacher Zhao.", "pinyin": "wǒ shì lǐ xuě. wǒ zhǎo zhào lǎo shī.", "zhuyin": "ㄨㄛˇ ㄕˋ ㄌㄧˇ ㄒㄩㄝˇ。 ㄨㄛˇ ㄓㄠˇ ㄓㄠˋ ㄌㄠˇ ㄕ。"},
      },
      {
        speaker: "Visitor",
        line: {"simplified": "好。请问，您叫什么名字？", "traditional": "好。請問，您叫什麼名字？", "translation": "Okay. And may I ask your name?", "pinyin": "hǎo. qǐng wèn, nín jiào shén me míng zi?", "zhuyin": "ㄏㄠˇ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄋㄧㄣˊ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？"},
        choices: [
          {"simplified": "我叫周平。", "traditional": "我叫周平。", "translation": "My name is Zhou Ping.", "pinyin": "wǒ jiào zhōu píng.", "zhuyin": "ㄨㄛˇ ㄐㄧㄠˋ ㄓㄡ ㄆㄧㄥˊ。", "feedback": "The visitor uses 您 to address you, so answer with 我叫 and your own name."},
          {"simplified": "您找的是赵老师。", "traditional": "您找的是趙老師。", "translation": "You’re here to see Teacher Zhao.", "pinyin": "nín zhǎo de shì zhào lǎo shī.", "zhuyin": "ㄋㄧㄣˊ ㄓㄠˇ ˙ㄉㄜ ㄕˋ ㄓㄠˋ ㄌㄠˇ ㄕ。", "feedback": "You confirm her host again. She’s asking the receptionist’s name now."},
        ],
        answer: 0,
        repair: {"simplified": "对。我想问一下您的名字。", "traditional": "對。我想問一下您的名字。", "translation": "Yes. I wanted to ask your name.", "pinyin": "duì. wǒ xiǎng wèn yí xià nín de míng zi.", "zhuyin": "ㄉㄨㄟˋ。 ㄨㄛˇ ㄒㄧㄤˇ ㄨㄣˋ ㄧˊ ㄒㄧㄚˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄇㄧㄥˊ ˙ㄗ。"},
      },
    ],
    closing: {"simplified": "谢谢，我在这儿等。", "traditional": "謝謝，我在這兒等。", "translation": "Thank you. I’ll wait here.", "pinyin": "xiè xie, wǒ zài zhèr děng.", "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ， ㄨㄛˇ ㄗㄞˋ ㄓㄜˋㄦ ㄉㄥˇ。"},
    takeaway: "请问您贵姓 is a courteous way to ask for a surname. When a list has two people with that surname, 请问您叫什么名字 will get the name you need.",
    transfer: {
      prompt: "At 10:30, you’re the visitor. Give your name, Chen Yu, and say you’re there to see Teacher Wang.",
      sample: {"simplified": "您好，我叫陈雨。我找王老师。", "traditional": "您好，我叫陳雨。我找王老師。", "translation": "Hello, I’m Chen Yu. I’m here to see Teacher Wang.", "pinyin": "nín hǎo, wǒ jiào chén yǔ. wǒ zhǎo wáng lǎo shī.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄐㄧㄠˋ ㄔㄣˊ ㄩˇ。 ㄨㄛˇ ㄓㄠˇ ㄨㄤˊ ㄌㄠˇ ㄕ。"},
    },
  },
  "hsk-1-family": {
    brief: "Your classmate is by the library entrance at 5 p.m. and has never met the family members picking you up. You send a family photo so your classmate can recognize your dad and older sister, who are coming today.",
    role: "Student sharing a family photo",
    objective: "Identify your dad and older sister in the photo and explain that your younger brother is staying home.",
    reference: {"simplified": "左边：爸爸（白衣服）\n中间：姐姐（蓝衣服）\n右边：弟弟（黑衣服）", "traditional": "左邊：爸爸（白衣服）\n中間：姐姐（藍衣服）\n右邊：弟弟（黑衣服）", "label": "Family photo caption", "translation": "Left: Dad (white top)\nMiddle: older sister (blue top)\nRight: younger brother (black top)"},
    turns: [
      {
        speaker: "Classmate",
        line: {"simplified": "穿白衣服的是谁？", "traditional": "穿白衣服的是誰？", "translation": "Who’s wearing white?", "pinyin": "chuān bái yī fú de shì shuí?", "zhuyin": "ㄔㄨㄢ ㄅㄞˊ ㄧ ㄈㄨˊ ˙ㄉㄜ ㄕˋ ㄕㄨㄟˊ？"},
        choices: [
          {"simplified": "这是我弟弟。", "traditional": "這是我弟弟。", "translation": "This is my younger brother.", "pinyin": "zhè shì wǒ dì di.", "zhuyin": "ㄓㄜˋ ㄕˋ ㄨㄛˇ ㄉㄧˋ ˙ㄉㄧ。", "feedback": "Your younger brother is on the right in black. Check who’s wearing white in the caption."},
          {"simplified": "这是我爸爸。", "traditional": "這是我爸爸。", "translation": "This is my dad.", "pinyin": "zhè shì wǒ bà ba.", "zhuyin": "ㄓㄜˋ ㄕˋ ㄨㄛˇ ㄅㄚˋ ˙ㄅㄚ。", "feedback": "That’s your dad in white. 这是我爸爸 gives your classmate a short, clear answer."},
        ],
        answer: 1,
        repair: {"simplified": "我是问左边穿白衣服的。", "traditional": "我是問左邊穿白衣服的。", "translation": "I mean the person in white on the left.", "pinyin": "wǒ shì wèn zuǒ biān chuān bái yī fú de.", "zhuyin": "ㄨㄛˇ ㄕˋ ㄨㄣˋ ㄗㄨㄛˇ ㄅㄧㄢ ㄔㄨㄢ ㄅㄞˊ ㄧ ㄈㄨˊ ˙ㄉㄜ。"},
      },
      {
        speaker: "Classmate",
        line: {"simplified": "穿蓝衣服的是你妹妹吗？", "traditional": "穿藍衣服的是你妹妹嗎？", "translation": "Is the person in blue your younger sister?", "pinyin": "chuān lán yī fú de shì nǐ mèi mei ma?", "zhuyin": "ㄔㄨㄢ ㄌㄢˊ ㄧ ㄈㄨˊ ˙ㄉㄜ ㄕˋ ㄋㄧˇ ㄇㄟˋ ˙ㄇㄟ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "是我姐姐。她今天也来。", "traditional": "是我姐姐。她今天也來。", "translation": "That’s my older sister. She’s coming today too.", "pinyin": "shì wǒ jiě jie. tā jīn tiān yě lái.", "zhuyin": "ㄕˋ ㄨㄛˇ ㄐㄧㄝˇ ˙ㄐㄧㄝ。 ㄊㄚ ㄐㄧㄣ ㄊㄧㄢ ㄧㄝˇ ㄌㄞˊ。", "feedback": "姐姐 corrects the guess about her age and lets your classmate know who else to look for."},
          {"simplified": "对，是我妹妹。她今天也来。", "traditional": "對，是我妹妹。她今天也來。", "translation": "Yes, that’s my younger sister. She’s coming today too.", "pinyin": "duì, shì wǒ mèi mei. tā jīn tiān yě lái.", "zhuyin": "ㄉㄨㄟˋ， ㄕˋ ㄨㄛˇ ㄇㄟˋ ˙ㄇㄟ。 ㄊㄚ ㄐㄧㄣ ㄊㄧㄢ ㄧㄝˇ ㄌㄞˊ。", "feedback": "The person in blue is older than you. Use 姐姐 to make the relationship clear."},
        ],
        answer: 0,
        repair: {"simplified": "她比你大，还是比你小？", "traditional": "她比你大，還是比你小？", "translation": "Is she older or younger than you?", "pinyin": "tā bǐ nǐ dà, hái shì bǐ nǐ xiǎo?", "zhuyin": "ㄊㄚ ㄅㄧˇ ㄋㄧˇ ㄉㄚˋ， ㄏㄞˊ ㄕˋ ㄅㄧˇ ㄋㄧˇ ㄒㄧㄠˇ？"},
      },
      {
        speaker: "Classmate",
        line: {"simplified": "右边这个是你哥哥吗？他也来吗？", "traditional": "右邊這個是你哥哥嗎？他也來嗎？", "translation": "Is the one on the right your older brother? Is he coming too?", "pinyin": "yòu biān zhè ge shì nǐ gē ge ma? tā yě lái ma?", "zhuyin": "ㄧㄡˋ ㄅㄧㄢ ㄓㄜˋ ˙ㄍㄜ ㄕˋ ㄋㄧˇ ㄍㄜ ˙ㄍㄜ ˙ㄇㄚ？ ㄊㄚ ㄧㄝˇ ㄌㄞˊ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "是我弟弟。他今天也来。", "traditional": "是我弟弟。他今天也來。", "translation": "That’s my younger brother. He’s coming today too.", "pinyin": "shì wǒ dì di. tā jīn tiān yě lái.", "zhuyin": "ㄕˋ ㄨㄛˇ ㄉㄧˋ ˙ㄉㄧ。 ㄊㄚ ㄐㄧㄣ ㄊㄧㄢ ㄧㄝˇ ㄌㄞˊ。", "feedback": "弟弟 is right. Your dad and older sister are the ones coming, so say that your brother is staying home."},
          {"simplified": "是我弟弟。他今天不来。", "traditional": "是我弟弟。他今天不來。", "translation": "That’s my younger brother. He isn’t coming today.", "pinyin": "shì wǒ dì di. tā jīn tiān bù lái.", "zhuyin": "ㄕˋ ㄨㄛˇ ㄉㄧˋ ˙ㄉㄧ。 ㄊㄚ ㄐㄧㄣ ㄊㄧㄢ ㄅㄨˋ ㄌㄞˊ。", "feedback": "You identify your brother and tell your classmate who actually needs to be met."},
        ],
        answer: 1,
        repair: {"simplified": "他也来？我在门口等三个人吗？", "traditional": "他也來？我在門口等三個人嗎？", "translation": "He’s coming too? Should I wait for three people by the entrance?", "pinyin": "tā yě lái? wǒ zài mén kǒu děng sān gè rén ma?", "zhuyin": "ㄊㄚ ㄧㄝˇ ㄌㄞˊ？ ㄨㄛˇ ㄗㄞˋ ㄇㄣˊ ㄎㄡˇ ㄉㄥˇ ㄙㄢ ㄍㄜˋ ㄖㄣˊ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "好，我在门口等你爸爸和姐姐。", "traditional": "好，我在門口等你爸爸和姐姐。", "translation": "Okay, I’ll wait by the entrance for your dad and older sister.", "pinyin": "hǎo, wǒ zài mén kǒu děng nǐ bà ba hé jiě jie.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄗㄞˋ ㄇㄣˊ ㄎㄡˇ ㄉㄥˇ ㄋㄧˇ ㄅㄚˋ ˙ㄅㄚ ㄏㄜˊ ㄐㄧㄝˇ ˙ㄐㄧㄝ。"},
    takeaway: "Point to the photo and use 这是我… to identify someone. 姐姐 and 弟弟 already tell the listener which sibling is older and which is younger.",
    transfer: {
      prompt: "Tomorrow your classmate is meeting your family at the same entrance. The person in the red top in your new photo is your mom, and she’s the only one coming. Identify her and say she’ll be there.",
      sample: {"simplified": "这是我妈妈。明天只有她来。", "traditional": "這是我媽媽。明天只有她來。", "translation": "This is my mom. She’s the only one coming tomorrow.", "pinyin": "zhè shì wǒ mā ma. míng tiān zhǐ yǒu tā lái.", "zhuyin": "ㄓㄜˋ ㄕˋ ㄨㄛˇ ㄇㄚ ˙ㄇㄚ。 ㄇㄧㄥˊ ㄊㄧㄢ ㄓˇ ㄧㄡˇ ㄊㄚ ㄌㄞˊ。"},
    },
  },
  "hsk-1-cafe": {
    brief: "Your bus leaves in six minutes. You stop at the café for two cups of hot tea and one vegetable bun to take with you, and you have 20 yuan.",
    role: "Customer at a café counter",
    objective: "Order two hot teas and one vegetable bun to go, then catch any mistake in the order and check the total.",
    reference: {"simplified": "热茶　7元／杯\n冰茶　6元／杯\n菜包　4元／个", "traditional": "熱茶　7元／杯\n冰茶　6元／杯\n菜包　4元／個", "label": "Counter menu", "translation": "Hot tea, 7 yuan a cup\nIced tea, 6 yuan a cup\nVegetable bun, 4 yuan each"},
    turns: [
      {
        speaker: "Server",
        line: {"simplified": "你好，喝点儿什么？", "traditional": "你好，喝點兒什麼？", "translation": "Hi, what would you like to drink?", "pinyin": "nǐ hǎo, hē diǎnr shén me?", "zhuyin": "ㄋㄧˇ ㄏㄠˇ， ㄏㄜ ㄉㄧㄢˇㄦ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "我要两杯热茶，再要一个菜包。", "traditional": "我要兩杯熱茶，再要一個菜包。", "translation": "I’d like two hot teas and a vegetable bun as well.", "pinyin": "wǒ yào liǎng bēi rè chá, zài yào yí ge cài bāo.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄌㄧㄤˇ ㄅㄟ ㄖㄜˋ ㄔㄚˊ， ㄗㄞˋ ㄧㄠˋ ㄧˊ ˙ㄍㄜ ㄘㄞˋ ㄅㄠ。", "feedback": "两杯 gives the drink count and 热 tells the server which tea to make."},
          {"simplified": "我要两杯冰茶，再要一个菜包。", "traditional": "我要兩杯冰茶，再要一個菜包。", "translation": "I’d like two iced teas and a vegetable bun as well.", "pinyin": "wǒ yào liǎng bēi bīng chá, zài yào yí ge cài bāo.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄌㄧㄤˇ ㄅㄟ ㄅㄧㄥ ㄔㄚˊ， ㄗㄞˋ ㄧㄠˋ ㄧˊ ˙ㄍㄜ ㄘㄞˋ ㄅㄠ。", "feedback": "冰茶 is iced tea. Use 热茶 to order both cups hot."},
        ],
        answer: 0,
        repair: {"simplified": "两杯冰的，对吗？", "traditional": "兩杯冰的，對嗎？", "translation": "Two iced teas, right?", "pinyin": "liǎng bēi bīng de, duì ma?", "zhuyin": "ㄌㄧㄤˇ ㄅㄟ ㄅㄧㄥ ˙ㄉㄜ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Server",
        line: {"simplified": "在这儿吃还是带走？", "traditional": "在這兒吃還是帶走？", "translation": "For here or to go?", "pinyin": "zài zhèr chī hái shì dài zǒu?", "zhuyin": "ㄗㄞˋ ㄓㄜˋㄦ ㄔ ㄏㄞˊ ㄕˋ ㄉㄞˋ ㄗㄡˇ？"},
        choices: [
          {"simplified": "在这儿吃。", "traditional": "在這兒吃。", "translation": "For here.", "pinyin": "zài zhèr chī.", "zhuyin": "ㄗㄞˋ ㄓㄜˋㄦ ㄔ。", "feedback": "The server may put your order on a tray. Ask for it to go so you can catch your bus."},
          {"simplified": "带走，谢谢。", "traditional": "帶走，謝謝。", "translation": "To go, thanks.", "pinyin": "dài zǒu, xiè xie.", "zhuyin": "ㄉㄞˋ ㄗㄡˇ， ㄒㄧㄝˋ ˙ㄒㄧㄝ。", "feedback": "带走 tells the server to pack the tea and bun for the bus."},
        ],
        answer: 1,
        repair: {"simplified": "好，我给您拿个托盘。在这儿吃，对吗？", "traditional": "好，我給您拿個托盤。在這兒吃，對嗎？", "translation": "Okay, I’ll get you a tray. For here, right?", "pinyin": "hǎo, wǒ gěi nín ná gè tuō pán. zài zhèr chī, duì ma?", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄍㄟˇ ㄋㄧㄣˊ ㄋㄚˊ ㄍㄜˋ ㄊㄨㄛ ㄆㄢˊ。 ㄗㄞˋ ㄓㄜˋㄦ ㄔ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Server",
        line: {"simplified": "两杯热茶，两个菜包，一共二十二块。", "traditional": "兩杯熱茶，兩個菜包，一共二十二塊。", "translation": "Two hot teas and two vegetable buns. Twenty-two yuan altogether.", "pinyin": "liǎng bēi rè chá, liǎng gè cài bāo, yī gòng èr shí èr kuài.", "zhuyin": "ㄌㄧㄤˇ ㄅㄟ ㄖㄜˋ ㄔㄚˊ， ㄌㄧㄤˇ ㄍㄜˋ ㄘㄞˋ ㄅㄠ， ㄧ ㄍㄨㄥˋ ㄦˋ ㄕˊ ㄦˋ ㄎㄨㄞˋ。"},
        choices: [
          {"simplified": "一个菜包就好。一共十八块，对吗？", "traditional": "一個菜包就好。一共十八塊，對嗎？", "translation": "Just one vegetable bun, please. That’s eighteen yuan, right?", "pinyin": "yí ge cài bāo jiù hǎo. yī gòng shí bā kuài, duì ma?", "zhuyin": "ㄧˊ ˙ㄍㄜ ㄘㄞˋ ㄅㄠ ㄐㄧㄡˋ ㄏㄠˇ。 ㄧ ㄍㄨㄥˋ ㄕˊ ㄅㄚ ㄎㄨㄞˋ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "The extra bun added four yuan. You correct the quantity and confirm the new total."},
          {"simplified": "两杯热茶，两个菜包，对。", "traditional": "兩杯熱茶，兩個菜包，對。", "translation": "Two hot teas and two vegetable buns, that’s right.", "pinyin": "liǎng bēi rè chá, liǎng gè cài bāo, duì.", "zhuyin": "ㄌㄧㄤˇ ㄅㄟ ㄖㄜˋ ㄔㄚˊ， ㄌㄧㄤˇ ㄍㄜˋ ㄘㄞˋ ㄅㄠ， ㄉㄨㄟˋ。", "feedback": "The order needs one bun. Ask the server to remove the extra one so the total stays under 20 yuan."},
        ],
        answer: 0,
        repair: {"simplified": "两个菜包，二十二块。您要一个还是两个？", "traditional": "兩個菜包，二十二塊。您要一個還是兩個？", "translation": "Two buns makes it twenty-two yuan. Would you like one or two?", "pinyin": "liǎng gè cài bāo, èr shí èr kuài. nín yào yí ge hái shì liǎng gè?", "zhuyin": "ㄌㄧㄤˇ ㄍㄜˋ ㄘㄞˋ ㄅㄠ， ㄦˋ ㄕˊ ㄦˋ ㄎㄨㄞˋ。 ㄋㄧㄣˊ ㄧㄠˋ ㄧˊ ˙ㄍㄜ ㄏㄞˊ ㄕˋ ㄌㄧㄤˇ ㄍㄜˋ？"},
      },
    ],
    closing: {"simplified": "对，十八块。马上给您打包。", "traditional": "對，十八塊。馬上給您打包。", "translation": "Yes, eighteen yuan. I’ll pack it for you right away.", "pinyin": "duì, shí bā kuài. mǎ shàng gěi nín dǎ bāo.", "zhuyin": "ㄉㄨㄟˋ， ㄕˊ ㄅㄚ ㄎㄨㄞˋ。 ㄇㄚˇ ㄕㄤˋ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄅㄠ。"},
    takeaway: "Repeat the item and its quantity when a server reads back the wrong order. 一个菜包就好 keeps the correction short and polite.",
    transfer: {
      prompt: "This time you have 15 yuan. Order one iced tea and two vegetable buns to go, and confirm the 14-yuan total.",
      sample: {"simplified": "我要一杯冰茶和两个菜包，带走。一共十四块，对吗？", "traditional": "我要一杯冰茶和兩個菜包，帶走。一共十四塊，對嗎？", "translation": "I’d like an iced tea and two vegetable buns to go. That’s fourteen yuan altogether, right?", "pinyin": "wǒ yào yī bēi bīng chá hé liǎng gè cài bāo, dài zǒu. yī gòng shí sì kuài, duì ma?", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄧ ㄅㄟ ㄅㄧㄥ ㄔㄚˊ ㄏㄜˊ ㄌㄧㄤˇ ㄍㄜˋ ㄘㄞˋ ㄅㄠ， ㄉㄞˋ ㄗㄡˇ。 ㄧ ㄍㄨㄥˋ ㄕˊ ㄙˋ ㄎㄨㄞˋ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
    },
  },
  "hsk-1-shop-counter": {
    brief: "You and a classmate need two copies of volume one for tonight’s Chinese class. Used copies are fine, and you can spend 50 yuan in total.",
    role: "Bookshop customer",
    objective: "Ask for volume one, check whether there are two used copies, and buy both within your budget.",
    reference: {"simplified": "《学中文》第一册\n新书 32元／本｜旧书 24元／本\n《学中文》第二册 30元／本", "traditional": "《學中文》第一冊\n新書 32元／本｜舊書 24元／本\n《學中文》第二冊 30元／本", "label": "Shelf price card", "translation": "Learn Chinese, volume one\nNew 32 yuan each | Used 24 yuan each\nLearn Chinese, volume two, 30 yuan each"},
    turns: [
      {
        speaker: "Bookseller",
        line: {"simplified": "你好，找什么书？", "traditional": "你好，找什麼書？", "translation": "Hello, what book are you looking for?", "pinyin": "nǐ hǎo, zhǎo shén me shū?", "zhuyin": "ㄋㄧˇ ㄏㄠˇ， ㄓㄠˇ ㄕㄣˊ ˙ㄇㄜ ㄕㄨ？"},
        choices: [
          {"simplified": "请问，有《学中文》第二册吗？", "traditional": "請問，有《學中文》第二冊嗎？", "translation": "Excuse me, do you have volume two of Learn Chinese?", "pinyin": "qǐng wèn, yǒu 《 xué zhōng wén 》 dì èr cè ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄧㄡˇ 《 ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ 》 ㄉㄧˋ ㄦˋ ㄘㄜˋ ˙ㄇㄚ？", "feedback": "第二册 is volume two. For tonight’s class, ask for 第一册, volume one."},
          {"simplified": "请问，有《学中文》第一册吗？", "traditional": "請問，有《學中文》第一冊嗎？", "translation": "Excuse me, do you have volume one of Learn Chinese?", "pinyin": "qǐng wèn, yǒu 《 xué zhōng wén 》 dì yī cè ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄧㄡˇ 《 ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ 》 ㄉㄧˋ ㄧ ㄘㄜˋ ˙ㄇㄚ？", "feedback": "有…吗 asks what’s in stock. 第一册 makes it clear which volume you need."},
        ],
        answer: 1,
        repair: {"simplified": "第一册在这儿，第二册在那边。您要哪一册？", "traditional": "第一冊在這兒，第二冊在那邊。您要哪一冊？", "translation": "Volume one is here, and volume two is over there. Which volume would you like?", "pinyin": "dì yī cè zài zhèr, dì èr cè zài nà biān. nín yào nǎ yī cè?", "zhuyin": "ㄉㄧˋ ㄧ ㄘㄜˋ ㄗㄞˋ ㄓㄜˋㄦ， ㄉㄧˋ ㄦˋ ㄘㄜˋ ㄗㄞˋ ㄋㄚˋ ㄅㄧㄢ。 ㄋㄧㄣˊ ㄧㄠˋ ㄋㄚˇ ㄧ ㄘㄜˋ？"},
      },
      {
        speaker: "Bookseller",
        line: {"simplified": "第一册有新的，也有旧的。", "traditional": "第一冊有新的，也有舊的。", "translation": "We have volume one new and used.", "pinyin": "dì yī cè yǒu xīn de, yě yǒu jiù de.", "zhuyin": "ㄉㄧˋ ㄧ ㄘㄜˋ ㄧㄡˇ ㄒㄧㄣ ˙ㄉㄜ， ㄧㄝˇ ㄧㄡˇ ㄐㄧㄡˋ ˙ㄉㄜ。"},
        choices: [
          {"simplified": "旧的有两本吗？一本多少钱？", "traditional": "舊的有兩本嗎？一本多少錢？", "translation": "Do you have two used copies? How much is one?", "pinyin": "jiù de yǒu liǎng běn ma? yī běn duō shao qián?", "zhuyin": "ㄐㄧㄡˋ ˙ㄉㄜ ㄧㄡˇ ㄌㄧㄤˇ ㄅㄣˇ ˙ㄇㄚ？ ㄧ ㄅㄣˇ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？", "feedback": "You check whether both copies are available and confirm the price per copy before buying."},
          {"simplified": "新的有两本吗？一本多少钱？", "traditional": "新的有兩本嗎？一本多少錢？", "translation": "Do you have two new copies? How much is one?", "pinyin": "xīn de yǒu liǎng běn ma? yī běn duō shao qián?", "zhuyin": "ㄒㄧㄣ ˙ㄉㄜ ㄧㄡˇ ㄌㄧㄤˇ ㄅㄣˇ ˙ㄇㄚ？ ㄧ ㄅㄣˇ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？", "feedback": "Two new copies cost 64 yuan. Ask about used stock to keep both books within 50 yuan."},
        ],
        answer: 0,
        repair: {"simplified": "新的一本三十二块。旧的一本二十四块。要新的还是旧的？", "traditional": "新的一本三十二塊。舊的一本二十四塊。要新的還是舊的？", "translation": "A new one is thirty-two yuan. A used one is twenty-four. Would you like new or used?", "pinyin": "xīn de yī běn sān shí èr kuài. jiù de yī běn èr shí sì kuài. yào xīn de hái shì jiù de?", "zhuyin": "ㄒㄧㄣ ˙ㄉㄜ ㄧ ㄅㄣˇ ㄙㄢ ㄕˊ ㄦˋ ㄎㄨㄞˋ。 ㄐㄧㄡˋ ˙ㄉㄜ ㄧ ㄅㄣˇ ㄦˋ ㄕˊ ㄙˋ ㄎㄨㄞˋ。 ㄧㄠˋ ㄒㄧㄣ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄐㄧㄡˋ ˙ㄉㄜ？"},
      },
      {
        speaker: "Bookseller",
        line: {"simplified": "旧的这儿有一本，楼上还有一本。一本二十四块。", "traditional": "舊的這兒有一本，樓上還有一本。一本二十四塊。", "translation": "There’s one used copy here and another upstairs. They’re twenty-four yuan each.", "pinyin": "jiù de zhèr yǒu yī běn, lóu shàng hái yǒu yī běn. yī běn èr shí sì kuài.", "zhuyin": "ㄐㄧㄡˋ ˙ㄉㄜ ㄓㄜˋㄦ ㄧㄡˇ ㄧ ㄅㄣˇ， ㄌㄡˊ ㄕㄤˋ ㄏㄞˊ ㄧㄡˇ ㄧ ㄅㄣˇ。 ㄧ ㄅㄣˇ ㄦˋ ㄕˊ ㄙˋ ㄎㄨㄞˋ。"},
        choices: [
          {"simplified": "好，我先买这一本。", "traditional": "好，我先買這一本。", "translation": "Okay, I’ll just buy this one for now.", "pinyin": "hǎo, wǒ xiān mǎi zhè yī běn.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢ ㄇㄞˇ ㄓㄜˋ ㄧ ㄅㄣˇ。", "feedback": "Your classmate needs a copy tonight too. Ask for both used copies while they’re available."},
          {"simplified": "好，两本都要。", "traditional": "好，兩本都要。", "translation": "Great, I’ll take both.", "pinyin": "hǎo, liǎng běn dōu yào.", "zhuyin": "ㄏㄠˇ， ㄌㄧㄤˇ ㄅㄣˇ ㄉㄡ ㄧㄠˋ。", "feedback": "两本都要 includes the copy on the counter and the one upstairs. The two cost 48 yuan."},
        ],
        answer: 1,
        repair: {"simplified": "楼上还有一本。您只要一本吗？", "traditional": "樓上還有一本。您只要一本嗎？", "translation": "There’s another copy upstairs. Do you only want one?", "pinyin": "lóu shàng hái yǒu yī běn. nín zhǐ yào yī běn ma?", "zhuyin": "ㄌㄡˊ ㄕㄤˋ ㄏㄞˊ ㄧㄡˇ ㄧ ㄅㄣˇ。 ㄋㄧㄣˊ ㄓˇ ㄧㄠˋ ㄧ ㄅㄣˇ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "好，两本四十八块。我去拿另一本。", "traditional": "好，兩本四十八塊。我去拿另一本。", "translation": "Okay, forty-eight yuan for both. I’ll go get the other copy.", "pinyin": "hǎo, liǎng běn sì shí bā kuài. wǒ qù ná lìng yī běn.", "zhuyin": "ㄏㄠˇ， ㄌㄧㄤˇ ㄅㄣˇ ㄙˋ ㄕˊ ㄅㄚ ㄎㄨㄞˋ。 ㄨㄛˇ ㄑㄩˋ ㄋㄚˊ ㄌㄧㄥˋ ㄧ ㄅㄣˇ。"},
    takeaway: "一本多少钱 asks for the price per copy. If the bookseller points to one on the counter and mentions another upstairs, 两本都要 tells them to bring both.",
    transfer: {
      prompt: "The next week you need one used copy of volume two. Your budget is 25 yuan, and the shelf only shows the price of a new copy. Ask whether they have a used copy and ask its price.",
      sample: {"simplified": "请问，第二册有旧的吗？一本多少钱？", "traditional": "請問，第二冊有舊的嗎？一本多少錢？", "translation": "Excuse me, do you have a used copy of volume two? How much is one?", "pinyin": "qǐng wèn, dì èr cè yǒu jiù de ma? yī běn duō shao qián?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄉㄧˋ ㄦˋ ㄘㄜˋ ㄧㄡˇ ㄐㄧㄡˋ ˙ㄉㄜ ˙ㄇㄚ？ ㄧ ㄅㄣˇ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？"},
    },
  },
  "hsk-1-train-ticket": {
    brief: "You’re at a ticket counter in Nanjing. You need one ticket for tomorrow morning from Nanjing Railway Station to Shanghai Railway Station, where a friend will meet you, and you can only leave after 9 a.m.",
    role: "Traveler buying one ticket",
    objective: "Ask for a ticket for tomorrow, confirm both stations and the departure time, and show your passport when asked.",
    reference: {"simplified": "明天上午\n09:25　南京南站 → 上海虹桥站\n09:40　南京站 → 上海站", "traditional": "明天上午\n09:25　南京南站 → 上海虹橋站\n09:40　南京站 → 上海站", "label": "Ticket counter screen", "translation": "Tomorrow morning\n09:25 Nanjing South → Shanghai Hongqiao\n09:40 Nanjing Railway Station → Shanghai Railway Station"},
    turns: [
      {
        speaker: "Ticket clerk",
        line: {"simplified": "您好，去哪儿？", "traditional": "您好，去哪兒？", "translation": "Hello, where are you headed?", "pinyin": "nín hǎo, qù nǎr?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄑㄩˋ ㄋㄚˇㄦ？"},
        choices: [
          {"simplified": "我要一张明天去上海的票。", "traditional": "我要一張明天去上海的票。", "translation": "I’d like one ticket to Shanghai for tomorrow.", "pinyin": "wǒ yào yī zhāng míng tiān qù shàng hǎi de piào.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄧ ㄓㄤ ㄇㄧㄥˊ ㄊㄧㄢ ㄑㄩˋ ㄕㄤˋ ㄏㄞˇ ˙ㄉㄜ ㄆㄧㄠˋ。", "feedback": "You give the destination, day, and number of tickets in one short request."},
          {"simplified": "我要一张今天去上海的票。", "traditional": "我要一張今天去上海的票。", "translation": "I’d like one ticket to Shanghai for today.", "pinyin": "wǒ yào yī zhāng jīn tiān qù shàng hǎi de piào.", "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄧ ㄓㄤ ㄐㄧㄣ ㄊㄧㄢ ㄑㄩˋ ㄕㄤˋ ㄏㄞˇ ˙ㄉㄜ ㄆㄧㄠˋ。", "feedback": "今天 means today. Use 明天 to ask for a ticket for tomorrow."},
        ],
        answer: 0,
        repair: {"simplified": "今天吗？还是明天？", "traditional": "今天嗎？還是明天？", "translation": "For today or for tomorrow?", "pinyin": "jīn tiān ma? hái shì míng tiān?", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ˙ㄇㄚ？ ㄏㄞˊ ㄕˋ ㄇㄧㄥˊ ㄊㄧㄢ？"},
      },
      {
        speaker: "Ticket clerk",
        line: {"simplified": "明天上午有两班。您从哪个站走？", "traditional": "明天上午有兩班。您從哪個站走？", "translation": "There are two trains tomorrow morning. Which station are you leaving from?", "pinyin": "míng tiān shàng wǔ yǒu liǎng bān. nín cóng nǎ ge zhàn zǒu?", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄧㄡˇ ㄌㄧㄤˇ ㄅㄢ。 ㄋㄧㄣˊ ㄘㄨㄥˊ ㄋㄚˇ ˙ㄍㄜ ㄓㄢˋ ㄗㄡˇ？"},
        choices: [
          {"simplified": "从南京南站走。几点开？", "traditional": "從南京南站走。幾點開？", "translation": "From Nanjing South. What time does it leave?", "pinyin": "cóng nán jīng nán zhàn zǒu. jǐ diǎn kāi?", "zhuyin": "ㄘㄨㄥˊ ㄋㄢˊ ㄐㄧㄥ ㄋㄢˊ ㄓㄢˋ ㄗㄡˇ。 ㄐㄧˇ ㄉㄧㄢˇ ㄎㄞ？", "feedback": "南京南站 is a different station. Your train leaves from 南京站, which is the full name on the screen."},
          {"simplified": "从南京站走。几点开？", "traditional": "從南京站走。幾點開？", "translation": "From Nanjing Railway Station. What time does it leave?", "pinyin": "cóng nán jīng zhàn zǒu. jǐ diǎn kāi?", "zhuyin": "ㄘㄨㄥˊ ㄋㄢˊ ㄐㄧㄥ ㄓㄢˋ ㄗㄡˇ。 ㄐㄧˇ ㄉㄧㄢˇ ㄎㄞ？", "feedback": "You give the right departure station and ask the clerk for the train’s departure time."},
        ],
        answer: 1,
        repair: {"simplified": "南京南站和南京站是两个站。您从哪儿走？", "traditional": "南京南站和南京站是兩個站。您從哪兒走？", "translation": "Nanjing South and Nanjing Railway Station are two different stations. Which one are you leaving from?", "pinyin": "nán jīng nán zhàn hé nán jīng zhàn shì liǎng gè zhàn. nín cóng nǎr zǒu?", "zhuyin": "ㄋㄢˊ ㄐㄧㄥ ㄋㄢˊ ㄓㄢˋ ㄏㄜˊ ㄋㄢˊ ㄐㄧㄥ ㄓㄢˋ ㄕˋ ㄌㄧㄤˇ ㄍㄜˋ ㄓㄢˋ。 ㄋㄧㄣˊ ㄘㄨㄥˊ ㄋㄚˇㄦ ㄗㄡˇ？"},
      },
      {
        speaker: "Ticket clerk",
        line: {"simplified": "南京站，九点四十开。请给我看一下您的证件。", "traditional": "南京站，九點四十開。請給我看一下您的證件。", "translation": "Nanjing Railway Station, departing at nine forty. May I see your ID?", "pinyin": "nán jīng zhàn, jiǔ diǎn sì shí kāi. qǐng gěi wǒ kàn yí xià nín de zhèng jiàn.", "zhuyin": "ㄋㄢˊ ㄐㄧㄥ ㄓㄢˋ， ㄐㄧㄡˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄎㄞ。 ㄑㄧㄥˇ ㄍㄟˇ ㄨㄛˇ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄓㄥˋ ㄐㄧㄢˋ。"},
        choices: [
          {"simplified": "给您，这是我的护照。是到上海站，对吗？", "traditional": "給您，這是我的護照。是到上海站，對嗎？", "translation": "Here’s my passport. It arrives at Shanghai Railway Station, right?", "pinyin": "gěi nín, zhè shì wǒ de hù zhào. shì dào shàng hǎi zhàn, duì ma?", "zhuyin": "ㄍㄟˇ ㄋㄧㄣˊ， ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄏㄨˋ ㄓㄠˋ。 ㄕˋ ㄉㄠˋ ㄕㄤˋ ㄏㄞˇ ㄓㄢˋ， ㄉㄨㄟˋ ˙ㄇㄚ？", "feedback": "You hand over the document the clerk asked for and check that the train goes to the station where your friend will meet you."},
          {"simplified": "给您，这是我的护照。我要到虹桥站。", "traditional": "給您，這是我的護照。我要到虹橋站。", "translation": "Here’s my passport. I want to go to Hongqiao Station.", "pinyin": "gěi nín, zhè shì wǒ de hù zhào. wǒ yào dào hóng qiáo zhàn.", "zhuyin": "ㄍㄟˇ ㄋㄧㄣˊ， ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄏㄨˋ ㄓㄠˋ。 ㄨㄛˇ ㄧㄠˋ ㄉㄠˋ ㄏㄨㄥˊ ㄑㄧㄠˊ ㄓㄢˋ。", "feedback": "You’ve handed over your passport. Your friend is meeting you at 上海站, so double-check that name with the clerk."},
        ],
        answer: 0,
        repair: {"simplified": "这趟车到上海站。您要去上海站还是虹桥站？", "traditional": "這趟車到上海站。您要去上海站還是虹橋站？", "translation": "This train goes to Shanghai Railway Station. Do you want Shanghai Railway Station or Hongqiao?", "pinyin": "zhè tàng chē dào shàng hǎi zhàn. nín yào qù shàng hǎi zhàn hái shì hóng qiáo zhàn?", "zhuyin": "ㄓㄜˋ ㄊㄤˋ ㄔㄜ ㄉㄠˋ ㄕㄤˋ ㄏㄞˇ ㄓㄢˋ。 ㄋㄧㄣˊ ㄧㄠˋ ㄑㄩˋ ㄕㄤˋ ㄏㄞˇ ㄓㄢˋ ㄏㄞˊ ㄕˋ ㄏㄨㄥˊ ㄑㄧㄠˊ ㄓㄢˋ？"},
      },
    ],
    closing: {"simplified": "对，到上海站。请在这儿付款。", "traditional": "對，到上海站。請在這兒付款。", "translation": "That’s right, Shanghai Railway Station. Please pay here.", "pinyin": "duì, dào shàng hǎi zhàn. qǐng zài zhèr fù kuǎn.", "zhuyin": "ㄉㄨㄟˋ， ㄉㄠˋ ㄕㄤˋ ㄏㄞˇ ㄓㄢˋ。 ㄑㄧㄥˇ ㄗㄞˋ ㄓㄜˋㄦ ㄈㄨˋ ㄎㄨㄢˇ。"},
    takeaway: "A city can have several stations. Use 从…走 for the departure station and 到… for the arrival station, and repeat the full station names shown on the screen.",
    transfer: {
      prompt: "Now your friend will meet you at Hongqiao, and you can leave from Nanjing South. Use the screen to check that the 9:25 train leaves from Nanjing South and arrives at Shanghai Hongqiao.",
      sample: {"simplified": "九点二十五从南京南站开，到上海虹桥站，对吗？", "traditional": "九點二十五從南京南站開，到上海虹橋站，對嗎？", "translation": "It leaves Nanjing South at nine twenty-five and arrives at Shanghai Hongqiao, right?", "pinyin": "jiǔ diǎn èr shí wǔ cóng nán jīng nán zhàn kāi, dào shàng hǎi hóng qiáo zhàn, duì ma?", "zhuyin": "ㄐㄧㄡˇ ㄉㄧㄢˇ ㄦˋ ㄕˊ ㄨˇ ㄘㄨㄥˊ ㄋㄢˊ ㄐㄧㄥ ㄋㄢˊ ㄓㄢˋ ㄎㄞ， ㄉㄠˋ ㄕㄤˋ ㄏㄞˇ ㄏㄨㄥˊ ㄑㄧㄠˊ ㄓㄢˋ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
    },
  },
  "hsk-1-directions": {
    brief: "You enter a shopping centre through the east doors and have ten minutes to meet a friend at the bookshop. The east lift is out of service, and you need a working lift because you’re pulling a suitcase.",
    role: "Shopper with a suitcase",
    objective: "Ask where the bookshop is, find the working lift, and confirm how to get to it.",
    reference: {"simplified": "一楼　超市\n二楼　书店\n东边电梯停用｜西边电梯可用", "traditional": "一樓　超市\n二樓　書店\n東邊電梯停用｜西邊電梯可用", "label": "Shopping centre directory", "translation": "First floor, supermarket\nSecond floor, bookshop\nEast lift out of service | West lift in service"},
    turns: [
      {
        speaker: "Information desk attendant",
        line: {"simplified": "你好，您找什么地方？", "traditional": "你好，您找什麼地方？", "translation": "Hello, which place are you looking for?", "pinyin": "nǐ hǎo, nín zhǎo shén me dì fāng?", "zhuyin": "ㄋㄧˇ ㄏㄠˇ， ㄋㄧㄣˊ ㄓㄠˇ ㄕㄣˊ ˙ㄇㄜ ㄉㄧˋ ㄈㄤ？"},
        choices: [
          {"simplified": "请问，书店在哪儿？", "traditional": "請問，書店在哪兒？", "translation": "Excuse me, where’s the bookshop?", "pinyin": "qǐng wèn, shū diàn zài nǎr?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄕㄨ ㄉㄧㄢˋ ㄗㄞˋ ㄋㄚˇㄦ？", "feedback": "Ask for the bookshop first so the attendant can give you its floor."},
          {"simplified": "请问，超市在哪儿？", "traditional": "請問，超市在哪兒？", "translation": "Excuse me, where’s the supermarket?", "pinyin": "qǐng wèn, chāo shì zài nǎr?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄔㄠ ㄕˋ ㄗㄞˋ ㄋㄚˇㄦ？", "feedback": "The supermarket may turn out to be a landmark. Start by asking for the place where you’re meeting your friend."},
        ],
        answer: 0,
        repair: {"simplified": "超市在一楼。您要找的是超市吗？", "traditional": "超市在一樓。您要找的是超市嗎？", "translation": "The supermarket is on the first floor. Is that the place you’re looking for?", "pinyin": "chāo shì zài yī lóu. nín yào zhǎo de shì chāo shì ma?", "zhuyin": "ㄔㄠ ㄕˋ ㄗㄞˋ ㄧ ㄌㄡˊ。 ㄋㄧㄣˊ ㄧㄠˋ ㄓㄠˇ ˙ㄉㄜ ㄕˋ ㄔㄠ ㄕˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Information desk attendant",
        line: {"simplified": "书店在二楼。这边的电梯今天不能用。", "traditional": "書店在二樓。這邊的電梯今天不能用。", "translation": "The bookshop is on the second floor. The lift on this side is out of service today.", "pinyin": "shū diàn zài èr lóu. zhè biān de diàn tī jīn tiān bù néng yòng.", "zhuyin": "ㄕㄨ ㄉㄧㄢˋ ㄗㄞˋ ㄦˋ ㄌㄡˊ。 ㄓㄜˋ ㄅㄧㄢ ˙ㄉㄜ ㄉㄧㄢˋ ㄊㄧ ㄐㄧㄣ ㄊㄧㄢ ㄅㄨˋ ㄋㄥˊ ㄩㄥˋ。"},
        choices: [
          {"simplified": "请问，这边的楼梯在哪儿？", "traditional": "請問，這邊的樓梯在哪兒？", "translation": "Excuse me, where are the stairs on this side?", "pinyin": "qǐng wèn, zhè biān de lóu tī zài nǎr?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄓㄜˋ ㄅㄧㄢ ˙ㄉㄜ ㄌㄡˊ ㄊㄧ ㄗㄞˋ ㄋㄚˇㄦ？", "feedback": "楼梯 means stairs. You need a lift for your suitcase, and the sign shows the west lift is working."},
          {"simplified": "请问，西边的电梯在哪儿？", "traditional": "請問，西邊的電梯在哪兒？", "translation": "Excuse me, where is the west lift?", "pinyin": "qǐng wèn, xī biān de diàn tī zài nǎr?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄒㄧ ㄅㄧㄢ ˙ㄉㄜ ㄉㄧㄢˋ ㄊㄧ ㄗㄞˋ ㄋㄚˇㄦ？", "feedback": "The sign tells you which lift works. 在哪儿 gets the location you still need."},
        ],
        answer: 1,
        repair: {"simplified": "楼梯在这边。您有行李，要不要坐电梯？", "traditional": "樓梯在這邊。您有行李，要不要坐電梯？", "translation": "The stairs are on this side. You have luggage. Would you like to take the lift?", "pinyin": "lóu tī zài zhè biān. nín yǒu xíng lǐ, yào bù yào zuò diàn tī?", "zhuyin": "ㄌㄡˊ ㄊㄧ ㄗㄞˋ ㄓㄜˋ ㄅㄧㄢ。 ㄋㄧㄣˊ ㄧㄡˇ ㄒㄧㄥˊ ㄌㄧˇ， ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄗㄨㄛˋ ㄉㄧㄢˋ ㄊㄧ？"},
      },
      {
        speaker: "Information desk attendant",
        line: {"simplified": "西边的电梯在超市里。", "traditional": "西邊的電梯在超市裡。", "translation": "The west lift is inside the supermarket.", "pinyin": "xī biān de diàn tī zài chāo shì lǐ.", "zhuyin": "ㄒㄧ ㄅㄧㄢ ˙ㄉㄜ ㄉㄧㄢˋ ㄊㄧ ㄗㄞˋ ㄔㄠ ㄕˋ ㄌㄧˇ。"},
        choices: [
          {"simplified": "好，我去超市门口找电梯。", "traditional": "好，我去超市門口找電梯。", "translation": "Okay, I’ll look for the lift at the supermarket entrance.", "pinyin": "hǎo, wǒ qù chāo shì mén kǒu zhǎo diàn tī.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄑㄩˋ ㄔㄠ ㄕˋ ㄇㄣˊ ㄎㄡˇ ㄓㄠˇ ㄉㄧㄢˋ ㄊㄧ。", "feedback": "超市里 means inside the supermarket. You’ll need to go through the entrance first."},
          {"simplified": "好，我先进超市，再坐电梯上二楼。", "traditional": "好，我先進超市，再坐電梯上二樓。", "translation": "Okay, I’ll go into the supermarket first, then take the lift to the second floor.", "pinyin": "hǎo, wǒ xiān jìn chāo shì, zài zuò diàn tī shàng èr lóu.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢ ㄐㄧㄣˋ ㄔㄠ ㄕˋ， ㄗㄞˋ ㄗㄨㄛˋ ㄉㄧㄢˋ ㄊㄧ ㄕㄤˋ ㄦˋ ㄌㄡˊ。", "feedback": "You confirm the entrance to use and the floor where you’ll get off."},
        ],
        answer: 1,
        repair: {"simplified": "电梯在超市里面，要先进超市。", "traditional": "電梯在超市裡面，要先進超市。", "translation": "The lift is inside the supermarket. You need to go in first.", "pinyin": "diàn tī zài chāo shì lǐ miàn, yào xiān jìn chāo shì.", "zhuyin": "ㄉㄧㄢˋ ㄊㄧ ㄗㄞˋ ㄔㄠ ㄕˋ ㄌㄧˇ ㄇㄧㄢˋ， ㄧㄠˋ ㄒㄧㄢ ㄐㄧㄣˋ ㄔㄠ ㄕˋ。"},
      },
    ],
    closing: {"simplified": "对，进超市以后，电梯就在右边。", "traditional": "對，進超市以後，電梯就在右邊。", "translation": "Right. Once you go into the supermarket, the lift is on your right.", "pinyin": "duì, jìn chāo shì yǐ hòu, diàn tī jiù zài yòu biān.", "zhuyin": "ㄉㄨㄟˋ， ㄐㄧㄣˋ ㄔㄠ ㄕˋ ㄧˇ ㄏㄡˋ， ㄉㄧㄢˋ ㄊㄧ ㄐㄧㄡˋ ㄗㄞˋ ㄧㄡˋ ㄅㄧㄢ。"},
    takeaway: "这边 and 那边 depend on where the speaker is standing. Repeating a landmark with 里 helps you check which door to go through.",
    transfer: {
      prompt: "On your next visit, only the east lift is working. The attendant points across the hall toward a café. Check whether the lift is inside the café.",
      sample: {"simplified": "请问，东边的电梯在咖啡店里吗？", "traditional": "請問，東邊的電梯在咖啡店裡嗎？", "translation": "Excuse me, is the east lift inside the café?", "pinyin": "qǐng wèn, dōng biān de diàn tī zài kā fēi diàn lǐ ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄉㄨㄥ ㄅㄧㄢ ˙ㄉㄜ ㄉㄧㄢˋ ㄊㄧ ㄗㄞˋ ㄎㄚ ㄈㄟ ㄉㄧㄢˋ ㄌㄧˇ ˙ㄇㄚ？"},
    },
  },
  "hsk-1-supplier-introduction": {
    brief: "You’re Xiao He from Jinhai Company. You’re calling a supplier to find someone who sells computers. Today you only need to speak to the right person.",
    role: "Buyer calling a supplier",
    objective: "Give your name and company, ask who sells computers, and ask to speak to that person.",
    reference: {"simplified": "金海公司，小何｜买电脑｜找谁？", "traditional": "金海公司，小何｜買電腦｜找誰？", "label": "Call note", "translation": "Jinhai Company, Xiao He | Buy computers | Ask who to speak to"},
    turns: [
      {
        speaker: "Staff member",
        line: {"simplified": "您好，请问您是哪位？", "traditional": "您好，請問您是哪位？", "translation": "Hello, who's calling, please?", "pinyin": "nín hǎo, qǐng wèn nín shì nǎ wèi?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄕˋ ㄋㄚˇ ㄨㄟˋ？"},
        choices: [
          {"simplified": "您好，我是金海公司的小何。", "traditional": "您好，我是金海公司的小何。", "translation": "Hello, I'm Xiao He from Jinhai Company.", "pinyin": "nín hǎo, wǒ shì jīn hǎi gōng sī de xiǎo hé.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄕˋ ㄐㄧㄣ ㄏㄞˇ ㄍㄨㄥ ㄙ ˙ㄉㄜ ㄒㄧㄠˇ ㄏㄜˊ。", "feedback": "The staff member has your name and company."},
          {"simplified": "您好，我是金海公司的小高。", "traditional": "您好，我是金海公司的小高。", "translation": "Hello, I'm Xiao Gao from Jinhai Company.", "pinyin": "nín hǎo, wǒ shì jīn hǎi gōng sī de xiǎo gāo.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄕˋ ㄐㄧㄣ ㄏㄞˇ ㄍㄨㄥ ㄙ ˙ㄉㄜ ㄒㄧㄠˇ ㄍㄠ。", "feedback": "Check the family name on your call note. You’re Xiao He."},
        ],
        answer: 0,
        repair: {"simplified": "请问您叫什么名字？", "traditional": "請問您叫什麼名字？", "translation": "May I ask what your name is?", "pinyin": "qǐng wèn nín jiào shén me míng zi?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ ㄋㄧㄣˊ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？"},
      },
      {
        speaker: "Staff member",
        line: {"simplified": "您好，小何。您想买什么？", "traditional": "您好，小何。您想買什麼？", "translation": "Hello, Xiao He. What would you like to buy?", "pinyin": "nín hǎo, xiǎo hé. nín xiǎng mǎi shén me?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄒㄧㄠˇ ㄏㄜˊ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄇㄞˇ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "我想买手机。请问，谁卖手机？", "traditional": "我想買手機。請問，誰賣手機？", "translation": "I'd like to buy phones. Who sells phones, please?", "pinyin": "wǒ xiǎng mǎi shǒu jī. qǐng wèn, shuí mài shǒu jī?", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄇㄞˇ ㄕㄡˇ ㄐㄧ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄕㄨㄟˊ ㄇㄞˋ ㄕㄡˇ ㄐㄧ？", "feedback": "Ask for the person who sells the item on your call note."},
          {"simplified": "我想买电脑。请问，谁卖电脑？", "traditional": "我想買電腦。請問，誰賣電腦？", "translation": "I'd like to buy computers. Who sells computers, please?", "pinyin": "wǒ xiǎng mǎi diàn nǎo. qǐng wèn, shuí mài diàn nǎo?", "zhuyin": "ㄨㄛˇ ㄒㄧㄤˇ ㄇㄞˇ ㄉㄧㄢˋ ㄋㄠˇ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄕㄨㄟˊ ㄇㄞˋ ㄉㄧㄢˋ ㄋㄠˇ？", "feedback": "谁卖电脑 asks the staff member to identify the right person."},
        ],
        answer: 1,
        repair: {"simplified": "您想买手机，还是想买电脑？", "traditional": "您想買手機，還是想買電腦？", "translation": "Would you like to buy phones or computers?", "pinyin": "nín xiǎng mǎi shǒu jī, hái shì xiǎng mǎi diàn nǎo?", "zhuyin": "ㄋㄧㄣˊ ㄒㄧㄤˇ ㄇㄞˇ ㄕㄡˇ ㄐㄧ， ㄏㄞˊ ㄕˋ ㄒㄧㄤˇ ㄇㄞˇ ㄉㄧㄢˋ ㄋㄠˇ？"},
      },
      {
        speaker: "Staff member",
        line: {"simplified": "小郑卖电脑，小吴卖手机。", "traditional": "小鄭賣電腦，小吳賣手機。", "translation": "Xiao Zheng sells computers, and Xiao Wu sells phones.", "pinyin": "xiǎo zhèng mài diàn nǎo, xiǎo wú mài shǒu jī.", "zhuyin": "ㄒㄧㄠˇ ㄓㄥˋ ㄇㄞˋ ㄉㄧㄢˋ ㄋㄠˇ， ㄒㄧㄠˇ ㄨˊ ㄇㄞˋ ㄕㄡˇ ㄐㄧ。"},
        choices: [
          {"simplified": "谢谢。我可以找小郑吗？", "traditional": "謝謝。我可以找小鄭嗎？", "translation": "Thanks. May I speak to Xiao Zheng?", "pinyin": "xiè xie. wǒ kě yǐ zhǎo xiǎo zhèng ma?", "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ。 ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄓㄠˇ ㄒㄧㄠˇ ㄓㄥˋ ˙ㄇㄚ？", "feedback": "You ask for the contact who sells computers."},
          {"simplified": "谢谢。我可以找小吴吗？", "traditional": "謝謝。我可以找小吳嗎？", "translation": "Thanks. May I speak to Xiao Wu?", "pinyin": "xiè xie. wǒ kě yǐ zhǎo xiǎo wú ma?", "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ。 ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄓㄠˇ ㄒㄧㄠˇ ㄨˊ ˙ㄇㄚ？", "feedback": "Xiao Wu sells phones. Ask for the person who sells computers."},
        ],
        answer: 0,
        repair: {"simplified": "您要找卖电脑的小郑吗？", "traditional": "您要找賣電腦的小鄭嗎？", "translation": "Are you asking for Xiao Zheng, who sells computers?", "pinyin": "nín yào zhǎo mài diàn nǎo de xiǎo zhèng ma?", "zhuyin": "ㄋㄧㄣˊ ㄧㄠˋ ㄓㄠˇ ㄇㄞˋ ㄉㄧㄢˋ ㄋㄠˇ ˙ㄉㄜ ㄒㄧㄠˇ ㄓㄥˋ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "可以，小郑在这儿。", "traditional": "可以，小鄭在這兒。", "translation": "Yes, Xiao Zheng is here.", "pinyin": "kě yǐ, xiǎo zhèng zài zhèr.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄒㄧㄠˇ ㄓㄥˋ ㄗㄞˋ ㄓㄜˋㄦ。"},
    takeaway: "Use 谁卖… to find the right contact and 我可以找…吗 to ask for them by name.",
    transfer: {
      prompt: "You're Xiao Liu from Dongshan Company and you want to buy phones. Introduce yourself and ask who sells phones.",
      sample: {"simplified": "您好，我是东山公司的小刘。我想买手机。请问，谁卖手机？", "traditional": "您好，我是東山公司的小劉。我想買手機。請問，誰賣手機？", "translation": "Hello, I'm Xiao Liu from Dongshan Company. I'd like to buy phones. Who sells phones, please?", "pinyin": "nín hǎo, wǒ shì dōng shān gōng sī de xiǎo liú. wǒ xiǎng mǎi shǒu jī. qǐng wèn, shuí mài shǒu jī?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄕˋ ㄉㄨㄥ ㄕㄢ ㄍㄨㄥ ㄙ ˙ㄉㄜ ㄒㄧㄠˇ ㄌㄧㄡˊ。 ㄨㄛˇ ㄒㄧㄤˇ ㄇㄞˇ ㄕㄡˇ ㄐㄧ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄕㄨㄟˊ ㄇㄞˋ ㄕㄡˇ ㄐㄧ？"},
    },
  },
  "hsk-1-airport-pickup": {
    brief: "Your airport driver calls. You are Xu Ning. You’ve just arrived at Terminal 2, and the ride is booked to the Xihu Hotel.",
    role: "Traveler meeting a driver",
    objective: "Tell the driver your name and terminal, then confirm the hotel.",
    reference: {"simplified": "许宁｜二号航站楼｜西湖酒店", "traditional": "許寧｜二號航站樓｜西湖酒店", "label": "Ride booking", "translation": "Xu Ning | Terminal 2 | Xihu Hotel"},
    turns: [
      {
        speaker: "Driver",
        line: {"simplified": "您好，您叫什么名字？", "traditional": "您好，您叫什麼名字？", "translation": "Hello, what’s your name?", "pinyin": "nín hǎo, nín jiào shén me míng zi?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？"},
        choices: [
          {"simplified": "您好，我叫许安。", "traditional": "您好，我叫許安。", "translation": "Hello, I’m Xu An.", "pinyin": "nín hǎo, wǒ jiào xǔ ān.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄐㄧㄠˋ ㄒㄩˇ ㄢ。", "feedback": "Your driver needs the name shown on your booking."},
          {"simplified": "您好，我叫许宁。", "traditional": "您好，我叫許寧。", "translation": "Hello, I’m Xu Ning.", "pinyin": "nín hǎo, wǒ jiào xǔ níng.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄐㄧㄠˋ ㄒㄩˇ ㄋㄧㄥˊ。", "feedback": "The driver can match your name to the booking."},
        ],
        answer: 1,
        repair: {"simplified": "请再说一下您的名字。", "traditional": "請再說一下您的名字。", "translation": "Please say your name again.", "pinyin": "qǐng zài shuō yí xià nín de míng zi.", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄒㄧㄚˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄇㄧㄥˊ ˙ㄗ。"},
      },
      {
        speaker: "Driver",
        line: {"simplified": "许宁，您好！您在哪个航站楼？", "traditional": "許寧，您好！您在哪個航站樓？", "translation": "Hello, Xu Ning! Which terminal are you at?", "pinyin": "xǔ níng, nín hǎo! nín zài nǎ ge háng zhàn lóu?", "zhuyin": "ㄒㄩˇ ㄋㄧㄥˊ， ㄋㄧㄣˊ ㄏㄠˇ！ ㄋㄧㄣˊ ㄗㄞˋ ㄋㄚˇ ˙ㄍㄜ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ？"},
        choices: [
          {"simplified": "我在二号航站楼。", "traditional": "我在二號航站樓。", "translation": "I’m at Terminal 2.", "pinyin": "wǒ zài èr hào háng zhàn lóu.", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄦˋ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。", "feedback": "This tells the driver exactly where you are."},
          {"simplified": "我在一号航站楼。", "traditional": "我在一號航站樓。", "translation": "I’m at Terminal 1.", "pinyin": "wǒ zài yī hào háng zhàn lóu.", "zhuyin": "ㄨㄛˇ ㄗㄞˋ ㄧ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。", "feedback": "Check the terminal number on the booking."},
        ],
        answer: 0,
        repair: {"simplified": "您在一号还是二号航站楼？", "traditional": "您在一號還是二號航站樓？", "translation": "Are you at Terminal 1 or Terminal 2?", "pinyin": "nín zài yī hào hái shì èr hào háng zhàn lóu?", "zhuyin": "ㄋㄧㄣˊ ㄗㄞˋ ㄧ ㄏㄠˋ ㄏㄞˊ ㄕˋ ㄦˋ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ？"},
      },
      {
        speaker: "Driver",
        line: {"simplified": "好，二号航站楼。您去西湖酒店，对吗？", "traditional": "好，二號航站樓。您去西湖酒店，對嗎？", "translation": "Okay, Terminal 2. You’re going to the Xihu Hotel, right?", "pinyin": "hǎo, èr hào háng zhàn lóu. nín qù xī hú jiǔ diàn, duì ma?", "zhuyin": "ㄏㄠˇ， ㄦˋ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。 ㄋㄧㄣˊ ㄑㄩˋ ㄒㄧ ㄏㄨˊ ㄐㄧㄡˇ ㄉㄧㄢˋ， ㄉㄨㄟˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我去东湖酒店。", "traditional": "我去東湖酒店。", "translation": "I’m going to the Donghu Hotel.", "pinyin": "wǒ qù dōng hú jiǔ diàn.", "zhuyin": "ㄨㄛˇ ㄑㄩˋ ㄉㄨㄥ ㄏㄨˊ ㄐㄧㄡˇ ㄉㄧㄢˋ。", "feedback": "Read the hotel name on the booking. 西湖 is Xihu."},
          {"simplified": "对，我去西湖酒店。", "traditional": "對，我去西湖酒店。", "translation": "Yes, I’m going to the Xihu Hotel.", "pinyin": "duì, wǒ qù xī hú jiǔ diàn.", "zhuyin": "ㄉㄨㄟˋ， ㄨㄛˇ ㄑㄩˋ ㄒㄧ ㄏㄨˊ ㄐㄧㄡˇ ㄉㄧㄢˋ。", "feedback": "Repeating the name confirms the correct drop-off."},
        ],
        answer: 1,
        repair: {"simplified": "请看一下，您去西湖酒店还是东湖酒店？", "traditional": "請看一下，您去西湖酒店還是東湖酒店？", "translation": "Please check. Are you going to the Xihu Hotel or the Donghu Hotel?", "pinyin": "qǐng kàn yí xià, nín qù xī hú jiǔ diàn hái shì dōng hú jiǔ diàn?", "zhuyin": "ㄑㄧㄥˇ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄋㄧㄣˊ ㄑㄩˋ ㄒㄧ ㄏㄨˊ ㄐㄧㄡˇ ㄉㄧㄢˋ ㄏㄞˊ ㄕˋ ㄉㄨㄥ ㄏㄨˊ ㄐㄧㄡˇ ㄉㄧㄢˋ？"},
      },
    ],
    closing: {"simplified": "好的，我去二号航站楼。", "traditional": "好的，我去二號航站樓。", "translation": "Okay, I’m heading to Terminal 2.", "pinyin": "hǎo de, wǒ qù èr hào háng zhàn lóu.", "zhuyin": "ㄏㄠˇ ˙ㄉㄜ， ㄨㄛˇ ㄑㄩˋ ㄦˋ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。"},
    takeaway: "Use 在 for your current location and 去 for your destination.",
    transfer: {
      prompt: "You’re Gao Yi at Terminal 3, going to the Nanshan Hotel. Give the driver all three details.",
      sample: {"simplified": "我叫高一。我在三号航站楼。我去南山酒店。", "traditional": "我叫高一。我在三號航站樓。我去南山酒店。", "translation": "I’m Gao Yi. I’m at Terminal 3. I’m going to the Nanshan Hotel.", "pinyin": "wǒ jiào gāo yī. wǒ zài sān hào háng zhàn lóu. wǒ qù nán shān jiǔ diàn.", "zhuyin": "ㄨㄛˇ ㄐㄧㄠˋ ㄍㄠ ㄧ。 ㄨㄛˇ ㄗㄞˋ ㄙㄢ ㄏㄠˋ ㄏㄤˊ ㄓㄢˋ ㄌㄡˊ。 ㄨㄛˇ ㄑㄩˋ ㄋㄢˊ ㄕㄢ ㄐㄧㄡˇ ㄉㄧㄢˋ。"},
    },
  },
} satisfies Record<string, LessonInteraction>;
