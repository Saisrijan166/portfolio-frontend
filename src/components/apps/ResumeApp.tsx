// src/components/apps/ResumeApp.tsx
"use client";

import { motion } from "framer-motion";
import { PDFViewer } from "@/components/system/PDFViewer";
import { resumeContent } from "@/data/portfolioContent/resumeContent";
import { useWindowManager } from "@/lib/windowManager";
import { usePortfolio } from "@/context/PortfolioContext";

export default function ResumeApp() {
  const { open } = useWindowManager.getState();

  // ✅ FIX: Read from API, fall back to static content
  const { data } = usePortfolio();
  const resume = data?.resume;

  // ✅ FIX: resumeUrl (was: resumeContent.resume.file)
  const file = resume?.resumeUrl || resumeContent.resume.resumeUrl || "";
  // ✅ FIX: lastUpdated from API or static fallback
  const lastUpdated = resume?.lastUpdated || resumeContent.resume.lastUpdated || "";

  const hasFile = !!file;

  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

      {/* Header — exact same UI */}
      <div className="absolute top-1.5 left-20 lg:left-24 text-[12px] lg:text-[12px] opacity-80 p-1">
        {lastUpdated ? `Last updated - ${lastUpdated}` : ""}
      </div>

      <div className="flex-1">
        <div className="h-full overflow-hidden border border-[var(--os-border)]">

          {hasFile ? (
            <PDFViewer src={file} title="" />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="
                flex flex-col items-center justify-center
                h-full w-full text-[16px]
                opacity-60 space-y-3
              "
            >
              <p className="font-medium">Resume document not available</p>
              <p className="text-[13px] opacity-60">
                The file may be updating or temporarily unavailable.
              </p>
              <button
                onClick={() => open("contact")}
                className="
                  mt-2 px-3 py-1.5 rounded-md
                  border border-[var(--os-border)]
                  hover:bg-[var(--os-hover)]/70
                  transition cursor-pointer
                "
              >
                Request Resume
              </button>
            </motion.div>
          )}

        </div>
      </div>

      {/* Actions — exact same UI */}
      <button
        onClick={() => open("contact")}
        className="
          absolute bottom-3 mb-3 lg:mb-0 left-3
          rounded-full border border-white/70
          bg-[var(--os-surface)]
          px-2 py-1.5
          text-[11px] lg:text-[13px]
          text-white/70 hover:bg-white/10
          transition cursor-pointer opacity-70
        "
      >
        {resumeContent.actions[0]?.label || "Contact Me . . ."}
      </button>

    </div>
  );
}