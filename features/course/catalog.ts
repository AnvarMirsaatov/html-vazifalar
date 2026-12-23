import { sections } from "@/vazifalar/course";
import type { Lesson, Task } from "@/vazifalar/model";

export const lessons = sections.flatMap((section) => section.lessons);
export const taskCount = lessons.reduce(
  (n, lesson) => n + lesson.tasks.length,
  0,
);
export const levels = [
  { id: 1, name: "Oson" },
  { id: 2, name: "O‘rta" },
  { id: 3, name: "Murakkab" },
] as const;

export const lessonLabel = (lesson: Lesson) =>
  lesson.id === "flex" ? "Amaliyot" : lesson.id + "-dars";
export const lessonPath = (lesson: Lesson) => "/dars/" + lesson.id;
export const taskPath = (lesson: Lesson, task: Task) =>
  lessonPath(lesson) + "/" + task.id;
export const previewPath = (lesson: Lesson, task: Task) =>
  `/previews/${lesson.id}/${task.id}.webp`;

export function findLesson(id: string) {
  for (const section of sections) {
    const lesson = section.lessons.find((lesson) => lesson.id === id);
    if (lesson) return { section, lesson };
  }
}
