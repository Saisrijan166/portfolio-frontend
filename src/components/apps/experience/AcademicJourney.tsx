// src/components/apps/experience/AcademicJourney.tsx
"use client";

import { memo } from "react";
import { experienceContent } from "@/data/portfolioContent/experienceContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks/useDeviceType";
import { usePortfolio } from "@/context/PortfolioContext";
import { ExperienceDto } from "@/lib/portfolio.types";

export const AcademicJourney = memo(function AcademicJourney() {
    // ✅ FIX: Read from API, filter where academic=true, fall back to static
    const { data } = usePortfolio();

    const rawAcademic: ExperienceDto[] = (data?.experiences || []).filter(
        (e) => e.academic
    );

    // Fall back to static content if API returned nothing for academic entries
    const useStatic = rawAcademic.length === 0;

    const isMaximized = useWindowManager(
        (s) => s.windows["win-experience"]?.maximized
    );
    const { isMobile } = useDeviceType();

    // Nothing to show
    if (useStatic && (!experienceContent.academicJourney || experienceContent.academicJourney.length === 0)) {
        return null;
    }

    return (
        // ✅ Exact same UI — no changes to layout/classNames
        <section className="space-y-8 border-t-3 border-[var(--os-border)] lg:pt-10 pt-8 border-dashed">

            <header className="space-y-1">
                <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">
                    {experienceContent.header.acdemicTitle}
                </h2>
                <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                    {experienceContent.header.academicSubtitle}
                </p>
            </header>

            <div className="relative pl-6 space-y-6">
                {/* vertical line */}
                <div className="absolute left-[8px] top-0 h-full w-px bg-[var(--os-border)]/80 shadow-sm" />

                {/* ✅ FIX: API data when available, static fallback otherwise */}
                {useStatic
                    ? experienceContent.academicJourney.map((edu) => (
                        <AcademicCard
                            key={edu.level}
                            level={edu.level}
                            duration={edu.duration}
                            degree={edu.degree}
                            institute={edu.institute}
                            location={edu.location}
                            scoreLabel={edu.scoreLabel}
                            scoreValue={edu.scoreValue}
                            isMaximized={!!isMaximized}
                            isMobile={isMobile}
                        />
                    ))
                    : rawAcademic.map((edu, i) => (
                        <AcademicCard
                            key={edu.id ?? i}
                            // ✅ FIX: Map ExperienceDto academic fields to display fields
                            level={edu.level || edu.roleTitle}
                            duration={edu.duration}
                            degree={edu.degree || edu.roleTitle}
                            institute={edu.institute || edu.company}
                            location={edu.location || ""}
                            scoreLabel={edu.scoreLabel || ""}
                            scoreValue={edu.scoreValue || ""}
                            isMaximized={!!isMaximized}
                            isMobile={isMobile}
                        />
                    ))}
            </div>
        </section>
    );
});

// ── Pure display card — exact same UI ──────────────────────────────────────
const AcademicCard = memo(function AcademicCard({
    level,
    duration,
    degree,
    institute,
    location,
    scoreLabel,
    scoreValue,
    isMaximized,
    isMobile,
}: {
    level?: string;
    duration: string;
    degree?: string;
    institute?: string;
    location?: string;
    scoreLabel?: string;
    scoreValue?: string;
    isMaximized: boolean;
    isMobile: boolean;
}) {
    return (
        <div className="relative group">
            {/* timeline dot */}
            <div
                className="absolute left-0 top-2 h-4.5 w-3 rounded-full border-2
          border-[var(--os-border)] bg-[var(--os-bg)] shadow-sm
          group-hover:scale-160 transition-transform"
            />

            {/* content */}
            <div
                className={`
          ${!isMobile && isMaximized ? "w-[60%]" : "w-[80%]"}
          ml-6 bg-[var(--os-bg)]/6 p-4 space-y-1
          transition-all origin-left
          group-hover:bg-[var(--os-bg)]/10
          group-hover:scale-[1.25]
        `}
            >
                <div className="flex items-center gap-3">
                    {level && (
                        <span className="text-sm uppercase tracking-wide text-[var(--os-text)]/50">
                            {level}
                        </span>
                    )}
                    {level && duration && (
                        <span className="text-[13px] text-[var(--os-text)]/40">|</span>
                    )}
                    <span className="text-[13px] text-[var(--os-text)]/50">{duration}</span>
                </div>

                {degree && <h3 className="text-[14px] font-medium">{degree}</h3>}

                {(institute || location) && (
                    <p className="text-[13px] text-[var(--os-text)]/70">
                        {[institute, location].filter(Boolean).join(", ")}
                    </p>
                )}

                {scoreLabel && scoreValue && (
                    <p className="text-[14px] text-[var(--os-text)]/60">
                        {scoreLabel}:{" "}
                        <span className="font-medium text-[var(--os-text)]/85">{scoreValue}</span>
                    </p>
                )}
            </div>
        </div>
    );
});