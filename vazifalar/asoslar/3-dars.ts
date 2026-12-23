import type { Lesson } from "../model";

export default {
  id: "3",
  title: "Multimedia va ranglar",
  icon: "▶",
  desc: "img rasmni ko‘rsatadi. alt rasm ochilmaganda uning mazmunini bildiradi. CSS orqali matn rangini o‘zgartiring.",
  code: '<img src="/img.jpg" alt="Ustoz">\n<p style="color: blue">Kurs haqida</p>',
  tasks: [
    {
      id: "1",
      title: "Rangli matn",
      level: 1,
      goal: "Rangli sarlavha, doira va chegarali matn blokini namuna bo‘yicha markazlang.",
      guide: {
        topic: "Burchakni yumaloqlash",
        explanation:
          "Profil rasmi kvadrat bo‘lsa, burchak radiusini 50% qilish doira hosil qiladi. Tomonlari teng bo‘lmasa, xuddi shu qoida oval hosil qiladi.",
        example:
          ".avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n}",
        check: "Faqat enini 96 px qiling va shaklni solishtiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Teglar va ularning vazifalari",
      level: 1,
      goal: "HTML teglarining vazifasini matn, ro‘yxat, rasm va havola misollarida ko‘rsating.",
      guide: {
        topic: "Sahifa ichida bir joyga o‘tish",
        explanation:
          "Muzey sahifasida yo‘nalish havolasi ish vaqti bo‘limiga olib boradi. Havoladagi # dan keyingi nom manzildagi id bilan bir xil bo‘lishi kerak.",
        example:
          '<a href="#soat">Qachon ochiq?</a>\n<h2 id="soat">Ish vaqti</h2>',
        check: "Manzildagi harflardan birini almashtirsangiz nima bo‘ladi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Rasm, video va matn",
      level: 2,
      goal: "Matn orasiga video va xarita joylang. Har bir media bo‘lagi yonida unga tegishli izoh bo‘lsin.",
      guide: {
        topic: "Boshqa sahifani joylash",
        explanation:
          "O‘yin natijalarini alohida faylda saqlash mumkin. iframe shu hujjatni belgilangan joyda ko‘rsatadi. Tashqi xizmatda joylash uchun berilgan manzilni tanlang.",
        example:
          '<iframe src="hisob.html" title="O‘yin hisobi"\n  width="280" height="140"></iframe>',
        check:
          "Manzilni brauzerda tekshiring. Ayrim saytlar o‘z sahifasini joylashga ruxsat bermaydi.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "4",
      title: "Rangli bo‘limlar",
      level: 2,
      goal: "To‘rtta bo‘limdagi shakllar o‘lchamini bir xil saqlang va har bir bo‘limni boshqa rangda ko‘rsating.",
      guide: {
        topic: "Bir elementda ikkita klass",
        explanation:
          "Do‘kon yorlig‘ining umumiy ko‘rinishini bir klass beradi. Chegirma belgisi uchun ikkinchi klass faqat rangni o‘zgartiradi.",
        example:
          '<span class="tag sale">−20%</span>\n<style>\n  .tag { padding: 6px; }\n  .sale { background: gold; }\n</style>',
        check: "Ikkinchi klassni olib tashlang. Ichki masofa saqlanib qoldimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "5",
      title: "Texnologiyalar olami",
      level: 3,
      goal: "Kompyuter qurilmalarini guruhlang. Rasmlar va jadval yordamida ularni taqqoslash imkonini bering.",
      guide: {
        topic: "Jadval ustunlarini moslash",
        explanation:
          "Poyezd jadvalida har bir satr bir xil tartibga ega. Bekat ostida bekat, vaqt ostida vaqt turishi uchun har bir qiymatga bittadan katak oching.",
        example:
          "<table>\n  <tr><th>Bekat</th><th>Vaqt</th></tr>\n  <tr><td>Chust</td><td>09:15</td></tr>\n</table>",
        check: "Yangi ustun qo‘shsangiz, ma’lumot qatoriga ham katak qo‘shing.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
