// src/components/apps/AboutApp.tsx

"use client";

import Image from "next/image";
import { memo } from "react";
import { MapPin, Briefcase, Calendar } from "lucide-react";
import { AppActions } from "@/components/system/AppActions";
import { useWindowManager } from "@/lib/windowManager";
import { aboutContent } from "@/data/portfolioContent/aboutContent";
import { useDeviceType } from "@/hooks/useDeviceType";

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

  return (
    <div className="h-full px-4 lg:px-6 pt-4 w-full overflow-y-auto no-scrollbar bg-[var(--os-bg)] text-[var(--os-text)]">
      <div className={`px-3 py-6 sm:px-6 lg:px-10 ${isMaximized && !isMobile ? "space-y-15" : "space-y-10"}`}>

        {/* Profile */}
        <section className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-32 w-32 shrink-0 rounded-xl overflow-hidden shadow-2xl border-l-3 border-b-3 border-1 border-[var(--os-border)]/80 bg-[var(--os-bg)]/20">
            <Image
              src={aboutContent.profile.image}
              alt="Profile"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide">
              {aboutContent.profile.name}
            </h1>
            <p className="text-base sm:text-lg text-[var(--os-text)]/70">
              {aboutContent.profile.role}
            </p>
            <p className="text-sm text-[var(--os-text)]/50 max-w-xl">
              {aboutContent.profile.bio}
            </p>
          </div>
        </section>

        {/* Info */}
        <section
          className={`grid transition-all duration-300 grid-cols-1 gap-5
            ${isMaximized ? "lg:grid-cols-4 lg:gap-8" : "sm:grid-cols-2 lg:gap-5"}
          `}
        >
          {aboutContent.info.map((item) => (
            <InfoRow
              key={item.id}
              icon={ICONS[item.icon as keyof typeof ICONS]}
              label={item.label}
              value={item.value}
            />
          ))}
        </section>

        {/* About */}
        <section className="space-y-4 border-t-3 border-[var(--os-border)] pt-8 border-dashed">
          <h2 className="text-lg font-medium uppercase tracking-wide">About Me</h2>
          {aboutContent.about.map((text, i) => (
            <p
              key={i}
              className="text-[14px] lg:text-[15px] leading-relaxed text-[var(--os-text)]/80"
            >
              {text}
            </p>
          ))}
        </section>

        {/* <EducationTimeline
          education={aboutContent.education}
          isMaximized={isMaximized}
          isMobile={isMobile}
        /> */}

        {/* Principles */}
        <section className="space-y-4 border-t-3 border-[var(--os-border)] pt-8 border-dashed">
          <h2 className="text-lg font-medium uppercase tracking-wide">Principles</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutContent.principles.map((p) => (
              <PrincipleCard
                key={p.title}
                title={p.title}
                description={p.description}
              />
            ))}
          </div>
        </section>

        {/* Actions */}
        <div
          className="pt-2"
        >
          <AppActions
            actions={aboutContent.actions}
            parentAppId={APP_ID}
          />
        </div>

      </div>
    </div>
  );
}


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
    <div className="flex items-center justify-between rounded-xl border-b border-l   border-[var(--os-border)]/70 bg-[var(--os-bg)]/10 px-2 py-2">
      <div className="flex items-center gap-2 text-sm text-[var(--os-text)]/60">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-sm font-medium text-[var(--os-text)]/85">{value}</span>
    </div>
  );
});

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

// const EducationTimeline = memo(function EducationTimeline({
//   education,
//   isMaximized,
//   isMobile,
// }: {
//   education: typeof aboutContent.education;
//   isMaximized: boolean;
//   isMobile: boolean;
// }) {
//   return (
//     <section className="space-y-4 border-t-3 border-[var(--os-border)] pt-8 border-dashed">
//       <h2 className="text-lg font-medium uppercase tracking-wide">Academic Journey</h2>

//       <div className="relative pl-6 space-y-6">
//         {/* vertical line */}
//         <div className="absolute left-[8px] top-0 h-full w-px bg-[var(--os-border)]/80 shadow-sm" />

//         {education.map((edu) => (
//           <div key={edu.level} className="relative group">
//             {/* timeline dot */}
//             <div className="absolute left-0 top-2 h-4.5 w-3 rounded-full border-2 border-[var(--os-border)] bg-[var(--os-bg)] shadow-sm
//                   group-hover:scale-160 transition-transform"
//             />

//             {/* content */}
//             <div
//               className={`
//                     ${!isMobile && isMaximized ? "w-[35%]" : "w-[80%]"}
//                     ml-6
//                     bg-[var(--os-bg)]/6 p-4 space-y-1
//                     transition-all
//                     origin-left
//                     group-hover:bg-[var(--os-bg)]/10
//                     group-hover:scale-[1.25]    
//                   `}
//             >
//               <div className="flex items-center gap-3">
//                 <span className="text-sm uppercase tracking-wide text-[var(--os-text)]/50">
//                   {edu.level}
//                 </span>

//                 <span className="text-[13px] text-[var(--os-text)]/40">|</span>

//                 <span className="text-[13px]  text-[var(--os-text)]/50">
//                   {edu.duration}
//                 </span>
//               </div>

//               <h3 className="text-[14px] font-medium">
//                 {edu.degree}
//               </h3>

//               <p className="text-[13px] text-[var(--os-text)]/70">
//                 {edu.institute}, {edu.location}
//               </p>

//               <p className="text-[14px] text-[var(--os-text)]/60">
//                 {edu.scoreLabel}:{" "}
//                 <span className="font-medium text-[var(--os-text)]/85">
//                   {edu.scoreValue}
//                 </span>
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// });