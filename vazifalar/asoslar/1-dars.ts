import type { Lesson } from "../model";

export default {
  id: "1",
  title: "Sarlavha va matn",
  icon: "H₁",
  desc: "h1 sahifaning asosiy sarlavhasini, h2 esa bo‘lim nomini bildiradi. Har bir yangi fikrni p tegida yozing.",
  code: "<h1>Portfolio</h1>\n<h2>Men haqimda</h2>\n<p>Men dasturchiman.</p>",
  tasks: [
    {
      id: "1",
      title: "Dasturchi portfoliosi",
      level: 1,
      goal: "Shaxsiy portfolio tuzing. Loyiha nomlari va tavsiflarining qaysi bo‘limga tegishli ekani ko‘rinib tursin.",
      guide: {
        topic: "Sarlavha va oddiy matn",
        explanation:
          "Oshxona kitobida taom nomi yangi bo‘limni boshlaydi. Pishirish vaqti esa shu bo‘limdagi oddiy ma’lumot.",
        example:
          "<h1>Oshxona kitobi</h1>\n<h2>Olmali pirog</h2>\n<p>Pishirish vaqti 35 daqiqa.</p>",
        check:
          "Yana bitta taom qo‘shsangiz, uning nomi qaysi darajada bo‘ladi?",
      },
      target: {
        kind: "preview",
      },
    },
    {
      id: "2",
      title: "Dasturchining kasbiy yo‘li",
      level: 2,
      goal: "Dasturchining o‘rganish bosqichlarini va har bir bosqichdagi mavzularni tartib bilan ko‘rsating.",
      guide: {
        topic: "Ichma-ich mavzular",
        explanation:
          "Sayohat rejasida kunlar teng darajada turadi. Kun ichidagi manzil bir pog‘ona pastda bo‘ladi. Keyingi kun boshlanganda oldingi darajaga qayting.",
        example:
          "<h1>Sayohat</h1>\n<h2>Birinchi kun</h2>\n<h3>Registon</h3>\n<h2>Ikkinchi kun</h2>",
        check: "Ikkinchi kun ostiga ikkita teng darajali manzil yozing.",
      },
      target: {
        kind: "preview",
      },
    },
  ],
} satisfies Lesson;
