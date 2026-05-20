// src/components/desktop/topbar/TopBarCenter.tsx

"use client";

import { memo, lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Bell, BellOff, Expand, Shrink } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import { useSystemTime, useDeviceType } from "@/hooks";
import { useCalendarStore } from "@/store/useCalendarStore";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTipActivityStore } from "@/store/useTipActivityStore";
import  CalenderPopup from "./../popups/CalenderPopup";

const NotificationPopup = lazy(() => import("./../popups/NotificationPopup"));
const QuotePopup = lazy(() => import("./../popups/QuotePopup"));

const MemoNotificationPopup = memo(NotificationPopup);
const MemoQuotePopup = memo(QuotePopup);

const TopBarCenter = () => {
  const { isMobile } = useDeviceType();
  const { date, time } = useSystemTime();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const dateTimeOpen = useCalendarStore(s => s.dateTimeOpen);
  const toggleCal = useCalendarStore(s => s.toggleCal);

  const notificationOpen = useSystemControlsStore(s => s.notificationOpen);
  const setNotificationOpen = useSystemControlsStore(s => s.setNotificationOpen);
  const quotePopupOpen = useSystemControlsStore(s => s.quotePopupOpen);
  const setQuotePopupOpen = useSystemControlsStore(s => s.setQuotePopupOpen);
  const doNotDisturb = useSettingsStore(s => s.doNotDisturb);
  const unread = useTipActivityStore(s => s.unread);

  useEffect(() => {
    const syncFullscreenState = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    syncFullscreenState();
    document.addEventListener("fullscreenchange", syncFullscreenState);

    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreenState);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to toggle fullscreen mode", error);
    }
  }, []);

  return (
    <div
      className={`
        flex items-center gap-2
        ${isMobile ? "text-[12px]" : "text-[14px] justify-center w-1/3"}
      `}
    >
      <button
        type="button"
        onClick={toggleFullscreen}
        data-tooltip={isFullscreen ? "EXIT_FULL_SCREEN" : "FULL_SCREEN"}
        aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
        className={`relative flex items-center justify-center p-1 hover:bg-[var(--os-hover)] rounded-full cursor-pointer ${isMobile ? "border-[var(--os-text)]/50 border -ml-3 mr-1" : "mr-2 "}`}
      >
        {isFullscreen ? (
          <Shrink size={isMobile ? 12 : 14} />
        ) : (
          <Expand size={isMobile ? 12 : 13} />
        )}
      </button>

      <div
        onClick={toggleCal}
        data-tooltip="DATE_TIME"
        className={`
          hover:bg-[var(--os-hover)] rounded-full flex
          ${isMobile
            ? "bg-[var(--os-bg)] border border-[var(--os-text)]/50 px-1 gap-0 -ml-2 -mr-4 whitespace-nowrap"
            : "px-3 gap-3"}
        `}
      >
        {!isMobile && <span>{date}</span>}
        <span>{time}</span>
      </div>

      <div className="relative">
        <AnimatePresence>
          {dateTimeOpen && <CalenderPopup />}
        </AnimatePresence>
      </div>

      <button
        onClick={() => setNotificationOpen(!notificationOpen)}
        data-tooltip="NOTIFICATIONS"
        className={`relative flex items-center justify-center p-1 hover:bg-[var(--os-hover)] rounded-full cursor-pointer ${isMobile ? "border-[var(--os-text)]/50 border -mr-4 ml-1" : ""}`}
      >
        {doNotDisturb ? (
          <BellOff size={isMobile ? 13 : 15} />
        ) : (
          <Bell size={isMobile ? 13 : 15} />
        )}
        {!doNotDisturb && unread > 0 && (
          <span className="absolute top-[3px] right-[3.5px] w-2 h-2 bg-red-500 rounded-full" />
        )}
      </button>

      <Suspense fallback={<></>}>
        <MemoNotificationPopup
          notificationOpen={notificationOpen}
          setNotificationOpen={setNotificationOpen}
          setQuotePopupOpen={setQuotePopupOpen}
        />
        <MemoQuotePopup
          quotePopupOpen={quotePopupOpen}
          setQuotePopupOpen={setQuotePopupOpen}
        />
      </Suspense>
    </div>
  );
};

export default memo(TopBarCenter);
