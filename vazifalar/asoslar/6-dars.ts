import type { Lesson } from "../model";

export default {
  id: "6",
  title: "Jadvallar va media",
  icon: "▦",
  desc: "tr yangi qator ochadi. th ustun sarlavhasini, td esa katakdagi qiymatni bildiradi. iframe orqali boshqa sahifani joylashtiring.",
  code: "<table>\n  <tr><th>Kurs</th></tr>\n  <tr><td>HTML</td></tr>\n</table>",
  tasks: [
    {
      id: "1",
      title: "Jadval, video va xarita",
      level: 2,
      goal: "Jadval, video va xaritani bir sahifada joylang. Jadvalning sarlavhasi va yakuniy qatori aniq farqlansin.",
      guide: {
        topic: "Yakuniy katakni kengaytirish",
        explanation:
          "Xarid ro‘yxatining oxirida «Jami» yozuvi ikki ustun joyini egallaydi. colspan egallangan ustunlar sonini bildiradi, qolgan qiymatlar alohida yoziladi.",
        example:
          '<tr><td>Olma</td><td>2 kg</td><td>18 000</td></tr>\n<tr><th colspan="2">Jami</th><td>18 000</td></tr>',
        check: "Ikki qatorda ham jami uchta ustun joyi bandligini sanang.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Frontend akademiyasi",
      level: 3,
      goal: "Ro‘yxatdan o‘tish va kurs tanlashni ajrating. Talabalar hamda kurs narxlari uchun ikkita jadval yarating.",
      guide: {
        topic: "Mustaqil tanlov guruhlari",
        explanation:
          "Buyurtmada rang va o‘lcham bir-biriga bog‘liq bo‘lmasin. Har bir savolning variantlari bitta nomga ega, ikkinchi savol esa boshqa nom oladi.",
        example:
          '<input type="radio" name="color" value="red"> Qizil\n<input type="radio" name="color" value="blue"> Ko‘k\n<input type="radio" name="length" value="long"> Uzun',
        check: "Uzunlikni tanlaganda rang belgisi yo‘qolmasin.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
