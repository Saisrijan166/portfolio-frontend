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

    isAirPlaneMode: false,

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
        set((s) => {
            const nextWifi = !s.wifi;

            return {
                wifi: nextWifi,
                isAirPlaneMode: nextWifi ? false : s.isAirPlaneMode,
            };
        }),

    toggleBluetooth: () =>
        set((s) => {
            const nextBluetooth = !s.bluetooth;

            return {
                bluetooth: nextBluetooth,
                isAirPlaneMode: nextBluetooth ? false : s.isAirPlaneMode,
            };
        }),

    toggleAPMode: () =>
        set((s) => {
            const nextAP = !s.isAirPlaneMode;

            return {
                isAirPlaneMode: nextAP,
                wifi: nextAP ? false : s.wifi,
                bluetooth: nextAP ? false : s.bluetooth,
            };
        }),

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
