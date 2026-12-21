import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over — make.fun one-liner entry.
const line = "It was already falling in spirit; I merely helped it commit, and frankly the shelf started it.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
