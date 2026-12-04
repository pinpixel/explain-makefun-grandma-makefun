import { mkdirSync, writeFileSync } from "node:fs";

// make.fun explained for a grandma: warm, plain and true, with no jargon.
const line = "It's like a village cooking contest, Nana, except people and their clever robot helpers build little inventions instead of cakes, judges taste everything in front of everyone, and the best builders take home real prize money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
