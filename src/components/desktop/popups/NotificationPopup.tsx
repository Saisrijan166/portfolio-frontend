// src/components/desktop/popups/NotificationPopup.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { useOutsideClick, useDeviceType } from "@/hooks";
import { useTipActivityStore, timeAgo } from "@/store/useTipActivityStore";
import { MessageSquareQuote } from "lucide-react";
interface NotificationPopupProps {
  notificationOpen: boolean;
  setNotificationOpen: (value: boolean) => void;
  setQuotePopupOpen: (value: boolean) => void;
}

export default function NotificationPopup({
  notificationOpen,
  setNotificationOpen,
  setQuotePopupOpen,
}: NotificationPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useDeviceType();

  const tips = useTipActivityStore((s) => s.tips);
  const unread = useTipActivityStore((s) => s.unread);
  const markAllRead = useTipActivityStore((s) => s.markAllRead);
  const clear = useTipActivityStore((s) => s.clear);

  // Close on outside click
  useOutsideClick(popupRef, () => {
    if (notificationOpen) {
      setNotificationOpen(false);
    }
  });

  // Mark as read when opened
  useEffect(() => {
    if (notificationOpen && unread > 0) {
      markAllRead();
    }
  }, [notificationOpen, unread, markAllRead]);

  return (
    <AnimatePresence>
      {notificationOpen && (
        <motion.div
          ref={popupRef}
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className={`
            absolute
            top-10
            right-1/2 translate-x-1/2
            ${isMobile ? "w-[95vw]" : "w-95"}
            bg-[var(--os-bg)]
            text-[var(--os-text)]
            rounded-xl
            shadow-2xl
            border border-[var(--os-border)]
            backdrop-blur-2xl
                        
          `}
        >
          {/* Header */}
          <div className="px-2 py-1 flex items-center justify-between mb-2 border-b border-[var(--os-text)]/30">
            <h3 className="text-[14px] opacity-70 tracking-wide font-semibold">
              Notifications
            </h3>

            <button
              onClick={() => {
                setQuotePopupOpen(true);
                setNotificationOpen(false);
              }}
              data-tooltip="OPEN_QUOTE"
              className="
                  flex items-center justify-center
                  w-6 h-5
                  rounded-md
                  transition
                  cursor-pointer
                  opacity-80
                "
            >
              <MessageSquareQuote size={15} />
            </button>

          </div>

          {/* Body */}
          {tips.length === 0 ? (
            <div className="text-base opacity-60 text-center py-6">
              No notifications
            </div>
          ) : (
            <div className="px-0.5 flex flex-col gap-2 max-h-[40vh] overflow-y-auto no-scrollbar">
              {tips.map((tip) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs p-3 rounded-lg border border-[var(--os-border)] bg-[var(--os-hover)]/40"
                >
                  <div>{tip.message}</div>

                  <div className="text-[10px] opacity-60 mt-1">
                    {timeAgo(tip.timestamp)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {tips.length > 0 && (
            <div className="flex justify-end px-2 py-0.5">
              <button
                data-tooltip="CLEAR_NOTIFY"
                onClick={clear}
                className="text-xs px-2 py-0.5 rounded-md transition cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
