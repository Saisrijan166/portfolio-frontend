// src/components/system/PDFViewer.tsx

"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type PDFViewerProps = {
  src: string;
  title?: string;
};

export function PDFViewer({ src, title }: PDFViewerProps) {
  const [loading, setLoading] = useState(true);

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
