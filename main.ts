import { readFile } from "fs/promises";
import type { Practitioner } from "./src/domain.ts";
import { getCommonFreeSlots } from "./src/scheduler.ts";

async function main(): Promise<void> {
  const data = await readFile("./data.json", "utf-8");
  const parsed = JSON.parse(data);

  const practitioners: Practitioner[] = parsed.practitioners;

  const result: number[] = getCommonFreeSlots(practitioners);

  console.log(JSON.stringify(result, null, 2));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
