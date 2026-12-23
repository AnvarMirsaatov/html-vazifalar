import { chromium, type Page } from "playwright-core";
import { mkdir, readFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { dirname } from "node:path";
import sharp from "sharp";
import postcss from "postcss";
import tailwind from "tailwindcss";
import sources from "../vazifalar/sources.json";

// This script runs on the author's machine. No HTML is served by Next.
async function render(page: Page, source: string, destination: string) {
  const html = await readFile(source, "utf8");
  const url = pathToFileURL(source).href;
  await page.setViewportSize({ width: 1200, height: 320 });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (html.includes("cdn.tailwindcss.com")) {
    const { css } = await postcss([
      tailwind({ content: [{ raw: html, extension: "html" }] }),
    ]).process("@tailwind base; @tailwind utilities;", { from: undefined });
    await page.evaluate((css) => {
      const style = document.createElement("style");
      style.textContent = css;
      document.head.append(style);
    }, css);
  }
  await page.evaluate(() => {
    document.querySelectorAll("nav").forEach((nav) => {
      if (nav.querySelector('a[href*=".html"]')) nav.remove();
    });
    document
      .querySelectorAll('img[src="img.jpg"]')
      .forEach((img) => img.setAttribute("src", "../img.jpg"));
    for (const frame of document.querySelectorAll("iframe")) {
      const map = frame.src.includes("map");
      frame.removeAttribute("src");
      frame.srcdoc = `<style>body{margin:0;height:100%;display:grid;place-items:center;font:600 16px Arial;background:${map ? "#e0efe7" : "#202536"};color:${map ? "#245846" : "white"}}</style>${map ? "⌖　Xarita" : "▶　Video"}`;
    }
    for (const video of document.querySelectorAll("video")) {
      video.pause();
      video.autoplay = false;
    }
  });
  await page.waitForLoadState("load");
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map(async (img) => {
        try {
          await img.decode();
        } catch {
          const size = img.src.match(/\/(\d+)(?:\/(\d+))?\??\d*$/);
          const w = Number(size?.[1]) || 300;
          const h = Number(size?.[2]) || Math.round(w * 0.65);
          img.src =
            "data:image/svg+xml," +
            encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#e3e8f2"/><text x="50%" y="52%" text-anchor="middle" font-family="Arial" fill="#515f76" font-size="16">Rasm</text></svg>`,
            );
          await img.decode();
        }
      }),
    );
    await document.fonts.ready;
  });
  await mkdir(dirname(destination), { recursive: true });
  await saveImage(page, destination);
  // On phones, use a narrower capture when the original layout permits it.
  const mobile = destination.replace(".webp", "-mobile.webp");
  await page.setViewportSize({ width: 420, height: 320 });
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  if (width <= 900) {
    await page.setViewportSize({ width, height: 320 });
    await saveImage(page, mobile);
  } else {
    await rm(mobile, { force: true });
  }
}

async function saveImage(page: Page, destination: string) {
  const png = await page.screenshot({ fullPage: true, animations: "disabled" });
  await sharp(png)
    .webp({ quality: 94, smartSubsample: true })
    .toFile(destination);
}

async function main() {
  const jobs = Object.entries(sources).filter(
    ([id]) => !process.argv[2] || id === process.argv[2],
  );
  if (!jobs.length) throw new Error("No matching local task");
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 320 },
      javaScriptEnabled: false,
    });
    await context.route("**/*", async (route) => {
      const req = route.request(),
        url = new URL(req.url());
      if (
        url.protocol === "file:" &&
        (req.resourceType() !== "document" || !req.frame().parentFrame())
      )
        return route.continue();
      if (
        req.resourceType() === "image" &&
        url.protocol === "https:" &&
        [
          "picsum.photos",
          "images.unsplash.com",
          "upload.wikimedia.org",
          "cdn-icons-png.flaticon.com",
          "encrypted-tbn0.gstatic.com",
        ].includes(url.hostname)
      ) {
        try {
          const res = await route.fetch({ timeout: 5000 });
          if (res.ok() && res.headers()["content-type"]?.startsWith("image/"))
            return route.fulfill({ response: res });
        } catch {
          /* Offline images get a placeholder. */
        }
      }
      return route.abort();
    });
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        const page = await context.newPage();
        for (let job; (job = jobs.shift());) {
          const [key, source] = job;
          await render(
            page,
            "vazifalar/manbalar/" + source,
            "public/previews/" + key + ".webp",
          );
          console.log(key);
        }
      }),
    );
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
