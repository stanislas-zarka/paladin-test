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

export function getCommonFreeSlots(practitioners: Practitioner[]): number[] {
  if (practitioners.length === 0) return [];

  let commonSlots = getFreeSlots(practitioners[0]);

  for (let i = 1; i < practitioners.length; i++) {
    const freeSlotsSet = new Set(getFreeSlots(practitioners[i]));
    commonSlots = commonSlots.filter(slot => freeSlotsSet.has(slot));
  }

  return commonSlots;
}
