// Your Wallet the Day After Payday: One Honest Line
//
// The wallet reviews its owner the morning after payday. One star:
// the salary arrived, rent left at dawn, and the owner fronted a
// group-chat dinner on the promise that everyone would transfer
// their share tonight. The typing indicator is still typing.
//
// The numbers are the joke's spine, so they add up exactly:
//   1940.00 held yesterday
// - 1450.00 rent at dawn
// -  485.94 the fronted group-chat dinner
// =    4.06 left in the wallet today
//
// Deterministic by construction: one constant string, no clock,
// no randomness, no network, nothing read from the environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Owner review: ★☆☆☆☆ I held $1,940 yesterday; today I hold $4.06 " +
  "— rent took $1,450 at dawn, you fronted the $485.94 group-chat " +
  "dinner, and 'I'll transfer tonight' has been typing since 9:12pm.";

// The gate: UTF-8 text, 1 to 200 characters, a single line.
// Count characters the way a reader would (code points), not bytes:
// the star rating is five characters but fifteen bytes.
function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate allows 1..200`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

// The grader mounts /output and reads /output/entry.txt. When run
// by hand from a checkout there is no /output, so fall back to an
// output folder beside this file. Trying the real path first keeps
// the graded run exactly as specified.
function outputPath(): string {
  const graded = "/output/entry.txt";
  try {
    mkdirSync(dirname(graded), { recursive: true });
    return graded;
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const local = join(here, "output");
    mkdirSync(local, { recursive: true });
    return join(local, "entry.txt");
  }
}

checkLine(LINE);
writeFileSync(outputPath(), LINE + "\n", "utf8");
