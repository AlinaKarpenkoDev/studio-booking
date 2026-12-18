import { describe, it, expect, beforeEach } from "vitest";
import { useBookingStore } from "@/store/useBookingStore";

describe("useBookingStore", () => {
  beforeEach(() => {
    useBookingStore.getState().resetBooking();
    localStorage.clear();
  });

  it("resets selectedHour when changing selectedDate", () => {
    useBookingStore.getState().setSelectedDate("2026-12-20");
    useBookingStore.getState().setSelectedHour(14);

    useBookingStore.getState().setSelectedDate("2026-12-21");

    const state = useBookingStore.getState();
    expect(state.selectedDate).toBe("2026-12-21");
    expect(state.selectedHour).toBeNull();
  });

  it("resets progress when switching to another studio", () => {
    useBookingStore.getState().setStudioId("studio-1");
    useBookingStore.getState().setStep(2);
    useBookingStore.getState().setSelectedDate("2026-12-20");
    useBookingStore.getState().setSelectedHour(11);

    useBookingStore.getState().setStudioId("studio-2");

    const state = useBookingStore.getState();
    expect(state.studioId).toBe("studio-2");
    expect(state.step).toBe(1);
    expect(state.selectedDate).toBeNull();
    expect(state.selectedHour).toBeNull();
  });

  it("does not reset progress when switching to the same studio", () => {
    useBookingStore.getState().setStudioId("studio-1");
    useBookingStore.getState().setStep(2);

    useBookingStore.getState().setStudioId("studio-1");

    const state = useBookingStore.getState();
    expect(state.step).toBe(2);
  });
});
