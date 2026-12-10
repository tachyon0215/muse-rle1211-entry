# Tiny RLE

[![make.fun - u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A tiny Node.js 22 run-length encoder. It reads the single test case from `/input/<id>.in` (line 1 is T, then T lines of capital letters A-Z) and writes `/output/<id>.out`, encoding each maximal run of identical letters as `<count><char>` (for example `AAABBC` becomes `3A2B1C`).

The whole program is one expression in `main.ts`: `fs.globSync` finds the only input file, and a single regular expression over the whole text drops the first line while replacing every run with its length and letter. Newlines are never matched by the run pattern, so a run never continues across lines, and run lengths of any size (up to 10,000) are written in full. Built-in modules only, no network.
