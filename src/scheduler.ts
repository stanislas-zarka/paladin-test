import {
  type Practitioner,
  CLINIC_START,
  CLINIC_END,
  SLOT_DURATION,
} from "./domain.ts";

export function getFreeSlots(practitioner: Practitioner): number[] {
  const freeSlots: number[] = [];

  for (let time = CLINIC_START; time < CLINIC_END; time += SLOT_DURATION) {
    const isBusy = practitioner.busySlots.some(
      slot => time < slot.end && time + SLOT_DURATION > slot.start
    );

    if (!isBusy) {
      freeSlots.push(time);
    }
  }

  return freeSlots;
}
