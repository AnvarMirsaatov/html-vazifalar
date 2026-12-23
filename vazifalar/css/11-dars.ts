import type { Lesson } from "../model";

export default {
  id: "11",
  title: "Flexbox asoslari",
  icon: "↔",
  desc: "Ota blokka display: flex berilganda ichki elementlar odatda bir qatorga joylashadi. gap ular orasidagi masofani belgilaydi.",
  code: ".row { display: flex; gap: 12px; }\n.row { justify-content: center; }",
  tasks: [
    {
      id: "1",
      title: "Bloklarni qatorga terish",
      level: 1,
      goal: "Menyu bandlari va ikkita rangli blokni namuna bo‘yicha yonma-yon joylang.",
      guide: {
        topic: "Flex qaysi elementga yoziladi?",
        explanation:
          "Asboblar panelida tugmalar yonma-yon turishi uchun ularning umumiy ota elementi flex bo‘ladi. Qoida faqat uning bevosita bolalarini qatorga joylaydi.",
        example:
          '<div class="tools">\n  <button>Kesish</button><button>Bo‘yash</button>\n</div>\n<style>.tools { display: flex; gap: 12px; }</style>',
        check:
          "Tugmalarni bitta ichki blokka o‘rasangiz, gap nimaga ta’sir qiladi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Elementlarni tekislash",
      level: 2,
      goal: "Beshta bo‘limdagi rangli elementlarni namuna bo‘yicha turli yo‘nalishlarda tekislang.",
      guide: {
        topic: "Ikki o‘qni farqlash",
        explanation:
          "Musiqa panelida boshqaruv tugmalari o‘ngda va balandlik bo‘yicha o‘rtada tursin. Oddiy gorizontal qatorda justify-content en bo‘yicha, align-items balandlik bo‘yicha ishlaydi.",
        example:
          ".player {\n  display: flex;\n  height: 90px;\n  justify-content: end;\n  align-items: center;\n}",
        check:
          "Balandlikni ikki baravar oshiring. Tugmalar qaysi yo‘nalishda siljiydi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
