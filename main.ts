import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "$4 on candles and cake mix, $96 on the power bill, because my kid turns six Friday and doesn't need to know that was all I had, just that the oven worked.";

// The gate: 1 to 280 characters, not only white space.
const length = [...LINE].length;
if (LINE.trim() === "" || length > 280) throw new Error(`invalid entry: ${length} characters`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
