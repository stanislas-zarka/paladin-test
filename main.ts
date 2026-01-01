import { readFile } from "fs/promises";
import type { Practitioner } from "./src/domain.ts";

export function findPractitionerById(practitionerId: string, practitioners: Practitioner[]): Practitioner {
  const practitioner = practitioners.find(p => p.id === practitionerId);
  if (!practitioner) {
    throw new Error("Practitioner not found");
  }
  return practitioner;
}

export function isPratitionerBusyAtSlot(practitioner: Practitioner, slot: number): boolean {
  return practitioner.busySlots.some(busySlot => {
    return slot >= busySlot.start && slot < busySlot.end;
  });
}

export function qualifySlots(practitionerId: string, slots: number[], practitioners: Practitioner[]): { slot: number; status: string }[] {
  const practitioner = findPractitionerById(practitionerId, practitioners);
  return slots.map(slot => {
    const isBusy: boolean = isPratitionerBusyAtSlot(practitioner, slot);
    return {
      slot,
      status: isBusy ? "busy" : "free"
    };
  });
}

async function main(): Promise<void> {
  const slots: number[] = [];
  for (let i = 0; i < 180; i += 15) {
    slots.push(i);
  }

  const data = await readFile("./data.json", "utf-8");
  const parsed = JSON.parse(data);
  const practitioners: Practitioner[] = parsed.practitioners;

  console.log(slots);

  console.log(qualifySlots("p1", slots, practitioners));
  console.log(qualifySlots("p3", slots, practitioners));

}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
