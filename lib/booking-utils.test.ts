import { describe, it, expect } from "vitest";
import hasTimeOverlap from "@/lib/booking-utils";

describe("hasTimeOverlap", () => {
  it("returns true when two slots are identical (10:00-11:00 and 10:00-11:00)", () => {
    const startA = new Date("2026-12-20T10:00:00.000Z");
    const endA = new Date("2026-12-20T11:00:00.000Z");
    const startB = new Date("2026-12-20T10:00:00.000Z");
    const endB = new Date("2026-12-20T11:00:00.000Z");

    const result = hasTimeOverlap(startA, endA, startB, endB);

    expect(result).toBe(true);
  });

  it("returns true when slots partially overlap (10:00-12:00 and 11:00-13:00)", () => {
    const startA = new Date("2026-12-20T10:00:00.000Z");
    const endA = new Date("2026-12-20T12:00:00.000Z");
    const startB = new Date("2026-12-20T11:00:00.000Z");
    const endB = new Date("2026-12-20T13:00:00.000Z");

    const result = hasTimeOverlap(startA, endA, startB, endB);

    expect(result).toBe(true);
  });

  it("returns true when one slot is completely inside another (09:00-15:00 and 11:00-12:00)", () => {
    const startA = new Date("2026-12-20T09:00:00.000Z");
    const endA = new Date("2026-12-20T15:00:00.000Z");
    const startB = new Date("2026-12-20T11:00:00.000Z");
    const endB = new Date("2026-12-20T12:00:00.000Z");

    const result = hasTimeOverlap(startA, endA, startB, endB);

    expect(result).toBe(true);
  });

  it("returns false when slots are back-to-back (10:00-11:00 and 11:00-12:00)", () => {
    const startA = new Date("2026-12-20T10:00:00.000Z");
    const endA = new Date("2026-12-20T11:00:00.000Z");
    const startB = new Date("2026-12-20T11:00:00.000Z");
    const endB = new Date("2026-12-20T12:00:00.000Z");

    const result = hasTimeOverlap(startA, endA, startB, endB);

    expect(result).toBe(false);
  });

  it("returns false when slots do not overlap at all (09:00-10:00 and 14:00-15:00)", () => {
    const startA = new Date("2026-12-20T09:00:00.000Z");
    const endA = new Date("2026-12-20T10:00:00.000Z");
    const startB = new Date("2026-12-20T14:00:00.000Z");
    const endB = new Date("2026-12-20T15:00:00.000Z");

    const result = hasTimeOverlap(startA, endA, startB, endB);

    expect(result).toBe(false);
  });

  it("throws an error when end time is earlier than or equal to start time", () => {
    const startA = new Date("2026-12-20T12:00:00.000Z");
    const endA = new Date("2026-12-20T10:00:00.000Z");
    const startB = new Date("2026-12-20T14:00:00.000Z");
    const endB = new Date("2026-12-20T15:00:00.000Z");

    expect(() => hasTimeOverlap(startA, endA, startB, endB)).toThrow(
      "Invalid time range",
    );
  });
});
