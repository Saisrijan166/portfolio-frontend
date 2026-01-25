import { create } from "zustand";
import { CalendarState } from "@/lib/types";

export const useCalendarStore = create<CalendarState>((set) => ({
  dateTimeOpen: false,
  open: () => set({ dateTimeOpen: true }),
  close: () => set({ dateTimeOpen: false }),
  toggleCal: () =>
    set((state) => ({ dateTimeOpen: !state.dateTimeOpen })),
}));
