import { describe, it, expect } from "vitest";
import { CLINIC_END, CLINIC_START, type Practitioner, SLOT_DURATION } from "./domain.ts";
import { getCommonFreeSlots, getFreeSlots } from "./scheduler.ts";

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

describe("getCommonFreeSlots", () => {
  it("returns common free slots among practitioners", () => {
    const practitioners: Practitioner[] = [
      { id: "p1", busySlots: [{ start: 30, end: 60 }] },
      { id: "p2", busySlots: [{ start: 45, end: 75 }] },
    ];
    const result = getCommonFreeSlots(practitioners);

    expect(result).toContain(0);
    expect(result).toContain(15);
    expect(result).toContain(75);
    expect(result).not.toContain(30);
    expect(result).not.toContain(45);
  });

  it("returns empty array when no common slots", () => {
    const practitioners: Practitioner[] = [
      { id: "p1", busySlots: [{ start: 0, end: 180 }] },
      { id: "p2", busySlots: [{ start: 0, end: 180 }] },
    ];
    const result = getCommonFreeSlots(practitioners);

    expect(result).toEqual([]);
  });
})
