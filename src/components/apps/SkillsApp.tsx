// src/components/apps/SkillsApp.tsx

"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { skillsContent } from "@/data/portfolioContent/skillsContent";

function SkillsApp() {
  const APP_ID = "skills";

  return (
    <div className="h-full w-full p-4 mt-3 lg:pl-14 lg:pt-6 lg:p-0 p-6 bg-[var(--os-bg)] text-[var(--os-text)]">
      {/* Header */}
      <header className="space-y-1 pb-7">
        <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
          {skillsContent.header.title}
        </h2>

        <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
          {skillsContent.header.subtitle}
        </p>
      </header>

      {/* CORE SKILLS */}
      <div className="space-y-8">
        {skillsContent.coreSkillDomains.map((domain) => (
          <section key={domain.domain}>
            {/* Domain */}
            <div className="mb-2">
              <h3 className="text-[14px] lg:text-[16px]  font-medium opacity-70">
                {domain.domain}
              </h3>
              {/* <div className="h-px w-full bg-[var(--os-border)] mt-2 opacity-70" /> */}
            </div>

            {/* Table */}
            <div className="grid grid-cols-2 text-[12px] lg:text-[14px]">
              {/* Header */}
              <div className="py-2 font-medium text-[var(--os-text)]">
                Skill
              </div>
              <div className="py-2 font-medium text-[var(--os-text)]">
                Level
              </div>

              {/* Rows */}
              {domain.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="contents"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="py-2 border-t border-[var(--os-border)]/70">
                    <motion.span
                      className="block opacity-80 font-mono text-[12px] lg:text-[13px]"
                      initial={{ fontSize: "13px" }}
                      whileHover={{ fontSize: "18px", opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {skill.name}
                    </motion.span>
                  </div>

                  <div className="py-2 border-t border-[var(--os-border)]/70">
                    <motion.span
                      className="block opacity-80 font-mono text-[12px] lg:text-[13px]"
                      whileHover={{ fontSize: "18px", opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {skill.level}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* META SKILLS */}
      <section className="mt-10 mb-4">
        <div className="mb-2">
          <h3 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
            Meta Skills
          </h3>
          {/* <div className="h-px w-full bg-[var(--os-border)] mt-1 opacity-40" /> */}
        </div>

        <div className="space-y-3 mt-4 text-[13px] lg:text-[14px]">
          {skillsContent.metaSkills.map((skill) => (
            <div
              key={skill.name}
              className="
                grid grid-cols-1 md:grid-cols-[200px_1fr]
                gap-2 md:gap-5
                py-3
                bg-[var(--os-hover)]/20
              "
            >
              <div className="font-medium  opacity-80">
                {skill.name}
              </div>
              <div className=" text-[12px] lg:text-[13px] opacity-80">
                {skill.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Actions (same pattern as ExperienceApp) */}
      <div className="pt-8 lg:pt-12 pb-4">
        <AppActions
          actions={skillsContent.actions}
          parentAppId={APP_ID}
        />
      </div>
    </div>
  );
}

export default memo(SkillsApp);
