import type { Lesson } from "../model";

export default {
  id: "10-1",
  title: "CSS Box Model",
  icon: "□",
  desc: "padding kontent va chegara orasidagi masofani belgilaydi. border chegarani chizadi. margin qo‘shni bloklarni ajratadi.",
  code: ".box { padding: 12px; border: 2px solid; margin: 16px; }",
  tasks: [
    {
      id: "1",
      title: "Blok chegaralari",
      level: 2,
      goal: "Blokning ichki masofasi, chegarasi va tashqi oralig‘i o‘lchamga qanday ta’sir qilishini namunadagi bloklar orqali ko‘rsating.",
      guide: {
        topic: "Umumiy enni hisoblash",
        explanation:
          "Rasm ramkasida content-box berilgan bo‘lsa, ikkala tomondagi ichki masofa va chegara rasm eniga qo‘shiladi. Tashqi oraliq bu hisobga kirmaydi.",
        example:
          ".frame {\n  box-sizing: content-box;\n  width: 100px;\n  padding: 6px;\n  border: 2px solid;\n}",
        check: "Ramka chetidan chetigacha 116 px chiqishini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Robot Kids Club",
      level: 3,
      goal: "Robot klubining matn, ro‘yxat, media, jadval va formalarini bir xil ko‘rinishdagi bo‘limlarga ajrating.",
      guide: {
        topic: "Konteynerni markazlash",
        explanation:
          "Ko‘rgazma afishasi tor ekranda kichrayishi, keng ekranda esa markazda qolishi kerak. Cheklangan endan ortgan bo‘sh joy ikki chetga teng bo‘linadi.",
        example:
          ".exhibit {\n  width: 90%;\n  max-width: 680px;\n  margin-inline: auto;\n}",
        check: "Oynani kengaytiring. Qaysi paytda afisha o‘sishdan to‘xtaydi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
