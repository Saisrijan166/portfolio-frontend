"use client";

import React, { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { usePortfolioBootstrapStore } from "@/store/usePortfolioBootstrapStore";
import {
  publicAboutApi,
  publicPortfolioApi,
} from "@/lib/api";
import { adaptToPortfolioData } from "./shared/adapter";
import type { PortfolioData } from "./shared/types";
import TemplateSkeleton from "./TemplateSkeleton";

// Lazy load all templates
const NoirTerminal = dynamic(() => import("./NoirTerminal/index"));
const GlassmorphicZen = dynamic(() => import("./GlassmorphicZen/index"));
const BrutalistMagazine = dynamic(() => import("./BrutalistMagazine/index"));
const SpatialCard = dynamic(() => import("./SpatialCard/index"));
const EditorialScroll = dynamic(() => import("./EditorialScroll/index"));

const TEMPLATE_MAP: Record<string, React.ComponentType<any>> = {
  "noir-terminal": NoirTerminal,
  "glassmorphic-zen": GlassmorphicZen,
  "brutalist-magazine": BrutalistMagazine,
  "spatial-3d-card": SpatialCard,
  "editorial-scroll": EditorialScroll,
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

    Promise.allSettled([
      publicAboutApi.getAbout(username),
      publicPortfolioApi.getProjects(username),
      publicPortfolioApi.getExperience(username),
      publicPortfolioApi.getSkills(username),
      publicPortfolioApi.getCertificationAchievements(username),
      publicPortfolioApi.getContact(username),
      publicPortfolioApi.getResume(username),
    ]).then((results) => {
      const [about, projects, experience, skills, certs, contact, resume] = results.map(r => 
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
          resume as any
        )
      );
      setLoading(false);
    });
  }, [username]);

  if (loading || !data) {
    return <TemplateSkeleton variant={template} />;
  }

  const TemplateComponent = TEMPLATE_MAP[template];

  if (!TemplateComponent) {
    // If template is not found, we shouldn't have reached here
    // But as a fallback, just show empty
    return null;
  }

  return (
    <>
      {isPreview && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-md border border-white/20 shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Preview Mode
        </div>
      )}
      <Suspense fallback={<TemplateSkeleton variant={template} />}>
        <TemplateComponent data={data} isPreview={isPreview} />
      </Suspense>
    </>
  );
}
