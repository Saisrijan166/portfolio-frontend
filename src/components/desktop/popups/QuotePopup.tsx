"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useOutsideClick, useDeviceType } from "@/hooks";

interface QuotePopupProps {
  quotePopupOpen: boolean;
  setQuotePopupOpen: (value: boolean) => void;
}

export default function QuotePopup({
  quotePopupOpen,
  setQuotePopupOpen
}: QuotePopupProps) {

  const quoteRef = useRef(null);

  const { isMobile } = useDeviceType(); 

  useOutsideClick(quoteRef, () => {
    if (quotePopupOpen) setQuotePopupOpen(false);
  });

  if (!quotePopupOpen) return null;

  return (
    <motion.div
      ref={quoteRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className={`
        absolute top-10 rounded-lg shadow-xl bg-[var(--os-bg)] text-[var(--os-text)] p-5 border-2 border-[var(--os-border)]
        ${isMobile ? "w-72 text-xs left-20" : "w-100 text-base"} 
      `}
    >
      <p className="flex items-center justify-center text-center break-words">
        “ Believe you can and you’re halfway there”
      </p>
    </motion.div>
  );
}
