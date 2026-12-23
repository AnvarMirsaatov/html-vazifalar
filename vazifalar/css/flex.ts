import type { Lesson } from "../model";

export default {
  id: "flex",
  title: "Flexbox mashqlari",
  icon: "⇄",
  desc: "flex qiymatlari bo‘sh joyning qanday taqsimlanishini belgilaydi. Quyida asosiy qism yon paneldan ikki baravar ko‘p joy oladi.",
  code: ".layout { display: flex; }\naside { flex: 1; }\nmain { flex: 2; }",
  tasks: [
    {
      id: "1",
      title: "Birinchi qator",
      level: 1,
      goal: "Logotip, menyu va jamoa kartalarini qatorlarga joylang.",
      guide: {
        topic: "Teng kenglikni saqlash",
        explanation:
          "Ikki tarifning matni turli uzunlikda bo‘lishi mumkin. Teng boshlang‘ich o‘lcham va o‘sish ulushi mavjud joyni teng taqsimlaydi.",
        example:
          ".plans { display: flex; gap: 20px; }\n.plan { flex: 1 1 0; min-width: 0; }",
        check:
          "Uchinchi tarifni qo‘shing. Enlarni qo‘lda o‘zgartirishga ehtiyoj bormi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Flex 1 · Bo‘limlar",
      level: 1,
      goal: "Menyu va pastki qism orasida turli miqdordagi kartalardan to‘rtta bo‘lim tuzing.",
      guide: {
        topic: "Qator to‘lganda yangi satr ochish",
        explanation:
          "Meva yorliqlariga eng kichik qulay boshlang‘ich en bering. Navbatdagi yorliq sig‘may qolganda u yangi qatorga o‘tishi kerak.",
        example:
          ".fruit { display: flex; flex-wrap: wrap; gap: 6px; }\n.fruit span { flex: 1 1 110px; }",
        check:
          "Oynani asta toraytiring. Oxirgi yorliq qachon keyingi qatorga tushadi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "3",
      title: "Flex 2 · Kartalar",
      level: 2,
      goal: "Katta va kichik kartalardan iborat bo‘limlarni maketdagidek guruhlang.",
      guide: {
        topic: "Katta blok yonidagi ustun",
        explanation:
          "Musiqa oynasida albom muqovasi chapda, qo‘shiqlar o‘ngda turadi. Qo‘shiqlarni bitta guruhga yig‘ib, unga alohida yo‘nalish bering.",
        example:
          ".album { display: flex; gap: 24px; }\n.tracks { display: flex; flex-direction: column; gap: 6px; }",
        check:
          "Qo‘shiqlar orasidagi masofani o‘zgartiring. Muqovagacha bo‘lgan masofa saqlandimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "4",
      title: "Flex 3 · Xizmatlar",
      level: 2,
      goal: "Xizmatlar, galereya, blog va jamoa bo‘limlarini kartali sahifaga birlashtiring.",
      guide: {
        topic: "Turli rasmlarni bir xil ko‘rsatish",
        explanation:
          "Taomlar menyusida tik va yotiq suratlar bir xil joy egallasin. object-fit tasvir nisbatini saqlab, sig‘magan chetlarini kesadi.",
        example:
          ".dish img {\n  width: 100%;\n  height: 160px;\n  object-fit: cover;\n}",
        check: "Tik surat qo‘shing. U cho‘zildimi yoki chetlari kesildimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "5",
      title: "Flex 4 · Navigatsiya",
      level: 2,
      goal: "Navigatsiya, video, xarita, jamoa va aloqa bo‘limlarining tekislanishini namuna asosida tuzing.",
      guide: {
        topic: "Markazdagi guruhni chetga surmaslik",
        explanation:
          "Hisob tablosida ikki jamoa nomi turlicha uzun. Yon bloklar teng ulush olsa, o‘rtadagi hisob panel markazida qoladi.",
        example:
          ".board { display: flex; align-items: center; }\n.team { flex: 1 1 0; min-width: 0; }\n.team:last-child { text-align: end; }",
        check:
          "Ikkinchi jamoa nomini uzaytiring. O‘rtadagi hisob joyida qoldimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "6",
      title: "Flex 5 · Loyiha",
      level: 3,
      goal: "Kirish qismi, statistika, xizmatlar va loyihalar kartalarini yagona sahifaga yig‘ing.",
      guide: {
        topic: "Turli balandlikdagi matn ostida tugmalar",
        explanation:
          "Mahsulotlar tavsifi har xil uzunlikda bo‘lsa, tugmalar bir chiziqqa tushmaydi. Teng balandlikdagi kartalarda tugma oldidagi bo‘sh joyni avtomatik taqsimlang.",
        example:
          ".product { display: flex; flex-direction: column; }\n.product button { margin-top: auto; }",
        check:
          "Bitta kartaga yana ikki satr qo‘shing. Pastki tugmalar tekis turibdimi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "7",
      title: "Flex 6 · 14 ta mashq",
      level: 3,
      goal: "14 ta joylashuvni takrorlang. Har birida elementlar va bo‘sh joylar o‘rtasidagi farqni kuzating.",
      guide: {
        topic: "Oraliqlarni taqqoslash",
        explanation:
          "Vagon oynalarini teng taqsimlang. space-around da ikki qo‘shni element orasidagi joy chetdagi joydan ikki baravar keng. space-evenly barcha oraliqlarni tenglaydi.",
        example:
          ".train { display: flex; justify-content: space-around; }\n.train.express { justify-content: space-evenly; }",
        check:
          "Bir xil enli ikkita vagonda birinchi oynagacha bo‘lgan masofani solishtiring.",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "8",
      title: "Flex 7 · Portfolio",
      level: 3,
      goal: "Kartalarning yo‘nalishi, o‘sish ulushi, tartibi va individual tekislanishini namuna bo‘yicha bajaring.",
      guide: {
        topic: "Bo‘sh joy ulushini hisoblash",
        explanation:
          "Diagrammadagi ikki bo‘lak 40 px dan boshlanadi. Qolgan joy 1 ga 3 nisbatda tarqaladi. Nisbat faqat qo‘shimcha joyga tegishli.",
        example:
          ".meter { display: flex; width: 200px; }\n.used { flex: 1 1 40px; }\n.free { flex: 3 1 40px; }",
        check:
          "80 px band bo‘lsa, qolgan 120 px dan har bir bo‘lakka qancha tegadi?",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
