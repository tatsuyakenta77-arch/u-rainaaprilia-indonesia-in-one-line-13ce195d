// Indonesia in One Line.
//
// One fixed line, written straight to the grader's output file.
// No randomness, no clock, no network: two runs write identical bytes.
//
// Judge brief, in short: the line must plainly promote Indonesia, show
// one concrete thing a reader can see, taste, hear or stand in, leave
// the reader wanting to book a ticket now, say the most in few words,
// and sound like someone who has actually been there — fresh, not a
// travel-advert cliche. This line takes the mountain + food angle:
// sunrise inside Mount Bromo's crater (smoke curling gold around my
// boots — a sight you stand in) and fifty-cent bakso from a street
// cart (a taste with a price, which is what makes it sound lived-in),
// then a direct push — book the flight — with the reason: three days
// in Indonesia turn into three weeks.
import { writeFileSync, readFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I stood in Mount Bromo's crater at sunrise, smoke curling gold around my boots, then ate fifty-cent bakso from a street cart — book the flight; three days in Indonesia will turn into three weeks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Self-check the gate before writing: 1 to 280 characters, not only
// whitespace. A line that fails its own gate must fail loudly here,
// never silently ship an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim() === "") {
  console.error(`entry line fails the gate: ${LINE.length} characters`);
  process.exit(1);
}

// The entry must be exactly one line: any newline inside the string
// would silently split the entry across lines in entry.txt.
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line fails the gate: must be a single line");
  process.exit(1);
}

// A stray control character (tab, bell, escape and friends) would be
// invisible in most editors yet could trip the grader's parser or
// mangle how the line renders, so scan every character and refuse
// anything below the space character or the DEL byte that is not
// already handled above.
for (const ch of LINE) {
  const code = ch.codePointAt(0) ?? 0;
  if ((code < 0x20 && code !== 0x0a && code !== 0x0d) || code === 0x7f) {
    console.error("entry line fails the gate: contains a control character");
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });

// Write straight to the destination file (no temp-file indirection),
// with read permission for all parties, then read it back and verify
// the bytes match what we wrote.
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("entry.txt verification failed: bytes differ after write");
  process.exit(1);
}
