#!/usr/bin/env node
/**
 * Screenshots for checking your work with your own eyes.
 *
 *   npm run shots -- /your-ai/ /crm/pipedrive/        desktop + phone, scrolling top to bottom
 *   npm run shots -- --phone /your-ai/                 one device only (--desktop | --phone)
 *   npm run shots -- --section=pricing /your-ai/       just one section (its data-section name), whole
 *
 * Scroll-driven elements are captured where the scroll leaves them: an element
 * just entering at the bottom of a frame can look faded or half-drawn. That's
 * motion, not a bug. Check it in the next frame or with --section.
 *   npm run shots -- --reduced /your-ai/               with prefers-reduced-motion
 *   npm run shots -- --full /your-ai/                  one tall full-page image as well
 *   npm run shots -- --dev /your-ai/                   shoot the running dev server (:4321) instead
 *
 * By default it serves the last build in out/, so run `npm run check` (or
 * `npm run build`) after your edits and before shooting. With --dev it uses
 * `npm run dev` on :4321 (make sure that's THIS project's server).
 * Images land in shots/<page>/<device>[-reduced]-NN.png. Open them.
 */
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n) => args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1];
const pages = args.filter((a) => !a.startsWith("--")).map((p) => (p.startsWith("/") ? p : `/${p}`)).map((p) => (p.endsWith("/") || p.includes("?") ? p : `${p}/`));
if (!pages.length) {
  console.log("Usage: npm run shots -- [--desktop|--phone] [--reduced] [--full] [--dev] [--section=<name>] /path/ [/path2/ …]");
  process.exit(1);
}
const DEVICES = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, scale: 1, mobile: false },
  { name: "phone", viewport: { width: 390, height: 844 }, scale: 2, mobile: true },
].filter((d) => (flag("desktop") ? d.name === "desktop" : flag("phone") ? d.name === "phone" : true));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function devServerUp() {
  try {
    const r = await fetch("http://localhost:4321/", { signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch {
    return false;
  }
}

function serveOut() {
  const out = path.join(ROOT, "out");
  if (!fs.existsSync(out)) {
    console.error("No dev server on :4321 and no out/ folder. Run `npm run dev` or `npm run build` first.");
    process.exit(1);
  }
  const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon", ".json": "application/json", ".txt": "text/plain" };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let f = path.join(out, p);
    if (!f.startsWith(out)) return res.writeHead(403).end();
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f) && fs.existsSync(`${f}.html`)) f = `${f}.html`;
    if (!fs.existsSync(f)) return res.writeHead(404).end("not found");
    res.writeHead(200, { "content-type": types[path.extname(f)] ?? "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, () => resolve({ server, base: `http://localhost:${server.address().port}` })));
}

async function launch() {
  try {
    return await chromium.launch();
  } catch {
    try {
      return await chromium.launch({ channel: "chrome" });
    } catch {
      console.error("No browser found. Run: npx playwright install chromium");
      process.exit(1);
    }
  }
}

const dev = flag("dev");
if (dev && !(await devServerUp())) {
  console.error("--dev: nothing on http://localhost:4321. Start it with `npm run dev`, or drop --dev to shoot the last build.");
  process.exit(1);
}
const served = dev ? null : await serveOut();
const base = dev ? "http://localhost:4321" : served.base;
const built = dev ? "" : ` (built ${Math.round((Date.now() - fs.statSync(path.join(ROOT, "out", "index.html")).mtimeMs) / 60000)} min ago)`;
console.log(dev ? "Shooting the dev server on :4321" : `Shooting the last build in out/${built}. Rebuild after edits: npm run check`);

const browser = await launch();
const section = opt("section");
const written = [];

for (const pagePath of pages) {
  const slug = pagePath.replace(/[?#].*$/, "").split("/").filter(Boolean).join("_") || "home";
  const dir = path.join(ROOT, "shots", slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const d of DEVICES) {
    const tag = `${d.name}${flag("reduced") ? "-reduced" : ""}${section ? `-${section}` : ""}`;
    for (const f of fs.readdirSync(dir)) if (f.startsWith(`${tag}-`) || f === `${tag}-full.png`) fs.rmSync(path.join(dir, f));
    const ctx = await browser.newContext({ viewport: d.viewport, deviceScaleFactor: d.scale, isMobile: d.mobile, hasTouch: d.mobile, reducedMotion: flag("reduced") ? "reduce" : "no-preference" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(base + pagePath, { waitUntil: "networkidle" });
    if (!res || res.status() >= 400) {
      console.error(`✗ ${pagePath} returned ${res?.status()}`);
      await ctx.close();
      continue;
    }
    await page.evaluate(() => document.fonts.ready);
    await sleep(2600); // let the hero sequence play

    if (section) {
      const el = page.locator(`[data-section="${section}"]`).first();
      if (!(await el.count())) {
        console.error(`✗ ${pagePath}: no [data-section="${section}"]`);
        await ctx.close();
        continue;
      }
      // Frame the whole section: one shot if it fits, else a series down through it
      const box = await el.evaluate((n) => {
        const r = n.getBoundingClientRect();
        return { top: r.top + scrollY, height: r.height };
      });
      const fits = box.height <= d.viewport.height;
      let y = fits ? Math.max(0, box.top - (d.viewport.height - box.height) / 2) : box.top;
      let n = 1;
      while (n <= 12) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
        await sleep(1400);
        const file = path.join(dir, `${tag}-${String(n).padStart(2, "0")}.png`);
        await page.screenshot({ path: file });
        written.push(file);
        if (fits || y + d.viewport.height >= box.top + box.height) break;
        y += Math.round(d.viewport.height * 0.8);
        n++;
      }
    } else {
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      const step = Math.round(d.viewport.height * 0.85);
      let y = 0;
      let n = 1;
      while (n <= 40) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
        await sleep(n === 1 ? 200 : 900);
        const file = path.join(dir, `${tag}-${String(n).padStart(2, "0")}.png`);
        await page.screenshot({ path: file });
        written.push(file);
        if (y + d.viewport.height >= total) break;
        y += step;
        n++;
      }
      if (flag("full")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await sleep(600);
        const file = path.join(dir, `${tag}-full.png`);
        await page.screenshot({ path: file, fullPage: true });
        written.push(file);
      }
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) console.warn(`! ${pagePath} ${d.name}: page is ${overflow}px wider than the screen (horizontal overflow)`);
    if (errors.length) console.warn(`! ${pagePath} ${d.name}: console errors:\n  ${errors.slice(0, 5).join("\n  ")}`);
    console.log(`✓ ${pagePath} ${tag}`);
    await ctx.close();
  }
}

await browser.close();
served?.server.close();
console.log(`\n${written.length} images in shots/. Open them and look.`);
