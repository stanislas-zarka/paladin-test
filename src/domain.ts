export const CLINIC_START = 0;
export const CLINIC_END = 180;
export const SLOT_DURATION = 15;

export interface BusySlot {
  start: number;
  end: number;
}

export interface Practitioner {
  id: string;
  busySlots: BusySlot[];
}
