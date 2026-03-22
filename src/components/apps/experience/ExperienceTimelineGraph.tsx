// src/components/apps/experience/ExperienceTimelineGraph.tsx

"use client";

import { motion } from "framer-motion";
import type { ExperienceDto } from "@/lib/portfolio.types";

export default function ExperienceTimelineGraph({ experiences }: { experiences: ExperienceDto[] }) {
  const currentYear = new Date().getFullYear();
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
    { length: maxYear - minYear + 1 },
    (_, i) => minYear + i
  );

  return (
    <div className="space-y-5 pt-2 pb-4 lg:pb-6">
      {/* Title */}
      <div className="text-sm uppercase tracking-wider font-medium opacity-80 items-center justify-center flex gap-2">
        Experience Timeline
      </div>

      {/* Timeline */}
      <div className="relative h-24 rounded-xl border border-dashed border-[var(--os-border)]">
        {/* Base line */}
        {/* <div className="absolute left-4 right-4 top-1/3 h-[1px] bg-[var(--os-text)]/20" /> */}

        {/* Experience bars */}
        {timelineExperiences.map((exp, i) => {
          const startYear = exp.startYear ?? currentYear;
          const startPct =
            ((startYear - minYear) / totalSpan) * 100;
          const endPct =
            (((exp.endYear ?? currentYear) - minYear) / totalSpan) * 100;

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
                width: `${Math.max(endPct - startPct, 2)}%`,
                background: exp.current ? "#f57a28" : "var(--os-border)",
                transform: "translateY(-50%)"
              }}
            >
            </motion.div>
          );
        })}

        {/* Year markers */}
        {years.map(year => {
          const leftPct = ((year - minYear) / totalSpan) * 100;

          return (
            <div
              key={year}
              className="absolute top-[60%] flex flex-col items-center pointer-events-none"
              style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
            >
              <span className="w-1 h-1.5 rounded-full bg-[var(--os-text)]/45" />
              <span className="mt-1 text-[10px] opacity-60">
                {year}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
