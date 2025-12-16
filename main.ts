import { readFile } from "fs/promises";
import type { Practitioner } from "./src/domain.ts";

async function main(): Promise<void> {
  const data = await readFile("./data.json", "utf-8");
  const parsed = JSON.parse(data);

  const practitioners: Practitioner[] = parsed.practitioners;

  console.log(JSON.stringify(practitioners, null, 2));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
