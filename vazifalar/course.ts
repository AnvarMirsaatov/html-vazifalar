import type { CourseSection } from "./model";
import lesson1 from "./asoslar/1-dars";
import lesson2 from "./asoslar/2-dars";
import lesson3 from "./asoslar/3-dars";
import lesson4 from "./asoslar/4-dars";
import lesson5 from "./asoslar/5-dars";
import lesson6 from "./asoslar/6-dars";
import lesson7 from "./asoslar/7-dars";
import lesson8 from "./asoslar/8-dars";
import lesson9 from "./asoslar/9-dars";
import lesson10 from "./asoslar/10-dars";
import lesson10_1 from "./asoslar/10-1-dars";
import lesson11 from "./css/11-dars";
import lesson12 from "./css/12-dars";
import lesson13 from "./css/13-dars";
import lesson14 from "./css/14-dars";
import lesson15 from "./css/15-dars";
import lesson16 from "./css/16-dars";
import lessonflex from "./css/flex";

export const sections: CourseSection[] = [
  {
    id: "asoslar",
    name: "Boshlang‘ich bilimlar",
    lessons: [
      lesson1,
      lesson2,
      lesson3,
      lesson4,
      lesson5,
      lesson6,
      lesson7,
      lesson8,
      lesson9,
      lesson10,
      lesson10_1,
    ],
  },
  {
    id: "css",
    name: "Chuqurlashtirilgan CSS",
    lessons: [
      lesson11,
      lesson12,
      lesson13,
      lesson14,
      lesson15,
      lesson16,
      lessonflex,
    ],
  },
];
