// src/components/apps/ResumeApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PDFViewer } from "@/components/system/PDFViewer";
import { resumeContent } from "@/data/portfolioContent/resumeContent";
import { useWindowManager } from "@/lib/windowManager";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { validateResumeSource } from "@/lib/resumeDocument";

function formatResumeDate(value: string): string {
  if (!value) {
    return "";
  }

  try {
    return new Date(value).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return value;
  }
}

const ResumeApp = memo(function ResumeApp() {
  const { open } = useWindowManager.getState();

  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    const username = getUsername();
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadResume(username);
  }, []);

  async function loadResume(username: string) {
    try {
      setLoading(true);
      const data = await publicPortfolioApi.getResume(username);

      if (data) {
        setResumeUrl(data.resumeUrl || null);
        setLastUpdated(data.lastUpdated || "");
      }
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed to load resume"));
    } finally {
      setLoading(false);
    }
  }

  const hasFile = !!resumeUrl;
  const validation = validateResumeSource(resumeUrl);
  const formattedLastUpdated = formatResumeDate(lastUpdated);

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<ResumeAppSkeleton />}>
      <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

        {/* Header */}
        {formattedLastUpdated && (
          <div
            data-tooltip="RESUME_LAST_UPDATED"
            className="absolute top-1.5 left-20 lg:left-24 text-[12px] lg:text-[12px] opacity-80 p-1"
          >
            Last updated - {formattedLastUpdated}
          </div>
        )}

        <div className="flex-1">
          <div className="h-full overflow-hidden border border-[var(--os-border)]">

            {hasFile && validation.valid ? (
              <PDFViewer src={validation.normalized} title="" />
            ) : hasFile && !validation.valid ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="
                flex flex-col items-center justify-center
                h-full w-full text-[16px]
                opacity-60
                space-y-3
              "
              >
                <p className="font-medium">
                  Invalid resume URL
                </p>
                <p className="text-[13px] opacity-60">
                  {validation.message || "Unable to load resume. The URL provided is not valid."}
                </p>
              </motion.div>
            ) : (

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="
                flex flex-col items-center justify-center
                h-full w-full text-[16px]
                opacity-60
                space-y-3
              "
              >
                <p className=" font-medium">
                  Resume document not available
                </p>

                <p className="text-[13px] opacity-60">
                  The file may be updating or temporarily unavailable.
                </p>

                <button
                  onClick={() => open("contact")}
                  className="
                  mt-2
                  px-3 py-1.5
                  rounded-md
                  border border-[var(--os-border)]
                  hover:bg-[var(--os-hover)]/70
                  transition
                  cursor-pointer
                "
                >
                  Request Resume
                </button>
              </motion.div>
            )}

          </div>
        </div>


        {/* Actions */}
        <button
          onClick={() => open("contact")}
          className="
          absolute bottom-3 mb-3 lg:mb-0 left-3
          rounded-full
          border border-white/70
          bg-[var(--os-surface)]
          px-2 py-1.5
          text-[11px] lg:text-[13px]
          text-white/70
          hover:bg-white/10
          transition
          cursor-pointer
          opacity-70
        "
        >
          {resumeContent.actions[0]?.label || "View Resume"}
        </button>

      </div>
    </SkeletonWrapper>
  );
});

export default ResumeApp;

// ─── Resume Public Skeleton ──────────────────────────────────────────────────
function ResumeAppSkeleton() {
  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none">
      <div className="absolute top-2.5 left-20 lg:left-24">
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="flex-1 p-4">
        <Skeleton className="h-full w-full rounded-xl" />
      </div>
    </div>
  );
}
