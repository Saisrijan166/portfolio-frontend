// src/store/useSystemControlsStore.ts

import { create } from "zustand";
import { SystemControlsState } from "@/lib/types";
import { useGlobalNotifyStore } from "./useGlobalNotifyStore";

export const useSystemControlsStore = create<SystemControlsState>((set) => ({
    wifi: true,

    bluetooth: false,

    sound: 50,
    soundMuted: true,

    brightness: 97,

    battery: 100,
    charging: false,
    lowBatteryPopup: false,
    popupAnimate: false,

    nightLight: false,
    nightLightBrightnessBackup: 90,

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
        set((s) => ({
            brightness: v,
            nightLightBrightnessBackup: s.nightLight
                ? s.nightLightBrightnessBackup
                : v,
        })),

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
        set((s) => {
            const nextCharging = !s.charging;
            return {
                charging: nextCharging,

                lowBatteryPopup: nextCharging ? false : s.lowBatteryPopup,
                popupAnimate: nextCharging ? false : s.popupAnimate,
            };
        }),


    tickBattery: () =>
        set((s) => {
            const nextBattery = s.charging
                ? Math.min(100, s.battery + 1)
                : Math.max(1, s.battery - 1);

            if (
                nextBattery <= 25 &&
                !s.lowBatteryPopup &&
                !s.charging
            ) {
                return {
                    battery: nextBattery,
                    lowBatteryPopup: true,
                    popupAnimate: true,
                };
            }

            return { battery: nextBattery };
        }),

    toggleNightLight: () =>
        set((s) => {
            const notify = useGlobalNotifyStore.getState();

            if (!s.nightLight) {
                notify.show({
                    message: "Night Light enabled",
                    type: "system",
                });

                notify.showDelayed({
                    message: "Tip: Reduces blue light for eye comfort",
                    type: "tip",
                }, 1600);

                return {
                    nightLight: true,
                    brightness: 90,
                };
            }

            notify.show({
                message: "Night Light disabled",
                type: "system",
            });

            return {
                nightLight: false,
                brightness: 100,
            };
        }),

    setNotificationOpen: (v) => set({ notificationOpen: v }),
    setHasNotification: (v) => set({ hasNotification: v }),

    setQuotePopupOpen: (v) => set({ quotePopupOpen: v }),

    closeLowBatteryPopup: () =>
        set({
            lowBatteryPopup: false,
            popupAnimate: false,
        }),

}));
