"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";

export default function ConfirmationDialogHost() {
  const current = useConfirmationDialogStore((state) => state.current);
  const resolveCurrent = useConfirmationDialogStore((state) => state.resolveCurrent);

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/55 px-4 backdrop-blur-xs"
          onClick={() => {
            if (current.showCancel !== false) {
              void resolveCurrent(false);
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.2 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/95 p-6 text-[var(--os-text)] shadow-2xl"
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex items-center justify-center  ${
                  current.variant === "danger"
                    ? "text-red-400"
                    : "text-orange-400"
                }`}
              >
                <AlertTriangle size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold tracking-wide">{current.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--os-text)]/80">{current.message}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              {current.showCancel !== false && (
                <button
                  type="button"
                  onClick={() => void resolveCurrent(false)}
                  className="cursor-pointer rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/35 px-4 py-2 text-sm font-medium transition hover:bg-[var(--os-hover)]/55"
                >
                  {current.cancelText ?? "Cancel"}
                </button>
              )}

              <button
                type="button"
                onClick={() => void resolveCurrent(true)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                  current.variant === "danger"
                    ? "bg-red-500 text-white hover:bg-red-500/85"
                    : "bg-orange-500 text-black hover:bg-orange-400"
                }`}
              >
                {current.confirmText ?? "Confirm"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
