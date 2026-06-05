"use client";

import React, { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { usePortfolioBootstrapStore } from "@/store/usePortfolioBootstrapStore";
import {
  publicAboutApi,
  publicPortfolioApi,
  publicProfileApi,
} from "@/lib/api";
import { adaptToPortfolioData } from "./shared/adapter";
import type { PortfolioData } from "./shared/types";
import TemplateSkeleton from "./TemplateSkeleton";
import DesktopLoader from "../desktop/DesktopLoader";

// Lazy load all templates
const NoirTerminal = dynamic(() => import("./NoirTerminal/index"));
const GlassmorphicZen = dynamic(() => import("./GlassmorphicZen/index"));
const BrutalistMagazine = dynamic(() => import("./BrutalistMagazine/index"));
const SpatialCard = dynamic(() => import("./SpatialCard/index"));
const EditorialScroll = dynamic(() => import("./EditorialScroll/index"));
const ConstellationField = dynamic(() => import("./ConstellationField/index"));
const ChapterBook = dynamic(() => import("./ChapterBook/index"));
const OrbitalSystem = dynamic(() => import("./OrbitalSystem/index"));
const WormholePath = dynamic(() => import("./WormholePath/index"));
const DarkroomReveal = dynamic(() => import("./DarkroomReveal/index"));
const CassettePortfolio = dynamic(() => import("./CassettePortfolio/index"));
const NeonTerminal = dynamic(() => import("./NeonTerminal/index"));

const TEMPLATE_MAP: Record<string, React.ComponentType<any>> = {
  "noir-terminal": NoirTerminal,
  "glassmorphic-zen": GlassmorphicZen,
  "brutalist-magazine": BrutalistMagazine,
  "spatial-3d-card": SpatialCard,
  "editorial-scroll": EditorialScroll,
  "constellation-field": ConstellationField,
  "chapterbook": ChapterBook,
  "orbital-system": OrbitalSystem,
  "wormhole-path": WormholePath,
  "darkroom-reveal": DarkroomReveal,
  "cassette-tape": CassettePortfolio,
  "neon-terminal": NeonTerminal,
};

interface Props {
  template: string;
  username: string;
  isPreview?: boolean;
}

export default function TemplateRenderer({ template, username, isPreview = false }: Props) {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;

    let isMounted = true;
    setLoading(true);

    Promise.allSettled([
      publicAboutApi.getAbout(username),
      publicPortfolioApi.getProjects(username),
      publicPortfolioApi.getExperience(username),
      publicPortfolioApi.getSkills(username),
      publicPortfolioApi.getCertificationAchievements(username),
      publicPortfolioApi.getContact(username),
      publicPortfolioApi.getResume(username),
      publicProfileApi.getProfile(username),
    ]).then((results) => {
      if (!isMounted) return;

      const [about, projects, experience, skills, certs, contact, resume, profile] = results.map(r => 
        r.status === 'fulfilled' ? r.value : null
      );
      
      setData(
        adaptToPortfolioData(
          about as any,
          projects as any,
          experience as any,
          skills as any,
          certs as any,
          contact as any,
          resume as any,
          profile as any
        )
      );
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [username]);

  const TemplateComponent = TEMPLATE_MAP[template];

  return (
    <>
      <DesktopLoader />
      {isPreview && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] bg-black/80 text-white px-4 py-2 rounded-full text-[10px] lg:text-[12.5px] font-medium backdrop-blur-md border border-white/20 shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Preview Mode
        </div>
      )}
      {(loading || !data || !TemplateComponent) ? (
        <TemplateSkeleton variant={template} />
      ) : (
        <Suspense fallback={<TemplateSkeleton variant={template} />}>
          <TemplateComponent data={data} isPreview={false} />
        </Suspense>
      )}
    </>
  );
}
