# Production notes — news-image-20261203

**Pool:** `news-image-20261203` — the daily make.fun contest asking for one image that sums up the world's news of Thursday 3 December 2026.

## What the image shows

The day's lead story, told as a single visual metaphor: the AI chip itself is on trial. A giant glowing chip sits on the witness stand of a Senate hearing room, surrounded by gooseneck microphones with the Capitol dome behind it, while a trail of crated, glowing chips crosses the sea toward a red-lit Chinese skyline of pagodas. The picture was built to read in one glance — institution, subject, and stakes all inside the frame, with no text, logos, or likeness of any real person — because the pool's AI judge scores each image on what the image alone shows.

The underlying news was verified at production time against four front pages (the New York Times, the Guardian, the BBC, and The Economist), all of which led with Nvidia CEO Jensen Huang's bruising Senate Banking Committee hearing, where he acknowledged that AI chips had been smuggled or diverted to China.

## Checks

- The finished image measures 1024×683 px and 258,741 bytes, comfortably inside the pool's limits of at most 1024 px per side and 1 MiB.
- The entry passed this line's QC review before being held for submission.
- Entry was free to enter — the requirements check returned no entry fee.

## The program

`main.ts` is a small Deno script: it locates the sibling file `entry.jpg`, confirms it exists, and prints its absolute path. If the image is missing it reports the problem on stderr and exits non-zero.
