import { siteUrl } from "@/lib/site-url";
import type { CourseSection } from "@/vazifalar/model";
import { sections } from "@/vazifalar/course";
import { lessonPath, lessonLabel, taskCount } from "./catalog";
export default function Home() {
  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <small>
            <i /> FRONTEND KURSI
          </small>
          <h1>
            HTML <span>&</span> CSS
          </h1>
          <p>
            Ilk tegingdan to‘liq veb-sahifagacha. Mavzuni o‘rgan, misolni ko‘r
            va o‘z darajangdagi vazifani tanla.
          </p>
          <a className="cta" href="#vazifalar">
            Vazifalarga o‘tish　↓
          </a>
        </div>
        <img src={siteUrl("/layers.svg")} alt="" />
      </section>
      <section id="vazifalar">
        <div className="bar">
          <h2>Vazifalar</h2>
          <span>{taskCount} ta vazifa</span>
        </div>
        {sections.map((section, index) => (
          <LessonGroup
            key={section.id}
            section={section}
            next={sections[index + 1] ?? sections[0]}
          />
        ))}
      </section>
    </main>
  );
}

function LessonGroup({
  section,
  next,
}: {
  section: CourseSection;
  next: CourseSection;
}) {
  return (
    <section className="group" id={section.id}>
      <h3>
        {section.name}
        {next !== section && (
          <a href={"#" + next.id}>
            {next.name} {next === sections[0] ? "↑" : "↓"}
          </a>
        )}
      </h3>
      <div className="cards">
        {section.lessons.map((lesson) => (
          <a key={lesson.id} href={siteUrl(lessonPath(lesson))}>
            <b>{lesson.icon}</b>
            <div>
              <small>
                {lessonLabel(lesson)} · {lesson.tasks.length} ta vazifa
              </small>
              <strong>{lesson.title}</strong>
            </div>
            <em>↗</em>
          </a>
        ))}
      </div>
    </section>
  );
}
