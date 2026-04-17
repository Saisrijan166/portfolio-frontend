// src/components/apps/ExperienceApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { experienceContent } from "@/data/portfolioContent/experienceContent";
import ExperienceTimelineGraph from "@/components/apps/experience/ExperienceTimelineGraph";
import { AcademicJourney } from "@/components/apps/experience/AcademicJourney";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import { calculateTotalDuration } from "@/lib/experienceDuration";
import type { ExperienceDto } from "@/lib/portfolio.types";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStreamedSummary } from "@/hooks/useStreamedSummary";
import { buildExperienceSummaryContent } from "@/lib/sectionSummaryContent";
import { SectionSummaryPanel } from "@/components/system/SectionSummaryPanel";

const ExperienceApp = memo(function ExperienceApp() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [experiences, setExperiences] = useState<ExperienceDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fetchedRef = useRef<string | null>(null);

  const APP_ID = "experience";

  const expSummary = useStreamedSummary({
    sectionType: "experience",
    content: () => buildExperienceSummaryContent(experiences),
  });

  const toggleExpand = (index: number) =>
    setExpandedIndex(expandedIndex === index ? null : index);

  useEffect(() => {
    const username = getUsername();
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadExperience(username);
  }, []);

  async function loadExperience(username: string) {
    try {
      setLoading(true);
      setExperiences((await publicPortfolioApi.getExperience(username)) ?? []);
      setError(false);
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed loading experience content"));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const sortedExperiences = experiences.length > 0 ? (
    [...experiences.filter((e) => !e.academic)].sort((a, b) => {
      if (a.current && !b.current) return -1;
      if (!a.current && b.current) return 1;
      const aStart = a.startYear ?? 0;
      const bStart = b.startYear ?? 0;
      if (aStart > bStart) return -1;
      if (aStart < bStart) return 1;
      return 0;
    })
  ) : [];

  const academicExperiences = experiences.filter((entry) => entry.academic);

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<ExperienceAppSkeleton />}>
      <div className=" max-w-3xl space-y-8 mx-auto mt-3 lg:mt-5 lg:p-4 p-6 bg-[var(--os-bg)] text-[var(--os-text)]">
        <header className="space-y-1">
          <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">{experienceContent.header.profExpTitle}</h2>

          <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
            {experienceContent.header.profExpSubtitle}
          </p>
        </header>

        <SectionSummaryPanel
          sectionLabel="Experience"
          summary={expSummary.summary}
          loading={expSummary.loading}
          streaming={expSummary.streaming}
          error={expSummary.error}
          copied={expSummary.copied}
          onSummarize={expSummary.summarize}
          onRetry={expSummary.retry}
          onCopy={expSummary.copySummary}
        />

        <ul className="space-y-5">
          {sortedExperiences.map((entry, index) => (
            <li
              key={index}
              data-tooltip={expandedIndex !== index ? (entry.current ? "CURR_POS" : "MORE_DETAILS") : ""}
              className={`relative border rounded-lg p-5 transition-all duration-300 
                        ${entry.current ? "border-orange-500 " : "border-gray-600/30"}`}
            >

              <motion.span
                className={`absolute top-[42%] left-2.5 w-1.5 h-4 rounded-full animate-pulse 
                ${entry.current ? "bg-orange-500" : "bg-[var(--os-text)]/25"}`}
              />
              {/* Collapsed Header */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleExpand(index)}
              >
                <div className="flex items-center px-2 py-1">

                  <div>
                    <p className="font-semibold text-[16px] lg:text-[19px] opacity-75 capitalize">{entry.company}</p>
                    <p className="text-[13px] lg:text-[16px] capitalize">{entry.roleTitle}</p>
                  </div>
                </div>
                <p
                  data-tooltip="DURATION_DETAILS"
                  data-tooltip-title={calculateTotalDuration(
                    entry.startMonth,
                    entry.startYear,
                    entry.endMonth,
                    entry.endYear,
                    entry.current ?? false
                  )}
                  className="text-[13px] lg:text-[16px] cursor-help"
                >
                  {entry.duration}
                </p>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pl-6 space-y-4 text-[13px] lg:text-[14px]"
                  >
                    {!!entry.responsibilities?.filter((item) => item?.trim()).length && (
                      <div>
                        <p className="font-semibold opacity-80 mb-1">Responsibilities:</p>
                        <ul className="list-disc pl-5 opacity-75 space-y-1">
                          {entry.responsibilities?.filter((item) => item?.trim()).map((item: string, i: number) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        {/* Experience Graph */}
        {sortedExperiences.length > 0 && <ExperienceTimelineGraph experiences={sortedExperiences} />}

        {academicExperiences.length > 0 && <AcademicJourney education={academicExperiences} />}

        {/* Actions */}
        <div className="pt-3 lg:pt-8">
          <AppActions
            actions={experienceContent.actions}
            parentAppId={APP_ID}
          />
        </div>

      </div>
    </SkeletonWrapper>
  );
});

export default ExperienceApp;

// ─── Experience Public Skeleton ───────────────────────────────────────────────
function ExperienceAppSkeleton() {
  return (
    <div className="max-w-3xl space-y-8 mx-auto mt-3 lg:mt-5 lg:p-4 p-6 bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none">
      <header className="space-y-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72" />
      </header>

      <ul className="space-y-5">
        {[1, 2, 3].map((i) => (
          <li key={i} className="relative border border-gray-600/30 rounded-lg p-5 space-y-3">
            <div className="flex justify-between items-center">
              <div className="space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-4 w-24" />
            </div>
          </li>
        ))}
      </ul>

      <div className="pt-8">
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    </div>
  );
}
