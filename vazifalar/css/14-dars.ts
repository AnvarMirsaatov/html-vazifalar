import type { Lesson } from "../model";

export default {
  id: "14",
  title: "Flexbox maketi",
  icon: "⇆",
  desc: "space-between birinchi va oxirgi elementni ikki chetga suradi. align-items: center qator ichida ularni vertikal markazlaydi.",
  code: "header { display: flex; align-items: center; justify-content: space-between; }",
  tasks: [
    {
      id: "1",
      title: "Mars maketi",
      level: 2,
      goal: "Mars maketini bo‘limlarga ajratib, qatorlar va ichki guruhlar joylashuvini takrorlang.",
      guide: {
        topic: "Elementlar guruhini birga surish",
        explanation:
          "Pochta oynasida «Javob» va «Ulashish» yonma-yon qolsin, sana esa qarama-qarshi chetga o‘tsin. Avtomatik tashqi masofa ortiqcha joyni oladi.",
        example:
          ".mail { display: flex; gap: 10px; }\n.mail time { margin-inline-start: auto; }",
        check: "Sanani oxirgi element qilib, oynani toraytirib ko‘ring.",
      },
      target: {
        kind: "figma",
        url: "https://www.figma.com/design/3wENG88C5zqGPML5DG2hEQ/FlexBox--Mars-?node-id=1-2&t=7vfoB0MyhpZDIgOb-0",
      },
    },
  ],
} satisfies Lesson;
