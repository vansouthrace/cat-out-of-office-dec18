import { mkdirSync, writeFileSync } from "node:fs";

// The cat's out-of-office auto-reply, set up while its owner is on vacation.
const entry =
  "Out of office until Sunday, conducting a full audit of every closed door in this house. The bathroom door remains suspicious and refuses to explain itself.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${entry}\n`, "utf8");
