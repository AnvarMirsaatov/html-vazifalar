import type { Lesson } from "../model";

export default {
  id: "7",
  title: "Ro‘yxatlar",
  icon: "≡",
  desc: "ul belgili, ol raqamlangan ro‘yxat yaratadi. Har bir bandni li ichiga yozing.",
  code: "<ol>\n  <li>HTML</li>\n  <li>CSS</li>\n</ol>",
  tasks: [
    {
      id: "1",
      title: "CSS xususiyatlari",
      level: 1,
      goal: "CSS xususiyatlarining har biriga izoh va kichik misol bering. Bandlar bir xil tuzilishda bo‘lsin.",
      guide: {
        topic: "Kod bilan izohni ajratish",
        explanation:
          "Kalkulyator qo‘llanmasida amalning nomi va yozilishi turli maqsadga xizmat qiladi. code ichidagi ifoda oddiy matndan ajralib turadi.",
        example: "<p><b>Qoldiq</b> — <code>17 % 5</code></p>",
        check: "Yana bitta matematik amalni xuddi shu tartibda yozing.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "HTML teglari ro‘yxati",
      level: 2,
      goal: "HTML teglari uchun alohida bo‘limlar yarating. Ro‘yxat, matn va media misollari o‘qishga qulay bo‘lsin.",
      guide: {
        topic: "Tegni matn sifatida chiqarish",
        explanation:
          "Brauzer burchak qavslarini teg deb qabul qiladi. Klaviatura qo‘llanmasida qavslarni ko‘rsatish uchun ularni maxsus belgilar bilan yozing.",
        example:
          "<p>&lt;kbd&gt; tugmani bildiradi.</p>\n<p><kbd>Enter</kbd> ni bosing.</p>",
        check:
          "Birinchi satrda teg nomi, ikkinchisida faqat tugma nomi ko‘rinyaptimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Shaxsiy portfolio",
      level: 2,
      goal: "Portfolio sahifasiga ko‘nikmalar, foydali havola, jadval va media bo‘limini qo‘shing.",
      guide: {
        topic: "Jadval oxiridagi umumiy izoh",
        explanation:
          "Teatr jadvalidagi ikkita ustunga bitta eslatma tegishli. Yakuniy qatordagi katak ikki ustunga yoyilsa, yonida ortiqcha bo‘sh katak qolmaydi.",
        example:
          '<table>\n  <tr><th>Spektakl</th><th>Vaqt</th></tr>\n  <tr><td colspan="2">Kirish bepul</td></tr>\n</table>',
        check:
          "Uchinchi ustun paydo bo‘lsa, izoh nechta ustunni egallashi kerak?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "4",
      title: "Digital Academy",
      level: 3,
      goal: "Akademiya bo‘limlari, media va o‘quvchilar jadvalini bir xil uslubdagi kartalarda ko‘rsating.",
      guide: {
        topic: "Bir xil uslubni qayta ishlatish",
        explanation:
          "Kutubxona javonlarida ichki ma’lumot turlicha bo‘lsa ham, tashqi bloklar bir xil ko‘rinishi mumkin. Umumiy klassni har bir javonning tashqi elementiga qo‘ying.",
        example:
          '<section class="shelf">Romanlar</section>\n<section class="shelf">She’rlar</section>\n<style>.shelf { border: 1px solid teal; padding: 8px; }</style>',
        check:
          "Yana bitta javon qo‘shing. CSS qoidasini takrorlash kerak bo‘ldimi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
