# KodLab

**[Saytni ochish](https://anvarmirsaatov.github.io/html-vazifalar/)** · [Vazifalar](https://anvarmirsaatov.github.io/html-vazifalar/#vazifalar)

HTML va CSS mashqlari uchun Next.js ilovasi. `npm ci` bilan paketlarni o‘rnating, keyin `npm run dev` orqali ishga tushiring. Mahalliy manzil [localhost:3000](http://localhost:3000).

## Tuzilishi

| Joy | Vazifasi |
| --- | --- |
| `app/` | Sahifa manzillari, parametrlarni tekshirish va umumiy sahifa tuzilishi |
| `components/` | Umumiy interaktiv komponentlar |
| `vazifalar/model.ts` | Dars, vazifa va qo‘llanma turlari |
| `vazifalar/course.ts` | Bo‘limlar va darslar tartibi |
| `vazifalar/asoslar/` | 1–10 va 10-1-darslarning izohlari, vazifalari va qo‘llanmalari |
| `vazifalar/css/` | 11–16-darslar va Flexbox mashqlari |
| `vazifalar/manbalar/` | Asl mashqlar va ularga tegishli fayllar, faqat muallif kompyuterida |
| `features/course/` | Kurs katalogi, navigatsiya, bosh sahifa va dars sahifasi |
| `features/task/` | Vazifa sharti, ochiladigan qo‘llanma va rasm yoki Figma havolasi |
| `vazifalar/sources.json` | Muallif kompyuteridagi HTML fayllari va vazifa identifikatorlari |
| `scripts/previews.ts` | Chrome yordamida oldindan namuna rasmlarini tayyorlash |
| `public/previews/` | Brauzerga yuboriladigan WebP rasmlar |
| `legacy-routes.json` | Eski sahifalardan hozirgi manzillarga yo‘naltirish |

## Vazifa qo‘shish

1. Tegishli darsni `vazifalar/asoslar/` yoki `vazifalar/css/` ichidan tanlang. Yangi dars uchun mavjud fayldan andoza oling va uni `vazifalar/course.ts` dagi kerakli bo‘limga kiriting.
2. Vazifaga dars ichida takrorlanmaydigan `id` bering. Masalan, 4-darsdagi 8-vazifa manzili `/dars/4/8` bo‘ladi. Tartibni o‘zgartirganda eski identifikatorlarni saqlang.
3. `goal` maydonida natijani tasvirlang. `guide` ichida murakkab tushuncha, qisqa izoh, boshqa mavzudagi misol va o‘quvchi sinab ko‘radigan savolni yozing. Bu maydonlar o‘quvchiga ko‘rinadi.
4. Figma uchun `target: { kind: "figma", url: "..." }` yetarli. Mahalliy mashqni masalan `vazifalar/manbalar/4/yangi.html` fayliga saqlang, `target: { kind: "preview" }` ni yozing va `vazifalar/sources.json` ga masalan `"4/8": "4/yangi.html"` qo‘shing.
5. Chrome o‘rnatilgan kompyuterda `npm run previews -- 4/8` ni ishga tushiring. HTML yoki CSS o‘zgarganda rasmni qayta yarating. Barcha rasmlar uchun `npm run previews` ishlaydi. Yangi WebP fayllarni loyiha bilan birga saqlang.

## Yechimlarni saqlash

Next.js sahifalari asl vazifalarning HTML va CSS fayllarini o‘qimaydi. Asl manbalar `vazifalar/manbalar/` ichida, eski nusxalar `vazifalar/arxiv/` ichida saqlanadi. Bu ikki papka Git orqali yuborilmaydi. Ularning zaxira nusxasini yopiq joyda saqlang. Ushbu fayllarga kirish huquqi bor odam yechimni o‘qiy oladi. Loyiha ildizini oddiy statik server bilan ommaga ochmang.

Namuna rasmi interaktiv emas. Joylashtirilgan video va xaritalar o‘rnida belgilar, yuklanmagan surat o‘rnida vaqtinchalik rasm ko‘rsatiladi. Kichik ekranga sig‘adigan mashqlar uchun qo‘shimcha mobil rasm yaratiladi. Rasmni bosish orqali katta nusxani ochish mumkin.

## Tekshiruv

- `npm test` darslar, vazifa identifikatorlari, qo‘llanmalar, rasmlar va ochiq fayllarni tekshiradi.
- `npm run lint` TypeScript xatolarini tekshiradi.
- `npm run build` avtomatik tekshiruvdan keyin sahifalarni yig‘adi. Tayyor rasmlar mavjud bo‘lsa, yig‘ish uchun Chrome talab qilinmaydi.
- `npm start` bilan serverni ishga tushiring. Ikkinchi terminalda `npm run test:browser` barcha sahifalarni Chrome’da ikki ekran o‘lchamida tekshiradi. Boshqa port uchun `BASE_URL=http://127.0.0.1:3147 npm run test:browser` ishlating.


## GitHub Pages

`main` tarmog‘ida ilova, qo‘llanmalar va tayyor rasmlar turadi. `gh-pages` tarmog‘iga faqat `out/` ichidagi statik sayt chiqadi. GitHub Pages manbasi `gh-pages` tarmog‘ining ildizi.

1. `npm run build:pages` saytni `/html-vazifalar/` manzili uchun tayyorlaydi va eski sahifalarga yo‘naltirishlarni yaratadi.
2. `npm run deploy` qayta yig‘ib, GitHub Pages tarmog‘iga nashr qiladi. Bu buyruq `main` tarmog‘ini o‘zgartirmaydi.
3. Sayt yangilangach, [bosh sahifa](https://anvarmirsaatov.github.io/html-vazifalar/) va [4-dars](https://anvarmirsaatov.github.io/html-vazifalar/dars/4/) havolalarini tekshiring.
