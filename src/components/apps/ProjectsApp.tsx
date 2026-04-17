// src/components/apps/ProjectsApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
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
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStreamedSummary } from "@/hooks/useStreamedSummary";
import { buildProjectsSummaryContent } from "@/lib/sectionSummaryContent";
import { SectionSummaryPanel } from "@/components/system/SectionSummaryPanel";


const ProjectsApp = memo(function ProjectsApp() {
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

  const projects = data.filter((p) => !p.research);
  const research = data.filter((p) => p.research);
  const projectSummary = useStreamedSummary({
    sectionType: "projects",
    content: buildProjectsSummaryContent(data),
  });

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<ProjectsAppSkeleton isMobile={isMobile} />}>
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
          <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col pt-3 lg:pt-4">
            <div className="px-4 lg:px-7">
              <SectionSummaryPanel
                sectionLabel="Projects"
                summary={projectSummary.summary}
                loading={projectSummary.loading}
                streaming={projectSummary.streaming}
                error={projectSummary.error}
                copied={projectSummary.copied}
                onSummarize={projectSummary.summarize}
                onRetry={projectSummary.retry}
                onCopy={projectSummary.copySummary}
              />
            </div>
            <ProjectDetailPanel item={selected?.item ?? null} />
          </div>

        </div>
      </div>
    </SkeletonWrapper>
  );
});

export default ProjectsApp;

// ─── Projects Public Skeleton ────────────────────────────────────────────────
function ProjectsAppSkeleton({ isMobile }: { isMobile: boolean }) {
  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none">
      {isMobile && (
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--os-border)]">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      )}

      <div className="px-4 py-3 border-b border-[var(--os-border)]">
        <Skeleton className="h-4 w-32" />
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {!isMobile && (
          <div className="w-64 border-r border-[var(--os-border)] p-4 space-y-6">
            <div className="space-y-3">
              <Skeleton className="h-4 w-20" />
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-8 w-full rounded-md" />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-20" />
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-8 w-full rounded-md" />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 p-6 lg:p-10 space-y-8 overflow-hidden">
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4 max-w-md rounded-xl" />
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-6 w-16 rounded-full" />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-[200px] w-full rounded-2xl" />
            <Skeleton className="h-[200px] w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
