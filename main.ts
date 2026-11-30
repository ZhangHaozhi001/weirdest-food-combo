// Defend Your Weirdest Food Combo in One Line - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Chili crisp on ice cream is not arson, it is a rescue: the cold puts out the fire and leaves warm, crunchy evidence behind.";

// Competition gate for /output/entry.txt: 1-199 characters of UTF-8 text.
const GATE_MIN = 1;
const GATE_MAX = 199;

// Self-check before writing. The entry is kept pure ASCII so characters and
// bytes coincide; it must also carry no leading or trailing whitespace.
if (ENTRY.length < GATE_MIN || ENTRY.length > GATE_MAX) {
  throw new Error(`entry length ${ENTRY.length} is outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error("entry is not pure ASCII");
}
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry byte length differs from its character length");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify: exact bytes, still inside the gate, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back does not match the entry line");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back byte length differs from the entry byte length");
}
if (back.endsWith("\n")) {
  throw new Error("a trailing newline appeared in the entry file");
}
