import type { Lesson } from "../model";

export default {
  id: "9",
  title: "Sahifani bezash",
  icon: "Aa",
  desc: "body uchun umumiy fon tanlang. margin sahifa chetida tashqi bo‘sh joy qoldiradi.",
  code: "body { background: #eef2ff; }\nh2 { margin: 20px 0; }",
  tasks: [
    {
      id: "1",
      title: "Sahifa tuzilishi",
      level: 1,
      goal: "O‘qituvchi kartalari va jadvalni bitta sahifada ko‘rsating. Rasmlar karta chegarasidan chiqmasin.",
      guide: {
        topic: "Rasmni kesmasdan kichraytirish",
        explanation:
          "Albomga katta surat tushganda uni konteyner enidan oshirmang. Balandlik avtomatik hisoblansa, surat cho‘zilib ketmaydi.",
        example: ".album img {\n  max-width: 100%;\n  height: auto;\n}",
        check: "Albomni toraytirganda surat nisbati saqlanishini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Frontend sahifasi",
      level: 2,
      goal: "Frontend kurslari, o‘qituvchilar, talabalar jadvali va ro‘yxatdan o‘tish formasini joylang.",
      guide: {
        topic: "Yonma-yon kataklar chegarasi",
        explanation:
          "Shaxmat natijalari jadvalida ikki qo‘shni katakning cheti qo‘shaloq ko‘rinishi mumkin. Chegaralarni birlashtirish qoidasini jadvalning o‘ziga yozing.",
        example:
          ".chess { border-collapse: collapse; }\n.chess th, .chess td { border: 1px solid silver; }",
        check:
          "Birinchi qoidani vaqtincha olib, o‘rtadagi chiziqlarni solishtiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Portfolio va aloqa",
      level: 3,
      goal: "Kurslar jadvali, ish namunalari va aloqa formasini bir xil dizaynda tayyorlang.",
      guide: {
        topic: "Tugmaning turli holatlari",
        explanation:
          "Pleyerdagi tugmaga sichqoncha olib borilganda yoki klaviatura bilan o‘tilganda rang o‘zgarsin. Har ikki holatga bitta qoida yetadi.",
        example:
          ".play { background: teal; color: white; }\n.play:hover, .play:focus-visible {\n  background: indigo;\n}",
        check: "Tab tugmasi bilan o‘tganda ham rang almashadimi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
