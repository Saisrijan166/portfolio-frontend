import { create } from "zustand";
import { SystemControlsState } from "@/lib/types";

export const useSystemControlsStore = create<SystemControlsState>((set) => ({
    wifi: true,
    bluetooth: false,

    sound: 50,
    soundMuted: true,

    brightness: 97,

    battery: 100,
    charging: false,

    nightLight: false,

    notificationOpen: false,
    hasNotification: true,

    quotePopupOpen: false,

    setSound: (v) =>
        set({
            sound: v,
            soundMuted: v === 0,
        }),

    toggleSound: () =>
        set((s) => ({
            soundMuted: !s.soundMuted,
        })),

    setBrightness: (v) =>
        set({ brightness: v }),

    toggleWifi: () =>
        set((s) => ({ wifi: !s.wifi })),

    toggleBluetooth: () =>
        set((s) => ({ bluetooth: !s.bluetooth })),

    toggleCharging: () =>
        set((s) => ({ charging: !s.charging })),

    tickBattery: () =>
        set((s) => {
            if (s.charging) {
                return { battery: Math.min(100, s.battery + 1) };
            }
            return { battery: Math.max(1, s.battery - 1) };
        }),

    toggleNightLight: () =>
        set((s) => ({ nightLight: !s.nightLight })),

    setNotificationOpen: (v) => set({ notificationOpen: v }),
    setHasNotification: (v) => set({ hasNotification: v }),

    setQuotePopupOpen: (v) => set({ quotePopupOpen: v }),

}));
