import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BookingState {
  studioId: string | null;
  step: number;
  selectedDate: string | null;
  selectedHour: number | null;

  setStudioId: (id: string) => void;
  setStep: (step: number) => void;
  setSelectedDate: (date: string) => void;
  setSelectedHour: (hour: number) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      studioId: null,
      step: 1,
      selectedDate: null,
      selectedHour: null,

      setStudioId: (id) => {
        if (get().studioId !== id) {
          set({
            studioId: id,
            step: 1,
            selectedDate: null,
            selectedHour: null,
          });
        }
      },
      setStep: (step) => set({ step }),
      setSelectedDate: (date) =>
        set({ selectedDate: date, selectedHour: null }),
      setSelectedHour: (hour) => set({ selectedHour: hour }),
      resetBooking: () =>
        set({
          studioId: null,
          step: 1,
          selectedDate: null,
          selectedHour: null,
        }),
    }),
    {
      name: "studio-booking-storage",
    },
  ),
);
