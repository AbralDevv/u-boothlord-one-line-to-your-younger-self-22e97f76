import { mkdirSync, writeFileSync } from "node:fs";

// 185 ASCII bytes (within the 1-200 character competition gate).
const line: string =
  "Kid, mail Dad draft three of that apology, crossed-out lines and all, or you'll pull draft twelve from the glovebox when you sell the Civic, stamped, spotless, and seven years too late.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
