// src/components/apps/SkillsApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { skillsContent } from "@/data/portfolioContent/skillsContent";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";

import { SkillDto } from "@/lib/portfolio.types";

const LEVEL_MAP: Record<number, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
  4: "Expert",
};

function SkillsApp() {
  const APP_ID = "skills";

  const [skills, setSkills] = useState<SkillDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    const username = getUsername();
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadSkills(username);
  }, []);

  async function loadSkills(username: string) {
    try {
      setLoading(true);
      setSkills((await publicPortfolioApi.getSkills(username)) ?? []);
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed to load skills"));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex bg-[var(--os-bg)] text-[var(--os-text)] h-full w-full items-center justify-center p-10 text-[var(--os-text)]/50">
        Loading skills...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex bg-[var(--os-bg)] text-[var(--os-text)] h-full w-full items-center justify-center p-10 text-red-400">
        Error loading skills
      </div>
    );
  }

  const metaSkills = skills.filter((s) => s.isMetaSkill);
  const coreSkills = skills.filter((s) => !s.isMetaSkill);

  // Group core skills by domain
  const domainsMap: Record<string, typeof coreSkills> = {};
  for (const skill of coreSkills) {
    const d = skill.domain || "Other";
    if (!domainsMap[d]) domainsMap[d] = [];
    domainsMap[d].push(skill);
  }

  const coreSkillDomains = Object.entries(domainsMap).map(([domainStr, domainSkills]) => ({
    domain: domainStr,
    skills: domainSkills.map((s) => ({
      name: s.name,
      level: LEVEL_MAP[s.level] || s.level.toString(),
    })),
  }));

  return (
    <div className="h-full w-full p-4 mt-3 lg:pl-14 lg:pt-6 lg:p-0 p-6 bg-[var(--os-bg)] text-[var(--os-text)] overflow-y-auto no-scrollbar">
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
        {coreSkillDomains.map((domain) => (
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
      {metaSkills.length > 0 && (
      <section className="mt-10 mb-4">
        <div className="mb-2">
          <h3 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
            Meta Skills
          </h3>
          {/* <div className="h-px w-full bg-[var(--os-border)] mt-1 opacity-40" /> */}
        </div>

        <div className="space-y-3 mt-4 text-[13px] lg:text-[14px]">
          {metaSkills.map((skill) => (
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
                {skill.metaDescription}
              </div>
            </div>
          ))}
        </div>
      </section>
      )}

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
