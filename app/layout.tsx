import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import CourseMenu from "@/features/course/CourseMenu";
export const metadata = {
  title: "KodLab — HTML va CSS",
  description: "Darslar va amaliy vazifalar",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>
        <header>
          <div className="wrap bar">
            <a className="logo" href={siteUrl("/")}>
              <b>&lt;/&gt;</b>KodLab
            </a>
            <nav>
              <a href={siteUrl("/")}>Bosh sahifa</a>
              <a href={siteUrl("/#vazifalar")}>Vazifalar</a>
              <CourseMenu />
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
