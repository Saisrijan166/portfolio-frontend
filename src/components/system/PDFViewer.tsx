// src/components/system/PDFViewer.tsx

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useDeviceType } from "@/hooks/useDeviceType";

type PDFViewerProps = {
  src: string;
  title?: string;
};

export function PDFViewer({ src, title }: PDFViewerProps) {
  const [loading, setLoading] = useState(true);
  const { isMobile } = useDeviceType();

  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full text-center p-6 space-y-4">

        <div className="text-sm opacity-70">
          Open the document in full screen for the best experience.
        </div>

        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="
            px-4 py-2
            rounded-md
            border border-[var(--os-border)]
            hover:bg-[var(--os-hover)]
            transition
            text-sm
          "
        >
          Open PDF
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

      {/* Header */}
      {title && (
        <div className="justify-center flex px-4 py-2 border-b border-[var(--os-border)] text-[12px] lg:text-[14px] font-medium opacity-80 font-mono">
          {title}
        </div>
      )}

      {/* Viewer */}
      <div className="relative flex-1">

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center text-sm opacity-80">
            Loading document...
          </div>
        )}

        <motion.iframe
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onLoad={() => setLoading(false)}
          src={src}
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
}
