// src/components/apps/SkillsApp.tsx
"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { skillsContent } from "@/data/portfolioContent/skillsContent";
import { usePortfolio } from "@/context/PortfolioContext";

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

function SkillsApp() {
  const APP_ID = "skills";
  const { data } = usePortfolio();

  const rawSkills = data?.skills || [];

  const domainsMap = new Map<string, typeof rawSkills>();
  const metaSkills: { name: string; description: string }[] = [];

  rawSkills.forEach((skill) => {
    // ✅ FIX: Backend serializes `isMetaSkill` as `metaSkill` in JSON
    // Handle both field names defensively
    const isMeta = (skill as any).metaSkill ?? skill.isMetaSkill ?? false;

    // ✅ FIX: Backend returns level as String ("0","1"…), parse to number
    const levelNum = typeof skill.level === "string"
      ? parseInt(skill.level, 10)
      : (skill.level ?? 0);

    if (isMeta) {
      metaSkills.push({
        name: skill.name,
        description: (skill as any).metaDescription || "",
      });
      return;
    }

    const domain = skill.domain || "Technical";
    if (!domainsMap.has(domain)) domainsMap.set(domain, []);
    domainsMap.get(domain)!.push({ ...skill, level: levelNum, isMetaSkill: isMeta });
  });

  const coreSkillDomains = Array.from(domainsMap.entries()).map(([domain, skills]) => ({
    domain,
    skills,
  }));

  return (
    // ✅ Exact same UI — no changes to layout/classNames
    <div className="h-full w-full p-4 mt-3 lg:pl-14 lg:pt-6 lg:p-0 p-6 bg-[var(--os-bg)] text-[var(--os-text)]">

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
            <div className="mb-2">
              <h3 className="text-[14px] lg:text-[16px] font-medium opacity-70">
                {domain.domain}
              </h3>
            </div>

            <div className="grid grid-cols-2 text-[12px] lg:text-[14px]">
              <div className="py-2 font-medium text-[var(--os-text)]">Skill</div>
              <div className="py-2 font-medium text-[var(--os-text)]">Level</div>

              {domain.skills.map((skill) => {
                // ✅ FIX: Ensure level is a number for math operations
                const level = typeof skill.level === "string"
                  ? parseInt(skill.level as string, 10)
                  : (skill.level as number);

                return (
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

                    <div className="py-2 border-t border-[var(--os-border)]/70 flex flex-col justify-center">
                      <motion.div className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="flex-1 h-1.5 bg-[var(--os-bg)]/50 rounded-full overflow-hidden border border-[var(--os-border)]/30">
                          <motion.div
                            className="h-full bg-[var(--os-accent)]/80"
                            initial={{ width: 0 }}
                            // ✅ FIX: level is guaranteed number now
                            animate={{ width: level > 0 ? `${(level / 4) * 100}%` : "0%" }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                        <span className="opacity-50 text-[10px] uppercase font-bold tracking-widest min-w-[70px] text-right">
                          {/* ✅ FIX: level - 1 for 0-indexed LEVELS array, guard for 0 */}
                          {level > 0 ? LEVELS[level - 1] : "—"}
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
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
          </div>

          <div className="space-y-3 mt-4 text-[13px] lg:text-[14px]">
            {metaSkills.map((skill) => (
              <div
                key={skill.name}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-5 py-3 bg-[var(--os-hover)]/20"
              >
                <div className="font-medium opacity-80">{skill.name}</div>
                <div className="text-[12px] lg:text-[13px] opacity-80">{skill.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="pt-8 lg:pt-12 pb-4">
        <AppActions actions={skillsContent.actions} parentAppId={APP_ID} />
      </div>
    </div>
  );
}

export default memo(SkillsApp);