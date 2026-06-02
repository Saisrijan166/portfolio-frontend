"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { AppBaseProps } from "@/lib/types";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { templateApi } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";

const AVAILABLE_TEMPLATES = [
  {
    id: "linux-os",
    name: "Linux OS (Default)",
    description: "The classic Linux OS experience.",
  },
  {
    id: "brutalist-magazine",
    name: "Brutalist Magazine",
    description: "Bauhaus poster / high-fashion editorial. Giant typography, asymmetric grid.",
  },
  {
    id: "editorial-scroll",
    name: "Editorial Scroll",
    description: "Long-form journalism layout with cinematic reveals.",
  },
  {
    id: "noir-terminal",
    name: "Noir Terminal",
    description: "A stark, hacker-style CLI dossier.",
  },
  {
    id: "glassmorphic-zen",
    name: "Glassmorphic Zen",
    description: "Clean, apple-inspired minimalism.",
  },
  {
    id: "spatial-3d-card",
    name: "Spatial 3D Card",
    description: "Cards floating in 3D space with parallax effects.",
  },
];

export default function TemplatesAdminApp() {
  const { data, refresh } = usePortfolio();
  const showNotify = useGlobalNotifyStore((state) => state.show);
  const [applying, setApplying] = useState<string | null>(null);

  const activeTemplate = data?.template || "linux-os";

  const handleApply = async (templateId: string) => {
    setApplying(templateId);
    try {
      await templateApi.setTemplate({ template: templateId });
      await refresh();
      showNotify({
        message: `Template updated. Visitors will now see ${AVAILABLE_TEMPLATES.find(t => t.id === templateId)?.name}`,
        variant: "success",
      });
    } catch (err) {
      showNotify({
        message: "Failed to update template",
        variant: "error",
      });
    } finally {
      setApplying(null);
    }
  };

  const handlePreview = (templateId: string) => {
    window.open(`/portfolio/${data?.username}?preview_template=${templateId}`, "_blank");
  };

  return (
    <div className="h-full overflow-y-auto no-scrollbar px-6 lg:px-10 py-8 text-[var(--os-text)] bg-[var(--os-bg)]">
      <div className="max-w-6xl mx-auto space-y-10">
        <header>
          <h1 className="text-xl font-semibold text-[var(--os-text)]/80">{ADMIN_HEADERS.TEMPLATES.title}</h1>
          <p className="text-sm text-[var(--os-text)]/65">
            {ADMIN_HEADERS.TEMPLATES.subtitle}
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AVAILABLE_TEMPLATES.map((template) => {
            const isActive = activeTemplate === template.id;
            
            return (
              <div 
                key={template.id}
                className={`border rounded-xl overflow-hidden flex flex-col transition-colors ${
                  isActive 
                    ? "border-orange-500/50 border-2 bg-[var(--os-hover)]/30" 
                    : "border-[var(--os-border)] bg-[var(--os-bg)]/30 hover:bg-[var(--os-hover)]/30"
                }`}
              >
                <div className="aspect-[3/2] bg-white/5 border-b border-[var(--os-border)] flex items-center justify-center p-4">
                  <Image 
                    src={`/templates/previews/${template.id}.svg`} 
                    alt={template.name}
                    width={500}
                    height={500}
                    className="w-full h-full object-contain opacity-80"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-[var(--os-text)]/90">{template.name}</h3>
                    {isActive && (
                      <span 
                        className="text-[13.5px] bg-orange-500 text-[var(--os-bg)] px-2 py-1 rounded"
                        data-tooltip="ADMIN_TEMPLATES_ACTIVE"
                      >
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--os-text)]/60 mb-6 flex-1 leading-relaxed">{template.description}</p>
                  
                  <div className="flex gap-3 mt-auto">
                    {!isActive && (
                      <button
                        onClick={() => handleApply(template.id)}
                        disabled={applying !== null}
                        className="cursor-pointer flex-1 bg-[var(--os-text)] text-[var(--os-bg)] py-2 px-3 rounded-lg text-sm font-medium hover:opacity-85 disabled:opacity-50 transition-colors"
                        data-tooltip="ADMIN_TEMPLATES_APPLY"
                      >
                        {applying === template.id ? "Applying..." : "Apply"}
                      </button>
                    )}
                    <button
                      onClick={() => handlePreview(template.id)}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors border ${
                        isActive 
                          ? "cursor-pointer bg-[var(--os-hover)] border-[var(--os-border)] text-[var(--os-text)] hover:bg-[var(--os-hover)]/70" 
                          : "cursor-pointer border-[var(--os-border)] hover:bg-[var(--os-hover)] text-[var(--os-text)]/80 hover:text-[var(--os-text)]"
                      }`}
                      data-tooltip="ADMIN_TEMPLATES_PREVIEW"
                    >
                       Preview Mode
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
