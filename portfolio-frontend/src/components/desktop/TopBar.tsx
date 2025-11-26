// src/components/desktop/TopBar.tsx
"use client";

import { useSystemTime, useSystemControls, useOutsideClick} from "../../hooks/index";
import DateTimePopup from "./DateTimePopup";
import { APP_NAME } from "@/lib/constants";
import { Wifi, WifiOff, Volume2, VolumeX, BatteryLowIcon, LucideBell, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

const TopBar = () => {
  const { date, time, dateTimeOpen, setDateTimeOpen } = useSystemTime();
  const {
    wifi,
    toggleWifi,
    sound,
    soundMuted,
    toggleSound,
    battery,
    charging,
    toggleCharging,
    lowBatteryPopup,
    popupAnimate,
    closeLowBatteryPopup,
    notificationOpen,
    setNotificationOpen,
    hasNotification,
    setHasNotification,
    quotePopupOpen,
    setQuotePopupOpen
  } = useSystemControls();

  const notifRef = useRef(null);
  const quoteRef = useRef(null);

  useOutsideClick(notifRef, () => {
    if (notificationOpen) setNotificationOpen(false);
  });

  useOutsideClick(quoteRef, () => {
    if (quotePopupOpen) setQuotePopupOpen(false);
  });

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full h-full backdrop-blur-sm bg-black/60 text-white flex items-center px-4"
      style={{ WebkitBackdropFilter: "blur(6px)" }}
    >
      {/* Left */}
      <div className="flex items-center gap-3 w-1/3">
        <button
          aria-label="Activities"
          className="flex items-center gap-2 px-3 py-1 hover:bg-white/6 rounded"
        >
          <span className="font-semibold">{APP_NAME}</span>
        </button>
      </div>

      
      {/* Center */}
      <div className="flex justify-center items-center w-1/3 gap-1">
          <div className="text-[13.5px] hover:bg-white/30 rounded-full px-2 flex gap-3"
          onClick={() => setDateTimeOpen(!dateTimeOpen)}
>
            <span>{date}</span>
            <span>{time}</span>
          </div>
          {dateTimeOpen && (
            <DateTimePopup setDateTimeOpen={setDateTimeOpen} />
          )}


          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative flex items-center justify-center p-1 hover:bg-white/30 rounded-full"
          >
          <Bell size={16} />
          {hasNotification && (
            <span className="absolute top-[3px] right-[3.5px] w-2 h-2 bg-red-500 rounded-full" />
          )}
          </button>
    </div>


      {/* Right */}
      <div className="flex justify-end items-center gap-3 w-1/3">
        <div className="flex items-center gap-3 pr-2">
          <button onClick={toggleWifi}>
            {wifi ? <Wifi size={16} /> : <WifiOff size={16} />}
          </button>

          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={toggleSound}
          >
            {soundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span className="text-xs">
              {soundMuted ? "Muted" : `${sound}%`}
            </span>
          </div>

          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={toggleCharging}
          >
            <div className="flex items-center gap-2 cursor-pointer">
              {charging && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 22 22"
                  fill="currentColor"
                  className="text-yellow-400 mr-[-5px]"
                >
                  <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                </svg>
              )}
              <div className="relative w-2.5 h-3.5 border border-white rounded-sm overflow-hidden">
                <div
                  className={`absolute bottom-0 left-0 w-full transition-all duration-300
                    ${
                      battery <= 25
                        ? "bg-red-500"
                        : battery < 60
                        ? "bg-yellow-400"
                        : "bg-green-400"
                    }
                  `}
                  style={{ height: `${battery}%` }}
                />
              </div>

              {battery < 25 && (
                <span className="text-xs ml-[-4px] mr-[-3px] text-red-500">!</span>
              )}
              <span className="text-xs">{battery}%</span>
            </div>
          </div>

          {lowBatteryPopup && (
            <div
              className={`
                fixed right-4 top-10
                bg-red-500 text-white px-3 py-2 rounded-lg shadow-lg
                transition-all duration-300 
                ${popupAnimate ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
              `}
            >
             <div className="flex items-center gap-1 font-semibold">
              <BatteryLowIcon
                size={18}
              />  
              <span className="text-[12px]">Low battery !</span>

              <button
                onClick={() => {
                  toggleCharging();
                  closeLowBatteryPopup();
                }}
                className="ml-2 bg-white/100 hover:bg-white/60 text-black px-1 py-0 rounded-sm text-[12px]"
              >
                 Charge⚡
              </button>
            </div>
            </div>
          )}

        </div>
      </div>

      {notificationOpen && (
        <motion.div
          ref={notifRef}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="absolute top-10 right-1/2 translate-x-1/2 w-64
                    bg-black/80 backdrop-blur-lg text-white p-4
                    rounded-xl shadow-xl border border-white/10"
        >
          <h3 className="text-sm font-semibold mb-2">Notification</h3>

          <p className="text-xs text-white/80 mb-3">
            You have a pending reminder. What would you like to do?
          </p>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => {
                setQuotePopupOpen(true);
                setHasNotification(false);
                setNotificationOpen(false);
              }}
              className="px-3 py-1 text-xs bg-blue-500/30 hover:bg-blue-500/50 rounded"
              title="Read"
            >
              Open
            </button>
            <button
              onClick={() => {
                setNotificationOpen(false);
              }}
              className="px-3 py-1 text-xs bg-red-500/30 hover:bg-red-500/50 rounded"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      )}

      {quotePopupOpen && (
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="absolute top-10 right-1/2 translate-x-1/2 rounded-lg shadow-xl bg-black/80 text-white p-5"
        >
          <p className="text-lg text-white/80">
            “ Believe you can and you’re halfway there ”
          </p>
        </motion.div>
      )}
      
    </motion.header>
  );
};

const SystemIcon: React.FC<{ title: string }> = ({ title }) => (
  <div className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/6">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  </div>
);

const PowerMenu: React.FC = () => (
  <button
    className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/6"
    title="Power Menu"
    aria-label="Power Menu"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2v6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="15" r="6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  </button>
);

export default TopBar;
