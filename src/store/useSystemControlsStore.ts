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

    bluetoothDevice: null as BluetoothDevice | null,
    bluetoothConnected: false,
    bluetoothConnecting: false,
    deviceBattery: null as number | null,

    connectBluetooth: async () => {

        const notify = useGlobalNotifyStore.getState();

        if (typeof navigator === "undefined" || !("bluetooth" in navigator)) {
            notify.show({
                message: "Missing Bluetooth Permissions, Enable Web Bluetooth in chrome://flags",
                type: "system",
                duration: 3000,
            });
            return;
        }

        try {
            // alert(
            //     `
            //     Bluetooth works only with BLE devices.
                
            //     You can connect:
            //     • Smart watches (limited)
            //     • Fitness bands
            //     • IoT / sensor devices
                
            //     You cannot connect:
            //     • Phones for file sharing
            //     • Audio devices for music
            //     • Normal PC pairing
                
            //     Now scanning for supported devices...`
            // );

            set({ bluetoothConnecting: true });

            const device = await navigator.bluetooth.requestDevice({
                acceptAllDevices: true,
                optionalServices: ['battery_service']
            });

            const server = await device.gatt?.connect();
            if (!server) throw new Error("Connection failed");

            device.addEventListener("gattserverdisconnected", () => {
                notify.show({
                    message: `${device.name || "Device"} disconnected`,
                    type: "system",
                });

                set({
                    bluetoothConnected: false,
                    bluetoothDevice: null,
                    deviceBattery: null
                });
            });

            set({
                bluetooth: true,
                bluetoothDevice: device,
                bluetoothConnected: true,
                bluetoothConnecting: false,
            });

            notify.show({
                message: `Connected to ${device.name || "Device"} successfully`,
                type: "system",
            });

            try {
                const service = await server.getPrimaryService('battery_service');
                const characteristic = await service.getCharacteristic('battery_level');
                const value = await characteristic.readValue();
                const batteryLevel = value.getUint8(0);

                set({ deviceBattery: batteryLevel });

                notify.showDelayed({
                    message: `Battery level: ${batteryLevel}%`,
                    type: "system",
                }, 1200);

            } catch {
            }

        } catch (err: any) {
            console.error(err);

            set({ bluetoothConnecting: false });

            if (err?.name === "NotFoundError") {
                notify.show({
                    message: "No device selected",
                    type: "system",
                });
                return;
            }

            notify.show({
                message: "Bluetooth connection failed",
                type: "system",
            });

            notify.show({
                message: "Bluetooth works only with supported BLE (Low Energy) devices such as audio devices (limited), smartwatches (limited), fitness bands, and IoT/sensor devices. File sharing, and phone or PC pairing are not supported",
                type: "system",
                duration: 5000,
            });
        }

    },

    disconnectBluetooth: () => {
        const notify = useGlobalNotifyStore.getState();

        set((s) => {
            s.bluetoothDevice?.gatt?.disconnect();

            notify.show({
                message: "Bluetooth disconnected",
                type: "system",
            });

            return {
                bluetoothConnected: false,
                bluetoothDevice: null,
                bluetooth: false,
                deviceBattery: null,
            };
        });
    },
}));
