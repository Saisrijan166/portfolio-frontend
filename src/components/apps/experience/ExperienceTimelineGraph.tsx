// src/components/apps/experience/ExperienceTimelineGraph.tsx

"use client";

import { motion } from "framer-motion";
import type { ExperienceDto } from "@/lib/portfolio.types";

export default function ExperienceTimelineGraph({ experiences }: { experiences: ExperienceDto[] }) {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1; // 1-12

  const timelineExperiences = experiences.filter(
    (experience) =>
      typeof experience?.startYear === "number" &&
      Number.isFinite(experience.startYear) &&
      (experience.current || typeof experience?.endYear === "number")
  );

  if (timelineExperiences.length === 0) {
    return null;
  }

  const timelineYears = timelineExperiences.map((e) => e.startYear ?? currentYear);
  const minYear = Math.min(...timelineYears);
  const maxYear = Math.max(...timelineExperiences.map((e) => e.endYear ?? currentYear));
  const totalSpan = maxYear - minYear || 1;

  const years = Array.from(
    { length: maxYear - minYear + 2 },
    (_, i) => minYear + i
  );

  // Dynamic width calculation - more space per year for better visibility
  const pixelsPerYear = 150;
  const minTimelineWidth = Math.max(700, totalSpan * pixelsPerYear);

  return (
    <div className="space-y-5 pt-2 pb-4 lg:pb-6">
      {/* Title */}
      <div className="text-sm uppercase tracking-wider font-medium opacity-80 items-center justify-center flex gap-2">
        Experience Timeline
      </div>

      {/* Static Border Container */}
      <div className="rounded-xl border border-dashed border-[var(--os-border)] p-2">
        {/* Scrollable Timeline Container */}
        <div className="overflow-x-auto pb-2 w-full">
          <div
            className="relative h-24"
            style={{ minWidth: `${minTimelineWidth}px` }}
          >
            {/* Experience bars */}
            {timelineExperiences.map((exp, i) => {
              const startYear = exp.startYear ?? currentYear;
              const startMonthFrac = exp.startMonth ? (exp.startMonth - 1) / 12 : 0;

              let endYear = exp.endYear ?? currentYear;
              let endMonthFrac: number;

              if (exp.current) {
                // For current positions, only use current month if we're in the max year
                if (currentYear === maxYear) {
                  endYear = currentYear;
                  endMonthFrac = currentMonth / 12;
                } else {
                  // Otherwise use end of current year or specified end
                  endYear = currentYear;
                  endMonthFrac = 1;
                }
              } else if (exp.endMonth) {
                endMonthFrac = exp.endMonth / 12;
              } else {
                endMonthFrac = 1; // End of year if no month specified
              }

              const startVal = startYear + startMonthFrac;
              const endVal = endYear + endMonthFrac;

              // Add padding to prevent cutoff
              const leftPadding = 2;
              const rightPadding = 2;
              const usableWidth = 100 - leftPadding - rightPadding;

              const startPct = leftPadding + ((startVal - minYear) / totalSpan) * usableWidth;
              const endPct = leftPadding + ((endVal - minYear) / totalSpan) * usableWidth;

              // Ensure minimum visible width (0.8% minimum for same-month experiences)
              const barWidth = Math.max(endPct - startPct, 0.8);

              return (
                <motion.div
                  key={exp.id}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  data-tooltip="EXPERIENCE_TIMELINE"
                  data-tooltip-title={`${exp.company} : ${exp.roleTitle} ( ${exp.duration} )`}
                  className="absolute top-[35%] h-4 rounded-full origin-left cursor-pointer hover:border"
                  style={{
                    left: `${startPct}%`,
                    width: `${barWidth}%`,
                    background: exp.current ? "#f57a28" : "var(--os-border)",
                    transform: "translateY(-50%)"
                  }}
                />
              );
            })}

            {/* Year markers */}
            {years.map(year => {
              const leftPadding = 2;
              const rightPadding = 2;
              const usableWidth = 100 - leftPadding - rightPadding;
              const leftPct = leftPadding + ((year - minYear) / totalSpan) * usableWidth;

              return (
                <div
                  key={year}
                  className="absolute top-[60%] flex flex-col items-center pointer-events-none"
                  style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
                >
                  <span className="w-1 h-1.5 rounded-full bg-[var(--os-text)]/45" />
                  <span className="mt-1 text-[10px] opacity-60 whitespace-nowrap">
                    {year}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}