// src/components/desktop/topbar/TopBarCenter.tsx

"use client";

import { memo, lazy, Suspense } from "react";
import { Bell, BellOff } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import { useSystemTime, useDeviceType } from "@/hooks";
import { useCalendarStore } from "@/store/useCalendarStore";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";
import { useSettingsStore } from "@/store/useSettingsStore";

const CalenderPopup = lazy(() => import("./../popups/CalenderPopup"));
const NotificationPopup = lazy(() => import("./../popups/NotificationPopup"));
const QuotePopup = lazy(() => import("./../popups/QuotePopup"));

const MemoCalenderPopup = memo(CalenderPopup);
const MemoNotificationPopup = memo(NotificationPopup);
const MemoQuotePopup = memo(QuotePopup);

const TopBarCenter = () => {
  const { isMobile } = useDeviceType();
  const { date, time } = useSystemTime();

  const dateTimeOpen = useCalendarStore(s => s.dateTimeOpen);
  const toggleCal = useCalendarStore(s => s.toggleCal);

  const notificationOpen = useSystemControlsStore(s => s.notificationOpen);
  const setNotificationOpen = useSystemControlsStore(s => s.setNotificationOpen);
  const hasNotification = useSystemControlsStore(s => s.hasNotification);
  const quotePopupOpen = useSystemControlsStore(s => s.quotePopupOpen);
  const setQuotePopupOpen = useSystemControlsStore(s => s.setQuotePopupOpen);
  const setHasNotification = useSystemControlsStore(s => s.setHasNotification);
  const doNotDisturb = useSettingsStore(s => s.doNotDisturb);

  return (
    <div
      className={`
        flex items-center gap-2
        ${isMobile ? "text-[12px]" : "text-[14px] justify-center w-1/3"}
      `}
    >
      <div
        onClick={toggleCal}
        data-tooltip="DATE_TIME"
        className={`
          hover:bg-[var(--os-hover)] rounded-full flex
          ${isMobile
            ? "bg-[var(--os-bg)] border border-[var(--os-text)]/50 px-1 gap-0 ml-2 -mr-1"
            : "px-3 gap-3"}
        `}
      >
        {!isMobile && <span>{date}</span>}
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
        {doNotDisturb ? (
          <BellOff size={isMobile ? 13 : 15} />
        ) : (
          <Bell size={isMobile ? 13 : 15} />
        )}
        {!doNotDisturb && hasNotification && (
          <span className="absolute top-[3px] right-[3.5px] w-2 h-2 bg-red-500 rounded-full" />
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
  );
};

export default memo(TopBarCenter);
