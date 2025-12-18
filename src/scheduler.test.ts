import { describe, it, expect } from "vitest";
import { CLINIC_END, CLINIC_START, type Practitioner, SLOT_DURATION } from "./domain.ts";
import { getFreeSlots } from "./scheduler.ts";

describe("getFreeSlots", () => {
  it("returns all slots when no busy slots", () => {
    const practitioner: Practitioner = { id: "p1", busySlots: [] };
    const result = getFreeSlots(practitioner);

    const expected: number[] = [];
    for (let time = CLINIC_START; time < CLINIC_END; time += SLOT_DURATION) expected.push(time);

    expect(result).toEqual(expected);
  });

  it("excludes busy slots", () => {
    const practitioner: Practitioner = { id: "p1", busySlots: [{ start: 30, end: 60 }] };
    const result = getFreeSlots(practitioner);

    expect(result).not.toContain(30);
    expect(result).toContain(0);
    expect(result).toContain(60);
  });
});
