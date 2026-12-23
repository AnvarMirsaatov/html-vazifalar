import type { Lesson } from "../model";

export default {
  id: "2",
  title: "Matnni formatlash",
  icon: "B",
  desc: "strong muhim so‘zni, em esa urg‘uni bildiradi. mark yordamida matnning bir qismini rang bilan ajrating.",
  code: "<p><strong>Eslatma</strong></p>\n<em>Bugun</em> <mark>HTML</mark> darsi.",
  tasks: [
    {
      id: "1",
      title: "HTML teglari",
      level: 1,
      goal: "Bitta sahifada matnni turli usullarda ajrating. Video va xarita uchun joy qoldiring.",
      guide: {
        topic: "Bir so‘zga ikki xil urg‘u",
        explanation:
          "Taklifnomada muhim ibora ichidagi bitta so‘zni alohida belgilash mumkin. Ichkarida ochilgan tegni birinchi yoping.",
        example:
          "<p>Uchrashuv <strong>faqat <mark>bugun</mark></strong> bo‘ladi.</p>",
        check: "Faqat «bugun» so‘zi rang bilan ajralganini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Matn va sarlavhalar",
      level: 2,
      goal: "Olti darajadagi sarlavhalar ostiga paragraflar yozing. Muhim iboralar va havolani ajrating.",
      guide: {
        topic: "Jumla ichidagi havola",
        explanation:
          "Kutubxona e’lonida faqat bitta ibora bosilishi kerak. Manzilni ochuvchi tegga, o‘quvchiga ko‘rinadigan iborani ikki teg orasiga yozing.",
        example:
          '<p>Bugun <a href="kitoblar.html">yangi kitoblar</a> keldi.</p>',
        check:
          "Havoladan keyingi so‘z ham bosilsa, yopuvchi teg joyini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Frontend asoslari",
      level: 3,
      goal: "Frontend texnologiyalarini bo‘limlarga ajratib tanishtiring. Matndagi atamalar va foydali havolalar ajralib tursin.",
      guide: {
        topic: "Matnning bir qismini bezash",
        explanation:
          "Ob-havo xabarida faqat harorat rangli bo‘lsin. span alohida qator ochmasdan jumladagi kerakli bo‘lakni o‘rab oladi.",
        example:
          '<p>Tog‘da <span style="color: teal">12 °C</span> bo‘ladi.</p>',
        check: "Rang faqat son va birlikka ta’sir qilganini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
