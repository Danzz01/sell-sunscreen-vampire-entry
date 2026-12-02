// Sell Sunscreen to a Vampire — make.fun entry.
// The program writes one line of copy to /output/entry.txt.
// The line sells SPF 50 sunscreen to a vampire: daylight without turning
// to ash, so the buyer can finally do lunch.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sunlight used to mean ash. Now it means a tan. SPF 50 — the first sunscreen that lets a vampire do lunch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
