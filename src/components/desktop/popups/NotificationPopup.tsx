"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useOutsideClick } from "@/hooks";

interface NotificationPopupProps {
  notificationOpen: boolean;
  setNotificationOpen: (value: boolean) => void;
  setQuotePopupOpen: (value: boolean) => void;
  setHasNotification: (value: boolean) => void;
}

export default function NotificationPopup({
  notificationOpen,
  setNotificationOpen,
  setQuotePopupOpen,
  setHasNotification
}: NotificationPopupProps) {
  const notifRef = useRef(null);

  useOutsideClick(notifRef, () => {
    if (notificationOpen) setNotificationOpen(false);
  });

  if (!notificationOpen) return null;

  return (
    <motion.div
      ref={notifRef}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      className="absolute top-10 right-1/2 translate-x-1/2 w-75
                 bg-[var(--os-bg)] text-xs text-[var(--os-text)] p-4
                 rounded-xl shadow-xl border-[2px] border-[var(--os-border)]"
    >
      <h3 className="text-sm font-semibold mb-2">Notification</h3>

      <p className="mb-3">
        You have a pending reminder. What would you like to do?
      </p>

      <div className="flex items-center justify-end gap-2">
        <button
          onClick={() => {
            setQuotePopupOpen(true);
            setHasNotification(false);
            setNotificationOpen(false);
          }}
          className="px-3 py-1 text-xs bg-blue-500/30 hover:bg-blue-500/50 rounded cursor-pointer"
          data-tooltip="NOTIF_OPEN"
        >
          Open
        </button>
        <button
          onClick={() => setNotificationOpen(false)}
          className="px-3 py-1 text-xs bg-red-500/30 hover:bg-red-500/50 rounded cursor-pointer"
          data-tooltip="NOTIF_DISMISS"
        >
          Dismiss
        </button>
      </div>
    </motion.div>
  );
}
