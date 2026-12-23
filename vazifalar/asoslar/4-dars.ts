import type { Lesson } from "../model";

export default {
  id: "4",
  title: "Formalar va bloklar",
  icon: "☑",
  desc: "label ichidagi for qiymati input identifikatoriga mos bo‘lsa, yozuvni bosganda maydon faollashadi. padding blok ichida bo‘sh joy qoldiradi.",
  code: '<label for="ism">Ism</label>\n<input id="ism" style="padding: 8px">',
  tasks: [
    {
      id: "1",
      title: "Kurs mavzulari",
      level: 1,
      goal: "Frontend kursiga tavsif yozing. Mavzular bilan o‘rganish ketma-ketligi ko‘rinishidan farqlansin.",
      guide: {
        topic: "Ro‘yxat turini tanlash",
        explanation:
          "Retseptdagi masalliqlar o‘rni almashishi mumkin. Tayyorlash amallari esa bir-biriga bog‘liq, shuning uchun ularni raqamlang.",
        example:
          "<ul><li>Un</li><li>Suv</li></ul>\n<ol><li>Aralashtiring</li><li>Pishiring</li></ol>",
        check:
          "Birinchi amal oldidan yana bir band qo‘shing. Raqamlar qanday o‘zgardi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Kursga yozilish",
      level: 1,
      goal: "Kursga yozilish formasida bitta to‘lov turi va bir nechta qo‘shimcha xizmatni tanlash mumkin bo‘lsin.",
      guide: {
        topic: "Bitta yoki bir nechta tanlov",
        explanation:
          "Ichimlik hajmi bitta, qo‘shimchalar esa bir nechta bo‘lishi mumkin. Bir xil nomli radio tugmalari bir-birini bekor qiladi. Checkbox mustaqil ishlaydi.",
        example:
          '<label><input type="radio" name="size" value="s"> Kichik</label>\n<label><input type="radio" name="size" value="l"> Katta</label>\n<label><input type="checkbox"> Limon</label>',
        check: "Hajmni almashtirib ko‘ring. Limon tanlovi o‘zgarmasligi kerak.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Frontend kursi",
      level: 2,
      goal: "Kurs e’lonidagi asosiy fikr, mavzular, rasmlar va media bo‘limlarini namuna tartibida joylang.",
      guide: {
        topic: "Chegara qoidalarining tartibi",
        explanation:
          "E’lon taxtasida border bir vaqtning o‘zida uch xususiyatni belgilaydi. Keyingi qoida faqat rangni almashtirsa, qalinlik va chiziq turi saqlanadi.",
        example:
          ".poster {\n  border: 3px dashed navy;\n  border-color: coral;\n}",
        check: "Qoidalar o‘rnini almashtiring. Qaysi rang ko‘rinadi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "4",
      title: "Blok o‘lchamlari",
      level: 2,
      goal: "HTML misollari va media elementlarini bitta kartaga sig‘diring. Ichki va tashqi bo‘shliqlarga e’tibor bering.",
      guide: {
        topic: "Blokning haqiqiy eni",
        explanation:
          "Chipta eniga ichki masofa va chegara ham kirishi kerak. border-box ishlatilganda ularning o‘lchami umumiy endan olinadi.",
        example:
          ".ticket {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 12px;\n  border: 2px solid;\n}",
        check:
          "Birinchi qoidani olib tashlang. Chipta eni necha pikselga ortadi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "5",
      title: "IT Academy formasi",
      level: 2,
      goal: "Akademiya sahifasida ro‘yxatdan o‘tish maydonlari, kurs tavsifi va media bo‘limlarini joylang.",
      guide: {
        topic: "Maydonni yozuv bilan bog‘lash",
        explanation:
          "Pochta jo‘natmasida quti raqamiga tegishli yozuvni bosganda kursor kerakli joyga tushsin. for va id bir xil bo‘lishi kerak.",
        example:
          '<label for="parcel">Quti raqami</label>\n<input id="parcel" name="box">',
        check: "Yozuvni bosib maydon faollashishini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "6",
      title: "Formani CSS bilan bezash",
      level: 3,
      goal: "Akademiya formasini bezang. Matn maydonlari bir xil tekislansin, tanlov tugmalari o‘z o‘lchamini saqlasin.",
      guide: {
        topic: "Faqat kerakli maydonni bezash",
        explanation:
          "Qidiruv oynasida matn maydonini kengaytirish kerak. Atribut selektori shu turdagi elementni ajratib oladi, yonidagi belgilash katagiga ta’sir qilmaydi.",
        example: 'input[type="search"] {\n  width: 80%;\n  padding: 8px;\n}',
        check: "Yoniga checkbox qo‘shib, uning eni o‘zgarmaganini tekshiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "7",
      title: "Beshta turli forma",
      level: 3,
      goal: "Ro‘yxatdan o‘tish, o‘quv markazi, kirish, sport va shaxsiy ma’lumotlar uchun beshta mustaqil forma yarating.",
      guide: {
        topic: "Bir forma uslubini boshqasidan ajratish",
        explanation:
          "Kinoteatrda chipta olish va fikr yozish tugmalari bir sahifada turadi. Selektor boshidagi klass bezak qaysi forma ichida ishlashini belgilaydi.",
        example:
          '<form class="ticket"><button>Band qilish</button></form>\n<form class="review"><button>Baholash</button></form>\n<style>\n  .review button { background: gold; }\n</style>',
        check:
          "Faqat ikkinchi tugma rangini o‘zgartiring. Birinchi tugma avvalgidek qoldimi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
