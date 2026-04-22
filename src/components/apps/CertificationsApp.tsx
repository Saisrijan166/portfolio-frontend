"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import type { CertificationAchievementDto } from "@/lib/portfolio.types";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { Award, ExternalLink, ImageIcon, Trophy } from "lucide-react";
import { useStreamedSummary } from "@/hooks/useStreamedSummary";
import { buildCertificationsSummaryContent } from "@/lib/sectionSummaryContent";
import { SectionSummaryPanel } from "@/components/system/SectionSummaryPanel";
import { getDirectImageUrl } from "@/lib/utils";

function CertificationsApp() {
    const APP_ID = "certifications";

    const [entries, setEntries] = useState<CertificationAchievementDto[]>([]);
    const [loading, setLoading] = useState(true);
    const fetchedRef = useRef<string | null>(null);

    const certSummary = useStreamedSummary({
        sectionType: "certifications",
        content: () => buildCertificationsSummaryContent(entries),
    });

    useEffect(() => {
        const username = getUsername();
        if (fetchedRef.current === username) {
            return;
        }
        fetchedRef.current = username;
        void loadEntries(username);
    }, []);

    async function loadEntries(username: string) {
        try {
            setLoading(true);
            setEntries((await publicPortfolioApi.getCertificationAchievements(username)) ?? []);
        } catch (err: unknown) {
            console.error(getApiErrorMessage(err, "Failed to load certifications and achievements"));
        } finally {
            setLoading(false);
        }
    }

    const certifications = entries.filter((entry) => entry.type === "certification");
    const achievements = entries.filter((entry) => entry.type === "achievement");

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<CertificationsAppSkeleton />}>
            <div className="max-w-5xl mx-auto mt-3 lg:mt-5 lg:p-4 lg:px-8 p-6 bg-[var(--os-bg)] text-[var(--os-text)] space-y-8">
                <header className="space-y-1">
                    <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
                        Certifications & Achievements
                    </h2>
                    <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                        Verified learning, recognitions, and milestones that support the portfolio journey.
                    </p>
                </header>

                <SectionSummaryPanel
                    sectionLabel="Certifications"
                    summary={certSummary.summary}
                    loading={certSummary.loading}
                    streaming={certSummary.streaming}
                    error={certSummary.error}
                    copied={certSummary.copied}
                    onSummarize={certSummary.summarize}
                    onRetry={certSummary.retry}
                    onCopy={certSummary.copySummary}
                />

                <Section
                    title="Certifications"
                    icon={<Award className="w-4 h-4 text-orange-400" />}
                    entries={certifications}
                    emptyMessage="No certifications added yet."
                />

                <Section
                    title="Achievements"
                    icon={<Trophy className="w-4 h-4 text-amber-400" />}
                    entries={achievements}
                    emptyMessage="No achievements added yet."
                />

                <div className="pt-3 lg:pt-8">
                    <AppActions
                        parentAppId={APP_ID}
                        actions={[
                            { label: "View Experience . . .", appId: "experience" },
                            { label: "View Skills . . .", appId: "skills" },
                            { label: "View Projects . . .", appId: "projects" },
                            { label: "Contact Me . . .", appId: "contact" },
                        ]}
                    />
                </div>
            </div>
        </SkeletonWrapper>
    );
}

function Section({
    title,
    icon,
    entries,
    emptyMessage,
}: {
    title: string;
    icon: React.ReactNode;
    entries: CertificationAchievementDto[];
    emptyMessage: string;
}) {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-2">
                {icon}
                <h3 className="text-[14px] lg:text-[16px] font-medium opacity-80">{title}</h3>
                <span className="text-xs text-[var(--os-text)]/55">({entries.length})</span>
            </div>

            {entries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--os-border)] px-5 py-8 text-sm text-[var(--os-text)]/55">
                    {emptyMessage}
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {entries.map((entry) => (
                        <motion.article
                            key={`${entry.type}-${entry.id ?? entry.title}`}
                            whileHover={{ y: -4 }}
                            className="overflow-hidden rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10"
                        >
                            {entry.imageUrl ? (
                                <div className="h-44 bg-[var(--os-hover)]/20 overflow-hidden">
                                    <img
                                        src={getDirectImageUrl(entry.imageUrl)}
                                        alt={entry.title}
                                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-24 items-center justify-center bg-[var(--os-hover)]/10 text-[var(--os-text)]/35">
                                    <ImageIcon className="h-7 w-7" />
                                </div>
                            )}

                            <div className="space-y-3 p-5">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] lg:text-[17px] font-semibold opacity-85">{entry.title}</h4>
                                    {(entry.issuer || entry.issuedOn) && (
                                        <p className="text-[12px] lg:text-[13px] text-[var(--os-text)]/60">
                                            {[entry.issuer, entry.issuedOn].filter(Boolean).join(" • ")}
                                        </p>
                                    )}
                                </div>

                                {entry.description && (
                                    <p className="text-[12px] lg:text-[13px] leading-6 text-[var(--os-text)]/75">
                                        {entry.description}
                                    </p>
                                )}

                                {entry.referenceUrl && (
                                    <a
                                        href={entry.referenceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-[12px] lg:text-[13px] text-orange-400 hover:text-orange-300"
                                    >
                                        <ExternalLink className="h-3.5 w-3.5" />
                                        Open reference
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            )}
        </section>
    );
}

function CertificationsAppSkeleton() {
    return (
        <div className="max-w-5xl mx-auto mt-3 lg:mt-5 lg:p-4 p-6 bg-[var(--os-bg)] text-[var(--os-text)] space-y-8 pointer-events-none select-none">
            <header className="space-y-2">
                <Skeleton className="h-6 w-64" />
                <Skeleton className="h-4 w-96" />
            </header>

            {[1, 2].map((section) => (
                <section key={section} className="space-y-4">
                    <Skeleton className="h-5 w-36" />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {[1, 2].map((card) => (
                            <div key={card} className="rounded-2xl border border-[var(--os-border)] p-5 space-y-4">
                                <Skeleton className="h-32 w-full rounded-xl" />
                                <Skeleton className="h-5 w-2/3" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-12 w-full" />
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}

export default memo(CertificationsApp);
