// src/components/apps/AboutApp.tsx

"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";
import { MapPin, Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

import { AppActions } from "@/components/system/AppActions";
import { aboutContent } from "@/data/portfolioContent/aboutContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks/useDeviceType";
import { getApiErrorMessage, publicAboutApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import type { AboutDto } from "@/lib/portfolio.types";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStreamedSummary } from "@/hooks/useStreamedSummary";
import { buildAboutSummaryContent } from "@/lib/sectionSummaryContent";
import { SectionSummaryPanel } from "@/components/system/SectionSummaryPanel";

const ICONS = {
  MapPin: <MapPin size={16} />,
  Briefcase: <Briefcase size={16} />,
  Calendar: <Calendar size={16} />,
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

const AboutApp = memo(function AboutApp() {
  const APP_ID = "about";

  const isMaximized = useWindowManager(
    (state) => state.windows[`win-about`]?.maximized
  );

  const { isMobile } = useDeviceType();

  const [aboutData, setAboutData] = useState<AboutDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    const username = getUsername();
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadAboutContent(username);
  }, []);

  async function loadAboutContent(username: string) {
    try {
      setLoading(true);

      const about = await publicAboutApi.getAbout(username);
      setAboutData(about);
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed loading about content"));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const aboutSummary = useStreamedSummary({
    sectionType: "about",
    content: () => buildAboutSummaryContent(aboutData),
  });

  if (error)
    return (
      <div className="p-10 text-center text-red-400">
        Error loading about content
      </div>
    );

  const p = aboutData;
  const infoData = [
    ...(p?.location
      ? [{ id: "location", icon: "MapPin", label: "Location", value: p.location }]
      : []),
    ...(p?.experienceYears
      ? [
        {
          id: "experience",
          icon: "Briefcase",
          label: "Experience",
          value: p.experienceYears,
        },
      ]
      : []),
    ...(p?.availability
      ? [
        {
          id: "availability",
          icon: "Calendar",
          label: "Availability",
          value: p.availability,
        },
      ]
      : []),
  ];

  const aboutParagraphs = p?.about || [];
  const principles = p?.principles || [];

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<AboutAppSkeleton isMaximized={!!isMaximized} isMobile={isMobile} />}>
      <div className="h-full px-4 lg:px-8 pt-4 w-full overflow-y-auto no-scrollbar bg-[var(--os-bg)] text-[var(--os-text)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`px-3 py-6 sm:px-6 lg:px-10 ${isMaximized && !isMobile ? "max-w-6xl mx-auto space-y-16" : "space-y-12"}`}
        >
          {/* ABOUT HEADER */}
          <motion.section variants={itemVariants} className="flex flex-col gap-8 sm:flex-row sm:items-center relative">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden blur-[100px] opacity-[0.15] -z-10">
              <div className="w-64 h-64 bg-[var(--os-text)] rounded-full mix-blend-screen -ml-32 mt-[-50px]"></div>
              <div className="w-64 h-64 bg-[var(--os-text)] rounded-full mix-blend-screen ml-32 mt-[-100px] opacity-70"></div>
            </div>

            {p?.image && (
              <motion.div
                whileHover={{ scale: 1.02, rotate: -1 }}
                className="relative h-36 w-36 sm:h-40 sm:w-40 shrink-0 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-[var(--os-bg)] bg-[var(--os-bg)]/20 backdrop-blur-md ring-1 ring-[var(--os-border)]"
              >
                <Image
                  src={p?.image || ""}
                  alt="Profile"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            )}

            <div className="space-y-3 z-10 w-full">
              {p?.name && (
                <motion.h1
                  variants={itemVariants}
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight capitalize bg-gradient-to-br from-[var(--os-text)] to-[var(--os-text)]/40 bg-clip-text text-transparent"
                >
                  {p?.name}
                </motion.h1>
              )}

              {p?.roleTitle && (
                <motion.p variants={itemVariants} className="text-lg sm:text-xl font-medium text-[var(--os-text)]/80 capitalize">
                  {p?.roleTitle}
                </motion.p>
              )}

              {p?.bio && (
                <motion.p variants={itemVariants} className="text-[15px] sm:text-[16px] text-[var(--os-text)]/60 mt-2 leading-relaxed max-w-2xl">
                  {p?.bio}
                </motion.p>
              )}
            </div>
          </motion.section>

          {/* INFO ROWS */}
          {infoData.length > 0 && (
            <motion.section
              variants={itemVariants}
              className={`grid transition-all duration-300 grid-cols-1 gap-4
            ${isMaximized ? "lg:grid-cols-3 lg:gap-6" : "sm:grid-cols-2 lg:gap-5"}`}
            >
              {infoData.map((item) => (
                <InfoRow
                  key={item.id}
                  icon={ICONS[item.icon as keyof typeof ICONS]}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </motion.section>
          )}

          <div className="w-full space-y-6">
            <SectionSummaryPanel
              sectionLabel="About"
              summary={aboutSummary.summary}
              loading={aboutSummary.loading}
              streaming={aboutSummary.streaming}
              error={aboutSummary.error}
              copied={aboutSummary.copied}
              onSummarize={aboutSummary.summarize}
              onRetry={aboutSummary.retry}
              onCopy={aboutSummary.copySummary}
            />
          </div>

          {/* ABOUT TEXT */}
          {aboutParagraphs.length > 0 && (
            <motion.section variants={itemVariants} className="space-y-6 relative">


              <div className="flex w-full items-center gap-4">
                <h2 className="text-xl font-semibold tracking-wide flex-shrink-0">
                  About Me
                </h2>
                <div className="h-px w-full bg-gradient-to-r from-[var(--os-border)] to-transparent" />
              </div>

              <div className="space-y-5 w-full">
                {aboutParagraphs.map((text, i) => (
                  <p
                    key={i}
                    className="text-[15px] px-1 lg:text-[16px] leading-relaxed text-[var(--os-text)]/70"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </motion.section>
          )}

          {/* PRINCIPLES */}
          {principles.length > 0 && (
            <motion.section variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-semibold tracking-wide flex-shrink-0">
                  Principles
                </h2>
                <div className="h-px w-full bg-gradient-to-r from-[var(--os-border)] to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {principles.map((pr, i) => (
                  <PrincipleCard
                    key={i}
                    title={pr.title}
                    description={pr.description}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {/* ACTIONS */}
          <motion.div variants={itemVariants} className="pt-8 pb-12">
            <AppActions actions={aboutContent.actions} parentAppId={APP_ID} />
          </motion.div>
        </motion.div>
      </div>
    </SkeletonWrapper>
  );
});

export default AboutApp;

// ─── About Public Skeleton ─────────────────────────────────────────────────────
function AboutAppSkeleton({ isMaximized, isMobile }: { isMaximized: boolean; isMobile: boolean }) {
  return (
    <div className="h-full px-4 lg:px-8 pt-4 w-full overflow-y-auto no-scrollbar bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none">
      <div className={`px-3 py-6 sm:px-6 lg:px-10 animate-pulse ${isMaximized && !isMobile ? "max-w-6xl mx-auto space-y-16" : "space-y-12"}`}>
        {/* HEADER SKELETON */}
        <section className="flex flex-col gap-8 sm:flex-row sm:items-center relative">
          <Skeleton className="h-36 w-36 sm:h-40 sm:w-40 shrink-0 rounded-[2rem]" />
          <div className="space-y-4 flex-1">
            <Skeleton className="h-10 w-3/4 max-w-sm" />
            <Skeleton className="h-6 w-1/2 max-w-xs" />
            <div className="space-y-2 mt-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </section>

        {/* INFO ROWS SKELETON */}
        <section className={`grid grid-cols-1 gap-4 ${isMaximized ? "lg:grid-cols-3 lg:gap-6" : "sm:grid-cols-2 lg:gap-5"}`}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between rounded-2xl border border-[var(--os-border)]/30 px-4 py-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-xl" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </section>

        {/* ABOUT TEXT SKELETON */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-32" />
            <div className="h-px w-full bg-[var(--os-border)]/30" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </section>

        {/* PRINCIPLES SKELETON */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-32" />
            <div className="h-px w-full bg-[var(--os-border)]/30" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-[1.5rem] border border-[var(--os-border)]/30 p-6 space-y-4">
                <Skeleton className="h-5 w-1/2" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACTIONS SKELETON */}
        <div className="pt-8 pb-12 flex gap-4">
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="h-10 w-32 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/* INFO ROW */

const InfoRow = memo(function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      className="group relative flex items-center justify-between rounded-2xl border border-[var(--os-border)]/50 bg-[var(--os-bg)]/20 backdrop-blur-sm px-4 py-3 overflow-hidden transition-colors hover:border-[var(--os-border)]/80 hover:bg-[var(--os-bg)]/40"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--os-text)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="flex items-center gap-3 text-sm text-[var(--os-text)]/70 z-10">
        <div className="p-2 rounded-xl bg-[var(--os-text)]/5 text-[var(--os-text)]/80 group-hover:bg-[var(--os-text)]/10 transition-colors">
          {icon}
        </div>
        <span className="font-medium tracking-wide">{label}</span>
      </div>
      <span className="text-[15px] font-semibold text-[var(--os-text)]/90 capitalize z-10 group-hover:text-[var(--os-text)] transition-colors">
        {value}
      </span>
    </motion.div>
  );
});

/* PRINCIPLE CARD */

const PrincipleCard = memo(function PrincipleCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="group rounded-[1.5rem] border border-[var(--os-border)]/50 bg-[var(--os-bg)]/20 backdrop-blur-sm p-6 space-y-3 relative overflow-hidden transition-all duration-300 hover:border-[var(--os-border)] hover:bg-[var(--os-bg)]/40 hover:shadow-xl"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--os-text)]/10 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-10 -translate-y-10" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[var(--os-text)]/10 md:from-[var(--os-text)]/30 to-transparent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      <h3 className="text-[16px] font-semibold tracking-wide text-[var(--os-text)]/90 group-hover:text-[var(--os-text)] transition-colors relative z-10">
        {title}
      </h3>

      <p className="text-[14px] leading-relaxed text-[var(--os-text)]/60 group-hover:text-[var(--os-text)]/80 transition-colors relative z-10">
        {description}
      </p>
    </motion.div>
  );
});
