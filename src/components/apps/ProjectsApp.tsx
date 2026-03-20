// src/components/apps/ProjectsApp.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectItem } from "@/data/portfolioContent/projectsContent";
import { ProjectSidebar } from "@/components/apps/projects/ProjectSidebar";
import { ProjectDetailPanel } from "@/components/apps/projects/ProjectDetailPanel";
import { BreadcrumbNav } from "@/components/apps/projects/BreadcrumbNav";
import { useDeviceType } from "@/hooks/useDeviceType";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { showFirstTimeTip } from "@/lib/notifyHelpers";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import { ProjectDto } from "@/lib/portfolio.types";


export default function ProjectsApp() {
  const { isMobile } = useDeviceType();

  const [selected, setSelected] = useState<{
    section: "projects" | "research";
    item: ProjectItem;
  } | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, setData] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    if (isMobile) {
      showFirstTimeTip(
        "shortcuts-prjs",
        "Tip: Tap menu to view projects",
        { duration: 3000, delay: 3000, priority: "normal" }
      );
    }
  }, [isMobile]);

  useEffect(() => {
    const username = getUsername();
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadProjects(username);
  }, []);

  async function loadProjects(username: string) {
    try {
      setLoading(true);
      const rawProjects = (await publicPortfolioApi.getProjects(username)) ?? [];

      // Map ProjectDto to ProjectItem structure
      const mappedProjects: ProjectItem[] = rawProjects.map((p: ProjectDto) => ({
        id: String(p.id),
        name: p.name,
        type: p.type,
        status: p.status,
        year: p.year,
        overview: p.overview,
        techStack: p.techStack || [],
        research: p.research,
        links: {
          live: p.liveLink,
          source: p.sourceLink,
          pdf: p.pdfLink,
        },
        media: {
          video: p.mediaVideo,
          screenshots: p.screenshots || [],
        },
      }));

      setData(mappedProjects);
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed to load projects"));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex bg-[var(--os-bg)] text-[var(--os-text)] h-full items-center justify-center p-10 text-[var(--os-text)]/50">
        Loading projects...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex bg-[var(--os-bg)] text-[var(--os-text)] h-full items-center justify-center p-10 text-red-400">
        Error loading projects
      </div>
    );
  }

  const projects = data.filter((p) => !p.research);
  const research = data.filter((p) => p.research);

  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">
      {/* Menu */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="flex items-center gap-2 px-3 py-2 hover:bg-[var(--os-hover)]/60 transition rounded"
        >
          <Menu size={20} />
          <span className="text-[14px]">Projects</span>
        </button>
      )}

      <BreadcrumbNav
        selected={selected}
        onHome={() => setSelected(null)}
      />

      <div className="flex flex-1 overflow-hidden relative">

        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-64">
            <ProjectSidebar
              projects={projects}
              research={research}
              selectedId={selected?.item.id ?? null}
              onSelect={(item, section) =>
                setSelected({ section, item })
              }
            />
          </div>
        )}

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobile && sidebarOpen && (
            <>
              {/* Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/30 z-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
              />

              <motion.div
                className="absolute left-0 top-0 bottom-0 w-64 bg-[var(--os-bg)] z-1"
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: "tween", duration: 0.2 }}
              >
                <ProjectSidebar
                  projects={projects}
                  research={research}
                  selectedId={selected?.item.id ?? null}
                  onSelect={(item, section) => {
                    setSelected({ section, item });
                    setSidebarOpen(false);
                  }}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>


        {/* Detail Panel */}
        <div className="flex-1 overflow-hidden">
          <ProjectDetailPanel item={selected?.item ?? null} />
        </div>

      </div>
    </div>
  );
}
