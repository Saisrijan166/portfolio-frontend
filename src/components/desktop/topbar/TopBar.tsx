// src/components/desktop/topbar/TopBar.tsx
"use client";

import { useSystemControls, useDeviceType, useSystemTime } from "@/hooks";
import { useCalendarStore } from "@/store/useCalendarStore";

import { APP_NAME } from "@/lib/constants";
import { Wifi, WifiOff, Volume2, VolumeX, Bell, BatteryLowIcon, Bluetooth, Settings2, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { lazy, memo, Suspense, useEffect, useState } from "react";
import { useWindowManager } from '@/lib/windowManager';
import { useActivitiesStore } from "@/store/useActivitiesStore";

const NotificationPopup = lazy(() =>
  import("../popups/NotificationPopup")
);
const QuotePopup = lazy(() =>
  import("../popups/QuotePopup")
);
const CalenderPopup = lazy(() => import("../popups/CalenderPopup"));
const SystemControlPopup = lazy(
  () => import("../popups/SystemControlPopup")
);
const MemoSystemControlPopup = memo(SystemControlPopup);

const MemoCalenderPopup = memo(CalenderPopup);
const MemoNotificationPopup = memo(NotificationPopup);
const MemoQuotePopup = memo(QuotePopup);

const TopBar = () => {
  useEffect(() => {
    Promise.all([
      import("../popups/NotificationPopup"),
      import("../popups/QuotePopup"),
      import("../popups/CalenderPopup")
    ])
  }, []);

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
    setQuotePopupOpen,
    bluetooth,
  } = useSystemControls();

  const { isMobile } = useDeviceType();
  const { dateTimeOpen, toggleCal } = useCalendarStore();
  const { date, time } = useSystemTime();

  const runningCount = useWindowManager(
    s => Object.values(s.windows).length
  );
  const toggleActivities = useActivitiesStore(s => s.toggleActivities);

  const [systemPopupOpen, setSystemPopupOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className={`
        w-full h-full bg-[var(--os-bg)] flex items-center text-[var(--os-text)]
        px-4
        ${isMobile ? "justify-between" : ""}
      `}
      style={{ WebkitBackdropFilter: "blur(6px)", borderBottom: '0.5px solid var(--os-border)', }}
    >

      {/* Left */}
      <div className={`
          flex items-center 
          ${isMobile ? "text-[13px] gap-2" : "gap-4 text-[16px] w-1/3"}
        `}
      >
        <button
          onClick={toggleActivities}
          data-tooltip="ACTIVITIES"
          className="
            flex items-center gap-1
            px-0.5 rounded
            hover:bg-[var(--os-text)]/35
            -ml-3.5
            rounded-full
            bg-[var(--os-text)]/50
            text-[var(--os-bg)]
            border border-[var(--os-border)]
            text-xs tracking-wide 
            opacity-95
            transition
            cursor-pointer
          "
        >
          <span className={`font-medium  ${isMobile ? "text-[10px]" : "text-[12px]"}`}>Activities</span>
          <span className={`${isMobile ? "text-[10px]" : "text-[12px]"} font-semibold opacity-80`}>
            {runningCount > 0 ? runningCount : "0"}
          </span>
        </button>

        <button
          className="flex items-center gap-2 px-2 py-0 hover:opacity-200 opacity-85 tracking-wide capitalize cursor-pointer"
        >
          <span className="font-semibold">{APP_NAME}</span>
        </button>

      </div>


      {/* Center */}
      <div className={`
          flex items-center gap-2
          ${isMobile ? "text-[12px]" : "text-[14px] justify-center w-1/3"}
        `}
      >
        <div
          onClick={toggleCal}
          data-tooltip="DATE_TIME"
          className={`
          hover:bg-[var(--os-hover)] rounded-full  flex 
          ${isMobile ? "bg-[var(--os-bg)] border-[var(--os-text)]/50 border px-1 gap-0 ml-2 -mr-1" : "px-3 gap-3"}
        `}
        >
          {!isMobile &&
            <span>{date}</span>
          }
          <span>{time}</span>
        </div>
        <AnimatePresence>
          {dateTimeOpen && <MemoCalenderPopup />}
        </AnimatePresence>

        <button
          onClick={() => setNotificationOpen(!notificationOpen)}
          data-tooltip="NOTIFICATIONS"
          className={`relative flex items-center justify-center p-1 hover:bg-[var(--os-hover)] rounded-full cursor-pointer ${isMobile ? "border-[var(--os-text)]/50 border -mr-4 ml-1" : ""}`}
        >
          <Bell size={isMobile ? 13 : 15} />
          {hasNotification && (
            <span className="absolute top-[3px] right-[3.5px] w-2 h-2 bg-red-500 rounded-full"></span>
          )}
        </button>
        <Suspense fallback={<></>}>
          <MemoNotificationPopup
            notificationOpen={notificationOpen}
            setNotificationOpen={setNotificationOpen}
            setQuotePopupOpen={setQuotePopupOpen}
            setHasNotification={setHasNotification}
          />
          <MemoQuotePopup
            quotePopupOpen={quotePopupOpen}
            setQuotePopupOpen={setQuotePopupOpen}
          />
        </Suspense>
      </div>

      {/* Right */}
      {!isMobile && (<div className="flex justify-end items-center gap-3 w-1/3">
        <div className="flex items-center gap-3 pr-2 px-2 py-0.5">

          {bluetooth && (
            <button
              className="cursor-pointer"
              data-tooltip="BLUETOOTH_ON"
            >
              <Bluetooth size={15} />
            </button>
          )}

          <button className="cursor-pointer mr-0.5" onClick={toggleWifi} data-tooltip={wifi ? "WIFI_ON" : "WIFI_OFF"}>
            {wifi ? <Wifi size={16} /> : <WifiOff size={16} />}
          </button>

          <div
            className="flex items-center gap-1.5 cursor-pointer -mr-0.5"
            onClick={toggleSound}
            data-tooltip={soundMuted ? "SOUND_MUTE" : "SOUND_UNMUTE"}
          >
            {soundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span className="text-xs">
              {soundMuted ? "" : `${sound}%`}
            </span>
          </div>

          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={toggleCharging}
            data-tooltip={charging ? "BATTERY_CHARGING" : (battery <= 25 ? "LOW_BATTERY" : "BATTERY_STATUS")}
          >
            <div
              className="flex items-center gap-2 cursor-pointer">
              {charging && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 22 22"
                  fill="currentColor"
                  className="text-yellow-400 mr-[-6px]"
                >
                  <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                </svg>
              )}
              <div className="relative w-2.5 h-3.5 mr-[-2px] border rounded-sm overflow-hidden">
                <div
                  className={`absolute bottom-0 left-0 w-full transition-all duration-300
                    ${battery <= 25
                      ? "bg-red-500"
                      : battery < 60
                        ? "bg-yellow-400"
                        : "bg-green-400"
                    }
                  `}
                  style={{ height: `${battery}%` }}
                />
              </div>

              {battery <= 25 && (
                <span className="text-xs ml-[-4px] mr-[-3px] text-red-500">!</span>
              )}
              <span className="text-xs">{battery}%</span>
            </div>
          </div>

        </div>
      </div>
      )}
      <button
        className="cursor-pointer hover:opacity-90 bg-orange-500 rounded-full px-3 py-0.5 ml-1 -mr-1.5"
        data-tooltip="SYSTEM_CONTROLS"
        onClick={() => setSystemPopupOpen(v => !v)}
      >
        <Settings2 size={15} />
      </button>
      <AnimatePresence>
        {systemPopupOpen && (
          <Suspense fallback={null}>
            <MemoSystemControlPopup
              onClose={() => setSystemPopupOpen(false)}
            />
          </Suspense>
        )}
      </AnimatePresence>

      {!isMobile && lowBatteryPopup && (
        <div
          className={`
                fixed right-2 top-10
                bg-[#E94F4F] text-[[var(--os-text)]] px-3 py-2 rounded-full shadow-lg
                transition-all duration-300 
                ${popupAnimate ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
              `}
        >
          <div className="flex items-center gap-1 font-semibold">
            <BatteryLowIcon
              size={18}
            />
            <span className="text-[12px]">Low battery</span>

            <button
              onClick={() => {
                toggleCharging();
                closeLowBatteryPopup();
              }}
              data-tooltip="CHARGE_BATTERY"
              className="ml-2 bg-[var(--os-bg)]/80 hover:bg-[var(--os-bg)]/40 text-[[var(--os-text)]] px-3 py-0.5 rounded-full text-[12px] cursor-pointer "
            >
              <Zap
                size={16}
              />
            </button>
          </div>
        </div>

      )}
    </motion.header>
  );
};

export default TopBar;
