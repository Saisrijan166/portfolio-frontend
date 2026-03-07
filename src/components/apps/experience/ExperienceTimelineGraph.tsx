// src/components/apps/experience/ExperienceTimelineGraph.tsx
"use client";

import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { ExperienceDto } from "@/lib/portfolio.types";

export default function ExperienceTimelineGraph() {
  // ✅ FIX: Read from API instead of static experienceContent
  const { data } = usePortfolio();

  // Only show professional (non-academic) entries in the timeline
  const experiences: ExperienceDto[] = (data?.experiences || []).filter(
    (e) => !e.academic
  );

  const currentYear = new Date().getFullYear();

  if (experiences.length === 0) return null;

  const minYear = Math.min(...experiences.map((e) => e.startYear));
  const maxYear = Math.max(...experiences.map((e) => e.endYear ?? currentYear));
  const totalSpan = maxYear - minYear || 1;

  const years = Array.from(
    { length: maxYear - minYear + 1 },
    (_, i) => minYear + i
  );

  return (
    <div className="space-y-5 pt-2 pb-4 lg:pb-6">
      {/* Title — exact same UI */}
      <div className="text-sm uppercase tracking-wider font-medium opacity-80 items-center justify-center flex gap-2">
        Experience Timeline
      </div>

      {/* Timeline — exact same UI */}
      <div className="relative h-24 rounded-xl border border-dashed border-[var(--os-border)]">

        {experiences.map((exp, i) => {
          const startPct = ((exp.startYear - minYear) / totalSpan) * 100;
          const endPct = (((exp.endYear ?? currentYear) - minYear) / totalSpan) * 100;

          return (
            <motion.div
              key={exp.id ?? i}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              data-tooltip="EXPERIENCE_TIMELINE"
              // ✅ FIX: roleTitle (was: exp.role) | current (was: exp.isCurrent)
              data-tooltip-title={`${exp.company} : ${exp.roleTitle} ( ${exp.duration} )`}
              className="absolute top-[35%] h-4 rounded-full origin-left cursor-pointer hover:border"
              style={{
                left: `${startPct}%`,
                width: `${Math.max(endPct - startPct, 2)}%`,
                // ✅ FIX: current (was: isCurrent)
                background: exp.current ? "#f57a28" : "var(--os-border)",
                transform: "translateY(-50%)",
              }}
            />
          );
        })}

        {/* Year markers — exact same UI */}
        {years.map((year) => {
          const leftPct = ((year - minYear) / totalSpan) * 100;
          return (
            <div
              key={year}
              className="absolute top-[60%] flex flex-col items-center pointer-events-none"
              style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
            >
              <span className="w-1 h-1.5 rounded-full bg-[var(--os-text)]/45" />
              <span className="mt-1 text-[10px] opacity-60">{year}</span>
            </div>
          );
        })}

      </div>
    </div>
  );
}