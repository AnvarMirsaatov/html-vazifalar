import { gunzipSync } from "node:zlib";
import {
  tags,
  attributes,
  type DemoLayout,
  type DemoNode,
} from "../features/task/demo/format";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { sections } from "../vazifalar/course";
import { lessons, previewPath, taskPath } from "../features/course/catalog";
import redirects from "../legacy-routes.json";
import sources from "../vazifalar/sources.json";

function checkLayout(file: string) {
  const decoded = gunzipSync(readFileSync(file)).toString();
  assert(!/<(?:html|body|form|script|style)\b/i.test(decoded), file);
  const { body, rules }: DemoLayout = JSON.parse(decoded);
  function checkNode(node: DemoNode) {
    if (typeof node === "string") return;
    const [tag, attrs, styleIds, children] = node;
    assert(tags[tag], file);
    for (const attr in attrs) assert(attributes.includes(attr), file);
    if (attrs.src?.startsWith("/media/"))
      assert(existsSync("public" + attrs.src), attrs.src);
    for (const id of styleIds) assert(rules[id], file);
    children.forEach(checkNode);
  }
  checkNode(body);
}

const unique = (ids: string[]) => {
  assert.equal(
    new Set(ids).size,
    ids.length,
    "Duplicate IDs: " + ids.join(", "),
  );
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
};

unique(sections.map((s) => s.id));
unique(lessons.map((l) => l.id));
const paths = new Set<string>();
const examples = new Set<string>();
const previews = new Set<string>();

for (const lesson of lessons) {
  assert(lesson.tasks.length, lesson.id);
  unique(lesson.tasks.map((t) => t.id));
  for (const task of lesson.tasks) {
    const path = taskPath(lesson, task);
    paths.add(path);
    for (const text of [task.goal, ...Object.values(task.guide)])
      assert(text.trim(), path);
    assert(!examples.has(task.guide.example), "Repeated guide: " + path);
    examples.add(task.guide.example);
    assert(!/<(!doctype|html|body)\b/i.test(task.guide.example), path);
    if (task.target.kind === "figma") {
      assert.equal(new URL(task.target.url).origin, "https://www.figma.com");
    } else {
      const key = lesson.id + "/" + task.id;
      previews.add(key);
      assert(
        existsSync("public" + previewPath(lesson, task)),
        "Missing preview: " + key,
      );
      checkLayout("public" + previewPath(lesson, task));
    }
  }
}
assert.deepEqual(
  previews,
  new Set(Object.keys(sources)),
  "Check vazifalar/sources.json",
);
for (const destination of Object.values(redirects))
  assert(paths.has(destination), destination);
for (const path of readdirSync("public", {
  recursive: true,
  encoding: "utf8",
})) {
  assert(
    !/\.(?:html?|css|tsx?|jsx?|map|zip)$/i.test(path),
    "Remove solution files from public: " + path,
  );
}
console.log(`Checked ${lessons.length} lessons and ${paths.size} tasks.`);
