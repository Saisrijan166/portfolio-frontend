"use client";

import { useState, useEffect } from "react";

export const useSystemControls = () => {
  const [wifi, setWifi] = useState(true);
  const [sound, setSound] = useState(50);
  const [soundMuted, setSoundMuted] = useState(false); 
  const [battery, setBattery] = useState(100);
  const [charging, setCharging] = useState(false);
  const [lowBatteryPopup, setLowBatteryPopup] = useState(false);
  const [popupAnimate, setPopupAnimate] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true); 
  const [quotePopupOpen, setQuotePopupOpen] = useState(false);

  const playLowBatterySound = () => {
    const audio = new Audio("/low-battery.mp3");
    audio.volume = 0.7;
    audio.play();
  };

  if(!charging){
    useEffect(() => {
      const interval = setInterval(() => {
        setBattery(prev => (prev > 1 ? prev - 1 : 1));
      }, 5000);

      return () => clearInterval(interval);
    }, [charging]);
  } else{
    useEffect(() => {
      if(lowBatteryPopup){
        closeLowBatteryPopup();
      }
      
      const interval = setInterval(() => {
        setBattery(prev => (prev < 100 ? prev + 1 : 100));
      }, 5000);

      return () => clearInterval(interval);
    }, [charging]);
  }

  useEffect(() => {
    if (!charging && battery < 25) {
      setLowBatteryPopup(true);
      setTimeout(() => setPopupAnimate(true), 50);
    } 
  }, [battery]);

  const closeLowBatteryPopup = () => {
    setPopupAnimate(false);
    setTimeout(() => setLowBatteryPopup(false), 300);
  };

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
