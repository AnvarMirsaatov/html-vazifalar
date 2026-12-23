import type { Lesson } from "../model";

export default {
  id: "16",
  title: "Trafalgar loyihasi",
  icon: "◇",
  desc: "max-width keng ekranlarda kontent enini cheklaydi. Avtomatik yon masofalar blokni markazga joylaydi.",
  code: ".container { width: 90%; max-width: 1120px; margin: 0 auto; }",
  tasks: [
    {
      id: "1",
      title: "Trafalgar maketi",
      level: 3,
      goal: "Trafalgar maketidagi bo‘limlarni bir chiziqda tekislang, xizmat kartalarining oraliqlarini saqlang.",
      guide: {
        topic: "Bir xil kenglikdagi ustunlar",
        explanation:
          "Kitob javoniga uchta kitob sig‘dirish uchun ikkita oraliqni umumiy endan ayiring. Qolgan joyni uchga bo‘ling.",
        example:
          ".shelf { display: flex; flex-wrap: wrap; gap: 12px; }\n.book { flex: 0 0 calc((100% - 24px) / 3); }",
        check: "Oraliq 16 px bo‘lsa, umumiy endan qancha joy ayirasiz?",
      },
      target: {
        kind: "figma",
        url: "https://www.figma.com/file/46u00TKPOMRziC84sbuIUc/TRAFALGAR-MARS?type=design&node-id=0%3A1&mode=design&t=lfvqAHTLwi1uLqgx-1",
      },
    },
  ],
} satisfies Lesson;
