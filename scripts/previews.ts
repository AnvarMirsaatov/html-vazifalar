import { chromium } from "playwright-core";
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import postcss from "postcss";
import tailwind from "tailwindcss";
import sources from "../vazifalar/sources.json";
import {
  tags,
  attributes,
  type DemoLayout,
  type DemoNode,
} from "../features/task/demo/format";

const originals = "vazifalar/manbalar";

async function prepare(file: string) {
  let html = await readFile(file, "utf8");
  for (const [link, href] of html.matchAll(
    /<link\b[^>]*href="([^"]+\.css)"[^>]*>/gi,
  )) {
    const css = join(dirname(file), href);
    html = html.replace(
      link,
      existsSync(css) ? `<style>${await readFile(css, "utf8")}</style>` : "",
    );
  }
  if (html.includes("cdn.tailwindcss.com")) {
    const { css } = await postcss([
      tailwind({ content: [{ raw: html, extension: "html" }] }),
    ]).process("@tailwind base; @tailwind utilities;", { from: undefined });
    html = html.replace("</head>", `<style>${css}</style></head>`);
  }
  return html;
}

// Runs inside the offline compiler's Chromium tab. Resolve the cascade there,
// retaining percentages and auto sizes so the preview can reflow on phones.
function compile({
  tags,
  attributes,
}: {
  tags: string[];
  attributes: string[];
}): DemoLayout {
  document.querySelectorAll("nav").forEach((nav) => {
    if (nav.querySelector('a[href*=".html"]')) nav.remove();
  });
  document.querySelectorAll("script,link").forEach((el) => el.remove());
  const properties = new Map<Element, Set<string>>();
  const states = new Map<Element, Array<[string, string, string]>>();
  for (const sheet of document.styleSheets) {
    for (const rule of sheet.cssRules) {
      if (!(rule instanceof CSSStyleRule)) continue;
      for (const part of rule.selectorText.split(",")) {
        const selector = part.trim();
        if (selector.includes("::") || selector.startsWith(":")) continue;
        const state =
          selector.match(/:(hover|focus|active|checked)$/)?.[0] ?? "";
        const targets = document.querySelectorAll(
          state ? selector.slice(0, -state.length) : selector,
        );
        for (const el of targets) {
          if (!properties.has(el)) properties.set(el, new Set());
          for (const key of rule.style) {
            if (key.startsWith("--")) continue;
            if (state) {
              if (!states.has(el)) states.set(el, []);
              states
                .get(el)!
                .push([key, rule.style.getPropertyValue(key), state]);
            } else properties.get(el)!.add(key);
          }
        }
      }
    }
  }
  const rules: DemoLayout["rules"] = [];
  const indexes = new Map<string, number>();
  const ids = new Map<string, string>();
  const tree = {
    remap(value: string) {
      if (!ids.has(value)) ids.set(value, "k" + ids.size);
      return ids.get(value)!;
    },
    walk(el: HTMLElement): DemoNode {
      const tag = tags.indexOf(
        el === document.body
          ? "div"
          : el.classList.contains("btn")
            ? "button"
            : el.localName,
      );
      if (tag === -1) throw new Error("Unsupported tag " + el.localName);
      const attrs: Record<string, string> = {};
      for (const key of attributes) {
        let value = el.getAttribute(key);
        if (value === null) continue;
        if (key === "id" || key === "for" || key === "name")
          value = this.remap(value);
        if (key === "src") {
          if (/^(\.\.\/)?img\.jpg$/.test(value)) value = "/media/img.jpg";
          if (/^(\.\.\/movie|sample)\.mp4$/.test(value))
            value = "/media/movie.mp4";
          if (
            /^p[1-4]\.jpg$/.test(value) ||
            value.includes("via.placeholder.com")
          )
            value = "/media/placeholder.svg";
          if (!value.startsWith("/media/") && !value.startsWith("https://"))
            continue;
        }
        if (key === "href") {
          if (value.startsWith("#") && value.length > 1)
            value = "#" + this.remap(value.slice(1));
          else if (!value.startsWith("https://")) value = "#";
        }
        attrs[key] = value;
      }
      // Only wrap wide layout groups, not the small flex alignment drills.
      if (
        el.matches(
          ".navbar, .navbar > div:has(a), .header, .footer, .menu, .footer-menu, .ota_card, .hero-buttons, .pricing",
        )
      )
        attrs["data-flow"] = "row";
      if (el.matches(".hero:has(.hero-text), .blog:has(img)"))
        attrs["data-flow"] = "stack";
      if (
        el.matches(".left, .right") &&
        el.parentElement?.classList.contains("box")
      )
        attrs["data-flow"] = "tile";
      if (el.matches(".btn"))
        attrs["data-jump"] =
          el === el.parentElement?.firstElementChild ? "contact" : "more";
      const computed = el.computedStyleMap();
      const active = states.get(el) ?? [];
      const styles: number[] = [];
      for (const prop of new Set([
        ...(properties.get(el) ?? []),
        ...el.style,
      ])) {
        const value = computed.get(prop)?.toString();
        if (value) active.push([prop, value, ""]);
      }
      for (const entry of active) {
        const token = JSON.stringify(entry);
        if (!indexes.has(token)) {
          indexes.set(token, rules.length);
          rules.push(entry);
        }
        styles.push(indexes.get(token)!);
      }
      const children: DemoNode[] = [];
      for (const child of el.childNodes) {
        if (child instanceof HTMLElement && child.localName !== "style")
          children.push(this.walk(child));
        if (child.nodeType === Node.TEXT_NODE)
          children.push(child.textContent!.replace(/\s+/g, " "));
      }
      return [tag, attrs, styles, children];
    },
  };
  return { rules, body: tree.walk(document.body) };
}

async function main() {
  const jobs = Object.entries(sources).filter(
    ([key]) => !process.argv[2] || key === process.argv[2],
  );
  if (!jobs.length) throw new Error("Unknown task");
  await mkdir("public/media", { recursive: true });
  for (const file of ["img.jpg", "movie.mp4"])
    await copyFile(join(originals, file), join("public/media", file));
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      javaScriptEnabled: false,
      viewport: { width: 1200, height: 800 },
    });
    await page.route("**/*", (route) => route.abort());
    for (const [key, source] of jobs) {
      await page.setContent(await prepare(join(originals, source)), {
        waitUntil: "domcontentloaded",
      });
      const layout = await page.evaluate(compile, { tags, attributes });
      const output = "public/previews/" + key + ".bin";
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, gzipSync(JSON.stringify(layout)));
      console.log(key);
    }
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
