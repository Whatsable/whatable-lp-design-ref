#!/usr/bin/env node
/**
 * The design guard. Runs after the build (`npm run check`).
 * Errors stop the check; warnings are things to fix or to tell the user about.
 *
 *   node scripts/guard.mjs              check
 *   node scripts/guard.mjs --baseline   re-record the legacy CSS fingerprints
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "out");
const rel = (p) => path.relative(ROOT, p);
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

function walk(dir, test, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, test, acc);
    else if (test(p)) acc.push(p);
  }
  return acc;
}

/* ---------- Legacy CSS fingerprints ---------- */

const LEGACY = ["src/app/globals.css", "src/app/concept-a.css", "src/app/concept-c.css", "src/app/your-ai.css", "src/app/your-ai-3.css"];
const BASELINE = path.join(ROOT, "scripts", "baseline.json");
const hash = (f) => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex");

if (process.argv.includes("--baseline")) {
  fs.writeFileSync(BASELINE, JSON.stringify(Object.fromEntries(LEGACY.map((f) => [f, hash(f)])), null, 2) + "\n");
  console.log("Recorded legacy CSS fingerprints in scripts/baseline.json");
  process.exit(0);
}
if (fs.existsSync(BASELINE)) {
  const base = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
  for (const f of LEGACY) if (base[f] && base[f] !== hash(f)) warn(`${f} changed. It's a frozen look file: put new styles in src/sections/<name>/ instead. If this was a deliberate fix, leave a comment there and run \`node scripts/guard.mjs --baseline\`.`);
}

/* ---------- New-section CSS: tokens only ---------- */

for (const f of walk(path.join(ROOT, "src/sections"), (p) => p.endsWith(".css") && !p.endsWith("kit.css"))) {
  const lines = fs.readFileSync(f, "utf8").split("\n");
  lines.forEach((line, i) => {
    const code = line.replace(/\/\*.*?\*\//g, "");
    if (/#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?|oklch|lab)\(/.test(code)) err(`${rel(f)}:${i + 1} uses a raw colour. Use the --s-* tokens (add one to every look in src/sections/kit.css if it's missing).`);
    if (/var\(--(y-|bg\b|fg|card-|metal|green)/.test(code)) err(`${rel(f)}:${i + 1} reads a look's private token. Use the --s-* tokens so the section works in every look.`);
  });
}

/* ---------- Copy ---------- */

const COPY_FILES = [...walk(path.join(ROOT, "src/content"), (p) => p.endsWith(".ts")), ...walk(path.join(ROOT, "src/sections"), (p) => /\.tsx?$/.test(p)), ...walk(path.join(ROOT, "src/components"), (p) => p.endsWith(".tsx"))];
const BANNED = [
  [/\bno (credit )?card\b|card (is )?(not )?required/i, 'Never say "no card": people do enter a card.'],
];
const HYPE = /\b(revolutioni[sz]e|supercharge|seamless(ly)?|unlock|leverage|game[- ]changer|cutting[- ]edge|effortless(ly)?|next[- ]level|fast-paced)\b/i;
for (const f of COPY_FILES) {
  fs.readFileSync(f, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const [re, why] of BANNED) if (re.test(line)) err(`${rel(f)}:${i + 1} ${why}`);
      const m = line.match(HYPE);
      if (m && !line.trim().startsWith("//") && !line.trim().startsWith("*")) warn(`${rel(f)}:${i + 1} hype word "${m[0]}". Say it plainly (copy.md).`);
    });
}

/* ---------- Built pages ---------- */

if (!fs.existsSync(OUT)) {
  err("No out/ folder. Run `npm run build` first (npm run check does).");
} else {
  const htmlFiles = walk(OUT, (p) => p.endsWith(".html"));
  const cssFiles = walk(path.join(OUT, "_next"), (p) => p.endsWith(".css"));
  const exists = (urlPath) => {
    const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
    const f = path.join(OUT, clean);
    return (
      (fs.existsSync(f) && fs.statSync(f).isFile()) ||
      fs.existsSync(path.join(f, "index.html")) ||
      fs.existsSync(`${f.replace(/\/$/, "")}.html`)
    );
  };
  const stand = new Set();
  for (const f of htmlFiles) {
    const page = "/" + path.relative(OUT, f).replace(/index\.html$/, "").replace(/\.html$/, "/");
    if (page.startsWith("/_next") || page === "/404/" || page.startsWith("/_not-found")) continue;
    const html = fs.readFileSync(f, "utf8");
    const isLibrary = page.startsWith("/library");

    for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
      const href = m[1].replace(/&amp;/g, "&");
      if (href.startsWith("//") || href.startsWith("/_next/")) continue;
      if (!exists(href)) err(`${page} links to ${href}, which doesn't exist.`);
    }
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) err(`${page} links to #${m[1]}, but no element on the page has that id (a section was removed?).`);
    for (const m of html.matchAll(/(?:src|poster)="(\/[^"]+)"|url\((?:&quot;|["'])?(\/[^)"'&]+)/g)) {
      const src = m[1] ?? m[2];
      if (src.startsWith("/_next/")) continue;
      if (!exists(src)) err(`${page} uses ${src}, which isn't in public/.`);
    }
    for (const m of html.matchAll(/class="wa-word"[^>]*>([^<]*)</g)) if (m[1] !== "Whatsable") err(`${page}: the wordmark reads "${m[1]}". It's "Whatsable" (capital W only).`);

    if (!isLibrary) {
      const pins = (html.match(/\sdata-pin(=""|\s|>)/g) ?? []).length;
      if (pins > 1) warn(`${page} has ${pins} pinned sections. Keep one per page (motion.md).`);
      const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
      if (h1 !== 1 && page !== "/") warn(`${page} has ${h1} <h1> headings. A page needs exactly one.`);
      if (!/<meta name="description"/.test(html) && page !== "/") warn(`${page} has no meta description.`);
      for (const m of html.matchAll(/\/people\/faces\/(r-[a-z]+)\.webp/g)) stand.add(m[1]);
    }
  }
  for (const f of cssFiles) {
    for (const m of fs.readFileSync(f, "utf8").matchAll(/url\((?:["'])?(\/[^)"']+)/g)) if (!m[1].startsWith("/_next/") && !exists(m[1])) err(`CSS uses ${m[1]}, which isn't in public/.`);
  }
  if (stand.size) warn(`Stand-in reviewer photos in use (${[...stand].join(", ")}). Replace them with the real people before ads run.`);
  console.log(`Checked ${htmlFiles.length} built pages.`);
}

/* ---------- Report ---------- */

for (const w of warnings) console.log(`  ! ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
if (errors.length) {
  console.log(`\nDesign guard: ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`\nDesign guard passed${warnings.length ? ` with ${warnings.length} warning(s)` : ""}.`);
