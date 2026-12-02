// Release Notes From Real Life — entry for @syukuran
// Writes one brutally honest changelog line (<=160 chars) to /output/entry.txt
// Drand anchor (quoted before first write, 2026-12-01 23:34 WIB):
//   api.drand.sh round 6690393,
//   randomness 8082766b09e6a0ebc7ccacaa232ed5c8639fbcc3ff77850e5ca1af729c2a8492822e622d330e304ba9fe1a08a8de1189183ea2570f34d9c5f86ecffdc16bae39cb05c6d00ff587b3b23deb89f8ea9dc20da4b978aca3ab0bebe1c848fdc955d7
// makefun init anchor (drand-quicknet, .makefun/freshness.json):
//   round 34446510, wallet xbSnHDzJbEHX7tBx34BZ8HjJ2PVgVnMq6HEKaYGTS4j
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.7.2 — Fixed: phone checked 40 times during a 5-minute wait. Root cause: nothing. Nothing happened. [BUG-0093]";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${chars} out of range 1-160 or not one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
