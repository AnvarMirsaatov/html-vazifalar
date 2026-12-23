import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { lessons, taskPath, lessonPath } from "../features/course/catalog";
import redirects from "../legacy-routes.json";

// GitHub Pages serves files without a redirect server.
for (const lesson of lessons) {
  for (const path of [
    lessonPath(lesson),
    ...lesson.tasks.map((task) => taskPath(lesson, task)),
  ]) {
    assert(
      existsSync(join("out", path, "index.html")),
      "Missing export: " + path,
    );
  }
}
for (const [source, destination] of Object.entries(redirects)) {
  const dir = join("out", source);
  const url = ".." + destination + "/";
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html><html lang="uz"><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${url}"><title>KodLab</title><a href="${url}">Vazifani ochish</a></html>`,
  );
}
