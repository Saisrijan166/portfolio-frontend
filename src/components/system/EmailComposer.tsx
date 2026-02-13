// src/components/system/EmailComposer.tsx

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type EmailComposerProps = {
  to: string;
};

export function EmailComposer({ to }: EmailComposerProps) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    console.log({ to, subject, message });
    setSent(true);

    setTimeout(() => {
      setSent(false);
      setSubject("");
      setMessage("");
    }, 2000);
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
            onChange={(e) => setSubject(e.target.value)}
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
      </div>

      {/* Message */}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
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

        <div className="flex gap-3 ml-auto">
          <button
            onClick={() => {
              setSubject("");
              setMessage("");
            }}
            className="px-3 py-1.5 border border-[var(--os-border)] rounded-md hover:bg-[var(--os-hover)] cursor-pointer"
          >
            Cancel
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleSend}
            className="px-4 py-1.5 border border-[var(--os-border)] rounded-md hover:bg-[var(--os-hover)] cursor-pointer"
          >
            Send
          </motion.button>
        </div>
      </div>
    </div>
  );
}
