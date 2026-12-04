// main.ts — launcher for the "news in one image" entry (2026-12-03).
//
// The artwork for this entry is the JPEG sitting beside this file.
// This script's job is deliberately tiny: find that file, make sure it
// really is there, and hand its absolute path to whoever runs it by
// printing the path on stdout. It runs under Node 22 using only the
// standard library — no third-party packages are involved.

import { statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Work out the folder this script lives in, starting from its own URL,
// then point at the image stored in that same folder.
const scriptFolder = dirname(fileURLToPath(import.meta.url));
const imageFile = join(scriptFolder, "entry.jpg");

// The entry only counts as present when something exists at the path
// and that something is an ordinary file rather than, say, a directory.
let present = false;
try {
  present = statSync(imageFile).isFile();
} catch {
  present = false;
}

if (!present) {
  console.error(`error: entry image not found at ${imageFile}`);
  process.exit(1);
}

console.log(imageFile);
