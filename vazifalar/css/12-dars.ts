import type { Lesson } from "../model";

export default {
  id: "12",
  title: "Flex qatorlari",
  icon: "↵",
  desc: "flex-wrap joy yetmaganda elementlarni keyingi qatorga tushiradi. flex-direction: column ularni ustun bo‘ylab joylaydi.",
  code: ".grid { display: flex; flex-wrap: wrap; }\n.card { display: flex; flex-direction: column; }",
  tasks: [
    {
      id: "1",
      title: "Moslashuvchan bloklar",
      level: 1,
      goal: "Ichma-ich bloklarda qator, ustun va yangi satrga o‘tishni takrorlang.",
      guide: {
        topic: "Ichki va tashqi qatorlar",
        explanation:
          "Taqvimda haftalar ustun bo‘lib, kunlar esa yonma-yon turishi mumkin. Har bir ota blok o‘z ichidagi elementlar yo‘nalishini boshqaradi.",
        example:
          ".month { display: flex; flex-direction: column; }\n.week { display: flex; gap: 4px; }",
        check:
          "Kunlar orasidagi gap haftalar orasidagi masofaga ta’sir qildimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Flexbox maketi",
      level: 2,
      goal: "Figma maketidagi elementlar o‘lchami, joylashuvi va oraliqlarini takrorlang.",
      guide: {
        topic: "Oraliqni to‘g‘ri o‘lchash",
        explanation:
          "Tugmalar guruhida ikki tugma orasidagi masofa va guruhning chetidagi bo‘shliq alohida hisoblanadi. Birinchisi gap, ikkinchisi padding orqali beriladi.",
        example:
          ".remote {\n  display: flex;\n  gap: 8px;\n  padding: 20px;\n}",
        check: "Uchta tugma bo‘lsa, ular orasida nechta gap bor?",
      },
      target: {
        kind: "figma",
        url: "https://www.figma.com/design/oOvoQ1s5DuCzvRfpcqpy5m/FlexBox?node-id=0-1&p=f&t=53FVZBJrGkzs3sW6-0",
      },
    },
    {
      id: "3",
      title: "Tailwind bilan Flexbox",
      level: 3,
      goal: "Tailwind klasslari bilan turli yo‘nalishda tekislangan va bir nechta qatorga o‘tadigan bloklarni tuzing.",
      guide: {
        topic: "Ustun ichidagi asosiy o‘q",
        explanation:
          "Ballar paneli ustun bo‘lsa, justify-end yozuvlarni pastga yig‘adi. items-center esa ularni gorizontal markazlaydi.",
        example:
          '<div class="flex flex-col h-32 justify-end items-center">\n  <b>98</b><span>ball</span>\n</div>',
        check:
          "Tailwind ishlaydigan sahifada flex-col ni olib tashlab, o‘qlarni solishtiring.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
