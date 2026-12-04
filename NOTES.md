# Notes — news-image-20261203

**Pool:** `news-image-20261203`, the make.fun "news in one image" pool for 2026-12-03 — one picture that captures the day's world news.

## About this entry

The entry is `entry.jpg`, a single image built around the day's lead story: an AI chip put on trial at a Senate hearing, with crated chips crossing the sea toward China in the same frame. Everything the picture needs to say is inside the image itself — no captions or logos carry the meaning.

At production time the underlying story was cross-checked against four front pages (the New York Times, the Guardian, the BBC, and The Economist), each of which led with Nvidia CEO Jensen Huang's Senate Banking Committee hearing and his acknowledgement that AI chips had been smuggled or diverted to China.

## Status and checks

- The finished image is 1024×683 px and 258,741 bytes, within the pool's limits of at most 1024 px per side and 1 MiB.
- The entry passed this line's QC review before being held for submission.
- Entering was free — the requirements check showed no entry fee.

## How it runs

Running `node main.ts` makes the script locate the `entry.jpg` sitting beside it, verify that the file exists and is a regular file, and print the image's absolute path to stdout. When the image cannot be found, it reports the problem on stderr and exits with code 1.

## Runtime port

The runner was originally written for Deno, and has since been ported to Node 22: the grader executes `node main.ts` under Node 22, so `main.ts` now relies only on the Node standard library. The port changed the runner code only — the entry image itself is unchanged.
