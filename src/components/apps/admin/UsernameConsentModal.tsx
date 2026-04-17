"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldCheck, X } from "lucide-react";
import type { UsernameConsentContent } from "@/lib/usernameConsentContent";

type UsernameConsentModalProps = {
  open: boolean;
  checked: boolean;
  saving: boolean;
  content: UsernameConsentContent;
  onCheckedChange: (checked: boolean) => void;
  onClose: () => void;
  onConfirm: () => void;
};

export default memo(function UsernameConsentModal({
  open,
  checked,
  saving,
  content,
  onCheckedChange,
  onClose,
  onConfirm,
}: UsernameConsentModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[310] flex items-center justify-center bg-black/60 px-3 py-3 sm:px-4 sm:py-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/96 text-[var(--os-text)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--os-border)]/70 px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/55">
                  <ShieldCheck size={15} />
                  Consent Form
                </div>
                <h2 className="mt-2 text-lg font-semibold">{content.modalTitle}</h2>
                <p className="mt-1.5 text-sm leading-5 text-[var(--os-text)]/72">
                  {content.modalDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/20 transition hover:bg-[var(--os-hover)]/40"
                aria-label="Close consent form"
              >
                <X size={14} />
              </button>
            </div>

            <div className="max-h-[36vh] overflow-y-auto no-scrollbar px-4 py-3 lg:max-h-[42vh] sm:px-5 sm:py-4">
              <div className="rounded-2xl border border-[var(--os-border)]/70 bg-[var(--os-hover)]/10 px-3.5 py-3 sm:px-4 sm:py-3.5">
                <ul className="space-y-4">
                  {content.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--os-text)]/45" />
                      <div>
                        <p className="text-sm font-medium text-[var(--os-text)]">{item.title}</p>
                        <p className="mt-1 text-sm leading-5 text-[var(--os-text)]/72">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[var(--os-border)]/70 px-4 py-3.5 sm:px-5 sm:py-4">
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 px-3.5 py-3 sm:px-4 sm:py-3">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => onCheckedChange(event.target.checked)}
                    className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-[var(--os-border)] bg-[var(--os-bg)] checked:bg-[var(--os-text)]"
                  />
                  <Check
                    size={12.5}
                    className="pointer-events-none absolute left-0.5 top-0.5 text-[var(--os-bg)] opacity-0 peer-checked:opacity-100"
                  />
                </div>
                <span className="text-sm font-medium leading-6 text-[var(--os-text)]/85">
                  {content.acknowledgementLabel}
                </span>
              </label>

              <div className="mt-4 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/25 px-5 py-2.5 text-sm font-medium transition hover:bg-[var(--os-hover)]/45"
                >
                  Go Back
                </button>

                <button
                  type="button"
                  onClick={onConfirm}
                  disabled={!checked || saving}
                  className="cursor-pointer rounded-full bg-[var(--os-text)] px-5 py-2.5 text-sm font-semibold text-[var(--os-bg)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Processing..." : "Confirm and Continue"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
