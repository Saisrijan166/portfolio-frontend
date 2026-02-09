// src/components/apps/experience/AcademicJourney.tsx

"use client";

import { memo } from "react";
import { experienceContent } from "@/data/portfolioContent/experienceContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks/useDeviceType";

export const AcademicJourney = memo(function AcademicJourney() {
    const education = experienceContent.academicJourney;

    const isMaximized = useWindowManager(
        (s) => s.windows["win-experience"]?.maximized
    );

    const { isMobile } = useDeviceType();

    return (
        <section className="space-y-8 border-t-3 border-[var(--os-border)] lg:pt-10 pt-8 border-dashed">

            <header className="space-y-1">
                <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Academic Journey</h2>

                <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                    A timeline of my educational background, showcasing degrees, institutions, durations, and key achievements
                </p>
            </header>

            <div className="relative pl-6 space-y-6">
                {/* vertical line */}
                <div className="absolute left-[8px] top-0 h-full w-px bg-[var(--os-border)]/80 shadow-sm" />

                {education.map((edu) => (
                    <div key={edu.level} className="relative group">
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
                                ml-6
                                bg-[var(--os-bg)]/6 p-4 space-y-1
                                transition-all
                                origin-left
                                group-hover:bg-[var(--os-bg)]/10
                                group-hover:scale-[1.25]
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-sm uppercase tracking-wide text-[var(--os-text)]/50">
                                    {edu.level}
                                </span>

                                <span className="text-[13px] text-[var(--os-text)]/40">|</span>

                                <span className="text-[13px] text-[var(--os-text)]/50">
                                    {edu.duration}
                                </span>
                            </div>

                            <h3 className="text-[14px] font-medium">{edu.degree}</h3>

                            <p className="text-[13px] text-[var(--os-text)]/70">
                                {edu.institute}, {edu.location}
                            </p>

                            <p className="text-[14px] text-[var(--os-text)]/60">
                                {edu.scoreLabel}:{" "}
                                <span className="font-medium text-[var(--os-text)]/85">
                                    {edu.scoreValue}
                                </span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
});
