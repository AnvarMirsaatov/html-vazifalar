import { siteUrl } from "@/lib/site-url";
import type { CourseSection, Lesson } from "@/vazifalar/model";
import { levels, lessonLabel, taskPath } from "./catalog";

export default function LessonView({
  section,
  lesson,
}: {
  section: CourseSection;
  lesson: Lesson;
}) {
  return (
    <main className="wrap lesson">
      <a href={siteUrl("/#" + section.id)}>← {section.name}</a>
      <section className="intro">
        <div>
          <small>{lessonLabel(lesson)}</small>
          <h1>{lesson.title}</h1>
          <p>{lesson.desc}</p>
        </div>
        <pre>
          <code>{lesson.code}</code>
        </pre>
      </section>
      <h2>Vazifalar</h2>
      {levels.map(({ id, name }) => {
        const tasks = lesson.tasks.filter((t) => t.level === id);
        if (!tasks.length) return null;
        return (
          <section key={id} className="level" data-level={id}>
            <h3>
              {id}-daraja · {name}
            </h3>
            {tasks.map((task) => (
              <a key={task.id} href={siteUrl(taskPath(lesson, task))}>
                {task.title}
                <span>{task.target.kind === "figma" ? "Figma →" : "→"}</span>
              </a>
            ))}
          </section>
        );
      })}
    </main>
  );
}
