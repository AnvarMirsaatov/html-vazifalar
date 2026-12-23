import type { Lesson } from "../model";

export default {
  id: "13",
  title: "CSS Position",
  icon: "⌖",
  desc: "relative ota blokni tayanch qiladi. absolute elementni shu blokning kerakli burchagiga joylashtiradi.",
  code: ".card { position: relative; }\n.badge { position: absolute; top: 0; right: 0; }",
  tasks: [
    {
      id: "1",
      title: "Elementlar joylashuvi",
      level: 2,
      goal: "Belgilar, doiralar va kartalarni tayanch bloklarning burchaklari, markazi va chetlariga joylang.",
      guide: {
        topic: "Belgi markazini chetga tushirish",
        explanation:
          "Vaqt chizig‘ida nuqtaning chap cheti dastlab chiziq o‘rtasiga keladi. translateX nuqtaning o‘z eniga nisbatan ishlaydi va markazni to‘g‘rilaydi.",
        example:
          ".timeline { position: relative; }\n.dot {\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}",
        check: "Nuqta enini o‘zgartiring. Uning markazi joyida qolishi kerak.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Position maketi",
      level: 3,
      goal: "Maketdagi ustma-ust elementlarni joylang. Qaysi qatlam qaysi elementni yopishiga e’tibor bering.",
      guide: {
        topic: "Qatlamlar tartibi",
        explanation:
          "Konvertda xat pastda, muhr tepada ko‘rinsin. Bir xil qatlamlash kontekstidagi joylashtirilgan elementlardan z-index qiymati kattarog‘i oldinga chiqadi.",
        example:
          ".envelope { position: relative; }\n.letter { position: absolute; inset: 8px; z-index: 1; }\n.seal { position: absolute; top: 12px; left: 12px; z-index: 2; }",
        check:
          "Qiymatlarni almashtiring va muhrning qaysi qismi ko‘rinishini tekshiring.",
      },
      target: {
        kind: "figma",
        url: "https://www.figma.com/design/VYBPhwa676y3Tzaw9tUs6v/Postion?node-id=0-1&p=f&t=3aNkehurLtuVPqpx-0",
      },
    },
  ],
} satisfies Lesson;
