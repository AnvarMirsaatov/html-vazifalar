import { checkControls } from "./controls";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  lessons,
  lessonPath,
  taskPath,
  taskCount,
} from "../features/course/catalog";
import redirects from "../legacy-routes.json";
import sources from "../vazifalar/sources.json";

const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const pages = new URL(base).pathname !== "/";
const routeURL = (path: string) => base + path + (pages ? "/" : "");

async function verifyRoutes() {
  for (const [from, to] of Object.entries(redirects)) {
    const result = await fetch(routeURL(from), { redirect: "manual" });
    if (pages) {
      assert.equal(result.status, 200, from);
      assert((await result.text()).includes('href="..' + to + '/"'), from);
      continue;
    }
    assert.equal(result.status, 308, from);
    assert.equal(new URL(result.headers.get("location")!, base).pathname, to);
  }
  for (const file of [
    ...Object.values(sources),
    "style.css",
    "11/style.css",
    "12/classwork.css",
    "vazifalar/sources.json",
    "vazifalar/arxiv/5/homework.html",
    "vazifalar/manbalar/5/homework.html",
  ]) {
    const result = await fetch(base + "/" + file);
    assert.equal(result.status, 404, file);
  }
}

async function smoke() {
  await verifyRoutes();
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [320, 375, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 820 } });
      page.setDefaultTimeout(10000);
      // Do not depend on external video, map or photo providers.
      await page.route("**/*", (route) =>
        new URL(route.request().url()).origin === new URL(base).origin
          ? route.continue()
          : route.abort(),
      );
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(base + "/");
      const cards = page.locator("#vazifalar article");
      assert.equal(await cards.count(), lessons.length);
      assert.equal(await cards.locator("details a").count(), taskCount);
      const expected = lessons
        .flatMap((lesson) => [
          routeURL(lessonPath(lesson)),
          ...lesson.tasks.map((task) => routeURL(taskPath(lesson, task))),
        ])
        .sort();
      for (const selector of ["#vazifalar article a", "dialog details a"]) {
        const hrefs = await page
          .locator(selector)
          .evaluateAll((links) =>
            links.map((link) => (link as HTMLAnchorElement).href),
          );
        assert.deepEqual(hrefs.sort(), expected);
      }
      const fourth = cards.filter({
        has: page.locator('a[href$="/dars/4"], a[href$="/dars/4/"]'),
      });
      await fourth.locator("summary").click();
      await fourth.locator("details a").first().click();
      assert(new URL(page.url()).pathname.includes("/dars/4/"));
      await page.goto(base + "/");
      await page.click("nav button");
      assert.equal(
        await page.locator("dialog details a").count(),
        taskCount + lessons.length,
      );
      await page.keyboard.press("Escape");
      for (const lesson of lessons) {
        await page.goto(routeURL(lessonPath(lesson)));
        assert.equal(
          await page.locator(".intro code").textContent(),
          lesson.code,
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          lesson.id,
        );
        assert.equal(
          await page.locator(".level a").count(),
          lesson.tasks.length,
        );
        const links = await page
          .locator(".level a")
          .evaluateAll((links) =>
            links.map((link) => (link as HTMLAnchorElement).href),
          );
        for (const task of lesson.tasks) {
          const path = taskPath(lesson, task);
          assert(links.includes(routeURL(path)), path);
          const response = await page.goto(routeURL(path));
          assert(response && response.ok(), path);
          const html = await response.text();
          assert(!/Kodni ko‘rish|srcdoc=|<iframe/i.test(html), path);
          const guide = page.locator("main details");
          const example = guide.locator("code");
          assert(!(await example.isVisible()), path);
          await guide.locator("summary").click();
          assert(await example.isVisible(), path);
          assert.equal(await example.textContent(), task.guide.example, path);
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            path,
          );
          if (task.target.kind === "figma") {
            assert.equal(
              await page.locator("main a[target]").getAttribute("href"),
              task.target.url,
            );
          } else {
            const source =
              sources[(lesson.id + "/" + task.id) as keyof typeof sources];
            assert(!html.includes(source), path);
            assert(
              !existsSync("vazifalar/manbalar/" + source) ||
                !readFileSync("vazifalar/manbalar/" + source, "utf8").includes(
                  task.guide.example,
                ),
              path,
            );
            const demo = page.locator('main [data-demo="ready"]');
            await demo.waitFor();
            assert((await demo.boundingBox())!.height > 50, path);
            assert.equal(
              await demo.locator("input, form, img, style, script").count(),
              0,
            );
            assert(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
              path,
            );
          }
          await guide.locator("summary").click();
          assert(!(await example.isVisible()), path);
          if (path === "/dars/4/2") await checkControls(page);
        }
      }
      assert.deepEqual(errors, []);
      console.log(`${taskCount} tasks passed at ${width}px`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
smoke().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
