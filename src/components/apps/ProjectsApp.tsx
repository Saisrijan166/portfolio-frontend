// src/components/apps/ProjectsApp.tsx
"use client";

import { useState } from "react";
import { ProjectDto } from "@/lib/portfolio.types";
import { ProjectSidebar } from "@/components/apps/projects/ProjectSidebar";
import { ProjectDetailPanel } from "@/components/apps/projects/ProjectDetailPanel";
import { BreadcrumbNav } from "@/components/apps/projects/BreadcrumbNav";
import { useDeviceType } from "@/hooks/useDeviceType";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { showFirstTimeTip } from "@/lib/notifyHelpers";
import { usePortfolio } from "@/context/PortfolioContext";

export default function ProjectsApp() {
  const { isMobile } = useDeviceType();
  const { data } = usePortfolio();

  const allProjects: ProjectDto[] = data?.projects || [];

  // ✅ FIX: Split by research flag (was: research={[]} hardcoded)
  const projects = allProjects.filter((p) => !p.research);
  const research = allProjects.filter((p) => p.research);

  const [selected, setSelected] = useState<{
    section: "projects" | "research";
    item: ProjectDto;
  } | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isMobile) {
    showFirstTimeTip(
      "shortcuts-prjs",
      "Tip: Tap menu to view projects",
      { duration: 3000, delay: 3000, priority: "normal" }
    );
  }

  return (
    // Exact same UI — no changes to layout/classNames
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

      {isMobile && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="flex items-center gap-2 px-3 py-2 hover:bg-[var(--os-hover)]/60 transition rounded"
        >
          <Menu size={20} />
          <span className="text-[14px]">Projects</span>
        </button>
      )}

      <BreadcrumbNav selected={selected} onHome={() => setSelected(null)} />

      <div className="flex flex-1 overflow-hidden relative">

        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-64">
            {/* ✅ FIX: Pass real research array (was hardcoded []) */}
            <ProjectSidebar
              projects={projects}
              research={research}
              selectedId={selected?.item.id ?? null}
              onSelect={(item, section) => setSelected({ section, item })}
            />
          </div>
        )}

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobile && sidebarOpen && (
            <>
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
                {/* ✅ FIX: Same here for mobile drawer */}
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