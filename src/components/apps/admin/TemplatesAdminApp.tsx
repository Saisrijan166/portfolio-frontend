"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { templateApi } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";

const TEMPLATE_CATEGORIES = [
  {
    title: "Premium & Recommended",
    description: "Our flagship templates offering the most comprehensive feature set.",
    templates: [
      {
        id: "linux-os",
        thumbnail: "linuxos",
        name: "Linux OS (Advanced)",
        description: "The ultimate portfolio experience. A fully simulated Linux operating system right in the browser. Perfect out-of-the-box, it leaves an instant and lasting impression on recruiters and visitors by showcasing everything interactively.",
        isPremium: true
      }
    ]
  },
  {
    title: "Modern & Minimalist",
    description: "Clean, focused, and typography-driven layouts for a professional look.",
    templates: [
      {
        id: "cassette-tape",
        thumbnail: "cassetteportfolio",
        name: "Cassette Tape",
        description: "A nostalgic, interactive cassette tape interface where you play through portfolio sections like music tracks.",
      },
      {
        id: "brutalist-magazine",
        thumbnail: "brutalistmagazine",
        name: "Brutalist Magazine",
        description: "A bold, high-contrast editorial layout inspired by Bauhaus and brutalism.",
      },
      {
        id: "neon-terminal",
        thumbnail: "neonterminall",
        name: "Neon Terminal",
        description: "A vibrant, synthwave-inspired retro-futuristic terminal interface with glowing neon text.",
      },
      {
        id: "noir-terminal",
        thumbnail: "noirterminal",
        name: "Noir Terminal",
        description: "A stark, minimalist hacker-style interface. Relies on monochrome visuals and retro CRT aesthetics.",
      },
      {
        id: "editorial-scroll",
        thumbnail: "editorialscroll",
        name: "Editorial Scroll",
        description: "A sophisticated, long-form journalism layout using elegant serif fonts and smooth cinematic scrolling.",
      },
      {
        id: "darkroom-reveal",
        thumbnail: "darkroomrevealcopy",
        name: "Darkroom Reveal",
        description: "A photography darkroom experience where polaroids reveal your portfolio contents as you scroll.",
      },
      {
        id: "chapterbook",
        thumbnail: "chapterbook",
        name: "Chapter Book",
        description: "A book-inspired portfolio experience that presents profile sections as tactile chapters and page spreads.",
      },
      {
        id: "spatial-3d-card",
        thumbnail: "spatial3dcard",
        name: "Spatial 3D Card",
        description: "An interactive, dimensional experience. Projects and content are presented as floating 3D cards that react to mouse movement.",
      },
      {
        id: "glassmorphic-zen",
        thumbnail: "glassmorphiczen",
        name: "Glassmorphic Zen",
        description: "A modern, Apple-inspired minimalist design. Uses frosted glass effects and soft ambient glows.",
      },
      
    ]
  },
  {
    title: "3D & Immersive",
    description: "Highly interactive templates pushing the boundaries of web design. ( Unstable on Mobile - Perfect on Desktop - Prefer if mobile view is not important )",
    templates: [
      {
        id: "wormhole-path",
        thumbnail: "wormholepath",
        name: "Wormhole Path",
        description: "A cinematic tunnel journey through portfolio sections with depth, gates, particles, and scroll-driven progression.",
      },
      {
        id: "orbital-system",
        thumbnail: "orbitalsystem",
        name: "Orbital System",
        description: "A kinetic solar-system layout where portfolio sections orbit around a central identity hub.",
      },
      {
        id: "constellation-field",
        thumbnail: "constellationfield",
        name: "Constellation Field",
        description: "A cosmic portfolio map where work, skills, and story points appear as connected nodes.",
      },
    ]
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
        message: `Template updated successfully.`,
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
    if (!data?.username) return;
    window.open(`/portfolio/${encodeURIComponent(data.username)}?preview_template=${encodeURIComponent(templateId)}`, "_blank");
  };

  return (
    <div className="h-full overflow-y-auto no-scrollbar px-6 lg:px-10 py-8 text-[var(--os-text)] bg-[var(--os-bg)]">
      <div className="px-2 md:px-10  mx-auto space-y-12">
        <header>
          <h1 className="text-xl font-semibold text-[var(--os-text)]/80">{ADMIN_HEADERS.TEMPLATES.title}</h1>
          <p className="text-sm text-[var(--os-text)]/65">
            {ADMIN_HEADERS.TEMPLATES.subtitle}
          </p>
          <p className="text-sm text-[var(--os-text)]/50 mt-1">
            NOTE: This dashboard will always have default Linux OS.
          </p>
        </header>

        <div className="space-y-16">
          {TEMPLATE_CATEGORIES.map((category) => (
            <section key={category.title}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-[var(--os-text)]/90">{category.title}</h2>
                <p className="text-sm text-[var(--os-text)]/60 mt-1">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.templates.map((template) => {
                  const isActive = activeTemplate === template.id;
                  const isPremium = (template as any).isPremium;
                  
                  return (
                    <div 
                      key={template.id}
                      className={`border rounded-xl overflow-hidden flex flex-col transition-all duration-300 ${
                        isActive 
                          ? "border-orange-500/50 border-2 bg-[var(--os-hover)]/30 scale-[1.02] shadow-xl shadow-orange-500/10" 
                          : isPremium 
                            ? "border-orange-400/30 bg-[var(--os-bg)]/30 hover:bg-[var(--os-hover)]/50 hover:border-orange-400/50" 
                            : "border-[var(--os-border)] bg-[var(--os-bg)]/30 hover:bg-[var(--os-hover)]/50"
                      } ${isPremium ? 'lg:col-span-2 md:col-span-2' : ''}`}
                    >
                      <div className={`relative ${isPremium ? 'aspect-[21/9] md:aspect-[21/9]' : 'aspect-[3/2]'} bg-white/5 border-b p-2 border-[var(--os-border)] flex items-center justify-center overflow-hidden group`}>
                        <Image 
                          src={`/templates/${template.thumbnail}.png`} 
                          alt={template.name}
                          width={800}
                          height={500}
                          unoptimized
                          className="h-full w-full rounded-xl object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        {isPremium && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                            <span className="text-orange-400 text-xs font-bold tracking-widest uppercase mb-2">⭐ Highly Recommended</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="p-6 flex flex-col flex-1 relative z-10 bg-[var(--os-bg)]/80 backdrop-blur-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className={`font-bold ${isPremium ? 'text-2xl text-orange-400/90' : 'text-lg text-[var(--os-text)]/90'}`}>{template.name}</h3>
                          {isActive && (
                            <span 
                              className="text-[13.5px] bg-orange-500 text-[var(--os-bg)] px-3 py-1 rounded-full font-bold shadow-lg"
                              data-tooltip="ADMIN_TEMPLATES_ACTIVE"
                            >
                              Active
                            </span>
                          )}
                        </div>
                        <p className={`text-[var(--os-text)]/70 mb-8 flex-1 leading-relaxed ${isPremium ? 'text-base font-medium' : 'text-sm'}`}>
                          {template.description}
                        </p>
                        
                        <div className="flex gap-4 mt-auto">
                          {!isActive && (
                            <button
                              onClick={() => handleApply(template.id)}
                              disabled={applying !== null}
                              className={`cursor-pointer flex-1 py-2.5 px-4 rounded-lg text-sm font-bold shadow-lg transition-all ${
                                isPremium 
                                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black hover:scale-105 hover:shadow-orange-500/25'
                                  : 'bg-[var(--os-text)] text-[var(--os-bg)] hover:opacity-85'
                              } disabled:opacity-50 disabled:hover:scale-100`}
                            >
                              {applying === template.id ? "Applying..." : "Apply Template"}
                            </button>
                          )}
                          <button
                            onClick={() => handlePreview(template.id)}
                            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-bold transition-colors border ${
                              isActive 
                                ? "cursor-pointer bg-[var(--os-hover)] border-[var(--os-border)] text-[var(--os-text)] hover:bg-[var(--os-hover)]/70" 
                                : "cursor-pointer border-[var(--os-border)] hover:bg-[var(--os-hover)] text-[var(--os-text)]/90 hover:text-[var(--os-text)]"
                            }`}
                          >
                             Preview
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
