import type { LessonInteraction } from "../interactionTypes";

export const interactions3 = {
  "hsk-3-doctor": {
    brief: "You’re at a clinic for a 10:20 appointment with Dr. Chen. Your headache started after dinner last night and has stayed with you. You had a fever this morning, and it has since gone away.",
    role: "Patient at a clinic",
    objective: "Tell the intake nurse when your headache began, report when you had a fever, and confirm where to wait.",
    reference: {"simplified": "陈医生｜今天上午十点二十｜二楼，206室门口等", "traditional": "陳醫生｜今天上午十點二十｜二樓，206室門口等", "label": "Clinic appointment message", "translation": "Dr. Chen | 10:20 this morning | Wait outside Room 206 on the second floor"},
    turns: [
      {
        speaker: "Intake nurse",
        line: {"simplified": "您好，您哪儿不舒服？什么时候开始的？", "traditional": "您好，您哪兒不舒服？什麼時候開始的？", "translation": "Hello. What’s bothering you? When did it start?", "pinyin": "nín hǎo, nín nǎr bù shū fú? shén me shí hòu kāi shǐ de?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄋㄚˇㄦ ㄅㄨˋ ㄕㄨ ㄈㄨˊ？ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ ㄎㄞ ㄕˇ ˙ㄉㄜ？"},
        choices: [
          {"simplified": "昨天吃完晚饭以后，我的头就一直疼。", "traditional": "昨天吃完晚飯以後，我的頭就一直疼。", "translation": "My head has been hurting ever since dinner last night.", "pinyin": "zuó tiān chī wán wǎn fàn yǐ hòu, wǒ de tóu jiù yì zhí téng.", "zhuyin": "ㄗㄨㄛˊ ㄊㄧㄢ ㄔ ㄨㄢˊ ㄨㄢˇ ㄈㄢˋ ㄧˇ ㄏㄡˋ， ㄨㄛˇ ˙ㄉㄜ ㄊㄡˊ ㄐㄧㄡˋ ㄧˋ ㄓˊ ㄊㄥˊ。", "feedback": "This gives the start time and tells the nurse the headache is still there."},
          {"simplified": "我今天早上开始头疼。", "traditional": "我今天早上開始頭疼。", "translation": "My headache started this morning.", "pinyin": "wǒ jīn tiān zǎo shàng kāi shǐ tóu téng.", "zhuyin": "ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄗㄠˇ ㄕㄤˋ ㄎㄞ ㄕˇ ㄊㄡˊ ㄊㄥˊ。", "feedback": "Give the time the headache began. The morning is when you had a fever."},
        ],
        answer: 0,
        repair: {"simplified": "您想一下，昨晚吃完饭以后，头疼吗？", "traditional": "您想一下，昨晚吃完飯以後，頭疼嗎？", "translation": "Think back to last night. Did your head hurt after dinner?", "pinyin": "nín xiǎng yí xià, zuó wǎn chī wán fàn yǐ hòu, tóu téng ma?", "zhuyin": "ㄋㄧㄣˊ ㄒㄧㄤˇ ㄧˊ ㄒㄧㄚˋ， ㄗㄨㄛˊ ㄨㄢˇ ㄔ ㄨㄢˊ ㄈㄢˋ ㄧˇ ㄏㄡˋ， ㄊㄡˊ ㄊㄥˊ ˙ㄇㄚ？"},
      },
      {
        speaker: "Intake nurse",
        line: {"simplified": "除了头疼，您今天发烧了吗？现在还发烧吗？", "traditional": "除了頭疼，您今天發燒了嗎？現在還發燒嗎？", "translation": "Besides the headache, did you have a fever today? Do you still have one?", "pinyin": "chú le tóu téng, nín jīn tiān fā shāo le ma? xiàn zài hái fā shāo ma?", "zhuyin": "ㄔㄨˊ ˙ㄌㄜ ㄊㄡˊ ㄊㄥˊ， ㄋㄧㄣˊ ㄐㄧㄣ ㄊㄧㄢ ㄈㄚ ㄕㄠ ˙ㄌㄜ ˙ㄇㄚ？ ㄒㄧㄢˋ ㄗㄞˋ ㄏㄞˊ ㄈㄚ ㄕㄠ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "我今天没发烧。", "traditional": "我今天沒發燒。", "translation": "I haven’t had a fever today.", "pinyin": "wǒ jīn tiān méi fā shāo.", "zhuyin": "ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄇㄟˊ ㄈㄚ ㄕㄠ。", "feedback": "Mention the fever you had this morning and how you’re feeling now."},
          {"simplified": "今天早上发烧了，现在不烧了。", "traditional": "今天早上發燒了，現在不燒了。", "translation": "I had a fever this morning. It’s gone now.", "pinyin": "jīn tiān zǎo shàng fā shāo le, xiàn zài bù shāo le.", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄗㄠˇ ㄕㄤˋ ㄈㄚ ㄕㄠ ˙ㄌㄜ， ㄒㄧㄢˋ ㄗㄞˋ ㄅㄨˋ ㄕㄠ ˙ㄌㄜ。", "feedback": "This gives the nurse both the earlier symptom and your current status."},
        ],
        answer: 1,
        repair: {"simplified": "今天早上呢？那时候发烧了吗？", "traditional": "今天早上呢？那時候發燒了嗎？", "translation": "How about this morning? Did you have a fever then?", "pinyin": "jīn tiān zǎo shàng ne? nà shí hòu fā shāo le ma?", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄗㄠˇ ㄕㄤˋ ˙ㄋㄜ？ ㄋㄚˋ ㄕˊ ㄏㄡˋ ㄈㄚ ㄕㄠ ˙ㄌㄜ ˙ㄇㄚ？"},
      },
      {
        speaker: "Intake nurse",
        line: {"simplified": "我记下了。您的预约是上午十点二十。还有什么要问的吗？", "traditional": "我記下了。您的預約是上午十點二十。還有什麼要問的嗎？", "translation": "I’ve made a note. Your appointment is at 10:20 this morning. Do you have any other questions?", "pinyin": "wǒ jì xià le. nín de yù yuē shì shàng wǔ shí diǎn èr shí. hái yǒu shén me yào wèn de ma?", "zhuyin": "ㄨㄛˇ ㄐㄧˋ ㄒㄧㄚˋ ˙ㄌㄜ。 ㄋㄧㄣˊ ˙ㄉㄜ ㄩˋ ㄩㄝ ㄕˋ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄦˋ ㄕˊ。 ㄏㄞˊ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄧㄠˋ ㄨㄣˋ ˙ㄉㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "好，我在一楼这儿等。", "traditional": "好，我在一樓這兒等。", "translation": "Okay, I’ll wait here on the first floor.", "pinyin": "hǎo, wǒ zài yī lóu zhèr děng.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄗㄞˋ ㄧ ㄌㄡˊ ㄓㄜˋㄦ ㄉㄥˇ。", "feedback": "Use the appointment message to check the floor and room with the nurse."},
          {"simplified": "请问，我在二楼的206室门口等，对吗？", "traditional": "請問，我在二樓的206室門口等，對嗎？", "translation": "Just to check, I should wait outside Room 206 on the second floor, right?", "pinyin": "qǐng wèn, wǒ zài èr lóu de èr líng liù shì mén kǒu děng, duì ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ， ㄨㄛˇ ㄗㄞˋ ㄦˋ ㄌㄡˊ ˙ㄉㄜ ㄦˋ ㄌㄧㄥˊ ㄌㄧㄡˋ ㄕˋ ㄇㄣˊ ㄎㄡˇ ㄉㄥˇ， ㄉㄨㄟˋ ˙ㄇㄚ？", "audioText": "请问，我在二楼的二零六室门口等，对吗？", "feedback": "Repeating the room and floor lets the nurse confirm exactly where you should wait."},
        ],
        answer: 1,
        repair: {"simplified": "陈医生在楼上。您的短信上写的是几楼、哪个房间？", "traditional": "陳醫生在樓上。您的短信上寫的是幾樓、哪個房間？", "translation": "Dr. Chen is upstairs. Which floor and room does your text message show?", "pinyin": "chén yī shēng zài lóu shàng. nín de duǎn xìn shàng xiě de shì jǐ lóu, nǎ ge fáng jiān?", "zhuyin": "ㄔㄣˊ ㄧ ㄕㄥ ㄗㄞˋ ㄌㄡˊ ㄕㄤˋ。 ㄋㄧㄣˊ ˙ㄉㄜ ㄉㄨㄢˇ ㄒㄧㄣˋ ㄕㄤˋ ㄒㄧㄝˇ ˙ㄉㄜ ㄕˋ ㄐㄧˇ ㄌㄡˊ、 ㄋㄚˇ ˙ㄍㄜ ㄈㄤˊ ㄐㄧㄢ？"},
      },
    ],
    closing: {"simplified": "对，请在206室门口等。到您时，护士会叫您的名字。", "traditional": "對，請在206室門口等。到您時，護士會叫您的名字。", "translation": "Yes, please wait outside Room 206. A nurse will call your name when it’s your turn.", "pinyin": "duì, qǐng zài èr líng liù shì mén kǒu děng. dào nín shí, hù shì huì jiào nín de míng zi.", "zhuyin": "ㄉㄨㄟˋ， ㄑㄧㄥˇ ㄗㄞˋ ㄦˋ ㄌㄧㄥˊ ㄌㄧㄡˋ ㄕˋ ㄇㄣˊ ㄎㄡˇ ㄉㄥˇ。 ㄉㄠˋ ㄋㄧㄣˊ ㄕˊ， ㄏㄨˋ ㄕˋ ㄏㄨㄟˋ ㄐㄧㄠˋ ㄋㄧㄣˊ ˙ㄉㄜ ㄇㄧㄥˊ ˙ㄗ。", "audioText": "对，请在二零六室门口等。到您时，护士会叫您的名字。"},
    takeaway: "Use 一直疼 for pain that has continued. Use 现在不…了 to report that a symptom has gone away.",
    transfer: {
      prompt: "At another appointment, your stomach started hurting after breakfast and still hurts. You have had no fever today. Tell the nurse all three details.",
      sample: {"simplified": "今天吃完早饭以后，我的肚子就一直疼。我今天没发烧。", "traditional": "今天吃完早飯以後，我的肚子就一直疼。我今天沒發燒。", "translation": "My stomach has been hurting ever since breakfast today. I haven’t had a fever today.", "pinyin": "jīn tiān chī wán zǎo fàn yǐ hòu, wǒ de dǔ zi jiù yì zhí téng. wǒ jīn tiān méi fā shāo.", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄔ ㄨㄢˊ ㄗㄠˇ ㄈㄢˋ ㄧˇ ㄏㄡˋ， ㄨㄛˇ ˙ㄉㄜ ㄉㄨˇ ˙ㄗ ㄐㄧㄡˋ ㄧˋ ㄓˊ ㄊㄥˊ。 ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄇㄟˊ ㄈㄚ ㄕㄠ。"},
    },
  },
  "hsk-3-hobbies": {
    brief: "You and a friend have Sunday morning free. You’ve told your friend you’d like to bring your camera, and they’ve suggested taking photos or going for a bike ride. You have to leave by 10:30 and plan to arrive by bus.",
    role: "Friend planning a morning out",
    objective: "Choose an activity, compare two parks, and agree on a meeting time and gate that fit your morning.",
    reference: {"simplified": "河边公园：更安静，西门有公交车站。人民公园：更大，东门有地铁站。", "traditional": "河邊公園：更安靜，西門有公交車站。人民公園：更大，東門有地鐵站。", "label": "Friend’s park message", "translation": "Riverside Park: quieter, with a bus stop at the west gate. People’s Park: larger, with a metro station at the east gate."},
    turns: [
      {
        speaker: "Friend",
        line: {"simplified": "周日早上，你想骑自行车还是拍照？", "traditional": "週日早上，你想騎自行車還是拍照？", "translation": "Sunday morning, would you rather ride bikes or take photos?", "pinyin": "zhōu rì zǎo shàng, nǐ xiǎng qí zì xíng chē hái shì pāi zhào?", "zhuyin": "ㄓㄡ ㄖˋ ㄗㄠˇ ㄕㄤˋ， ㄋㄧˇ ㄒㄧㄤˇ ㄑㄧˊ ㄗˋ ㄒㄧㄥˊ ㄔㄜ ㄏㄞˊ ㄕˋ ㄆㄞ ㄓㄠˋ？"},
        choices: [
          {"simplified": "我更喜欢骑自行车。我们去骑车吧。", "traditional": "我更喜歡騎自行車。我們去騎車吧。", "translation": "I prefer biking. Let’s go for a ride.", "pinyin": "wǒ gèng xǐ huān qí zì xíng chē. wǒ men qù qí chē ba.", "zhuyin": "ㄨㄛˇ ㄍㄥˋ ㄒㄧˇ ㄏㄨㄢ ㄑㄧˊ ㄗˋ ㄒㄧㄥˊ ㄔㄜ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˋ ㄑㄧˊ ㄔㄜ ˙ㄅㄚ。", "feedback": "Suggest taking photos, the activity you want to do this morning."},
          {"simplified": "我更想去拍照。你想一起去吗？", "traditional": "我更想去拍照。你想一起去嗎？", "translation": "I’d rather go take photos. Do you want to come along?", "pinyin": "wǒ gèng xiǎng qù pāi zhào. nǐ xiǎng yì qǐ qù ma?", "zhuyin": "ㄨㄛˇ ㄍㄥˋ ㄒㄧㄤˇ ㄑㄩˋ ㄆㄞ ㄓㄠˋ。 ㄋㄧˇ ㄒㄧㄤˇ ㄧˋ ㄑㄧˇ ㄑㄩˋ ˙ㄇㄚ？", "feedback": "更想 makes your preference clear, and 一起 turns it into an invitation."},
        ],
        answer: 1,
        repair: {"simplified": "你刚才说想带相机。你更想骑车，还是更想拍照？", "traditional": "你剛才說想帶相機。你更想騎車，還是更想拍照？", "translation": "You said earlier you wanted to bring your camera. Would you rather ride bikes or take photos?", "pinyin": "nǐ gāng cái shuō xiǎng dài xiàng jī. nǐ gèng xiǎng qí chē, hái shì gèng xiǎng pāi zhào?", "zhuyin": "ㄋㄧˇ ㄍㄤ ㄘㄞˊ ㄕㄨㄛ ㄒㄧㄤˇ ㄉㄞˋ ㄒㄧㄤˋ ㄐㄧ。 ㄋㄧˇ ㄍㄥˋ ㄒㄧㄤˇ ㄑㄧˊ ㄔㄜ， ㄏㄞˊ ㄕˋ ㄍㄥˋ ㄒㄧㄤˇ ㄆㄞ ㄓㄠˋ？"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "好啊！你想去河边公园还是人民公园？我想找个安静的地方拍照。", "traditional": "好啊！你想去河邊公園還是人民公園？我想找個安靜的地方拍照。", "translation": "Sure! Riverside Park or People’s Park? I’d like somewhere quiet to take photos.", "pinyin": "hǎo a! nǐ xiǎng qù hé biān gōng yuán hái shì rén mín gōng yuán? wǒ xiǎng zhǎo gè ān jìng de dì fāng pāi zhào.", "zhuyin": "ㄏㄠˇ ˙ㄚ！ ㄋㄧˇ ㄒㄧㄤˇ ㄑㄩˋ ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ㄏㄞˊ ㄕˋ ㄖㄣˊ ㄇㄧㄣˊ ㄍㄨㄥ ㄩㄢˊ？ ㄨㄛˇ ㄒㄧㄤˇ ㄓㄠˇ ㄍㄜˋ ㄢ ㄐㄧㄥˋ ˙ㄉㄜ ㄉㄧˋ ㄈㄤ ㄆㄞ ㄓㄠˋ。"},
        choices: [
          {"simplified": "河边公园比人民公园安静。我们去河边公园吧。", "traditional": "河邊公園比人民公園安靜。我們去河邊公園吧。", "translation": "Riverside Park is quieter than People’s Park. Let’s go there.", "pinyin": "hé biān gōng yuán bǐ rén mín gōng yuán ān jìng. wǒ men qù hé biān gōng yuán ba.", "zhuyin": "ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ㄅㄧˇ ㄖㄣˊ ㄇㄧㄣˊ ㄍㄨㄥ ㄩㄢˊ ㄢ ㄐㄧㄥˋ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˋ ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ˙ㄅㄚ。", "feedback": "The comparison gives your friend a reason to agree to Riverside Park."},
          {"simplified": "人民公园比河边公园大。我们去人民公园吧。", "traditional": "人民公園比河邊公園大。我們去人民公園吧。", "translation": "People’s Park is bigger than Riverside Park. Let’s go there.", "pinyin": "rén mín gōng yuán bǐ hé biān gōng yuán dà. wǒ men qù rén mín gōng yuán ba.", "zhuyin": "ㄖㄣˊ ㄇㄧㄣˊ ㄍㄨㄥ ㄩㄢˊ ㄅㄧˇ ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ㄉㄚˋ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˋ ㄖㄣˊ ㄇㄧㄣˊ ㄍㄨㄥ ㄩㄢˊ ˙ㄅㄚ。", "feedback": "Your friend asked for somewhere quiet. Say which park is quieter when you make your suggestion."},
        ],
        answer: 0,
        repair: {"simplified": "大也不错。那两个公园哪个更安静？", "traditional": "大也不錯。那兩個公園哪個更安靜？", "translation": "Bigger sounds good too. Which of the two parks is quieter?", "pinyin": "dà yě bù cuò. nà liǎng gè gōng yuán nǎ ge gèng ān jìng?", "zhuyin": "ㄉㄚˋ ㄧㄝˇ ㄅㄨˋ ㄘㄨㄛˋ。 ㄋㄚˋ ㄌㄧㄤˇ ㄍㄜˋ ㄍㄨㄥ ㄩㄢˊ ㄋㄚˇ ˙ㄍㄜ ㄍㄥˋ ㄢ ㄐㄧㄥˋ？"},
      },
      {
        speaker: "Friend",
        line: {"simplified": "行，去河边公园。我们九点还是十点半见？在哪个门见？", "traditional": "行，去河邊公園。我們九點還是十點半見？在哪個門見？", "translation": "Okay, Riverside Park. Should we meet at nine or ten thirty? Which gate?", "pinyin": "xíng, qù hé biān gōng yuán. wǒ men jiǔ diǎn hái shì shí diǎn bàn jiàn? zài nǎ ge mén jiàn?", "zhuyin": "ㄒㄧㄥˊ， ㄑㄩˋ ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ。 ㄨㄛˇ ˙ㄇㄣ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄏㄞˊ ㄕˋ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ㄐㄧㄢˋ？ ㄗㄞˋ ㄋㄚˇ ˙ㄍㄜ ㄇㄣˊ ㄐㄧㄢˋ？"},
        choices: [
          {"simplified": "九点在西门见吧，那里有公交车站。", "traditional": "九點在西門見吧，那裡有公交車站。", "translation": "Let’s meet at the west gate at nine. There’s a bus stop there.", "pinyin": "jiǔ diǎn zài xī mén jiàn ba, nà lǐ yǒu gōng jiāo chē zhàn.", "zhuyin": "ㄐㄧㄡˇ ㄉㄧㄢˇ ㄗㄞˋ ㄒㄧ ㄇㄣˊ ㄐㄧㄢˋ ˙ㄅㄚ， ㄋㄚˋ ㄌㄧˇ ㄧㄡˇ ㄍㄨㄥ ㄐㄧㄠ ㄔㄜ ㄓㄢˋ。", "feedback": "Nine leaves you time to take photos, and the west gate is where your bus stops."},
          {"simplified": "十点半在西门见吧，那里有公交车站。", "traditional": "十點半在西門見吧，那裡有公交車站。", "translation": "Let’s meet at the west gate at ten thirty. There’s a bus stop there.", "pinyin": "shí diǎn bàn zài xī mén jiàn ba, nà lǐ yǒu gōng jiāo chē zhàn.", "zhuyin": "ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ㄗㄞˋ ㄒㄧ ㄇㄣˊ ㄐㄧㄢˋ ˙ㄅㄚ， ㄋㄚˋ ㄌㄧˇ ㄧㄡˇ ㄍㄨㄥ ㄐㄧㄠ ㄔㄜ ㄓㄢˋ。", "feedback": "The west gate suits your bus trip. Pick the time that gives you a chance to take photos before you leave."},
        ],
        answer: 0,
        repair: {"simplified": "你十点半就要走了吧？我们几点见比较好？", "traditional": "你十點半就要走了吧？我們幾點見比較好？", "translation": "You have to leave at ten thirty, right? What time would work better?", "pinyin": "nǐ shí diǎn bàn jiù yào zǒu le ba? wǒ men jǐ diǎn jiàn bǐ jiào hǎo?", "zhuyin": "ㄋㄧˇ ㄕˊ ㄉㄧㄢˇ ㄅㄢˋ ㄐㄧㄡˋ ㄧㄠˋ ㄗㄡˇ ˙ㄌㄜ ˙ㄅㄚ？ ㄨㄛˇ ˙ㄇㄣ ㄐㄧˇ ㄉㄧㄢˇ ㄐㄧㄢˋ ㄅㄧˇ ㄐㄧㄠˋ ㄏㄠˇ？"},
      },
    ],
    closing: {"simplified": "好，周日早上九点，河边公园西门见！", "traditional": "好，週日早上九點，河邊公園西門見！", "translation": "Great. See you at the west gate of Riverside Park at nine on Sunday morning!", "pinyin": "hǎo, zhōu rì zǎo shàng jiǔ diǎn, hé biān gōng yuán xī mén jiàn!", "zhuyin": "ㄏㄠˇ， ㄓㄡ ㄖˋ ㄗㄠˇ ㄕㄤˋ ㄐㄧㄡˇ ㄉㄧㄢˇ， ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ㄒㄧ ㄇㄣˊ ㄐㄧㄢˋ！"},
    takeaway: "Use A 比 B 安静 to give a reason for your choice. Use 在…见 to name the exact meeting spot.",
    transfer: {
      prompt: "You’re free at 3 p.m. Your friend wants a bigger park for a bike ride, and People’s Park is bigger and has a metro stop at the east gate. Suggest it and say where and when to meet.",
      sample: {"simplified": "人民公园比河边公园大。我们去那里骑自行车吧，下午三点在东门见。", "traditional": "人民公園比河邊公園大。我們去那裡騎自行車吧，下午三點在東門見。", "translation": "People’s Park is bigger than Riverside Park. Let’s ride bikes there and meet at the east gate at three this afternoon.", "pinyin": "rén mín gōng yuán bǐ hé biān gōng yuán dà. wǒ men qù nà lǐ qí zì xíng chē ba, xià wǔ sān diǎn zài dōng mén jiàn.", "zhuyin": "ㄖㄣˊ ㄇㄧㄣˊ ㄍㄨㄥ ㄩㄢˊ ㄅㄧˇ ㄏㄜˊ ㄅㄧㄢ ㄍㄨㄥ ㄩㄢˊ ㄉㄚˋ。 ㄨㄛˇ ˙ㄇㄣ ㄑㄩˋ ㄋㄚˋ ㄌㄧˇ ㄑㄧˊ ㄗˋ ㄒㄧㄥˊ ㄔㄜ ˙ㄅㄚ， ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄗㄞˋ ㄉㄨㄥ ㄇㄣˊ ㄐㄧㄢˋ。"},
    },
  },
  "hsk-3-travel": {
    brief: "It’s 9 p.m. and the air conditioner in your hotel room won’t turn on. You have an early train and want to be settled by 10. You can wait for someone to check it or ask for a different room if it can’t be fixed in time.",
    role: "Hotel guest calling the front desk",
    objective: "Report the problem and your room number, request a fallback by 10 p.m., and arrange where to collect a new key card if needed.",
    reference: {"simplified": "青山宾馆｜房间：608｜前台：一楼｜房间电话拨 0 到前台", "traditional": "青山賓館｜房間：608｜前臺：一樓｜房間電話撥 0 到前臺", "label": "Hotel check-in slip", "translation": "Qingshan Hotel | Room 608 | Front desk on the first floor | Dial 0 from your room phone to reach the desk"},
    turns: [
      {
        speaker: "Front desk clerk",
        line: {"simplified": "您好，这里是前台。您住几号房？有什么事？", "traditional": "您好，這裡是前臺。您住幾號房？有什麼事？", "translation": "Hello, front desk. What room are you in? How can I help?", "pinyin": "nín hǎo, zhè lǐ shì qián tái. nín zhù jǐ hào fáng? yǒu shén me shì?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄓㄜˋ ㄌㄧˇ ㄕˋ ㄑㄧㄢˊ ㄊㄞˊ。 ㄋㄧㄣˊ ㄓㄨˋ ㄐㄧˇ ㄏㄠˋ ㄈㄤˊ？ ㄧㄡˇ ㄕㄣˊ ˙ㄇㄜ ㄕˋ？"},
        choices: [
          {"simplified": "我住608。房间里很热。", "traditional": "我住608。房間裡很熱。", "translation": "I’m in 608. It’s hot in the room.", "pinyin": "wǒ zhù liù líng bā. fáng jiān lǐ hěn rè.", "zhuyin": "ㄨㄛˇ ㄓㄨˋ ㄌㄧㄡˋ ㄌㄧㄥˊ ㄅㄚ。 ㄈㄤˊ ㄐㄧㄢ ㄌㄧˇ ㄏㄣˇ ㄖㄜˋ。", "audioText": "我住六零八。房间里很热。", "feedback": "Tell the clerk what happens when you try to use the air conditioner so they can send the right help."},
          {"simplified": "我住608。房间的空调打不开。", "traditional": "我住608。房間的空調打不開。", "translation": "I’m in 608. The air conditioner in my room won’t turn on.", "pinyin": "wǒ zhù liù líng bā. fáng jiān de kōng tiáo dǎ bù kāi.", "zhuyin": "ㄨㄛˇ ㄓㄨˋ ㄌㄧㄡˋ ㄌㄧㄥˊ ㄅㄚ。 ㄈㄤˊ ㄐㄧㄢ ˙ㄉㄜ ㄎㄨㄥ ㄊㄧㄠˊ ㄉㄚˇ ㄅㄨˋ ㄎㄞ。", "audioText": "我住六零八。房间的空调打不开。", "feedback": "This gives the clerk the room number and the exact problem."},
        ],
        answer: 1,
        repair: {"simplified": "空调能打开吗，还是打开了也不凉？", "traditional": "空調能打開嗎，還是打開了也不涼？", "translation": "Can you turn the air conditioner on, or does it turn on and still feel warm?", "pinyin": "kōng tiáo néng dǎ kāi ma, hái shì dǎ kāi le yě bù liáng?", "zhuyin": "ㄎㄨㄥ ㄊㄧㄠˊ ㄋㄥˊ ㄉㄚˇ ㄎㄞ ˙ㄇㄚ， ㄏㄞˊ ㄕˋ ㄉㄚˇ ㄎㄞ ˙ㄌㄜ ㄧㄝˇ ㄅㄨˋ ㄌㄧㄤˊ？"},
      },
      {
        speaker: "Front desk clerk",
        line: {"simplified": "我现在请人去检查，大概二十分钟后到。可以吗？", "traditional": "我現在請人去檢查，大概二十分鐘後到。可以嗎？", "translation": "I’ll send someone to check it now. They’ll be there in about twenty minutes. Is that okay?", "pinyin": "wǒ xiàn zài qǐng rén qù jiǎn chá, dà gài èr shí fēn zhōng hòu dào. kě yǐ ma?", "zhuyin": "ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄑㄧㄥˇ ㄖㄣˊ ㄑㄩˋ ㄐㄧㄢˇ ㄔㄚˊ， ㄉㄚˋ ㄍㄞˋ ㄦˋ ㄕˊ ㄈㄣ ㄓㄨㄥ ㄏㄡˋ ㄉㄠˋ。 ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "可以。如果今晚修不好，我明天再来问。", "traditional": "可以。如果今晚修不好，我明天再來問。", "translation": "Okay. If it can’t be fixed tonight, I’ll ask again tomorrow.", "pinyin": "kě yǐ. rú guǒ jīn wǎn xiū bù hǎo, wǒ míng tiān zài lái wèn.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄖㄨˊ ㄍㄨㄛˇ ㄐㄧㄣ ㄨㄢˇ ㄒㄧㄡ ㄅㄨˋ ㄏㄠˇ， ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄗㄞˋ ㄌㄞˊ ㄨㄣˋ。", "feedback": "Give the desk your 10 p.m. deadline so they can help you get settled tonight."},
          {"simplified": "可以。如果十点前修不好，就请帮我换个房间。", "traditional": "可以。如果十點前修不好，就請幫我換個房間。", "translation": "Okay. If it can’t be fixed by ten, please help me switch rooms.", "pinyin": "kě yǐ. rú guǒ shí diǎn qián xiū bù hǎo, jiù qǐng bāng wǒ huàn gè fáng jiān.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄖㄨˊ ㄍㄨㄛˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄒㄧㄡ ㄅㄨˋ ㄏㄠˇ， ㄐㄧㄡˋ ㄑㄧㄥˇ ㄅㄤ ㄨㄛˇ ㄏㄨㄢˋ ㄍㄜˋ ㄈㄤˊ ㄐㄧㄢ。", "feedback": "This gives the desk a clear time to switch to the backup plan."},
        ],
        answer: 1,
        repair: {"simplified": "我可以先给您留一个房间。如果空调修不好，您想几点前换好房间？", "traditional": "我可以先給您留一個房間。如果空調修不好，您想幾點前換好房間？", "translation": "I can hold a room for you. If we can’t fix the air conditioner, what time do you want to be settled in the new room?", "pinyin": "wǒ kě yǐ xiān gěi nín liú yí ge fáng jiān. rú guǒ kōng tiáo xiū bù hǎo, nín xiǎng jǐ diǎn qián huàn hǎo fáng jiān?", "zhuyin": "ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄍㄟˇ ㄋㄧㄣˊ ㄌㄧㄡˊ ㄧˊ ˙ㄍㄜ ㄈㄤˊ ㄐㄧㄢ。 ㄖㄨˊ ㄍㄨㄛˇ ㄎㄨㄥ ㄊㄧㄠˊ ㄒㄧㄡ ㄅㄨˋ ㄏㄠˇ， ㄋㄧㄣˊ ㄒㄧㄤˇ ㄐㄧˇ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄏㄨㄢˋ ㄏㄠˇ ㄈㄤˊ ㄐㄧㄢ？"},
      },
      {
        speaker: "Front desk clerk",
        line: {"simplified": "好，我先给您留着512。如果要换房，您方便下来拿房卡吗？", "traditional": "好，我先給您留著512。如果要換房，您方便下來拿房卡嗎？", "translation": "Okay, I’ll hold 512 for you. If you need to switch rooms, can you come down to get the key card?", "pinyin": "hǎo, wǒ xiān gěi nín liú zhe wǔ yī èr. rú guǒ yào huàn fáng, nín fāng biàn xià lái ná fáng kǎ ma?", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢ ㄍㄟˇ ㄋㄧㄣˊ ㄌㄧㄡˊ ˙ㄓㄜ ㄨˇ ㄧ ㄦˋ。 ㄖㄨˊ ㄍㄨㄛˇ ㄧㄠˋ ㄏㄨㄢˋ ㄈㄤˊ， ㄋㄧㄣˊ ㄈㄤ ㄅㄧㄢˋ ㄒㄧㄚˋ ㄌㄞˊ ㄋㄚˊ ㄈㄤˊ ㄎㄚˇ ˙ㄇㄚ？", "audioText": "好，我先给您留着五一二。如果要换房，您方便下来拿房卡吗？"},
        choices: [
          {"simplified": "可以。如果要换房，我就到一楼前台拿512的房卡。", "traditional": "可以。如果要換房，我就到一樓前臺拿512的房卡。", "translation": "Yes. If I need to switch, I’ll get the key card for 512 at the front desk on the first floor.", "pinyin": "kě yǐ. rú guǒ yào huàn fáng, wǒ jiù dào yī lóu qián tái ná wǔ yī èr de fáng kǎ.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄖㄨˊ ㄍㄨㄛˇ ㄧㄠˋ ㄏㄨㄢˋ ㄈㄤˊ， ㄨㄛˇ ㄐㄧㄡˋ ㄉㄠˋ ㄧ ㄌㄡˊ ㄑㄧㄢˊ ㄊㄞˊ ㄋㄚˊ ㄨˇ ㄧ ㄦˋ ˙ㄉㄜ ㄈㄤˊ ㄎㄚˇ。", "audioText": "可以。如果要换房，我就到一楼前台拿五一二的房卡。", "feedback": "You confirm the pickup location and the new room number."},
          {"simplified": "可以。如果要换房，我就直接去512。", "traditional": "可以。如果要換房，我就直接去512。", "translation": "Yes. If I need to switch, I’ll go straight to 512.", "pinyin": "kě yǐ. rú guǒ yào huàn fáng, wǒ jiù zhí jiē qù wǔ yī èr.", "zhuyin": "ㄎㄜˇ ㄧˇ。 ㄖㄨˊ ㄍㄨㄛˇ ㄧㄠˋ ㄏㄨㄢˋ ㄈㄤˊ， ㄨㄛˇ ㄐㄧㄡˋ ㄓˊ ㄐㄧㄝ ㄑㄩˋ ㄨˇ ㄧ ㄦˋ。", "audioText": "可以。如果要换房，我就直接去五一二。", "feedback": "Arrange to collect the key card at the desk before going to the new room."},
        ],
        answer: 0,
        repair: {"simplified": "512的房卡在我这儿。您能先到一楼前台来拿吗？", "traditional": "512的房卡在我這兒。您能先到一樓前臺來拿嗎？", "translation": "I have the key card for 512 here. Can you come to the front desk on the first floor to pick it up first?", "pinyin": "wǔ yī èr de fáng kǎ zài wǒ zhèr. nín néng xiān dào yī lóu qián tái lái ná ma?", "zhuyin": "ㄨˇ ㄧ ㄦˋ ˙ㄉㄜ ㄈㄤˊ ㄎㄚˇ ㄗㄞˋ ㄨㄛˇ ㄓㄜˋㄦ。 ㄋㄧㄣˊ ㄋㄥˊ ㄒㄧㄢ ㄉㄠˋ ㄧ ㄌㄡˊ ㄑㄧㄢˊ ㄊㄞˊ ㄌㄞˊ ㄋㄚˊ ˙ㄇㄚ？", "audioText": "五一二的房卡在我这儿。您能先到一楼前台来拿吗？"},
      },
    ],
    closing: {"simplified": "好的，我先请人上608。到十点还没修好，我给您打电话。", "traditional": "好的，我先請人上608。到十點還沒修好，我給您打電話。", "translation": "Okay, I’ll send someone up to 608 first. If it’s still out of order at ten, I’ll call you.", "pinyin": "hǎo de, wǒ xiān qǐng rén shàng liù líng bā. dào shí diǎn hái méi xiū hǎo, wǒ gěi nín dǎ diàn huà.", "zhuyin": "ㄏㄠˇ ˙ㄉㄜ， ㄨㄛˇ ㄒㄧㄢ ㄑㄧㄥˇ ㄖㄣˊ ㄕㄤˋ ㄌㄧㄡˋ ㄌㄧㄥˊ ㄅㄚ。 ㄉㄠˋ ㄕˊ ㄉㄧㄢˇ ㄏㄞˊ ㄇㄟˊ ㄒㄧㄡ ㄏㄠˇ， ㄨㄛˇ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "audioText": "好的，我先请人上六零八。到十点还没修好，我给您打电话。"},
    takeaway: "Put the deadline inside the 如果 clause. 十点前修不好 tells the clerk when to act on 就请帮我换个房间.",
    transfer: {
      prompt: "You’re in room 417 and can hear loud noise from the hallway. Ask for a quieter room if the hallway is still noisy after 11 p.m.",
      sample: {"simplified": "我住417。门外很吵。如果晚上十一点以后还是很吵，就请帮我换一个安静一点儿的房间。", "traditional": "我住417。門外很吵。如果晚上十一點以後還是很吵，就請幫我換一個安靜一點兒的房間。", "translation": "I’m in 417. It’s very noisy outside my door. If it’s still noisy after eleven tonight, please help me switch to a quieter room.", "pinyin": "wǒ zhù sì yī qī. mén wài hěn chǎo. rú guǒ wǎn shàng shí yì diǎn yǐ hòu hái shì hěn chǎo, jiù qǐng bāng wǒ huàn yí ge ān jìng yì diǎnr de fáng jiān.", "zhuyin": "ㄨㄛˇ ㄓㄨˋ ㄙˋ ㄧ ㄑㄧ。 ㄇㄣˊ ㄨㄞˋ ㄏㄣˇ ㄔㄠˇ。 ㄖㄨˊ ㄍㄨㄛˇ ㄨㄢˇ ㄕㄤˋ ㄕˊ ㄧˋ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄏㄞˊ ㄕˋ ㄏㄣˇ ㄔㄠˇ， ㄐㄧㄡˋ ㄑㄧㄥˇ ㄅㄤ ㄨㄛˇ ㄏㄨㄢˋ ㄧˊ ˙ㄍㄜ ㄢ ㄐㄧㄥˋ ㄧˋ ㄉㄧㄢˇㄦ ˙ㄉㄜ ㄈㄤˊ ㄐㄧㄢ。", "audioText": "我住四一七。门外很吵。如果晚上十一点以后还是很吵，就请帮我换一个安静一点儿的房间。"},
    },
  },
  "hsk-3-quotes": {
    brief: "You’re buying notebooks for a Friday training session and calling an office supplier. Your manager needs the price in writing before 11 a.m. tomorrow, including delivery. Wait for your manager’s approval before ordering.",
    role: "Office buyer checking prices",
    objective: "Ask for an estimate for the requested notebooks, check the delivery cost and deadline, and get the price by email before approval.",
    reference: {"simplified": "蓝色笔记本：六十本｜星期四下午三点前送到｜明天上午十一点前给李经理看价格", "traditional": "藍色筆記本：六十本｜星期四下午三點前送到｜明天上午十一點前給李經理看價格", "label": "Office purchase request", "translation": "Blue notebooks: 60 | Delivery by 3 p.m. Thursday | Show Manager Li the price by 11 a.m. tomorrow"},
    turns: [
      {
        speaker: "Supplier",
        line: {"simplified": "您好，蓝色和黑色的笔记本都有。您要哪种？要多少本？", "traditional": "您好，藍色和黑色的筆記本都有。您要哪種？要多少本？", "translation": "Hello, we have both blue and black notebooks. Which kind and how many do you need?", "pinyin": "nín hǎo, lán sè hé hēi sè de bǐ jì běn dōu yǒu. nín yào nǎ zhǒng? yào duō shǎo běn?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄌㄢˊ ㄙㄜˋ ㄏㄜˊ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄅㄧˇ ㄐㄧˋ ㄅㄣˇ ㄉㄡ ㄧㄡˇ。 ㄋㄧㄣˊ ㄧㄠˋ ㄋㄚˇ ㄓㄨㄥˇ？ ㄧㄠˋ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ？"},
        choices: [
          {"simplified": "我需要六十本蓝色的，一共大概多少钱？", "traditional": "我需要六十本藍色的，一共大概多少錢？", "translation": "I need sixty blue ones. About how much would that cost in total?", "pinyin": "wǒ xū yào liù shí běn lán sè de, yī gòng dà gài duō shao qián?", "zhuyin": "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄌㄧㄡˋ ㄕˊ ㄅㄣˇ ㄌㄢˊ ㄙㄜˋ ˙ㄉㄜ， ㄧ ㄍㄨㄥˋ ㄉㄚˋ ㄍㄞˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？", "feedback": "The supplier has the requested color and can give you a total for the exact quantity."},
          {"simplified": "我需要五十本蓝色的，一共大概多少钱？", "traditional": "我需要五十本藍色的，一共大概多少錢？", "translation": "I need fifty blue ones. About how much would that cost in total?", "pinyin": "wǒ xū yào wǔ shí běn lán sè de, yī gòng dà gài duō shao qián?", "zhuyin": "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄨˇ ㄕˊ ㄅㄣˇ ㄌㄢˊ ㄙㄜˋ ˙ㄉㄜ， ㄧ ㄍㄨㄥˋ ㄉㄚˋ ㄍㄞˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？", "feedback": "Check the quantity on the purchase request so the price covers the whole group."},
        ],
        answer: 0,
        repair: {"simplified": "五十本吗？您再看一下，蓝色的需要多少本？", "traditional": "五十本嗎？您再看一下，藍色的需要多少本？", "translation": "Fifty? Could you check again how many blue ones you need?", "pinyin": "wǔ shí běn ma? nín zài kàn yí xià, lán sè de xū yào duō shǎo běn?", "zhuyin": "ㄨˇ ㄕˊ ㄅㄣˇ ˙ㄇㄚ？ ㄋㄧㄣˊ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄌㄢˊ ㄙㄜˋ ˙ㄉㄜ ㄒㄩ ㄧㄠˋ ㄉㄨㄛ ㄕㄠˇ ㄅㄣˇ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "六十本大概三百元。我们也可以送到您公司。", "traditional": "六十本大概三百元。我們也可以送到您公司。", "translation": "Sixty will be about three hundred yuan. We can deliver them to your office too.", "pinyin": "liù shí běn dà gài sān bǎi yuán. wǒ men yě kě yǐ sòng dào nín gōng sī.", "zhuyin": "ㄌㄧㄡˋ ㄕˊ ㄅㄣˇ ㄉㄚˋ ㄍㄞˋ ㄙㄢ ㄅㄞˇ ㄩㄢˊ。 ㄨㄛˇ ˙ㄇㄣ ㄧㄝˇ ㄎㄜˇ ㄧˇ ㄙㄨㄥˋ ㄉㄠˋ ㄋㄧㄣˊ ㄍㄨㄥ ㄙ。"},
        choices: [
          {"simplified": "请问送货要另外付钱吗？星期四下午三点前能送到吗？", "traditional": "請問送貨要另外付錢嗎？星期四下午三點前能送到嗎？", "translation": "Is there a separate delivery charge? Can you deliver by three on Thursday afternoon?", "pinyin": "qǐng wèn sòng huò yào lìng wài fù qián ma? xīng qī sì xià wǔ sān diǎn qián néng sòng dào ma?", "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄧㄠˋ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ ㄑㄧㄢˊ ˙ㄇㄚ？ ㄒㄧㄥ ㄑㄧ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄇㄚ？", "feedback": "This checks both whether the estimate covers delivery and whether the supplier can meet your deadline."},
          {"simplified": "我们星期四下午三点以后可以收到。请问送货要另外付钱吗？", "traditional": "我們星期四下午三點以後可以收到。請問送貨要另外付錢嗎？", "translation": "We can receive them after three on Thursday afternoon. Is there a separate delivery charge?", "pinyin": "wǒ men xīng qī sì xià wǔ sān diǎn yǐ hòu kě yǐ shōu dào. qǐng wèn sòng huò yào lìng wài fù qián ma?", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄥ ㄑㄧ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄎㄜˇ ㄧˇ ㄕㄡ ㄉㄠˋ。 ㄑㄧㄥˇ ㄨㄣˋ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄧㄠˋ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ ㄑㄧㄢˊ ˙ㄇㄚ？", "feedback": "You asked about the fee. Use 三点前 for the delivery deadline on the request."},
        ],
        answer: 0,
        repair: {"simplified": "送货另外二十元。时间我再确认一下，是三点以前送到，还是三点以后送到？", "traditional": "送貨另外二十元。時間我再確認一下，是三點以前送到，還是三點以後送到？", "translation": "Delivery is twenty yuan extra. Let me confirm the time. Should we deliver before three or after three?", "pinyin": "sòng huò lìng wài èr shí yuán. shí jiān wǒ zài què rèn yí xià, shì sān diǎn yǐ qián sòng dào, hái shì sān diǎn yǐ hòu sòng dào?", "zhuyin": "ㄙㄨㄥˋ ㄏㄨㄛˋ ㄌㄧㄥˋ ㄨㄞˋ ㄦˋ ㄕˊ ㄩㄢˊ。 ㄕˊ ㄐㄧㄢ ㄨㄛˇ ㄗㄞˋ ㄑㄩㄝˋ ㄖㄣˋ ㄧˊ ㄒㄧㄚˋ， ㄕˋ ㄙㄢ ㄉㄧㄢˇ ㄧˇ ㄑㄧㄢˊ ㄙㄨㄥˋ ㄉㄠˋ， ㄏㄞˊ ㄕˋ ㄙㄢ ㄉㄧㄢˇ ㄧˇ ㄏㄡˋ ㄙㄨㄥˋ ㄉㄠˋ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "送货另外二十元，星期四下午三点前可以送到。您现在要订吗？", "traditional": "送貨另外二十元，星期四下午三點前可以送到。您現在要訂嗎？", "translation": "Delivery is twenty yuan extra, and we can get it there by three on Thursday afternoon. Would you like to order now?", "pinyin": "sòng huò lìng wài èr shí yuán, xīng qī sì xià wǔ sān diǎn qián kě yǐ sòng dào. nín xiàn zài yào dìng ma?", "zhuyin": "ㄙㄨㄥˋ ㄏㄨㄛˋ ㄌㄧㄥˋ ㄨㄞˋ ㄦˋ ㄕˊ ㄩㄢˊ， ㄒㄧㄥ ㄑㄧ ㄙˋ ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄎㄜˇ ㄧˇ ㄙㄨㄥˋ ㄉㄠˋ。 ㄋㄧㄣˊ ㄒㄧㄢˋ ㄗㄞˋ ㄧㄠˋ ㄉㄧㄥˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "好，我现在就订六十本。明天上午把价格发邮件给我。", "traditional": "好，我現在就訂六十本。明天上午把價格發郵件給我。", "translation": "Okay, I’ll order sixty now. Email me the price tomorrow morning.", "pinyin": "hǎo, wǒ xiàn zài jiù dìng liù shí běn. míng tiān shàng wǔ bǎ jià gé fā yóu jiàn gěi wǒ.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄐㄧㄡˋ ㄉㄧㄥˋ ㄌㄧㄡˋ ㄕˊ ㄅㄣˇ。 ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄅㄚˇ ㄐㄧㄚˋ ㄍㄜˊ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄍㄟˇ ㄨㄛˇ。", "feedback": "Get the written price and delivery fee before committing the office to an order."},
          {"simplified": "请在明天上午十点前把价格和送货费发邮件给我。我先给李经理看，再回复您。", "traditional": "請在明天上午十點前把價格和送貨費發郵件給我。我先給李經理看，再回復您。", "translation": "Please email me the price and delivery fee by ten tomorrow morning. I’ll show Manager Li and then get back to you.", "pinyin": "qǐng zài míng tiān shàng wǔ shí diǎn qián bǎ jià gé hé sòng huò fèi fā yóu jiàn gěi wǒ. wǒ xiān gěi lǐ jīng lǐ kàn, zài huí fù nín.", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄅㄚˇ ㄐㄧㄚˋ ㄍㄜˊ ㄏㄜˊ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄈㄟˋ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄍㄟˇ ㄨㄛˇ。 ㄨㄛˇ ㄒㄧㄢ ㄍㄟˇ ㄌㄧˇ ㄐㄧㄥ ㄌㄧˇ ㄎㄢˋ， ㄗㄞˋ ㄏㄨㄟˊ ㄈㄨˋ ㄋㄧㄣˊ。", "feedback": "Asking for the email by ten gives you time to get it in front of Manager Li by eleven."},
        ],
        answer: 1,
        repair: {"simplified": "您这边可以现在下单吗？如果要先给经理看，我可以先发邮件。", "traditional": "您這邊可以現在下單嗎？如果要先給經理看，我可以先發郵件。", "translation": "Can you place the order now? If your manager needs to see it first, I can send an email first.", "pinyin": "nín zhè biān kě yǐ xiàn zài xià dān ma? rú guǒ yào xiān gěi jīng lǐ kàn, wǒ kě yǐ xiān fā yóu jiàn.", "zhuyin": "ㄋㄧㄣˊ ㄓㄜˋ ㄅㄧㄢ ㄎㄜˇ ㄧˇ ㄒㄧㄢˋ ㄗㄞˋ ㄒㄧㄚˋ ㄉㄢ ˙ㄇㄚ？ ㄖㄨˊ ㄍㄨㄛˇ ㄧㄠˋ ㄒㄧㄢ ㄍㄟˇ ㄐㄧㄥ ㄌㄧˇ ㄎㄢˋ， ㄨㄛˇ ㄎㄜˇ ㄧˇ ㄒㄧㄢ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ。"},
      },
    ],
    closing: {"simplified": "好，我明天上午十点前把价格和送货费发给您，等您回复。", "traditional": "好，我明天上午十點前把價格和送貨費發給您，等您回覆。", "translation": "Okay, I’ll email you the price and delivery fee by ten tomorrow morning and wait for your reply.", "pinyin": "hǎo, wǒ míng tiān shàng wǔ shí diǎn qián bǎ jià gé hé sòng huò fèi fā gěi nín, děng nín huí fù.", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄕˊ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄅㄚˇ ㄐㄧㄚˋ ㄍㄜˊ ㄏㄜˊ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄈㄟˋ ㄈㄚ ㄍㄟˇ ㄋㄧㄣˊ， ㄉㄥˇ ㄋㄧㄣˊ ㄏㄨㄟˊ ㄈㄨˋ。"},
    takeaway: "一共大概多少钱 asks for an estimated total. Follow it with 送货要另外付钱吗 to check what the price covers.",
    transfer: {
      prompt: "Your manager changes the request to 45 black notebooks. They must arrive by noon Wednesday. Ask for the estimated merchandise total and check the delivery fee and deadline.",
      sample: {"simplified": "我需要四十五本黑色的笔记本，一共大概多少钱？送货要另外付钱吗？星期三中午十二点前能送到吗？", "traditional": "我需要四十五本黑色的筆記本，一共大概多少錢？送貨要另外付錢嗎？星期三中午十二點前能送到嗎？", "translation": "I need forty-five black notebooks. About how much will they cost in total? Is there a separate delivery charge? Can you deliver by noon on Wednesday?", "pinyin": "wǒ xū yào sì shí wǔ běn hēi sè de bǐ jì běn, yī gòng dà gài duō shao qián? sòng huò yào lìng wài fù qián ma? xīng qī sān zhōng wǔ shí èr diǎn qián néng sòng dào ma?", "zhuyin": "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄙˋ ㄕˊ ㄨˇ ㄅㄣˇ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄅㄧˇ ㄐㄧˋ ㄅㄣˇ， ㄧ ㄍㄨㄥˋ ㄉㄚˋ ㄍㄞˋ ㄉㄨㄛ ˙ㄕㄠ ㄑㄧㄢˊ？ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄧㄠˋ ㄌㄧㄥˋ ㄨㄞˋ ㄈㄨˋ ㄑㄧㄢˊ ˙ㄇㄚ？ ㄒㄧㄥ ㄑㄧ ㄙㄢ ㄓㄨㄥ ㄨˇ ㄕˊ ㄦˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄋㄥˊ ㄙㄨㄥˋ ㄉㄠˋ ˙ㄇㄚ？"},
    },
  },
  "hsk-3-delivery": {
    brief: "A driver calls from the road while you’re covering the office. The delivery note shows a corrected count and a narrow receiving window. Your coworker can take the boxes at the first-floor office and asked you to have the driver call on arrival.",
    role: "Office employee receiving a shipment",
    objective: "Confirm the corrected box count and time window, give the driver the street address and first-floor office, and request a call on arrival.",
    reference: {"simplified": "今天下午两点半到三点｜四个箱子（原来是三个）｜东风路二十八号，一楼办公室｜到了请打电话", "traditional": "今天下午兩點半到三點｜四個箱子（原來是三個）｜東風路二十八號，一樓辦公室｜到了請打電話", "label": "Updated delivery note", "translation": "Today from 2:30 to 3 p.m. | Four boxes (originally three) | First-floor office, 28 Dongfeng Road | Call on arrival"},
    turns: [
      {
        speaker: "Driver",
        line: {"simplified": "您好，我这儿有两个单子，一个写三个箱子，一个写四个。今天送几个？", "traditional": "您好，我這兒有兩個單子，一個寫三個箱子，一個寫四個。今天送幾個？", "translation": "Hello, I have two slips here. One says three boxes and one says four. How many should I bring today?", "pinyin": "nín hǎo, wǒ zhèr yǒu liǎng gè dān zi, yí ge xiě sān gè xiāng zi, yí ge xiě sì gè. jīn tiān sòng jǐ gè?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄨㄛˇ ㄓㄜˋㄦ ㄧㄡˇ ㄌㄧㄤˇ ㄍㄜˋ ㄉㄢ ˙ㄗ， ㄧˊ ˙ㄍㄜ ㄒㄧㄝˇ ㄙㄢ ㄍㄜˋ ㄒㄧㄤ ˙ㄗ， ㄧˊ ˙ㄍㄜ ㄒㄧㄝˇ ㄙˋ ㄍㄜˋ。 ㄐㄧㄣ ㄊㄧㄢ ㄙㄨㄥˋ ㄐㄧˇ ㄍㄜˋ？"},
        choices: [
          {"simplified": "今天送三个，麻烦您了。", "traditional": "今天送三個，麻煩您了。", "translation": "Please bring three today. Thanks for your help.", "pinyin": "jīn tiān sòng sān gè, má fán nín le.", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄙㄨㄥˋ ㄙㄢ ㄍㄜˋ， ㄇㄚˊ ㄈㄢˊ ㄋㄧㄣˊ ˙ㄌㄜ。", "feedback": "Use the corrected count on the updated note."},
          {"simplified": "今天一共四个箱子。", "traditional": "今天一共四個箱子。", "translation": "It’s four boxes in total today.", "pinyin": "jīn tiān yī gòng sì gè xiāng zi.", "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ ㄧ ㄍㄨㄥˋ ㄙˋ ㄍㄜˋ ㄒㄧㄤ ˙ㄗ。", "feedback": "一共四个箱子 removes the ambiguity created by the two slips."},
        ],
        answer: 1,
        repair: {"simplified": "三个是原来的单子。新单子上写的是几个？", "traditional": "三個是原來的單子。新單子上寫的是幾個？", "translation": "Three is on the original slip. How many does the new one say?", "pinyin": "sān gè shì yuán lái de dān zi. xīn dān zi shàng xiě de shì jǐ gè?", "zhuyin": "ㄙㄢ ㄍㄜˋ ㄕˋ ㄩㄢˊ ㄌㄞˊ ˙ㄉㄜ ㄉㄢ ˙ㄗ。 ㄒㄧㄣ ㄉㄢ ˙ㄗ ㄕㄤˋ ㄒㄧㄝˇ ˙ㄉㄜ ㄕˋ ㄐㄧˇ ㄍㄜˋ？"},
      },
      {
        speaker: "Driver",
        line: {"simplified": "好，四个。下午两点左右到，可以吗？", "traditional": "好，四個。下午兩點左右到，可以嗎？", "translation": "Okay, four boxes. Would it work if I arrived around two this afternoon?", "pinyin": "hǎo, sì gè. xià wǔ liǎng diǎn zuǒ yòu dào, kě yǐ ma?", "zhuyin": "ㄏㄠˇ， ㄙˋ ㄍㄜˋ。 ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄗㄨㄛˇ ㄧㄡˋ ㄉㄠˋ， ㄎㄜˇ ㄧˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "请在下午两点半到三点之间送到，那时候有人。", "traditional": "請在下午兩點半到三點之間送到，那時候有人。", "translation": "Please deliver between two thirty and three this afternoon. Someone will be there then.", "pinyin": "qǐng zài xià wǔ liǎng diǎn bàn dào sān diǎn zhī jiān sòng dào, nà shí hòu yǒu rén.", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄅㄢˋ ㄉㄠˋ ㄙㄢ ㄉㄧㄢˇ ㄓ ㄐㄧㄢ ㄙㄨㄥˋ ㄉㄠˋ， ㄋㄚˋ ㄕˊ ㄏㄡˋ ㄧㄡˇ ㄖㄣˊ。", "feedback": "This gives both ends of the window when your coworker can receive the boxes."},
          {"simplified": "可以，下午两点左右有人。", "traditional": "可以，下午兩點左右有人。", "translation": "Yes, someone will be there around two.", "pinyin": "kě yǐ, xià wǔ liǎng diǎn zuǒ yòu yǒu rén.", "zhuyin": "ㄎㄜˇ ㄧˇ， ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄗㄨㄛˇ ㄧㄡˋ ㄧㄡˇ ㄖㄣˊ。", "feedback": "The office can receive the boxes starting at two thirty. Give the driver the full window on the note."},
        ],
        answer: 0,
        repair: {"simplified": "我看到单子上写两点半。你们几点到几点有人收箱子？", "traditional": "我看到單子上寫兩點半。你們幾點到幾點有人收箱子？", "translation": "I see two thirty on the slip. From what time to what time will someone be there to receive the boxes?", "pinyin": "wǒ kàn dào dān zi shàng xiě liǎng diǎn bàn. nǐ men jǐ diǎn dào jǐ diǎn yǒu rén shōu xiāng zi?", "zhuyin": "ㄨㄛˇ ㄎㄢˋ ㄉㄠˋ ㄉㄢ ˙ㄗ ㄕㄤˋ ㄒㄧㄝˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄅㄢˋ。 ㄋㄧˇ ˙ㄇㄣ ㄐㄧˇ ㄉㄧㄢˇ ㄉㄠˋ ㄐㄧˇ ㄉㄧㄢˇ ㄧㄡˇ ㄖㄣˊ ㄕㄡ ㄒㄧㄤ ˙ㄗ？"},
      },
      {
        speaker: "Driver",
        line: {"simplified": "行，我两点四十五到。请再说一下地址，我把箱子送到哪儿？", "traditional": "行，我兩點四十五到。請再說一下地址，我把箱子送到哪兒？", "translation": "Okay, I’ll be there at two forty-five. Please give me the address again. Where should I bring the boxes?", "pinyin": "xíng, wǒ liǎng diǎn sì shí wǔ dào. qǐng zài shuō yí xià dì zhǐ, wǒ bǎ xiāng zi sòng dào nǎr?", "zhuyin": "ㄒㄧㄥˊ， ㄨㄛˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄨˇ ㄉㄠˋ。 ㄑㄧㄥˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄒㄧㄚˋ ㄉㄧˋ ㄓˇ， ㄨㄛˇ ㄅㄚˇ ㄒㄧㄤ ˙ㄗ ㄙㄨㄥˋ ㄉㄠˋ ㄋㄚˇㄦ？"},
        choices: [
          {"simplified": "东风路二十八号。请把箱子放在大门口，到了给我打个电话。", "traditional": "東風路二十八號。請把箱子放在大門口，到了給我打個電話。", "translation": "28 Dongfeng Road. Please leave the boxes at the main entrance and call me when you arrive.", "pinyin": "dōng fēng lù èr shí bā hào. qǐng bǎ xiāng zi fàng zài dà mén kǒu, dào le gěi wǒ dǎ gè diàn huà.", "zhuyin": "ㄉㄨㄥ ㄈㄥ ㄌㄨˋ ㄦˋ ㄕˊ ㄅㄚ ㄏㄠˋ。 ㄑㄧㄥˇ ㄅㄚˇ ㄒㄧㄤ ˙ㄗ ㄈㄤˋ ㄗㄞˋ ㄉㄚˋ ㄇㄣˊ ㄎㄡˇ， ㄉㄠˋ ˙ㄌㄜ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄍㄜˋ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "The address and call are right. Direct the driver to the first-floor office for the handoff."},
          {"simplified": "东风路二十八号。请把箱子送到一楼办公室，到了给我打个电话。", "traditional": "東風路二十八號。請把箱子送到一樓辦公室，到了給我打個電話。", "translation": "28 Dongfeng Road. Please bring the boxes to the first-floor office and call me when you arrive.", "pinyin": "dōng fēng lù èr shí bā hào. qǐng bǎ xiāng zi sòng dào yī lóu bàn gōng shì, dào le gěi wǒ dǎ gè diàn huà.", "zhuyin": "ㄉㄨㄥ ㄈㄥ ㄌㄨˋ ㄦˋ ㄕˊ ㄅㄚ ㄏㄠˋ。 ㄑㄧㄥˇ ㄅㄚˇ ㄒㄧㄤ ˙ㄗ ㄙㄨㄥˋ ㄉㄠˋ ㄧ ㄌㄡˊ ㄅㄢˋ ㄍㄨㄥ ㄕˋ， ㄉㄠˋ ˙ㄌㄜ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄍㄜˋ ㄉㄧㄢˋ ㄏㄨㄚˋ。", "feedback": "This gives the driver a street number, an indoor destination, and an arrival step."},
        ],
        answer: 1,
        repair: {"simplified": "大门口有人收吗？还是要送到一楼办公室？", "traditional": "大門口有人收嗎？還是要送到一樓辦公室？", "translation": "Will someone collect them at the main entrance, or should I take them to the first-floor office?", "pinyin": "dà mén kǒu yǒu rén shōu ma? hái shì yào sòng dào yī lóu bàn gōng shì?", "zhuyin": "ㄉㄚˋ ㄇㄣˊ ㄎㄡˇ ㄧㄡˇ ㄖㄣˊ ㄕㄡ ˙ㄇㄚ？ ㄏㄞˊ ㄕˋ ㄧㄠˋ ㄙㄨㄥˋ ㄉㄠˋ ㄧ ㄌㄡˊ ㄅㄢˋ ㄍㄨㄥ ㄕˋ？"},
      },
    ],
    closing: {"simplified": "明白，四个箱子，下午两点四十五到东风路二十八号。到了一楼我就给您打电话。", "traditional": "明白，四個箱子，下午兩點四十五到東風路二十八號。到了一樓我就給您打電話。", "translation": "Got it. Four boxes at 28 Dongfeng Road at two forty-five this afternoon. I’ll call you when I reach the first floor.", "pinyin": "míng bái, sì gè xiāng zi, xià wǔ liǎng diǎn sì shí wǔ dào dōng fēng lù èr shí bā hào. dào le yī lóu wǒ jiù gěi nín dǎ diàn huà.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ， ㄙˋ ㄍㄜˋ ㄒㄧㄤ ˙ㄗ， ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄙˋ ㄕˊ ㄨˇ ㄉㄠˋ ㄉㄨㄥ ㄈㄥ ㄌㄨˋ ㄦˋ ㄕˊ ㄅㄚ ㄏㄠˋ。 ㄉㄠˋ ˙ㄌㄜ ㄧ ㄌㄡˊ ㄨㄛˇ ㄐㄧㄡˋ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    takeaway: "After 把箱子送到, name the handoff spot inside the building. 到了给我打个电话 gives the driver the next action.",
    transfer: {
      prompt: "Tomorrow you need three boxes delivered between 9 and 10 a.m. to the second-floor office at 16 Heping Road. Ask the driver to call when they arrive.",
      sample: {"simplified": "明天上午九点到十点之间，请把三个箱子送到和平路十六号二楼办公室。到了请给我打个电话。", "traditional": "明天上午九點到十點之間，請把三個箱子送到和平路十六號二樓辦公室。到了請給我打個電話。", "translation": "Tomorrow between nine and ten in the morning, please bring three boxes to the second-floor office at 16 Heping Road. Please give me a call when you arrive.", "pinyin": "míng tiān shàng wǔ jiǔ diǎn dào shí diǎn zhī jiān, qǐng bǎ sān gè xiāng zi sòng dào hé píng lù shí liù hào èr lóu bàn gōng shì. dào le qǐng gěi wǒ dǎ gè diàn huà.", "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄕㄤˋ ㄨˇ ㄐㄧㄡˇ ㄉㄧㄢˇ ㄉㄠˋ ㄕˊ ㄉㄧㄢˇ ㄓ ㄐㄧㄢ， ㄑㄧㄥˇ ㄅㄚˇ ㄙㄢ ㄍㄜˋ ㄒㄧㄤ ˙ㄗ ㄙㄨㄥˋ ㄉㄠˋ ㄏㄜˊ ㄆㄧㄥˊ ㄌㄨˋ ㄕˊ ㄌㄧㄡˋ ㄏㄠˋ ㄦˋ ㄌㄡˊ ㄅㄢˋ ㄍㄨㄥ ㄕˋ。 ㄉㄠˋ ˙ㄌㄜ ㄑㄧㄥˇ ㄍㄟˇ ㄨㄛˇ ㄉㄚˇ ㄍㄜˋ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    },
  },
  "hsk-3-handoff": {
    brief: "You’re leaving for an afternoon visit, and Xiao Lin is taking over preparations for Friday’s meeting. You’ve already emailed the attendee list. Two people haven’t replied, and Manager Li needs the updated count by 2:30 p.m. today.",
    role: "Colleague handing off meeting preparations",
    objective: "Tell Xiao Lin which work is finished, give the remaining steps in order, and confirm the deadline and fallback.",
    reference: {"simplified": "星期五上午十点开会｜名单：已发给小林｜王老师、张老师还没回复｜今天下午两点半前发邮件给李经理", "traditional": "星期五上午十點開會｜名單：已發給小林｜王老師、張老師還沒回復｜今天下午兩點半前發郵件給李經理", "label": "Meeting handoff note", "translation": "Meeting Friday at 10 a.m. | Attendee list emailed to Xiao Lin | Teachers Wang and Zhang have yet to reply | Email Manager Li by 2:30 p.m. today"},
    turns: [
      {
        speaker: "Xiao Lin",
        line: {"simplified": "你要出门了吧？星期五开会的名单写好了吗？", "traditional": "你要出門了吧？星期五開會的名單寫好了嗎？", "translation": "You’re heading out, right? Is the attendee list for Friday’s meeting ready?", "pinyin": "nǐ yào chū mén le ba? xīng qī wǔ kāi huì de míng dān xiě hǎo le ma?", "zhuyin": "ㄋㄧˇ ㄧㄠˋ ㄔㄨ ㄇㄣˊ ˙ㄌㄜ ˙ㄅㄚ？ ㄒㄧㄥ ㄑㄧ ㄨˇ ㄎㄞ ㄏㄨㄟˋ ˙ㄉㄜ ㄇㄧㄥˊ ㄉㄢ ㄒㄧㄝˇ ㄏㄠˇ ˙ㄌㄜ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "名单已经写好了，也发给你了。还有两个人没回复。", "traditional": "名單已經寫好了，也發給你了。還有兩個人沒回復。", "translation": "The list is ready, and I’ve sent it to you. Two people still haven’t replied.", "pinyin": "míng dān yǐ jīng xiě hǎo le, yě fā gěi nǐ le. hái yǒu liǎng gè rén méi huí fù.", "zhuyin": "ㄇㄧㄥˊ ㄉㄢ ㄧˇ ㄐㄧㄥ ㄒㄧㄝˇ ㄏㄠˇ ˙ㄌㄜ， ㄧㄝˇ ㄈㄚ ㄍㄟˇ ㄋㄧˇ ˙ㄌㄜ。 ㄏㄞˊ ㄧㄡˇ ㄌㄧㄤˇ ㄍㄜˋ ㄖㄣˊ ㄇㄟˊ ㄏㄨㄟˊ ㄈㄨˋ。", "feedback": "This tells Xiao Lin where to find the list and which part still needs attention."},
          {"simplified": "名单还没写好。你下午写一下吧。", "traditional": "名單還沒寫好。你下午寫一下吧。", "translation": "The list still needs to be written. Could you write it this afternoon?", "pinyin": "míng dān hái méi xiě hǎo. nǐ xià wǔ xiě yí xià ba.", "zhuyin": "ㄇㄧㄥˊ ㄉㄢ ㄏㄞˊ ㄇㄟˊ ㄒㄧㄝˇ ㄏㄠˇ。 ㄋㄧˇ ㄒㄧㄚˋ ㄨˇ ㄒㄧㄝˇ ㄧˊ ㄒㄧㄚˋ ˙ㄅㄚ。", "feedback": "Tell Xiao Lin about the list you already sent so they can work from it."},
        ],
        answer: 0,
        repair: {"simplified": "我刚收到你发的名单。这个可以用吗？还有人没回复吗？", "traditional": "我剛收到你發的名單。這個可以用嗎？還有人沒回復嗎？", "translation": "I just received the list you sent. Can I use it? Are there any replies still missing?", "pinyin": "wǒ gāng shōu dào nǐ fā de míng dān. zhè ge kě yǐ yòng ma? hái yǒu rén méi huí fù ma?", "zhuyin": "ㄨㄛˇ ㄍㄤ ㄕㄡ ㄉㄠˋ ㄋㄧˇ ㄈㄚ ˙ㄉㄜ ㄇㄧㄥˊ ㄉㄢ。 ㄓㄜˋ ˙ㄍㄜ ㄎㄜˇ ㄧˇ ㄩㄥˋ ˙ㄇㄚ？ ㄏㄞˊ ㄧㄡˇ ㄖㄣˊ ㄇㄟˊ ㄏㄨㄟˊ ㄈㄨˋ ˙ㄇㄚ？"},
      },
      {
        speaker: "Xiao Lin",
        line: {"simplified": "我看到了，是王老师和张老师。那我先做什么？", "traditional": "我看到了，是王老師和張老師。那我先做什麼？", "translation": "I see. It’s Teacher Wang and Teacher Zhang. What should I do first?", "pinyin": "wǒ kàn dào le, shì wáng lǎo shī hé zhāng lǎo shī. nà wǒ xiān zuò shén me?", "zhuyin": "ㄨㄛˇ ㄎㄢˋ ㄉㄠˋ ˙ㄌㄜ， ㄕˋ ㄨㄤˊ ㄌㄠˇ ㄕ ㄏㄜˊ ㄓㄤ ㄌㄠˇ ㄕ。 ㄋㄚˋ ㄨㄛˇ ㄒㄧㄢ ㄗㄨㄛˋ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "先给李经理发邮件，再打电话问他们来不来。", "traditional": "先給李經理發郵件，再打電話問他們來不來。", "translation": "Email Manager Li first, then call to ask if they’re coming.", "pinyin": "xiān gěi lǐ jīng lǐ fà yóu jiàn, zài dǎ diàn huà wèn tā men lái bù lái.", "zhuyin": "ㄒㄧㄢ ㄍㄟˇ ㄌㄧˇ ㄐㄧㄥ ㄌㄧˇ ㄈㄚˋ ㄧㄡˊ ㄐㄧㄢˋ， ㄗㄞˋ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄨㄣˋ ㄊㄚ ˙ㄇㄣ ㄌㄞˊ ㄅㄨˋ ㄌㄞˊ。", "feedback": "Call both people first so the manager’s email can include any replies you get."},
          {"simplified": "先给他们打电话，问他们来不来，再发邮件告诉李经理有几个人来。", "traditional": "先給他們打電話，問他們來不來，再發郵件告訴李經理有幾個人來。", "translation": "Call them first to ask if they’re coming. Then email Manager Li with the attendee count.", "pinyin": "xiān gěi tā men dǎ diàn huà, wèn tā men lái bù lái, zài fā yóu jiàn gào su lǐ jīng lǐ yǒu jǐ gè rén lái.", "zhuyin": "ㄒㄧㄢ ㄍㄟˇ ㄊㄚ ˙ㄇㄣ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ， ㄨㄣˋ ㄊㄚ ˙ㄇㄣ ㄌㄞˊ ㄅㄨˋ ㄌㄞˊ， ㄗㄞˋ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ ㄍㄠˋ ˙ㄙㄨ ㄌㄧˇ ㄐㄧㄥ ㄌㄧˇ ㄧㄡˇ ㄐㄧˇ ㄍㄜˋ ㄖㄣˊ ㄌㄞˊ。", "feedback": "先…再… gives Xiao Lin an order that puts the latest count in the email."},
        ],
        answer: 1,
        repair: {"simplified": "李经理想知道有几个人来。我要不要先问王老师和张老师？", "traditional": "李經理想知道有幾個人來。我要不要先問王老師和張老師？", "translation": "Manager Li wants to know how many are coming. Should I ask Teacher Wang and Teacher Zhang first?", "pinyin": "lǐ jīng lǐ xiǎng zhī dào yǒu jǐ gè rén lái. wǒ yào bù yào xiān wèn wáng lǎo shī hé zhāng lǎo shī?", "zhuyin": "ㄌㄧˇ ㄐㄧㄥ ㄌㄧˇ ㄒㄧㄤˇ ㄓ ㄉㄠˋ ㄧㄡˇ ㄐㄧˇ ㄍㄜˋ ㄖㄣˊ ㄌㄞˊ。 ㄨㄛˇ ㄧㄠˋ ㄅㄨˋ ㄧㄠˋ ㄒㄧㄢ ㄨㄣˋ ㄨㄤˊ ㄌㄠˇ ㄕ ㄏㄜˊ ㄓㄤ ㄌㄠˇ ㄕ？"},
      },
      {
        speaker: "Xiao Lin",
        line: {"simplified": "好，我先打电话。要是有人不接电话，我要等他们回电话吗？", "traditional": "好，我先打電話。要是有人不接電話，我要等他們回電話嗎？", "translation": "Okay, I’ll call first. If someone doesn’t pick up, should I wait for them to call back?", "pinyin": "hǎo, wǒ xiān dǎ diàn huà. yào shì yǒu rén bù jiē diàn huà, wǒ yào děng tā men huí diàn huà ma?", "zhuyin": "ㄏㄠˇ， ㄨㄛˇ ㄒㄧㄢ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄧㄠˋ ㄕˋ ㄧㄡˇ ㄖㄣˊ ㄅㄨˋ ㄐㄧㄝ ㄉㄧㄢˋ ㄏㄨㄚˋ， ㄨㄛˇ ㄧㄠˋ ㄉㄥˇ ㄊㄚ ˙ㄇㄣ ㄏㄨㄟˊ ㄉㄧㄢˋ ㄏㄨㄚˋ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "请在下午两点半前发邮件。如果还有人没回复，就在邮件里写清楚。", "traditional": "請在下午兩點半前發郵件。如果還有人沒回復，就在郵件裡寫清楚。", "translation": "Please send the email by two thirty. If anyone still hasn’t replied, say so in the email.", "pinyin": "qǐng zài xià wǔ liǎng diǎn bàn qián fā yóu jiàn. rú guǒ hái yǒu rén méi huí fù, jiù zài yóu jiàn lǐ xiě qīng chǔ.", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄒㄧㄚˋ ㄨˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄅㄢˋ ㄑㄧㄢˊ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ。 ㄖㄨˊ ㄍㄨㄛˇ ㄏㄞˊ ㄧㄡˇ ㄖㄣˊ ㄇㄟˊ ㄏㄨㄟˊ ㄈㄨˋ， ㄐㄧㄡˋ ㄗㄞˋ ㄧㄡˊ ㄐㄧㄢˋ ㄌㄧˇ ㄒㄧㄝˇ ㄑㄧㄥ ㄔㄨˇ。", "feedback": "This keeps the deadline and tells the manager how to read a partial count."},
          {"simplified": "等他们都回电话以后再发，下午三点也可以。", "traditional": "等他們都回電話以後再發，下午三點也可以。", "translation": "Wait until both have called back before you send it. Three this afternoon is fine too.", "pinyin": "děng tā men dōu huí diàn huà yǐ hòu zài fā, xià wǔ sān diǎn yě kě yǐ.", "zhuyin": "ㄉㄥˇ ㄊㄚ ˙ㄇㄣ ㄉㄡ ㄏㄨㄟˊ ㄉㄧㄢˋ ㄏㄨㄚˋ ㄧˇ ㄏㄡˋ ㄗㄞˋ ㄈㄚ， ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄧㄝˇ ㄎㄜˇ ㄧˇ。", "feedback": "Keep the 2:30 deadline and have Xiao Lin say in the email if any replies are still missing."},
        ],
        answer: 0,
        repair: {"simplified": "李经理两点半前就要看。那时还有人没回复，我在邮件里怎么说？", "traditional": "李經理兩點半前就要看。那時還有人沒回復，我在郵件裡怎麼說？", "translation": "Manager Li needs to see it by two thirty. If someone still hasn’t replied by then, what should I say in the email?", "pinyin": "lǐ jīng lǐ liǎng diǎn bàn qián jiù yào kàn. nà shí hái yǒu rén méi huí fù, wǒ zài yóu jiàn lǐ zěn me shuō?", "zhuyin": "ㄌㄧˇ ㄐㄧㄥ ㄌㄧˇ ㄌㄧㄤˇ ㄉㄧㄢˇ ㄅㄢˋ ㄑㄧㄢˊ ㄐㄧㄡˋ ㄧㄠˋ ㄎㄢˋ。 ㄋㄚˋ ㄕˊ ㄏㄞˊ ㄧㄡˇ ㄖㄣˊ ㄇㄟˊ ㄏㄨㄟˊ ㄈㄨˋ， ㄨㄛˇ ㄗㄞˋ ㄧㄡˊ ㄐㄧㄢˋ ㄌㄧˇ ㄗㄣˇ ˙ㄇㄜ ㄕㄨㄛ？"},
      },
    ],
    closing: {"simplified": "明白。我先给两位老师打电话，两点半前发邮件。谁还没回复，我也写在邮件里。", "traditional": "明白。我先給兩位老師打電話，兩點半前發郵件。誰還沒回復，我也寫在郵件裡。", "translation": "Understood. I’ll call both teachers first and send the email by two thirty. I’ll also say who hasn’t replied.", "pinyin": "míng bái. wǒ xiān gěi liǎng wèi lǎo shī dǎ diàn huà, liǎng diǎn bàn qián fā yóu jiàn. shuí hái méi huí fù, wǒ yě xiě zài yóu jiàn lǐ.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ。 ㄨㄛˇ ㄒㄧㄢ ㄍㄟˇ ㄌㄧㄤˇ ㄨㄟˋ ㄌㄠˇ ㄕ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ， ㄌㄧㄤˇ ㄉㄧㄢˇ ㄅㄢˋ ㄑㄧㄢˊ ㄈㄚ ㄧㄡˊ ㄐㄧㄢˋ。 ㄕㄨㄟˊ ㄏㄞˊ ㄇㄟˊ ㄏㄨㄟˊ ㄈㄨˋ， ㄨㄛˇ ㄧㄝˇ ㄒㄧㄝˇ ㄗㄞˋ ㄧㄡˊ ㄐㄧㄢˋ ㄌㄧˇ。"},
    takeaway: "Use 已经 to mark what’s done and 还没 to identify what’s open. Finish with who acts next and a deadline.",
    transfer: {
      prompt: "Tuesday’s visitor list is ready and on your desk. Ask your colleague to check the arrival time with Teacher Lin first, then email Manager Wang by 4 p.m. today.",
      sample: {"simplified": "星期二的客人名单已经写好了，在我桌上。请先给林老师打电话，问客人几点到，再在今天下午四点前给王经理发邮件。", "traditional": "星期二的客人名單已經寫好了，在我桌上。請先給林老師打電話，問客人幾點到，再在今天下午四點前給王經理發郵件。", "translation": "Tuesday’s visitor list is ready and on my desk. Please call Teacher Lin first to ask what time the guests will arrive, then email Manager Wang by four this afternoon.", "pinyin": "xīng qī èr de kè rén míng dān yǐ jīng xiě hǎo le, zài wǒ zhuō shàng. qǐng xiān gěi lín lǎo shī dǎ diàn huà, wèn kè rén jǐ diǎn dào, zài zài jīn tiān xià wǔ sì diǎn qián gěi wáng jīng lǐ fà yóu jiàn.", "zhuyin": "ㄒㄧㄥ ㄑㄧ ㄦˋ ˙ㄉㄜ ㄎㄜˋ ㄖㄣˊ ㄇㄧㄥˊ ㄉㄢ ㄧˇ ㄐㄧㄥ ㄒㄧㄝˇ ㄏㄠˇ ˙ㄌㄜ， ㄗㄞˋ ㄨㄛˇ ㄓㄨㄛ ㄕㄤˋ。 ㄑㄧㄥˇ ㄒㄧㄢ ㄍㄟˇ ㄌㄧㄣˊ ㄌㄠˇ ㄕ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ， ㄨㄣˋ ㄎㄜˋ ㄖㄣˊ ㄐㄧˇ ㄉㄧㄢˇ ㄉㄠˋ， ㄗㄞˋ ㄗㄞˋ ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄚˋ ㄨˇ ㄙˋ ㄉㄧㄢˇ ㄑㄧㄢˊ ㄍㄟˇ ㄨㄤˊ ㄐㄧㄥ ㄌㄧˇ ㄈㄚˋ ㄧㄡˊ ㄐㄧㄢˋ。"},
    },
  },
  "hsk-3-order-change-call": {
    brief: "Your office needs fewer black mugs. Call the supplier about order 7143 before the items are packed. Change the black mugs from 40 to 25 and keep the white mugs at 15.",
    role: "Office buyer calling to change an order",
    objective: "Identify the order, ask if it has been packed, and confirm both quantities after the change.",
    reference: {"simplified": "订单7143｜黑色杯子：四十个→二十五个｜白色杯子：十五个，不变", "traditional": "訂單7143｜黑色杯子：四十個→二十五個｜白色杯子：十五個，不變", "label": "Order note", "translation": "Order 7143 | Black mugs: 40 → 25 | White mugs: keep 15"},
    turns: [
      {
        speaker: "Supplier",
        line: {"simplified": "您好，您是问已经买的东西吗？订单号是多少？", "traditional": "您好，您是問已經買的東西嗎？訂單號是多少？", "translation": "Hello, are you calling about something you've already ordered? What's the order number?", "pinyin": "nín hǎo, nín shì wèn yǐ jīng mǎi de dōng xī ma? dìng dān hào shì duō shǎo?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄋㄧㄣˊ ㄕˋ ㄨㄣˋ ㄧˇ ㄐㄧㄥ ㄇㄞˇ ˙ㄉㄜ ㄉㄨㄥ ㄒㄧ ˙ㄇㄚ？ ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？"},
        choices: [
          {"simplified": "订单号是七一三四。请问，已经打包了吗？", "traditional": "訂單號是七一三四。請問，已經打包了嗎？", "translation": "The order number is 7134. Has it been packed yet?", "pinyin": "dìng dān hào shì qī yī sān sì. qǐng wèn, yǐ jīng dǎ bāo le ma?", "zhuyin": "ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ ㄕˋ ㄑㄧ ㄧ ㄙㄢ ㄙˋ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄧˇ ㄐㄧㄥ ㄉㄚˇ ㄅㄠ ˙ㄌㄜ ˙ㄇㄚ？", "feedback": "You asked about packing. Check the last two digits of the order number."},
          {"simplified": "订单号是七一四三。请问，已经打包了吗？", "traditional": "訂單號是七一四三。請問，已經打包了嗎？", "translation": "The order number is 7143. Has it been packed yet?", "pinyin": "dìng dān hào shì qī yī sì sān. qǐng wèn, yǐ jīng dǎ bāo le ma?", "zhuyin": "ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ ㄕˋ ㄑㄧ ㄧ ㄙˋ ㄙㄢ。 ㄑㄧㄥˇ ㄨㄣˋ， ㄧˇ ㄐㄧㄥ ㄉㄚˇ ㄅㄠ ˙ㄌㄜ ˙ㄇㄚ？", "feedback": "The supplier can find the right order and tell you whether packing has happened."},
        ],
        answer: 1,
        repair: {"simplified": "请再看一下订单号。最后两个数字是什么？", "traditional": "請再看一下訂單號。最後兩個數字是什麼？", "translation": "Could you check the order number again? What are the last two digits?", "pinyin": "qǐng zài kàn yí xià dìng dān hào. zuì hòu liǎng gè shù zì shì shén me?", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ。 ㄗㄨㄟˋ ㄏㄡˋ ㄌㄧㄤˇ ㄍㄜˋ ㄕㄨˋ ㄗˋ ㄕˋ ㄕㄣˊ ˙ㄇㄜ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "还没打包。您想改什么？", "traditional": "還沒打包。您想改什麼？", "translation": "It hasn't been packed yet. What would you like to change?", "pinyin": "hái méi dǎ bāo. nín xiǎng gǎi shén me?", "zhuyin": "ㄏㄞˊ ㄇㄟˊ ㄉㄚˇ ㄅㄠ。 ㄋㄧㄣˊ ㄒㄧㄤˇ ㄍㄞˇ ㄕㄣˊ ˙ㄇㄜ？"},
        choices: [
          {"simplified": "只改黑色的杯子，从四十个改成二十五个。", "traditional": "只改黑色的杯子，從四十個改成二十五個。", "translation": "Change only the black mugs, from forty to twenty-five.", "pinyin": "zhǐ gǎi hēi sè de bēi zi, cóng sì shí gè gǎi chéng èr shí wǔ gè.", "zhuyin": "ㄓˇ ㄍㄞˇ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄅㄟ ˙ㄗ， ㄘㄨㄥˊ ㄙˋ ㄕˊ ㄍㄜˋ ㄍㄞˇ ㄔㄥˊ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ。", "feedback": "The color, old quantity, and new quantity identify the exact change."},
          {"simplified": "只改白色的杯子，从十五个改成二十五个。", "traditional": "只改白色的杯子，從十五個改成二十五個。", "translation": "Change only the white mugs, from fifteen to twenty-five.", "pinyin": "zhǐ gǎi bái sè de bēi zi, cóng shí wǔ gè gǎi chéng èr shí wǔ gè.", "zhuyin": "ㄓˇ ㄍㄞˇ ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄟ ˙ㄗ， ㄘㄨㄥˊ ㄕˊ ㄨˇ ㄍㄜˋ ㄍㄞˇ ㄔㄥˊ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ。", "feedback": "The office needs fewer black mugs. Keep the white mugs as ordered."},
        ],
        answer: 0,
        repair: {"simplified": "是哪种杯子要改成二十五个？", "traditional": "是哪種杯子要改成二十五個？", "translation": "Which mugs should we change to twenty-five?", "pinyin": "shì nǎ zhǒng bēi zi yào gǎi chéng èr shí wǔ gè?", "zhuyin": "ㄕˋ ㄋㄚˇ ㄓㄨㄥˇ ㄅㄟ ˙ㄗ ㄧㄠˋ ㄍㄞˇ ㄔㄥˊ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ？"},
      },
      {
        speaker: "Supplier",
        line: {"simplified": "黑色二十五个。白色的也要改吗？", "traditional": "黑色二十五個。白色的也要改嗎？", "translation": "Twenty-five black mugs. Should I change the white ones too?", "pinyin": "hēi sè èr shí wǔ gè. bái sè de yě yào gǎi ma?", "zhuyin": "ㄏㄟ ㄙㄜˋ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ。 ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄧㄝˇ ㄧㄠˋ ㄍㄞˇ ˙ㄇㄚ？"},
        choices: [
          {"simplified": "对，白色的也改成二十五个。", "traditional": "對，白色的也改成二十五個。", "translation": "Yes, change the white ones to twenty-five too.", "pinyin": "duì, bái sè de yě gǎi chéng èr shí wǔ gè.", "zhuyin": "ㄉㄨㄟˋ， ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄧㄝˇ ㄍㄞˇ ㄔㄥˊ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ。", "feedback": "The note keeps the white mugs at fifteen. Read back both quantities."},
          {"simplified": "白色的不变，还是十五个。黑色的是二十五个。", "traditional": "白色的不變，還是十五個。黑色的是二十五個。", "translation": "Keep the white ones at fifteen. The black ones are twenty-five.", "pinyin": "bái sè de bù biàn, hái shì shí wǔ gè. hēi sè de shì èr shí wǔ gè.", "zhuyin": "ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄨˋ ㄅㄧㄢˋ， ㄏㄞˊ ㄕˋ ㄕˊ ㄨˇ ㄍㄜˋ。 ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄕˋ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ。", "feedback": "This confirms both quantities before the supplier packs the order."},
        ],
        answer: 1,
        repair: {"simplified": "请再看一下，白色的还是十五个吗？", "traditional": "請再看一下，白色的還是十五個嗎？", "translation": "Please check again. Are the white ones still fifteen?", "pinyin": "qǐng zài kàn yí xià, bái sè de hái shì shí wǔ gè ma?", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄕˊ ㄨˇ ㄍㄜˋ ˙ㄇㄚ？"},
      },
    ],
    closing: {"simplified": "明白。七一四三，黑色二十五个，白色十五个。我现在写下来。", "traditional": "明白。七一四三，黑色二十五個，白色十五個。我現在寫下來。", "translation": "Got it. Order 7143: twenty-five black and fifteen white. I'll write that down now.", "pinyin": "míng bái. qī yī sì sān, hēi sè èr shí wǔ gè, bái sè shí wǔ gè. wǒ xiàn zài xiě xià lái.", "zhuyin": "ㄇㄧㄥˊ ㄅㄞˊ。 ㄑㄧ ㄧ ㄙˋ ㄙㄢ， ㄏㄟ ㄙㄜˋ ㄦˋ ㄕˊ ㄨˇ ㄍㄜˋ， ㄅㄞˊ ㄙㄜˋ ㄕˊ ㄨˇ ㄍㄜˋ。 ㄨㄛˇ ㄒㄧㄢˋ ㄗㄞˋ ㄒㄧㄝˇ ㄒㄧㄚˋ ㄌㄞˊ。"},
    takeaway: "Give the order number and check packing first. Use 只改 and 不变 to keep the change to one item.",
    transfer: {
      prompt: "Order 2860 hasn’t been packed. Change its white notebooks from thirty to twenty. The shop has sixteen black notebooks on your order, and you still need all sixteen.",
      sample: {"simplified": "您好，订单号是二八六零。请只改白色的本子，从三十本改成二十本。黑色的不变，还是十六本。", "traditional": "您好，訂單號是二八六零。請只改白色的本子，從三十本改成二十本。黑色的不變，還是十六本。", "translation": "Hello, the order number is 2860. Please change only the white notebooks, from thirty to twenty. Keep the black ones at sixteen.", "pinyin": "nín hǎo, dìng dān hào shì èr bā liù líng. qǐng zhǐ gǎi bái sè de běn zi, cóng sān shí běn gǎi chéng èr shí běn. hēi sè de bù biàn, hái shì shí liù běn.", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ， ㄉㄧㄥˋ ㄉㄢ ㄏㄠˋ ㄕˋ ㄦˋ ㄅㄚ ㄌㄧㄡˋ ㄌㄧㄥˊ。 ㄑㄧㄥˇ ㄓˇ ㄍㄞˇ ㄅㄞˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄣˇ ˙ㄗ， ㄘㄨㄥˊ ㄙㄢ ㄕˊ ㄅㄣˇ ㄍㄞˇ ㄔㄥˊ ㄦˋ ㄕˊ ㄅㄣˇ。 ㄏㄟ ㄙㄜˋ ˙ㄉㄜ ㄅㄨˋ ㄅㄧㄢˋ， ㄏㄞˊ ㄕˋ ㄕˊ ㄌㄧㄡˋ ㄅㄣˇ。"},
    },
  },
  "hsk-3-lost-property": {
    brief: "You’ve left the station and realize you forgot your backpack. It was under your seat just before you got off. You have your ticket and a description of the bag. Give the last four digits of your callback number when staff ask.",
    role: "Train passenger reporting a lost backpack",
    objective: "Report the train and seat, describe the bag and its location, and give the callback digits staff request.",
    reference: {"simplified": "G28次｜四号车厢，7B座｜红色书包，里面有个白色杯子｜手机号码最后四位：3942", "traditional": "G28次｜四號車廂，7B座｜紅色書包，裡面有個白色杯子｜手機號碼最後四位：3942", "label": "Ticket and bag details", "translation": "Train G28 | Car 4, seat 7B | Red backpack with a white cup inside | Phone number ends in 3942"},
    turns: [
      {
        speaker: "Station staff",
        line: {"simplified": "您好。您是在哪一班火车上丢的？坐在哪儿？", "traditional": "您好。您是在哪一班火車上丟的？坐在哪兒？", "translation": "Hello. Which train were you on when you lost it? Where were you sitting?", "pinyin": "nín hǎo. nín shì zài nǎ yī bān huǒ chē shàng diū de? zuò zài nǎr?", "zhuyin": "ㄋㄧㄣˊ ㄏㄠˇ。 ㄋㄧㄣˊ ㄕˋ ㄗㄞˋ ㄋㄚˇ ㄧ ㄅㄢ ㄏㄨㄛˇ ㄔㄜ ㄕㄤˋ ㄉㄧㄡ ˙ㄉㄜ？ ㄗㄨㄛˋ ㄗㄞˋ ㄋㄚˇㄦ？"},
        choices: [
          {"simplified": "我坐的是G28次火车，四号车厢，7B座。", "traditional": "我坐的是G28次火車，四號車廂，7B座。", "translation": "I was on train G28, car 4, seat 7B.", "pinyin": "wǒ zuò de shì G28 cì huǒ chē, sì hào chē xiāng,7B zuò.", "zhuyin": "ㄨㄛˇ ㄗㄨㄛˋ ˙ㄉㄜ ㄕˋ G28 ㄘˋ ㄏㄨㄛˇ ㄔㄜ， ㄙˋ ㄏㄠˋ ㄔㄜ ㄒㄧㄤ，7B ㄗㄨㄛˋ。", "feedback": "The train number, car, and seat give staff a place to start looking."},
          {"simplified": "我坐的是G28次火车，七号车厢，4B座。", "traditional": "我坐的是G28次火車，七號車廂，4B座。", "translation": "I was on train G28, car 7, seat 4B.", "pinyin": "wǒ zuò de shì G28 cì huǒ chē, qī hào chē xiāng,4B zuò.", "zhuyin": "ㄨㄛˇ ㄗㄨㄛˋ ˙ㄉㄜ ㄕˋ G28 ㄘˋ ㄏㄨㄛˇ ㄔㄜ， ㄑㄧ ㄏㄠˋ ㄔㄜ ㄒㄧㄤ，4B ㄗㄨㄛˋ。", "feedback": "Check which number is the car and which is the seat."},
        ],
        answer: 0,
        repair: {"simplified": "您再看一下，车厢和座位的号码是多少？", "traditional": "您再看一下，車廂和座位的號碼是多少？", "translation": "Could you check your ticket again? What are the car and seat numbers?", "pinyin": "nín zài kàn yí xià, chē xiāng hé zuò wèi de hào mǎ shì duō shǎo?", "zhuyin": "ㄋㄧㄣˊ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ， ㄔㄜ ㄒㄧㄤ ㄏㄜˊ ㄗㄨㄛˋ ㄨㄟˋ ˙ㄉㄜ ㄏㄠˋ ㄇㄚˇ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？"},
      },
      {
        speaker: "Station staff",
        line: {"simplified": "最后一次看到书包是在什么时候？书包什么样？", "traditional": "最後一次看到書包是在什麼時候？書包什麼樣？", "translation": "When did you last see the backpack? What does it look like?", "pinyin": "zuì hòu yī cì kàn dào shū bāo shì zài shén me shí hòu? shū bāo shén me yàng?", "zhuyin": "ㄗㄨㄟˋ ㄏㄡˋ ㄧ ㄘˋ ㄎㄢˋ ㄉㄠˋ ㄕㄨ ㄅㄠ ㄕˋ ㄗㄞˋ ㄕㄣˊ ˙ㄇㄜ ㄕˊ ㄏㄡˋ？ ㄕㄨ ㄅㄠ ㄕㄣˊ ˙ㄇㄜ ㄧㄤˋ？"},
        choices: [
          {"simplified": "下车的时候，座位下面有个红色书包，里面有个白色杯子。", "traditional": "下車的時候，座位下面有個紅色書包，裡面有個白色杯子。", "translation": "When I got off, there was a red backpack under the seat with a white cup inside.", "pinyin": "xià chē de shí hòu, zuò wèi xià miàn yǒu gè hóng sè shū bāo, lǐ miàn yǒu gè bái sè bēi zi.", "zhuyin": "ㄒㄧㄚˋ ㄔㄜ ˙ㄉㄜ ㄕˊ ㄏㄡˋ， ㄗㄨㄛˋ ㄨㄟˋ ㄒㄧㄚˋ ㄇㄧㄢˋ ㄧㄡˇ ㄍㄜˋ ㄏㄨㄥˊ ㄙㄜˋ ㄕㄨ ㄅㄠ， ㄌㄧˇ ㄇㄧㄢˋ ㄧㄡˇ ㄍㄜˋ ㄅㄞˊ ㄙㄜˋ ㄅㄟ ˙ㄗ。", "feedback": "The location, color, and item inside help staff identify your bag."},
          {"simplified": "下车的时候，座位下面有个黑色书包，里面有个白色杯子。", "traditional": "下車的時候，座位下面有個黑色書包，裡面有個白色杯子。", "translation": "When I got off, there was a black backpack under the seat with a white cup inside.", "pinyin": "xià chē de shí hòu, zuò wèi xià miàn yǒu gè hēi sè shū bāo, lǐ miàn yǒu gè bái sè bēi zi.", "zhuyin": "ㄒㄧㄚˋ ㄔㄜ ˙ㄉㄜ ㄕˊ ㄏㄡˋ， ㄗㄨㄛˋ ㄨㄟˋ ㄒㄧㄚˋ ㄇㄧㄢˋ ㄧㄡˇ ㄍㄜˋ ㄏㄟ ㄙㄜˋ ㄕㄨ ㄅㄠ， ㄌㄧˇ ㄇㄧㄢˋ ㄧㄡˇ ㄍㄜˋ ㄅㄞˊ ㄙㄜˋ ㄅㄟ ˙ㄗ。", "feedback": "You gave the right spot and the right contents. Check the bag color on your note."},
        ],
        answer: 0,
        repair: {"simplified": "我记下了，座位下面。书包是红色的还是黑色的？", "traditional": "我記下了，座位下面。書包是紅色的還是黑色的？", "translation": "I've made a note that it's under the seat. Is the backpack red or black?", "pinyin": "wǒ jì xià le, zuò wèi xià miàn. shū bāo shì hóng sè de hái shì hēi sè de?", "zhuyin": "ㄨㄛˇ ㄐㄧˋ ㄒㄧㄚˋ ˙ㄌㄜ， ㄗㄨㄛˋ ㄨㄟˋ ㄒㄧㄚˋ ㄇㄧㄢˋ。 ㄕㄨ ㄅㄠ ㄕˋ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄏㄟ ㄙㄜˋ ˙ㄉㄜ？"},
      },
      {
        speaker: "Station staff",
        line: {"simplified": "我们可以打您现在用的这个电话。请问最后四个数字是多少？", "traditional": "我們可以打您現在用的這個電話。請問最後四個數字是多少？", "translation": "We can call you back on the number you're calling from. What are its last four digits?", "pinyin": "wǒ men kě yǐ dǎ nín xiàn zài yòng de zhè ge diàn huà. qǐng wèn zuì hòu sì gè shù zì shì duō shǎo?", "zhuyin": "ㄨㄛˇ ˙ㄇㄣ ㄎㄜˇ ㄧˇ ㄉㄚˇ ㄋㄧㄣˊ ㄒㄧㄢˋ ㄗㄞˋ ㄩㄥˋ ˙ㄉㄜ ㄓㄜˋ ˙ㄍㄜ ㄉㄧㄢˋ ㄏㄨㄚˋ。 ㄑㄧㄥˇ ㄨㄣˋ ㄗㄨㄟˋ ㄏㄡˋ ㄙˋ ㄍㄜˋ ㄕㄨˋ ㄗˋ ㄕˋ ㄉㄨㄛ ㄕㄠˇ？"},
        choices: [
          {"simplified": "最后四个数字是三九二四。", "traditional": "最後四個數字是三九二四。", "translation": "The last four digits are 3924.", "pinyin": "zuì hòu sì gè shù zì shì sān jiǔ èr sì.", "zhuyin": "ㄗㄨㄟˋ ㄏㄡˋ ㄙˋ ㄍㄜˋ ㄕㄨˋ ㄗˋ ㄕˋ ㄙㄢ ㄐㄧㄡˇ ㄦˋ ㄙˋ。", "feedback": "Check the order of the digits so staff can verify your number."},
          {"simplified": "最后四个数字是三九四二。", "traditional": "最後四個數字是三九四二。", "translation": "The last four digits are 3942.", "pinyin": "zuì hòu sì gè shù zì shì sān jiǔ sì èr.", "zhuyin": "ㄗㄨㄟˋ ㄏㄡˋ ㄙˋ ㄍㄜˋ ㄕㄨˋ ㄗˋ ㄕˋ ㄙㄢ ㄐㄧㄡˇ ㄙˋ ㄦˋ。", "feedback": "This verifies the phone number staff can use to reach you."},
        ],
        answer: 1,
        repair: {"simplified": "请再看一下号码，最后两个是几和几？", "traditional": "請再看一下號碼，最後兩個是幾和幾？", "translation": "Please check the number again. What are the last two digits?", "pinyin": "qǐng zài kàn yí xià hào mǎ, zuì hòu liǎng gè shì jǐ hé jǐ?", "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄎㄢˋ ㄧˊ ㄒㄧㄚˋ ㄏㄠˋ ㄇㄚˇ， ㄗㄨㄟˋ ㄏㄡˋ ㄌㄧㄤˇ ㄍㄜˋ ㄕˋ ㄐㄧˇ ㄏㄜˊ ㄐㄧˇ？"},
      },
    ],
    closing: {"simplified": "谢谢。我先问一下车上的人，有消息就给您打电话。", "traditional": "謝謝。我先問一下車上的人，有消息就給您打電話。", "translation": "Thank you. I'll check with the staff on the train and call you if I have any news.", "pinyin": "xiè xie. wǒ xiān wèn yí xià chē shàng de rén, yǒu xiāo xī jiù gěi nín dǎ diàn huà.", "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ。 ㄨㄛˇ ㄒㄧㄢ ㄨㄣˋ ㄧˊ ㄒㄧㄚˋ ㄔㄜ ㄕㄤˋ ˙ㄉㄜ ㄖㄣˊ， ㄧㄡˇ ㄒㄧㄠ ㄒㄧ ㄐㄧㄡˋ ㄍㄟˇ ㄋㄧㄣˊ ㄉㄚˇ ㄉㄧㄢˋ ㄏㄨㄚˋ。"},
    takeaway: "Use 下车的时候 to give the time you last saw the bag. Add the exact location and one identifying detail.",
    transfer: {
      prompt: "You took train G55, car 6, seat 9C. When you got off, your black backpack was beside the seat. There's a red notebook inside. Report it.",
      sample: {"simplified": "我坐的是G55次火车，六号车厢，9C座。下车的时候，黑色书包还在座位旁边，里面有一本红色的本子。", "traditional": "我坐的是G55次火車，六號車廂，9C座。下車的時候，黑色書包還在座位旁邊，裡面有一本紅色的本子。", "translation": "I was on train G55, car 6, seat 9C. When I got off, my black backpack was still beside the seat. There's a red notebook inside.", "pinyin": "wǒ zuò de shì G55 cì huǒ chē, liù hào chē xiāng,9C zuò. xià chē de shí hòu, hēi sè shū bāo hái zài zuò wèi páng biān, lǐ miàn yǒu yī běn hóng sè de běn zi.", "zhuyin": "ㄨㄛˇ ㄗㄨㄛˋ ˙ㄉㄜ ㄕˋ G55 ㄘˋ ㄏㄨㄛˇ ㄔㄜ， ㄌㄧㄡˋ ㄏㄠˋ ㄔㄜ ㄒㄧㄤ，9C ㄗㄨㄛˋ。 ㄒㄧㄚˋ ㄔㄜ ˙ㄉㄜ ㄕˊ ㄏㄡˋ， ㄏㄟ ㄙㄜˋ ㄕㄨ ㄅㄠ ㄏㄞˊ ㄗㄞˋ ㄗㄨㄛˋ ㄨㄟˋ ㄆㄤˊ ㄅㄧㄢ， ㄌㄧˇ ㄇㄧㄢˋ ㄧㄡˇ ㄧ ㄅㄣˇ ㄏㄨㄥˊ ㄙㄜˋ ˙ㄉㄜ ㄅㄣˇ ˙ㄗ。"},
    },
  },
} satisfies Record<string, LessonInteraction>;
