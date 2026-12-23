import { siteUrl } from "@/lib/site-url";
import LiveDemo from "./demo/LiveDemo";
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
  return (
    <LiveDemo title={task.title} url={siteUrl(previewPath(lesson, task))} />
  );
}
