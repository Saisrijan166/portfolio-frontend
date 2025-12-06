"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useOutsideClick } from "@/hooks";

interface QuotePopupProps {
  quotePopupOpen: boolean;
  setQuotePopupOpen: (value: boolean) => void;
}

export default function QuotePopup({
  quotePopupOpen,
  setQuotePopupOpen
}: QuotePopupProps) {

  const quoteRef = useRef(null);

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
      className="absolute top-10 right-1/2 translate-x-1/2 rounded-lg shadow-xl bg-white text-black p-5 border-[2px] border-gray-400"
    >
      <p className="text-lg ">
        “ Believe you can and you’re halfway there ”
      </p>
    </motion.div>
  );
}
