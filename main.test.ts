import { describe, it, expect } from "vitest";
import { findPractitionerById, isPratitionerBusyAtSlot } from "./main.ts";

const practitioners = [
  {
    id: "p1",
    busySlots: [
      { start: 30, end: 60 },
      { start: 90, end: 120 }
    ]
  },
  {
    id: "p2",
    busySlots: [
      { start: 0, end: 15 },
      { start: 45, end: 75 }
    ]
  }
];

describe("practioners service", () => {
  it("should find existing practionner", () => {
    expect(findPractitionerById("p1", practitioners)).toBeDefined();
  });
  it("should throw if non-existing practionner", () => {
    expect(() => findPractitionerById("p3", practitioners)).toThrowError("Practitioner not found");
  });
  it("should find if practionner is busy at a slot", () => {
    const practionner = findPractitionerById("p1", practitioners);
    expect(isPratitionerBusyAtSlot(practionner, 15)).toBe(false);
    expect(isPratitionerBusyAtSlot(practionner, 45)).toBe(true);
    expect(isPratitionerBusyAtSlot(practionner, 60)).toBe(false);
  });
});
