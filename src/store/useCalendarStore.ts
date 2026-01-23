import { create } from "zustand";

type CalendarState = {
  dateTimeOpen: boolean;
  open: () => void;
  close: () => void;
  toggleCal: () => void;
};

export const useCalendarStore = create<CalendarState>((set) => ({
  dateTimeOpen: false,
  open: () => set({ dateTimeOpen: true }),
  close: () => set({ dateTimeOpen: false }),
  toggleCal: () =>
    set((state) => ({ dateTimeOpen: !state.dateTimeOpen })),
}));
