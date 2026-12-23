import type { Lesson } from "../model";

export default {
  id: "5",
  title: "Forma maydonlari",
  icon: "@",
  desc: "type maydon qabul qiladigan ma’lumot turini belgilaydi. required bo‘sh maydon bilan formani yuborishni to‘xtatadi.",
  code: '<form>\n  <input type="email" required>\n  <button>Yuborish</button>\n</form>',
  tasks: [
    {
      id: "1",
      title: "Kurs sahifasi",
      level: 1,
      goal: "Kurs tavsifi va mediadagi ma’lumotlarga mos yo‘nalish tanlash formasini yarating.",
      guide: {
        topic: "Ko‘rinadigan nom va yuboriladigan qiymat",
        explanation:
          "Kutubxona filialining to‘liq nomini o‘quvchi ko‘radi. Dasturga esa qisqa qiymat yuboriladi. select nomi tanlovning kalitidir.",
        example:
          '<select name="branch">\n  <option value="n">Shimoliy filial</option>\n  <option value="s">Janubiy filial</option>\n</select>',
        check: "Janubiy filial tanlansa, branch qanday qiymat oladi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Ro‘yxatdan o‘tish",
      level: 2,
      goal: "Shaxsiy ma’lumotlar va tanlovlarga ega forma tuzing. Yuborish va tiklash tugmalari turli vazifani bajarsin.",
      guide: {
        topic: "Boshlang‘ich holatni tiklash",
        explanation:
          "Savatdagi mahsulot miqdori avval ikkita. Reset tugmasi maydonni boshlang‘ich qiymatga qaytaradi. Tugma qaysi formaga tegishli ekani muhim.",
        example:
          '<form>\n  <input type="number" value="2">\n  <button type="reset">Qaytarish</button>\n</form>',
        check: "Miqdorni 7 ga almashtirib, tugmani bosing. Maydon bo‘shaydimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "CSS bilan forma",
      level: 3,
      goal: "Kurs bo‘limlari va forma elementlariga umumiy uslub bering. Turli maydonlarning tashqi eni teng bo‘lsin.",
      guide: {
        topic: "Bir xil enli turli maydonlar",
        explanation:
          "Yetkazib berish oynasida manzil satri va izoh maydoni turlicha ichki masofaga ega. Umumiy qoida ikkala elementning tashqi enini tenglashtiradi.",
        example:
          ".delivery input,\n.delivery textarea {\n  width: 100%;\n  box-sizing: border-box;\n}",
        check:
          "Izoh maydonining ichki masofasini oshirib, ikki chetini taqqoslang.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "4",
      title: "Akademiya sahifasi",
      level: 3,
      goal: "Akademiya jadvalidagi qatorlarni rang bilan farqlang. Formada ta’lim turi va yo‘nalishlarni tanlash mumkin bo‘lsin.",
      guide: {
        topic: "Faqat ma’lumot qatorlarini ranglash",
        explanation:
          "Musobaqa natijalarida har ikkinchi qator ajralib tursin. Hisobni tbody ichida boshlash sarlavhani sanashdan chiqaradi.",
        example:
          ".scores tbody tr:nth-child(even) {\n  background: lavender;\n}",
        check:
          "Yuqoriga yangi qator qo‘shib, ranglar qanday almashishini kuzating.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
