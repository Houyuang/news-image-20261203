// main.ts — entry program for the "news in one image" pool (2026-12-03).
// The entry itself is the sibling image file, entry.jpg. This program
// simply locates it on disk and prints its absolute path so the runner
// can pick it up.

import { dirname, fromFileUrl, join } from "jsr:@std/path";

/** Absolute path of the image that lives next to this script. */
function imagePath(): string {
  const scriptDir = dirname(fromFileUrl(import.meta.url));
  return join(scriptDir, "entry.jpg");
}

/** True only when a regular file (not a directory) exists at the path. */
async function fileExists(path: string): Promise<boolean> {
  try {
    const info = await Deno.stat(path);
    return info.isFile;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  const target = imagePath();
  if (!(await fileExists(target))) {
    console.error(`error: entry image not found at ${target}`);
    Deno.exit(1);
  }
  console.log(target);
}

if (import.meta.main) {
  await main();
}
