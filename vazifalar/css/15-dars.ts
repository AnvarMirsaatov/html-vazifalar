import type { Lesson } from "../model";

export default {
  id: "15",
  title: "O‘yin sahifasi",
  icon: "▧",
  desc: "Fon rasmini cover bilan blokni to‘ldiradigan qilib kattalashtiring. center rasm markazini ko‘rinadigan joyda saqlaydi.",
  code: '.hero { background: url("game.jpg") center / cover; }',
  tasks: [
    {
      id: "1",
      title: "PUBG sahifasi",
      level: 3,
      goal: "O‘yin sahifasining menyusi va asosiy bannerini maketga moslang. Fon ustidagi matn o‘qilishi kerak.",
      guide: {
        topic: "Fon va matn kontrasti",
        explanation:
          "Sayohat afishasidagi yorqin surat ustiga yarim shaffof qatlam qo‘ying. Ikki fon orasida birinchi yozilgani tepada turadi, matn esa tiniq qoladi.",
        example:
          '.trip {\n  color: white;\n  background: linear-gradient(#0008, #0008),\n    url("tog.jpg") center / cover;\n}',
        check: "Rasmning yorqin joylarida ham sarlavhani o‘qib bo‘ladimi?",
      },
      target: {
        kind: "figma",
        url: "https://www.figma.com/design/9TThfIJENoZMXBdEmWeJWB/Pubg-For-Mars?node-id=4-39&t=nMLgcbm0KCNK82oJ-0",
      },
    },
  ],
} satisfies Lesson;
