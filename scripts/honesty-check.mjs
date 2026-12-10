import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src");
const BANNED = [
  /\bsabal\b/i,
  /owner\.com/i,
  /ubereats/i,
  /uber eats/i,
  /doordash/i,
  /grubhub/i,
  /chownow/i,
  /square online/i,
  /\btrusted by\b/i,
  /game-changing/i,
  /revolutionary/i,
  /ranks #1/i,
  /#1 in/i,
  /aggregateRating/i,
  /"@type":\s*"Review"/,
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (/\.(tsx|ts|md)$/.test(entry.name)) files.push(full);
  }
  return files;
}

/**
 * The competitor-name ban protects marketing copy. A privacy policy has the
 * opposite duty: it must name the subprocessors that receive personal data.
 * DoorDash is the delivery provider we actually use, named as such in
 * src/lib/legal.ts. Every other banned pattern, "sabal" included, still
 * applies to that file.
 */
const EXEMPT = new Map([
  [
    path.join("src", "lib", "legal.ts"),
    [
      /doordash/i,
      // The contracting entity is Sabal Pay LLC, d/b/a Wuntab. A legal document
      // must name the party it binds. The brand rule holds everywhere else, and
      // tests/marketing.spec.ts asserts this is the only "Sabal" on those pages.
      /\bsabal\b/i,
    ],
  ],
]);

const files = await walk(ROOT);
let bannedHits = 0;

for (const file of files) {
  const text = await readFile(file, "utf8");
  const rel = path.relative(process.cwd(), file);
  const exempt = EXEMPT.get(rel) ?? [];
  for (const pattern of BANNED) {
    if (exempt.some((e) => e.source === pattern.source)) continue;
    for (const match of text.matchAll(new RegExp(pattern, "gi"))) {
      bannedHits += 1;
      console.error(`BANNED ${rel}: ${match[0]}`);
    }
  }
}

/**
 * Pricing numbers (owner, 2026-12-10; COPY.md "Allowed numbers"). A monthly
 * price may only be $99 (Standard) or $199 (Plus), and a monthly text
 * allowance only 500 (Standard) or 2,000 (Plus). The old "free for the
 * restaurant" claims are gone for good. src/lib/legal.ts is left to the legal
 * tests: its wording changes only with the owner's written approval.
 */
const PRICES = new Set(["99", "199"]);
const TEXTS = new Set(["500", "2,000"]);
const RETIRED = [/free for the restaurant/i, /free to the restaurant/i, /\$0 for the restaurant/i, /\$0\/month/i, /you pay nothing/i];
for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  if (rel === path.join("src", "lib", "legal.ts")) continue;
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(/\$(\d[\d,]*)(?:\.\d+)?\s*(?:a month|\/month|\/mo\b|per month)/gi)) {
    if (PRICES.has(match[1])) continue;
    bannedHits += 1;
    console.error(`PRICE ${rel}: ${match[0]} (only $99 or $199 a month)`);
  }
  for (const match of text.matchAll(/\b(\d[\d,]*)\s+(?:marketing\s+)?texts?\s+(?:a|per)\s+month/gi)) {
    if (TEXTS.has(match[1])) continue;
    bannedHits += 1;
    console.error(`TEXTS ${rel}: ${match[0]} (only 500 or 2,000 a month)`);
  }
  for (const pattern of RETIRED) {
    for (const match of text.matchAll(new RegExp(pattern, "gi"))) {
      bannedHits += 1;
      console.error(`RETIRED ${rel}: ${match[0]}`);
    }
  }
}

if (bannedHits > 0) {
  process.exit(1);
}

console.log("Honesty check passed.");
