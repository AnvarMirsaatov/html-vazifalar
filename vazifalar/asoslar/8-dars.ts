import type { Lesson } from "../model";

export default {
  id: "8",
  title: "CSS selektorlari",
  icon: ".{}",
  desc: "class bir nechta elementga bir xil uslub berishga yordam beradi. CSS faylida klass nomi oldidan nuqta qo‘ying.",
  code: '<h2 class="title">Salom</h2>\n<style>.title { color: teal; }</style>',
  tasks: [
    {
      id: "1",
      title: "Matn uslublari",
      level: 1,
      goal: "Paragrafning rangi va fonini turli selektorlar bilan belgilang. Yakuniy ko‘rinishni namunaga moslang.",
      guide: {
        topic: "Qaysi selektor ustun keladi?",
        explanation:
          "Bir xil manbadagi oddiy qoidalar bir xil xususiyatni o‘zgartirsa, aniqroq selektor ustun keladi. Quyida klass tegdan aniqroq.",
        example:
          '<b class="score">86</b>\n<style>\n  .score { color: purple; }\n  b { color: orange; }\n</style>',
        check: "Qoidalar o‘rnini almashtirib ko‘ring. Natija nega o‘zgarmadi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Klasslar bilan ishlash",
      level: 2,
      goal: "Matn, ro‘yxat, media va forma bo‘limlarini bezang. O‘xshash sarlavhalar bir xil ko‘rinsin.",
      guide: {
        topic: "Faqat bo‘lim ichidagi sarlavha",
        explanation:
          "Gazeta nomi va yangilik sarlavhasida bir xil teg bor. Oraliq bilan yozilgan selektor faqat ko‘rsatilgan blok ichidagi sarlavhani tanlaydi.",
        example:
          '<h2>Shahar</h2>\n<article class="news"><h2>Yangi bog‘</h2></article>\n<style>.news h2 { color: green; }</style>',
        check: "Sarlavhalardan faqat bittasi yashil bo‘lishi kerak.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Men haqimda",
      level: 3,
      goal: "O‘zingiz haqingizdagi sahifada tanishtiruv, ko‘nikmalar, media va aloqa bo‘limlarini birlashtiring.",
      guide: {
        topic: "Umumiy va maxsus uslublar",
        explanation:
          "Sayohat e’lonlarida barcha bloklar bir xil oraliqqa ega. Faqat muhim e’lonning rangi farq qiladi. Ikkala klass bitta elementda bo‘lsa, selektorda ular orasida bo‘shliq qo‘yilmaydi.",
        example:
          '.notice { padding: 16px; }\n.notice.urgent { background: mistyrose; }\n\n/* <div class="notice urgent">Reys kechikdi</div> */',
        check:
          "Ikki klass orasida bo‘shliq qoldirsangiz, selektor nimani qidiradi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
