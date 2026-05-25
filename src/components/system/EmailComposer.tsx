// src/components/system/EmailComposer.tsx

"use client";

import type { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { type ApiErrorResponse, getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { notify } from "@/store/useGlobalNotifyStore";

type EmailComposerProps = {
  to: string;
  username: string;
};

function getContactDeliveryMessage(error: unknown): string {
  const axiosError = error as AxiosError<ApiErrorResponse>;
  const errorCode = axiosError.response?.data?.error?.code;

  if (errorCode === "MAIL_DELIVERY_FAILED" || axiosError.response?.status === 503) {
    return "Mail service is currently unavailable. Please try again shortly.";
  }

  return getApiErrorMessage(error, "Failed to send message");
}

export function EmailComposer({ to, username }: EmailComposerProps) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [inlineError, setInlineError] = useState("");

  useEffect(() => {
    if (!sent) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSent(false);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [sent]);

  const handleSend = async () => {
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedSubject || !trimmedMessage) {
      const validationMessage = "Add both a subject and message before sending.";
      setInlineError(validationMessage);
      notify.warning(validationMessage);
      return;
    }

    try {
      setSending(true);
      setInlineError("");
      await publicPortfolioApi.sendContactMessage(username, {
        subject: trimmedSubject,
        message: trimmedMessage,
      });
      setSent(true);
      setSubject("");
      setMessage("");
      notify.success("Message sent");
    } catch (error: unknown) {
      const message = getContactDeliveryMessage(error);
      setInlineError(message);
      notify.error(message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="border border-[var(--os-border)] rounded-xl bg-[var(--os-surface)] shadow-sm flex flex-col overflow-hidden"
    >
      {/* Header Fields */}
      <div className="px-4 py-4 border-b border-[var(--os-border)] space-y-3 text-sm">

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="opacity-60 w-16">To:</span>
          <span className="font-mono text-[13px] opacity-80 break-all">
            {to}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="opacity-60 w-16">Subject:</span>
          <input
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (inlineError) {
                setInlineError("");
              }
            }}
            maxLength={100}
            placeholder="Enter subject . . ."
            className="
              flex-1
              border border-[var(--os-border)]
              rounded-md px-3 py-1.5 text-sm
              outline-none
              focus:ring-1 focus:ring-[var(--os-text)]/60
            "
          />
        </div>
        <AdminCharacterCount value={subject} max={100} className="-mt-3"/>
      </div>

      {/* Message */}
      <textarea
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (inlineError) {
            setInlineError("");
          }
        }}
        maxLength={500}
        placeholder="Write your message . . ."
        className="
          flex-1 min-h-[220px]
          p-5
          bg-[var(--os-bg)]
          resize-none
          outline-none
          text-[15px]
        "
      />
      <div className="px-4 pt-2">
        <AdminCharacterCount value={message} max={500} />
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3 border-t border-[var(--os-border)] text-[14px]">

        <AnimatePresence>
          {sent && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-green-500 text-[14px] font-medium"
            >
              ✓ Message sent
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!sent && inlineError ? (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-red-500 text-[13px] font-medium"
            >
              {inlineError}
            </motion.span>
          ) : null}
        </AnimatePresence>

        <div className="flex gap-3 ml-auto">
          <button
            onClick={() => {
              setSubject("");
              setMessage("");
              setInlineError("");
            }}
            disabled={sending}
            className="px-3 py-1.5 border border-[var(--os-border)] rounded-md hover:bg-[var(--os-hover)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => void handleSend()}
            disabled={sending}
            className="px-4 py-1.5 border border-[var(--os-border)] rounded-md hover:bg-[var(--os-hover)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="inline-flex items-center gap-2">
              {sending ? <LoaderCircle size={14} className="animate-spin" /> : null}
              {sending ? "Sending..." : "Send"}
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
