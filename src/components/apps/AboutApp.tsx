// src/components/apps/AboutApp.tsx

"use client";

import Image from "next/image";
import { memo, useEffect, useState } from "react";
import { MapPin, Briefcase, Calendar } from "lucide-react";

import { AppActions } from "@/components/system/AppActions";
import { aboutContent } from "@/data/portfolioContent/aboutContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks/useDeviceType";
import { apiClient } from "@/lib/apiClient";

type Principle = {
  title: string;
  description: string;
};

type AboutData = {
  name?: string;
  roleTitle?: string;
  bio?: string;
  image?: string;
  location?: string;
  availability?: string;
  experienceYears?: string;
  about?: string[];
  principles?: Principle[];
};

type ApiResponse = {
  success: boolean;
  data?: {
    profile: AboutData;
  };
};

const ICONS = {
  MapPin: <MapPin size={15} />,
  Briefcase: <Briefcase size={15} />,
  Calendar: <Calendar size={15} />,
};

export default function AboutApp() {
  const APP_ID = "about";

  const isMaximized = useWindowManager(
    (state) => state.windows[`win-about`]?.maximized
  );

  const { isMobile } = useDeviceType();

  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadAboutContent();
  }, []);

  async function loadAboutContent() {
    try {
      setLoading(true);

      const username =
        window.location.hostname.split(".")[0] === "www"
          ? "default"
          : window.location.hostname.split(".")[0];

      const res = await apiClient.get<ApiResponse>(
        `/api/public/portfolio/${username}/profile`
      );

      const data = res?.data || res;

      setAboutData(data?.data?.profile || null);
    } catch (err) {
      console.error("Failed loading about content", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return (
      <div className="p-10 text-center text-[var(--os-text)]/50">
        Loading about...
      </div>
    );

  if (error || !aboutData)
    return (
      <div className="p-10 text-center text-red-400">
        Error loading about content
      </div>
    );

  const p = aboutData;

  const infoData = [
    ...(p.location
      ? [{ id: "location", icon: "MapPin", label: "Location", value: p.location }]
      : []),
    ...(p.experienceYears
      ? [
        {
          id: "experience",
          icon: "Briefcase",
          label: "Experience",
          value: p.experienceYears,
        },
      ]
      : []),
    ...(p.availability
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

  const aboutParagraphs = p.about || [];
  const principles = p.principles || [];

  return (
    <div className="h-full px-4 lg:px-6 pt-4 w-full overflow-y-auto no-scrollbar bg-[var(--os-bg)] text-[var(--os-text)]">
      <div
        className={`px-3 py-6 sm:px-6 lg:px-10 ${isMaximized && !isMobile ? "space-y-15" : "space-y-10"
          }`}
      >
        {/* ABOUT HEADER */}

        <section className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-32 w-32 shrink-0 rounded-xl overflow-hidden shadow-2xl border-l-3 border-b-3 border-1 border-[var(--os-border)]/80 bg-[var(--os-bg)]/20">
            {p.image ? (
              <Image
                src={p.image}
                alt="Profile"
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full bg-indigo-500/20 flex items-center justify-center text-3xl font-bold">
                {p.name?.charAt(0) ?? "?"}
              </div>
            )}
          </div>

          <div className="space-y-2">
            {p.name && (
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide">
                {p.name}
              </h1>
            )}

            {p.roleTitle && (
              <p className="text-base sm:text-lg text-[var(--os-text)]/70">
                {p.roleTitle}
              </p>
            )}

            {p.bio && (
              <p className="text-sm sm:text-base text-[var(--os-text)]/70 mt-2 max-w-xl leading-relaxed">
                {p.bio}
              </p>
            )}
          </div>
        </section>

        {/* INFO ROWS */}

        {infoData.length > 0 && (
          <section
            className={`grid transition-all duration-300 grid-cols-1 gap-5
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

        {/* ABOUT TEXT */}

        {aboutParagraphs.length > 0 && (
          <section className="space-y-4 border-t-3 border-[var(--os-border)] pt-8 border-dashed">
            <h2 className="text-lg font-medium uppercase tracking-wide">
              About Me
            </h2>

            {aboutParagraphs.map((text, i) => (
              <p
                key={i}
                className="text-[14px] lg:text-[15px] leading-relaxed text-[var(--os-text)]/80"
              >
                {text}
              </p>
            ))}
          </section>
        )}

        {/* PRINCIPLES */}

        {principles.length > 0 && (
          <section className="space-y-4 pt-4">
            <h2 className="text-lg font-medium uppercase tracking-wide">
              Principles
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {principles.map((pr, i) => (
                <PrincipleCard
                  key={i}
                  title={pr.title}
                  description={pr.description}
                />
              ))}
            </div>
          </section>
        )}

        {/* ACTIONS */}

        <div className="pt-4">
          <AppActions actions={aboutContent.actions} parentAppId={APP_ID} />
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
    <div className="flex items-center justify-between rounded-xl border-b border-l border-[var(--os-border)]/70 bg-[var(--os-bg)]/10 px-2 py-2">
      <div className="flex items-center gap-2 text-sm text-[var(--os-text)]/60">
        {icon}
        <span>{label}</span>
      </div>

      <span className="text-sm font-medium text-[var(--os-text)]/85">
        {value}
      </span>
    </div>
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
    <div className="rounded-2xl border border-[var(--os-border)]/80 bg-[var(--os-bg)]/5 p-3 lg:p-4 space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>

      <p className="text-xs leading-relaxed text-[var(--os-text)]/70">
        {description}
      </p>
    </div>
  );
});