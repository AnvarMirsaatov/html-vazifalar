import type { Lesson } from "../model";

export default {
  id: "10",
  title: "HTML va CSS amaliyoti",
  icon: "</>",
  desc: "Bo‘limlarni id bilan belgilang. Havolada # va bo‘lim nomini yozsangiz, brauzer shu joyga o‘tadi.",
  code: '<a href="#kurs">Kursga o‘tish</a>\n<section id="kurs">HTML kursi</section>',
  tasks: [
    {
      id: "1",
      title: "Akademiya va portfolio",
      level: 2,
      goal: "Xizmat kartalari, narxlar jadvali, portfolio va aloqa formasidan iborat sahifa tuzing.",
      guide: {
        topic: "Bir xil tuzilishdagi kartalar",
        explanation:
          "Muzqaymoq menyusidagi ta’mlar alohida bloklarda turadi. Umumiy klass kartaga, ichki selektor esa faqat uning narxiga ta’sir qiladi.",
        example:
          '<article class="flavour">Vanil <b>12 000</b></article>\n<style>\n  .flavour { padding: 12px; }\n  .flavour b { color: teal; }\n</style>',
        check: "Karta tashqarisidagi qalin matn avvalgi rangida qoldimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "To‘liq amaliy sahifa",
      level: 3,
      goal: "HTML va CSS bo‘yicha amaliy sahifa tuzing. Har bir mavzuni izoh va namuna bilan ko‘rsating.",
      guide: {
        topic: "Katta sahifada uslublarni cheklash",
        explanation:
          "Bitta qoida sahifadagi barcha maydonlarni o‘zgartirishi mumkin. So‘rovnomada faqat son kiritiladigan maydonni tanlash uchun klass bilan atributni birga ishlating.",
        example:
          '.poll input[type="number"] {\n  width: 5em;\n  text-align: center;\n}',
        check:
          "So‘rovnomadan tashqaridagi son maydoni o‘zgarmaganini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
