// src/components/apps/ExperienceApp.tsx

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { experienceContent } from "@/data/portfolioContent/experienceContent";
import ExperienceTimelineGraph from "@/components/apps/experience/ExperienceTimelineGraph";
import { AcademicJourney } from "@/components/apps/experience/AcademicJourney";

export default function ExperienceApp() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const APP_ID = "experience";

  const toggleExpand = (index: number) =>
    setExpandedIndex(expandedIndex === index ? null : index);

  return (

    <div className=" max-w-3xl space-y-8 mx-auto mt-3 lg:mt-5 lg:p-4 p-6 bg-[var(--os-bg)] text-[var(--os-text)]">
      <header className="space-y-1">
        <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">{experienceContent.header.profExpTitle}</h2>

        <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
          {experienceContent.header.profExpSubtitle}
        </p>
      </header>

      <ul className="space-y-5">
        {experienceContent.experiences.map((entry, index) => (
          <li
            key={index}
            data-tooltip={expandedIndex !== index ? (entry.isCurrent ? "CURR_POS" : "MORE_DETAILS") : ""}
            className={`relative border rounded-lg p-5 transition-all duration-300 
                        ${entry.isCurrent ? "border-orange-500 " : "border-gray-600/30"}`}
          >

            <motion.span
              className={`absolute top-[42%] left-2.5 w-1.5 h-4 rounded-full animate-pulse 
                ${entry.isCurrent ? "bg-orange-500" : "bg-[var(--os-text)]/25"}`}
            />
            {/* Collapsed Header */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleExpand(index)}
            >
              <div className="flex items-center px-2 py-1">

                <div>
                  <p className="font-semibold text-[16px] lg:text-[19px] opacity-75">{entry.company}</p>
                  <p className="text-[13px] lg:text-[16px]">{entry.role}</p>
                </div>
              </div>
              <p className="text-[13px] lg:text-[16px]">{entry.duration}</p>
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
                  <div>
                    <p className="font-semibold opacity-80 mb-1">Responsibilities:</p>
                    <ul className="list-disc list-inside opacity-75 space-y-1">
                      {entry.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold opacity-80 mb-1">Achievements:</p>
                    <ul className="list-disc list-inside opacity-75 space-y-1">
                      {entry.achievements.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold opacity-80 mb-1">Skills:</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      {entry.skills.map((s, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded-lg border border-[var(--os-border)] text-xs opacity-75"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>

      {/* Experience Graph */}
      <ExperienceTimelineGraph />

      <AcademicJourney />

      {/* Actions */}
      <div className="pt-3 lg:pt-8">
        <AppActions
          actions={experienceContent.actions}
          parentAppId={APP_ID}
        />
      </div>

    </div>
  );
}