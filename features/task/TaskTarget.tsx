import { siteUrl } from "@/lib/site-url";
import { existsSync } from "node:fs";
import type { Lesson, Task } from "@/vazifalar/model";
import { previewPath } from "@/features/course/catalog";
import styles from "./task.module.css";

export default function TaskTarget({
  lesson,
  task,
}: {
  lesson: Lesson;
  task: Task;
}) {
  if (task.target.kind === "figma") {
    return (
      <a
        className={styles.figma}
        href={task.target.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Maketni Figma’da ochish ↗
      </a>
    );
  }
  const image = previewPath(lesson, task);
  const mobile = image.replace(".webp", "-mobile.webp");
  return (
    <a
      className={styles.preview}
      href={siteUrl(image)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Namuna rasmini to‘liq o‘lchamda ochish"
    >
      <picture>
        {existsSync("public" + mobile) && (
          <source media="(max-width: 700px)" srcSet={siteUrl(mobile)} />
        )}
        <img src={siteUrl(image)} alt={task.title + " uchun namuna"} />
      </picture>
    </a>
  );
}
