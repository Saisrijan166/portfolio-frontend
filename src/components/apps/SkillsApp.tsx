// src/components/apps/SkillsApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { skillsContent } from "@/data/portfolioContent/skillsContent";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";

import { SkillDto } from "@/lib/portfolio.types";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStreamedSummary } from "@/hooks/useStreamedSummary";
import { buildSkillsSummaryContent } from "@/lib/sectionSummaryContent";
import { SectionSummaryPanel } from "@/components/system/SectionSummaryPanel";

const LEVEL_MAP: Record<number, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
  4: "Expert",
};

const PERCENT_MAP: Record<number, number> = {
  1: 25,
  2: 50,
  3: 75,
  4: 100,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 }
  },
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

  const metaSkills = skills.filter((s) => s.metaSkill);
  const coreSkills = skills.filter((s) => !s.metaSkill);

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
      level: s.level > 0 ? (LEVEL_MAP[s.level] || s.level.toString()) : "NA",
      percent: PERCENT_MAP[s.level] || 0,
    })),
  }));
  const skillsSummary = useStreamedSummary({
    sectionType: "skills",
    content: buildSkillsSummaryContent(skills),
  });

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<SkillsAppSkeleton />}>
      <div className="h-full w-full p-6 mt-3 lg:pl-14 lg:pt-8 lg:p-0 bg-[var(--os-bg)] text-[var(--os-text)] overflow-y-auto no-scrollbar">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:max-w-5xl"
        >
          {/* Header */}
          <header className="space-y-1 pb-10">
            <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">{skillsContent.header.title}</h2>

            <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
              {skillsContent.header.subtitle}
            </p>
          </header>

          <SectionSummaryPanel
            sectionLabel="Skills"
            summary={skillsSummary.summary}
            loading={skillsSummary.loading}
            streaming={skillsSummary.streaming}
            error={skillsSummary.error}
            copied={skillsSummary.copied}
            onSummarize={skillsSummary.summarize}
            onRetry={skillsSummary.retry}
            onCopy={skillsSummary.copySummary}
            className="mb-10"
          />

          {/* CORE SKILLS */}
          <div className="space-y-12">
            {coreSkillDomains.map((domain) => (
              <motion.section variants={itemVariants} key={domain.domain} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <h3 className="text-lg lg:text-xl font-semibold opacity-90 capitalize tracking-wide flex-shrink-0">
                    {domain.domain}
                  </h3>
                  <div className="h-[2px] w-full bg-gradient-to-r from-[var(--os-border)]/80 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {domain.skills.map((skill) => (
                    <motion.div
                      variants={itemVariants}
                      whileHover={{ y: -4, scale: 1.02 }}
                      key={skill.name}
                      className="group relative flex flex-col justify-between rounded-[1.2rem] border border-[var(--os-border)]/50 bg-[var(--os-bg)]/20 backdrop-blur-sm p-5 overflow-hidden transition-all duration-300 hover:border-[var(--os-border)] hover:bg-[var(--os-bg)]/40 hover:shadow-xl"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--os-text)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="flex justify-between items-end mb-4 z-10 w-full">
                        <span className="font-semibold text-[15px] capitalize truncate pr-4 group-hover:text-[var(--os-text)] text-[var(--os-text)]/90 transition-colors">
                          {skill.name}
                        </span>
                        {skill.level !== "NA" ? (
                          <span className="text-[12px] font-medium tracking-wide text-[var(--os-text)]/60 bg-[var(--os-text)]/5 px-2.5 py-1 rounded-lg shrink-0 border border-[var(--os-text)]/10 group-hover:bg-[var(--os-text)]/10 group-hover:text-[var(--os-text)]/80 transition-colors">
                            {skill.level}
                          </span>
                        ) : (
                          <span className="text-[12px] font-medium tracking-wide text-[var(--os-text)]/60 bg-[var(--os-text)]/5 px-2.5 py-1 rounded-lg shrink-0 border border-[var(--os-text)]/10 transition-colors">
                            {skill.level}
                          </span>
                        )}
                      </div>

                      {/* Progress bar line */}
                      {skill.level !== "NA" && (
                        <div className="relative h-1.5 w-full bg-[var(--os-text)]/10 rounded-full overflow-hidden z-10">
                          <motion.div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[var(--os-text)]/60 to-[var(--os-text)]/90 rounded-full group-hover:to-[var(--os-text)] transition-colors"
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.percent}%` }}
                            transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 45 }}
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          {/* META SKILLS */}
          {metaSkills.length > 0 && (
            <motion.section variants={itemVariants} className="mt-16 mb-6">
              <div className="mb-6 flex items-center gap-4">
                <h3 className="text-lg lg:text-xl font-semibold opacity-90 capitalize tracking-wide flex-shrink-0">
                  Meta Skills
                </h3>
                <div className="h-[2px] w-full bg-gradient-to-r from-[var(--os-border)]/80 to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {metaSkills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="group relative flex flex-col gap-3 rounded-[1.5rem] border border-[var(--os-border)]/50 bg-[var(--os-bg)]/20 backdrop-blur-sm p-6 overflow-hidden transition-all duration-300 hover:bg-[var(--os-bg)]/40 hover:border-[var(--os-border)] hover:shadow-xl"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--os-text)]/10 to-transparent blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-10 -translate-y-10" />

                    <div className="font-semibold text-[16px] tracking-wide text-[var(--os-text)]/90 capitalize z-10 group-hover:text-[var(--os-text)] transition-colors">
                      {skill.name}
                    </div>
                    {skill.metaDescription && (
                      <div className="text-[14px] text-[var(--os-text)]/60 leading-relaxed z-10 group-hover:text-[var(--os-text)]/80 transition-colors">
                        {skill.metaDescription}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Actions */}
          <motion.div variants={itemVariants} className="pt-12 pb-12">
            <AppActions
              actions={skillsContent.actions}
              parentAppId={APP_ID}
            />
          </motion.div>
        </motion.div>
      </div>
    </SkeletonWrapper>
  );
}

// ─── Skills Public Skeleton ──────────────────────────────────────────────────
function SkillsAppSkeleton() {
  return (
    <div className="h-full w-full p-6 mt-3 lg:pl-14 lg:pt-8 lg:p-0 bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none overflow-y-auto no-scrollbar">
      <div className="lg:max-w-5xl animate-pulse">
        <header className="space-y-2 pb-10">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-72" />
        </header>

        <div className="space-y-12">
          {[1, 2].map((i) => (
            <section key={i} className="space-y-6">
              <div className="flex items-center gap-4">
                <Skeleton className="h-6 w-32" />
                <div className="h-[2px] w-full bg-[var(--os-border)]/30" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((j) => (
                  <div key={j} className="rounded-[1.2rem] border border-[var(--os-border)]/30 p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-5 w-16" />
                    </div>
                    {/* varied progress widths for natural look */}
                    <Skeleton className={`h-1.5 rounded-full ${j % 3 === 0 ? "w-3/4" : j % 3 === 1 ? "w-1/2" : "w-full"}`} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16 space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-32" />
            <div className="h-[2px] w-full bg-[var(--os-border)]/30" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[1, 2].map((i) => (
              <div key={i} className="rounded-[1.5rem] border border-[var(--os-border)]/30 p-6 space-y-4">
                <Skeleton className="h-5 w-40" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACTIONS SKELETON */}
        <div className="pt-12 pb-12 flex gap-4">
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="h-10 w-32 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default memo(SkillsApp);
