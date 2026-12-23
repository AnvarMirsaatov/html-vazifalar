import { siteUrl } from "@/lib/site-url";
import { sections } from "@/vazifalar/course";
import { lessonLabel, lessonPath, taskPath } from "./catalog";
import Menu from "@/components/Menu";

export default function CourseMenu() {
  return (
    <Menu>
      {sections.map((section) => (
        <section key={section.id}>
          <h3>{section.name}</h3>
          {section.lessons.map((lesson) => (
            <details key={lesson.id}>
              <summary>
                {lessonLabel(lesson)} · {lesson.title}
              </summary>
              <a href={siteUrl(lessonPath(lesson))}>Mavzu va misol →</a>
              {lesson.tasks.map((task) => (
                <a key={task.id} href={siteUrl(taskPath(lesson, task))}>
                  {task.level}-daraja · {task.title}
                </a>
              ))}
            </details>
          ))}
        </section>
      ))}
    </Menu>
  );
}
