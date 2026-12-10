import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The printer jammed, printed my resignation instead, and HR spent an hour convincing me I still work here.";

const OUT = "/output/entry.txt";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist; the write below fails loudly if it is missing.
}

writeFileSync(OUT, LINE + "\n", "utf8");

// Read back and confirm the file holds exactly the intended line.
const written = readFileSync(OUT, "utf8").replace(/\n$/, "");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`Wrote ${LINE.length} characters to ${OUT}`);
