// src/components/apps/AboutApp.tsx
"use client";

import Image from "next/image";
import { memo } from "react";
import { MapPin, Briefcase, Calendar } from "lucide-react";
import { AppActions } from "@/components/system/AppActions";
import { aboutContent } from "@/data/portfolioContent/aboutContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks/useDeviceType";
import { usePortfolio } from "@/context/PortfolioContext";

// ─── Icon map (same as before) ───────────────────────────────────────────────
const ICONS = {
  MapPin: <MapPin size={15} />,
  Briefcase: <Briefcase size={15} />,
  Calendar: <Calendar size={15} />,
};

export default function AboutApp() {
  const APP_ID = "about";
  const isMaximized = useWindowManager((state) => state.windows[`win-about`]?.maximized);
  const { isMobile } = useDeviceType();
  const { data, loading, error } = usePortfolio();

  if (loading)
    return <div className="p-10 text-center text-white/50">Loading profile...</div>;
  if (error || !data?.profile)
    return <div className="p-10 text-center text-red-400">Error loading profile data</div>;

  const p = data.profile;

  // ─── Correct backend field names ────────────────────────────────────────────
  // Backend ProfileDto: name | roleTitle | bio | image | location | availability | experienceYears

  // Info rows — only show rows that have a value from the API
  const infoData = [
    ...(p.location ? [{ id: "location", icon: "MapPin", label: "Location", value: p.location }] : []),
    ...(p.experienceYears ? [{ id: "experience", icon: "Briefcase", label: "Experience", value: p.experienceYears }] : []),
    ...(p.availability ? [{ id: "availability", icon: "Calendar", label: "Availability", value: p.availability }] : []),
  ];

  // `about` stores the long about paragraphs array
  const aboutParagraphs: string[] = p.about || [];
  const principles = p.principles || [];

  return (
    <div className="h-full px-4 lg:px-6 pt-4 w-full overflow-y-auto no-scrollbar bg-[var(--os-bg)] text-[var(--os-text)]">
      <div className={`px-3 py-6 sm:px-6 lg:px-10 ${isMaximized && !isMobile ? "space-y-15" : "space-y-10"}`}>

        {/* ── Profile header ───────────────────────────────────────────────── */}
        <section className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-32 w-32 shrink-0 rounded-xl overflow-hidden shadow-2xl border-l-3 border-b-3 border-1 border-[var(--os-border)]/80 bg-[var(--os-bg)]/20">
            {p.image ? (
              <Image src={p.image} alt="Profile" fill className="object-cover" priority />
            ) : (
              <div className="w-full h-full bg-indigo-500/20 flex items-center justify-center text-3xl font-bold">
                {p.name?.charAt(0) ?? "?"}
              </div>
            )}
          </div>

          <div className="space-y-2">
            {/* name (backend field) */}
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide">
              {p.name}
            </h1>
            {/* roleTitle (backend field) */}
            <p className="text-base sm:text-lg text-[var(--os-text)]/70">
              {p.roleTitle}
            </p>
            {/* SHORT BIO */}
            {p.bio && (
              <p className="text-sm sm:text-base text-[var(--os-text)]/70 mt-2 max-w-xl leading-relaxed">
                {p.bio}
              </p>
            )}
          </div>
        </section>

        {/* ── Info rows ────────────────────────────────────────────────────── */}
        {infoData.length > 0 && (
          <section className={`grid transition-all duration-300 grid-cols-1 gap-5
            ${isMaximized ? "lg:grid-cols-4 lg:gap-8" : "sm:grid-cols-2 lg:gap-5"}`}
          >
            {infoData.map((item) => (
              <InfoRow
                key={item.id}
                icon={ICONS[item.icon as keyof typeof ICONS]}
                label={item.label}
                value={item.value}
              />
            ))}
          </section>
        )}

        {/* ── About Me paragraphs — about (backend array) ────────────────────── */}
        {aboutParagraphs.length > 0 && (
          <section className="space-y-4 border-t-3 border-[var(--os-border)] pt-8 border-dashed">
            <h2 className="text-lg font-medium uppercase tracking-wide">About Me</h2>
            {aboutParagraphs.map((text, i) => (
              <p key={i} className="text-[14px] lg:text-[15px] leading-relaxed text-[var(--os-text)]/80">
                {text}
              </p>
            ))}
          </section>
        )}

        {/* ── Principles ───────────────────────────────────────────────────── */}
        {principles.length > 0 && (
          <section className="space-y-4 pt-4">
            <h2 className="text-lg font-medium uppercase tracking-wide">Principles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {principles.map((pr: any, i: number) => (
                <PrincipleCard key={i} title={pr.title} description={pr.description} />
              ))}
            </div>
          </section>
        )}

        {/* ── Actions — static (open other apps) ───────────────────────────── */}
        <div className="pt-4">
          <AppActions actions={aboutContent.actions} parentAppId={APP_ID} />
        </div>

      </div>
    </div>
  );
}

// ─── Sub-components (exact same UI as original) ───────────────────────────────
const InfoRow = memo(function InfoRow({
  icon, label, value,
}: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border-b border-l border-[var(--os-border)]/70 bg-[var(--os-bg)]/10 px-2 py-2">
      <div className="flex items-center gap-2 text-sm text-[var(--os-text)]/60">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-sm font-medium text-[var(--os-text)]/85">{value}</span>
    </div>
  );
});

const PrincipleCard = memo(function PrincipleCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-[var(--os-border)]/80 bg-[var(--os-bg)]/5 p-3 lg:p-4 space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="text-xs leading-relaxed text-[var(--os-text)]/70">{description}</p>
    </div>
  );
});