import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I saw you eyeing your phone's hotspot during the final, so I left first — this is a monogamous network.";

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(entry);
console.log(`chars=${[...entry].length}`);
