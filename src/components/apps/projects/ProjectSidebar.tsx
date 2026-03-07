// src/components/apps/projects/ProjectSidebar.tsx
"use client";

// ✅ FIX: Use ProjectDto from portfolio.types instead of ProjectItem from static content
import { ProjectDto } from "@/lib/portfolio.types";

type Props = {
    projects: ProjectDto[];
    research: ProjectDto[];
    selectedId: string | number | null;
    onSelect: (item: ProjectDto, section: "projects" | "research") => void;
};

export function ProjectSidebar({ projects, research, selectedId, onSelect }: Props) {
    return (
        // Exact same UI — no changes to layout/classNames
        <div className="h-full border-r border-[var(--os-border)] py-6 px-4 space-y-8 text-[14.5px]">

            {/* Projects */}
            <div>
                <div className="font-medium opacity-70 mb-2">Projects</div>
                <div className="space-y-2">
                    {projects.map((item) => (
                        <div
                            data-tooltip="PROJECT_NAME"
                            data-tooltip-title={item.name}
                            key={item.id ?? item.name}
                            onClick={() => onSelect(item, "projects")}
                            className={`cursor-pointer text-[14px] px-3 py-1.5 rounded
                                ${selectedId === item.id
                                    ? "bg-[var(--os-hover)]/70"
                                    : "hover:bg-[var(--os-hover)]/60"
                                }`}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Research Papers */}
            <div>
                <div className="font-medium opacity-70 mb-2">Research Papers</div>
                <div className="space-y-1">
                    {research.map((item) => (
                        <div
                            data-tooltip="PROJECT_NAME"
                            data-tooltip-title={item.name}
                            key={item.id ?? item.name}
                            onClick={() => onSelect(item, "research")}
                            className={`cursor-pointer text-[14px] px-3 py-1.5 rounded
                                ${selectedId === item.id
                                    ? "bg-[var(--os-hover)]/70"
                                    : "hover:bg-[var(--os-hover)]/60"
                                }`}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}