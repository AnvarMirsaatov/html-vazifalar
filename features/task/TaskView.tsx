import { siteUrl } from "@/lib/site-url";
import type { Lesson, Task } from "@/vazifalar/model";
import { lessonLabel, lessonPath } from "@/features/course/catalog";
import TaskTarget from "./TaskTarget";
import TaskGuide from "./TaskGuide";
import styles from "./task.module.css";

export default function TaskView({
  lesson,
  task,
}: {
  lesson: Lesson;
  task: Task;
}) {
  return (
    <main className={`wrap ${styles.task}`}>
      <div className={styles.trail}>
        <a href={siteUrl(lessonPath(lesson))}>
          ← {lessonLabel(lesson)} · {lesson.title}
        </a>
        <span>{task.level}-daraja</span>
      </div>
      <section className={styles.brief}>
        <h1>{task.title}</h1>
        <p>{task.goal}</p>
      </section>
      <section aria-label="Vazifa namunasi">
        <TaskGuide guide={task.guide} />
        <TaskTarget lesson={lesson} task={task} />
      </section>
    </main>
  );
}
