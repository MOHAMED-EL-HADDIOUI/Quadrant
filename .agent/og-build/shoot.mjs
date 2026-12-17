import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto(pathToFileURL("/workspace/.grok/og-build/card.html").href, {
  waitUntil: "networkidle",
});
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate(() => {
  const h = document.querySelector("h1");
  const spans = [...h.querySelectorAll("span")].map((s) => {
    const range = document.createRange();
    range.selectNodeContents(s);
    const r = range.getBoundingClientRect();
    return { t: s.textContent, w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) };
  });
  const row = document.querySelector(".row").getBoundingClientRect();
  const main = document.querySelector("main").getBoundingClientRect();
  return {
    fonts: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
    spans,
    main: { top: Math.round(main.top), bottom: Math.round(main.bottom), h: Math.round(main.height) },
    row: { w: Math.round(row.width), top: Math.round(row.top), bottom: Math.round(row.bottom) },
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });
await browser.close();
