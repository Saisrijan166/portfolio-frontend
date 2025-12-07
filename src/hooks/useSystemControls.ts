"use client";

import { useState, useEffect } from "react";
import { useDeviceType } from "@/hooks";

export const useSystemControls = () => {
  const [wifi, setWifi] = useState(true);
  const [sound, setSound] = useState(50);
  const [soundMuted, setSoundMuted] = useState(true);
  const [battery, setBattery] = useState(100);
  const [charging, setCharging] = useState(false);
  const [lowBatteryPopup, setLowBatteryPopup] = useState(false);
  const [popupAnimate, setPopupAnimate] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const [quotePopupOpen, setQuotePopupOpen] = useState(false);

  // const playLowBatterySound = () => {
  //   const audio = new Audio("/low-battery.mp3");
  //   audio.volume = 0.7;
  //   audio.play();
  // };

  const { isMobile } = useDeviceType();

  const closeLowBatteryPopup = () => {
    setPopupAnimate(false);
    setTimeout(() => setLowBatteryPopup(false), 300);
  };

  useEffect(() => {
    if (isMobile) return;

    if (charging && lowBatteryPopup) {
      setTimeout(() => closeLowBatteryPopup(), 0);
    }

    const interval = setInterval(() => {
      setBattery(prev => {
        if (charging) return prev < 100 ? prev + 1 : 100;
        else return prev > 1 ? prev - 1 : 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isMobile, charging, lowBatteryPopup]);

  useEffect(() => {
    if (isMobile) return;

    if (!charging && battery < 25) {
      setTimeout(() => setLowBatteryPopup(true), 0);
      setTimeout(() => setPopupAnimate(true), 50);
    }
  }, [isMobile, battery, charging]);

  return {
    wifi,
    toggleWifi: () => setWifi(v => !v),

    sound,
    setSound,
    soundMuted,
    toggleSound: () => setSoundMuted(m => !m),

    battery,
    charging,
    toggleCharging: () => setCharging(c => !c),

    lowBatteryPopup,
    popupAnimate,
    closeLowBatteryPopup,

    notificationOpen,
    setNotificationOpen,
    hasNotification,
    setHasNotification,

    quotePopupOpen,
    setQuotePopupOpen
  };
};
