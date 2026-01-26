"use client";

import { useEffect } from "react";
import { useDeviceType } from "@/hooks";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";

export const useSystemControls = () => {
  const store = useSystemControlsStore();
  const { isMobile } = useDeviceType();

  // Battery ticking (desktop only)
  useEffect(() => {
    if (isMobile) return;

    const i = setInterval(() => {
      store.tickBattery();
    }, 5000);

    return () => clearInterval(i);
  }, [isMobile]);

  return {
    wifi: store.wifi,
    toggleWifi: store.toggleWifi,

    bluetooth: store.bluetooth,
    toggleBluetooth: store.toggleBluetooth,

    sound: store.sound,
    soundMuted: store.soundMuted,
    setSound: store.setSound,
    toggleSound: store.toggleSound,

    brightness: store.brightness,
    setBrightness: store.setBrightness,

    battery: store.battery,
    charging: store.charging,
    toggleCharging: store.toggleCharging,

    lowBatteryPopup: store.battery <= 25 && !store.charging,
    popupAnimate: true,
    closeLowBatteryPopup: () => { },

    nightLight: store.nightLight,
    toggleNightLight: store.toggleNightLight,

    isAirPlaneMode: store.isAirPlaneMode,
    toggleAPMode: store.toggleAPMode,

    notificationOpen: store.notificationOpen,
    setNotificationOpen: store.setNotificationOpen,

    hasNotification: store.hasNotification,
    setHasNotification: store.setHasNotification,

    quotePopupOpen: store.quotePopupOpen,
    setQuotePopupOpen: store.setQuotePopupOpen,

  };
};
