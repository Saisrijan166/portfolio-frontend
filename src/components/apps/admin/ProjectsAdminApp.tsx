// src/components/apps/admin/ProjectsAdminApp.tsx
"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Link as LinkIcon, Github, X, Save, Folder, FileText, Check, Video } from "lucide-react";
import { ProjectDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

const emptyProject: ProjectDto = {
    name: "",
    type: "",
    status: "",
    year: "",
    overview: "",
    techStack: [],
    liveLink: "",
    sourceLink: "",
    pdfLink: "",
    mediaVideo: "",
    screenshots: [],
    research: false,
};

export default function ProjectsAdminApp() {
    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<ProjectDto>(emptyProject);
    const [tagInput, setTagInput] = useState("");
    const [screenshotInput, setScreenshotInput] = useState("");
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const data = await fetchMyPortfolio();
            if (data?.projects) {
                setProjects(data.projects);
            }
        } catch (e) {
            console.error("Failed to fetch projects", e);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!form.name.trim()) {
            setErrorFields(new Set(["name"]));
            notify.warning("Project name is required.");
            return;
        }

        setErrorFields(new Set());
        try {
            setSaving(true);
            let updatedProjects: ProjectDto[];
            if (form.id) {
                updatedProjects = projects.map((p) => (p.id === form.id ? form : p));
            } else {
                updatedProjects = [...projects, form];
            }
            await apiClient.put(`/api/me/portfolio/projects`, updatedProjects);
            clearMyPortfolioCache();
            setProjects(updatedProjects);
            setShowForm(false);
            setForm(emptyProject);
            setTagInput("");
            setScreenshotInput("");
            notify.success("Project saved successfully!");
        } catch (e) {
            notify.error("Failed to save project.");
        } finally {
            setSaving(false);
        }
    };

    // ✅ ID-based deletion with index fallback
    const handleDelete = async (project: ProjectDto, index: number) => {
        if (!confirm("Delete this project?")) return;
        try {
            let updatedProjects: ProjectDto[];
            if (project.id) {
                updatedProjects = projects.filter((p) => p.id !== project.id);
            } else {
                updatedProjects = projects.filter((_, i) => i !== index);
            }
            await apiClient.put(`/api/me/portfolio/projects`, updatedProjects);
            clearMyPortfolioCache();
            setProjects(updatedProjects);
        } catch (e) {
            console.error("Failed to delete", e);
        }
    };

    const addTag = () => {
        const trimmed = tagInput.trim();
        if (trimmed && !form.techStack.includes(trimmed)) {
            setForm({ ...form, techStack: [...form.techStack, trimmed] });
            setTagInput("");
        }
    };

    const removeTag = (tag: string) => {
        setForm({ ...form, techStack: form.techStack.filter((t) => t !== tag) });
    };

    const addScreenshot = () => {
        const trimmed = screenshotInput.trim();
        if (trimmed && !(form.screenshots || []).includes(trimmed)) {
            setForm({ ...form, screenshots: [...(form.screenshots || []), trimmed] });
            setScreenshotInput("");
        }
    };

    const removeScreenshot = (url: string) => {
        setForm({ ...form, screenshots: (form.screenshots || []).filter((s) => s !== url) });
    };

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-[var(--os-text)]/50 text-sm italic">
                Compiling project registry . . .
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">{ADMIN_HEADERS.PROJECTS.title}</h1>
                    <p className="text-sm opacity-50 text-[var(--os-text)]">
                        {ADMIN_HEADERS.PROJECTS.subtitle}
                    </p>
                </div>
                {!showForm && (
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { setForm(emptyProject); setTagInput(""); setScreenshotInput(""); setErrorFields(new Set()); setShowForm(true); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold shadow-lg cursor-pointer"
                    >
                        <Plus size={16} /> New Project
                    </motion.button>
                )}
            </div>


            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-8 rounded-2xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold">{form.id ? "Modify" : "Create"} Project</h2>
                            <button onClick={() => setShowForm(false)} className="opacity-50 hover:opacity-100">
                                <X size={20} />
                            </button>
                        </div>

                        {/* ✅ FIX: Research toggle */}
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--os-bg)] border border-[var(--os-border)]">
                            <button
                                type="button"
                                onClick={() => setForm({ ...form, research: !form.research })}
                                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${form.research
                                    ? "bg-[var(--os-accent)] border-[var(--os-accent)]"
                                    : "border-[var(--os-border)]"
                                    }`}
                            >
                                {form.research && <Check size={12} className="text-white" />}
                            </button>
                            <span className="text-sm">This is a Research / Academic project</span>
                        </div>

                        <div className="space-y-4">
                            {/* Name */}
                            <div className="space-y-2">
                                <label className={`text-xs font-medium uppercase tracking-wider transition-colors ${errorFields.has("name") ? "text-red-400 opacity-100" : "opacity-50"}`}>
                                    Project Name {errorFields.has("name") && <span className="text-red-500">*</span>}
                                </label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => {
                                        setForm({ ...form, name: e.target.value });
                                        if (errorFields.has("name")) {
                                            setErrorFields(prev => {
                                                const next = new Set(prev);
                                                next.delete("name");
                                                return next;
                                            });
                                        }
                                    }}
                                    className={`w-full bg-[var(--os-bg)] border rounded-xl px-4 py-2.5 outline-none transition-all focus:border-[var(--os-accent)] ${errorFields.has("name") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                                    placeholder="Project Name"
                                />
                            </div>

                            {/* Type + Year + Status */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50">Type</label>
                                    <input
                                        type="text"
                                        value={form.type}
                                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="e.g. Web App"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50">Year</label>
                                    <input
                                        type="text"
                                        value={form.year}
                                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="e.g. 2024"
                                    />
                                </div>
                                {/* ✅ FIX: Status field - was in DTO but never rendered */}
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50">Status</label>
                                    <input
                                        type="text"
                                        value={form.status}
                                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="Production-Ready, WIP..."
                                    />
                                </div>
                            </div>

                            {/* Overview */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider opacity-50">Overview / Description</label>
                                <textarea
                                    rows={3}
                                    value={form.overview}
                                    onChange={(e) => setForm({ ...form, overview: e.target.value })}
                                    className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--os-accent)] transition-all resize-none"
                                    placeholder="What does this project do?"
                                />
                            </div>

                            {/* Links Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50 flex items-center gap-2">
                                        <Github size={14} /> Repository URL
                                    </label>
                                    <input
                                        type="text"
                                        value={form.sourceLink || ""}
                                        onChange={(e) => setForm({ ...form, sourceLink: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="https://github.com/..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50 flex items-center gap-2">
                                        <LinkIcon size={14} /> Live Demo URL
                                    </label>
                                    <input
                                        type="text"
                                        value={form.liveLink || ""}
                                        onChange={(e) => setForm({ ...form, liveLink: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="https://demo.com"
                                    />
                                </div>
                            </div>

                            {/* ✅ FIX: PDF link + Media video - were in DTO but never rendered */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50 flex items-center gap-2">
                                        <FileText size={14} /> PDF / Document Link
                                    </label>
                                    <input
                                        type="text"
                                        value={form.pdfLink || ""}
                                        onChange={(e) => setForm({ ...form, pdfLink: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="/documents/research.pdf"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50 flex items-center gap-2">
                                        <Video size={14} /> Demo Video URL
                                    </label>
                                    <input
                                        type="text"
                                        value={form.mediaVideo || ""}
                                        onChange={(e) => setForm({ ...form, mediaVideo: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="/media/demo.mp4"
                                    />
                                </div>
                            </div>

                            {/* Tech Stack */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider opacity-50">Tech Stack</label>
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                    {form.techStack.map((tag) => (
                                        <span
                                            key={tag}
                                            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--os-accent)]/20 text-[var(--os-accent)] text-xs border border-[var(--os-accent)]/30"
                                        >
                                            {tag}
                                            <button onClick={() => removeTag(tag)} className="hover:text-red-500">
                                                <X size={12} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                                        className="flex-1 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2 text-sm outline-none focus:border-[var(--os-accent)]"
                                        placeholder="Add a tag (e.g. Next.js)"
                                    />
                                    <button
                                        onClick={addTag}
                                        className="px-4 py-2 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 text-sm transition-colors"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>

                            {/* ✅ FIX: Screenshots - were in DTO but never rendered */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                    Screenshot URLs
                                </label>
                                <div className="flex flex-col gap-2 mb-2">
                                    {(form.screenshots || []).map((url) => (
                                        <div
                                            key={url}
                                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--os-hover)]/20 border border-[var(--os-border)] text-xs"
                                        >
                                            <span className="flex-1 truncate opacity-70">{url}</span>
                                            <button onClick={() => removeScreenshot(url)} className="hover:text-red-500 shrink-0">
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={screenshotInput}
                                        onChange={(e) => setScreenshotInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addScreenshot())}
                                        className="flex-1 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2 text-sm outline-none focus:border-[var(--os-accent)]"
                                        placeholder="https://... or /media/screenshot.png"
                                    />
                                    <button
                                        onClick={addScreenshot}
                                        className="px-4 py-2 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 text-sm transition-colors"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-[var(--os-border)]">
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-semibold disabled:opacity-50"
                            >
                                <Save size={18} />
                                {saving ? "Saving..." : "Commit Project"}
                            </motion.button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-8 py-3 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.length === 0 ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-24 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40">
                                <Folder size={48} className="mb-4" />
                                <p className="italic">No projects in the archive.</p>
                            </div>
                        ) : (
                            projects.map((project, index) => (
                                <motion.div
                                    layout
                                    key={project.id ?? index}
                                    className="p-6 rounded-2xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] flex flex-col group relative overflow-hidden"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-lg line-clamp-1">{project.name}</h3>
                                            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                                                {project.status && (
                                                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[var(--os-accent)]/10 text-[var(--os-accent)] border border-[var(--os-accent)]/20">
                                                        {project.status}
                                                    </span>
                                                )}
                                                {project.research && (
                                                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                                        Research
                                                    </span>
                                                )}
                                                {project.year && (
                                                    <span className="text-[10px] opacity-40">{project.year}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 lg:opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                                            <button
                                                onClick={() => { setForm(project); setTagInput(""); setScreenshotInput(""); setErrorFields(new Set()); setShowForm(true); }}
                                                className="p-2 rounded-lg hover:bg-[var(--os-hover)] text-indigo-400 cursor-pointer"
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(project, index)}
                                                className="p-2 rounded-lg hover:bg-red-500/20 text-red-500"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-sm opacity-60 line-clamp-3 mb-4 flex-1 min-h-[4rem]">
                                        {project.overview}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.techStack.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-0.5 rounded text-[10px] bg-[var(--os-accent)]/10 text-[var(--os-accent)] border border-[var(--os-accent)]/20 font-medium"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 pt-4 border-t border-[var(--os-border)]">
                                        {project.sourceLink && (
                                            <a
                                                href={project.sourceLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-xs opacity-50 hover:opacity-100 transition-opacity"
                                            >
                                                <Github size={14} /> Repo
                                            </a>
                                        )}
                                        {project.liveLink && (
                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-xs opacity-50 hover:opacity-100 transition-opacity"
                                            >
                                                <LinkIcon size={14} /> Demo
                                            </a>
                                        )}
                                        {project.pdfLink && (
                                            <a
                                                href={project.pdfLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-xs opacity-50 hover:opacity-100 transition-opacity"
                                            >
                                                <FileText size={14} /> PDF
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
