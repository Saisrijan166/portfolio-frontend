// src/components/apps/admin/ProjectsAdminApp.tsx
"use client";

import { memo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Trash2,
    Edit2,
    Link as LinkIcon,
    Github,
    X,
    Save,
    Folder,
    FileText,
    Check,
    Video,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    nullIfBlank,
    sanitizeStringArray,
    trimValue,
    validateHttpUrl,
    validateListCount,
    validateMaxLength,
    validateRequired,
    type ValidationIssue,
} from "@/lib/adminValidation";
import { DriveLinkHelper } from "@/components/apps/admin/DriveLinkHelper";
import { ProjectDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSpotlight } from "@/hooks/useSpotlight";
import { ADMIN_EMPTY_PROJECTS_STEP } from "@/data/spotlightTours";

// ─── Constants ─────────────────────────────────────────────────────────────────
const emptyProject = (): ProjectDto => ({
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
});

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

const TYPE_OPTIONS = [
    "Frontend Development",
    "Backend Development",
    "Full-Stack Development",
    "Mobile Development",
    "DevOps & CI/CD",
    "Microservices",
    "Database Management",
    "Machine Learning",
    "Data Engineering",
    "Cybersecurity",
    "Test Automation",
    "UI/UX Design",
    "Product Management",
    "Software Architecture",
    "Cloud Computing",
];

const STATUS_OPTIONS = [
    "Active", "In Progress", "Completed", "On Hold",
    "Archived", "Cancelled", "Planning", "Testing"
];

// ─── Main ──────────────────────────────────────────────────────────────────────
const ProjectsAdminApp = memo(function ProjectsAdminApp() {
    const { refresh } = usePortfolio();
    const confirm = useConfirmationDialogStore((state) => state.confirm);
    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<ProjectDto>(emptyProject());
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);

    // list inputs
    const [tagInput, setTagInput] = useState("");
    const [screenshotInput, setScreenshotInput] = useState("");
    const { showSpotlight, hideSpotlight } = useSpotlight();

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void fetchProjects();
    }, []);

    // ── API ────────────────────────────────────────────────────────────────────
    async function fetchProjects() {
        try {
            setLoading(true);
            setProjects(await adminPortfolioApi.getProjects());
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load projects"));
        } finally {
            setLoading(false);
        }
    }

    // Empty state spotlight
    const spotlightShownRef = useRef(false);
    useEffect(() => {
        if (!loading && fetchedRef.current && projects.length === 0 && !showForm && !spotlightShownRef.current) {
            spotlightShownRef.current = true;
            const timer = setTimeout(() => {
                showSpotlight(ADMIN_EMPTY_PROJECTS_STEP);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [loading, projects.length, showForm]);

    async function handleSave() {
        const payload: ProjectDto = {
            ...form,
            name: trimValue(form.name),
            type: trimValue(form.type),
            status: trimValue(form.status),
            year: trimValue(form.year),
            overview: trimValue(form.overview),
            liveLink: nullIfBlank(form.liveLink) || "",
            sourceLink: nullIfBlank(form.sourceLink) || "",
            pdfLink: nullIfBlank(form.pdfLink) || "",
            mediaVideo: nullIfBlank(form.mediaVideo) || "",
            techStack: sanitizeStringArray(form.techStack),
            screenshots: sanitizeStringArray(form.screenshots),
        };
        const issues: ValidationIssue[] = [];

        validateRequired(issues, "name", payload.name, "Project title");
        validateRequired(issues, "overview", payload.overview, "Project description");
        validateMaxLength(issues, "name", payload.name, ADMIN_LIMITS.shared.shortText, "Project title");
        validateMaxLength(issues, "type", payload.type, ADMIN_LIMITS.shared.shortText, "Type");
        validateMaxLength(issues, "status", payload.status, ADMIN_LIMITS.shared.shortText, "Status");
        validateMaxLength(issues, "year", payload.year, ADMIN_LIMITS.shared.shortText, "Year");
        validateMaxLength(issues, "overview", payload.overview, ADMIN_LIMITS.shared.longText, "Project description");
        validateHttpUrl(issues, "sourceLink", payload.sourceLink, "Repository URL");
        validateHttpUrl(issues, "liveLink", payload.liveLink, "Live demo URL");
        validateHttpUrl(issues, "pdfLink", payload.pdfLink, "PDF URL");
        validateHttpUrl(issues, "mediaVideo", payload.mediaVideo, "Demo video URL");
        validateListCount(issues, "techStack", payload.techStack, ADMIN_LIMITS.projects.maxTechStack, "Tech stack");
        validateListCount(issues, "screenshots", payload.screenshots || [], ADMIN_LIMITS.projects.maxScreenshots, "Screenshots");

        payload.techStack.forEach((item, index) =>
            validateMaxLength(issues, `techStack.${index}`, item, ADMIN_LIMITS.shared.listItem, `Tech stack item ${index + 1}`)
        );
        (payload.screenshots || []).forEach((item, index) =>
            validateMaxLength(issues, `screenshots.${index}`, item, ADMIN_LIMITS.shared.url, `Screenshot ${index + 1}`)
        );

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);
            if (form.id) {
                const updated = await adminPortfolioApi.updateProject(form.id, payload);
                setProjects((prev) => prev.map((p) => (p.id === form.id ? updated : p)));
                await refresh();
                notify.success("Project updated");
            } else {
                const created = await adminPortfolioApi.createProject(payload);
                setProjects((prev) => [...prev, created]);
                await refresh();
                notify.success("Project added");
            }
            closeForm();
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save project"));
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id?: string | number) {
        if (!id) return;
        const confirmed = await confirm({
            title: "Delete project",
            message: "This project will be removed from your portfolio.",
            confirmText: "Delete",
            cancelText: "Cancel",
            variant: "danger",
        });
        if (!confirmed) return;
        try {
            await adminPortfolioApi.deleteProject(id);
            setProjects((prev) => prev.filter((p) => String(p.id) !== String(id)));
            await refresh();
            notify.success("Project deleted");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to delete project"));
        }
    }

    // ── Form helpers ───────────────────────────────────────────────────────────
    function openCreate() {
        hideSpotlight();
        setForm(emptyProject());
        resetInputs();
        setErrorFields(new Set());
        setShowForm(true);
    }

    function openEdit(project: ProjectDto) {
        setForm(project);
        resetInputs();
        setErrorFields(new Set());
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setForm(emptyProject());
        resetInputs();
        setErrorFields(new Set());
    }

    function resetInputs() {
        setTagInput("");
        setScreenshotInput("");
    }

    function clearError(field: string) {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete(field);
            return next;
        });
    }

    // ── Tag helpers ────────────────────────────────────────────────────────────
    function addTag() {
        const t = tagInput.trim();
        if (!t) return;
        if (t.length > ADMIN_LIMITS.shared.listItem) {
            notify.warning(`Tech stack item exceeds ${ADMIN_LIMITS.shared.listItem} characters.`);
            return;
        }
        if (form.techStack.length >= ADMIN_LIMITS.projects.maxTechStack) {
            notify.warning(`Tech stack cannot contain more than ${ADMIN_LIMITS.projects.maxTechStack} items.`);
            return;
        }
        // Case-insensitive duplicate check
        const isDuplicate = form.techStack.some(
            (existing) => existing.toLowerCase() === t.toLowerCase()
        );
        if (!isDuplicate) {
            setForm((f) => ({ ...f, techStack: [...f.techStack, t] }));
            setTagInput("");
        } else {
            notify.warning(`"${t}" is already in the tech stack.`);
        }
    }
    function removeTag(tag: string) {
        setForm((f) => ({ ...f, techStack: f.techStack.filter((t) => t !== tag) }));
    }

    function addScreenshot() {
        const t = screenshotInput.trim();
        if (!t) return;
        if (t.length > ADMIN_LIMITS.shared.url) {
            notify.warning(`Screenshot URL exceeds ${ADMIN_LIMITS.shared.url} characters.`);
            return;
        }
        if ((form.screenshots || []).length >= ADMIN_LIMITS.projects.maxScreenshots) {
            notify.warning(`Screenshots cannot contain more than ${ADMIN_LIMITS.projects.maxScreenshots} items.`);
            return;
        }
        const currentScreenshots = form.screenshots || [];
        const isDuplicate = currentScreenshots.some(
            (existing) => existing.toLowerCase() === t.toLowerCase()
        );
        if (!isDuplicate) {
            setForm((f) => ({ ...f, screenshots: [...currentScreenshots, t] }));
            setScreenshotInput("");
        } else {
            notify.warning(`This screenshot is already added.`);
        }
    }
    function removeScreenshot(url: string) {
        setForm((f) => ({
            ...f,
            screenshots: (f.screenshots || []).filter((s) => s !== url),
        }));
    }

    // ── Derived ────────────────────────────────────────────────────────────────
    const regular = projects.filter((p) => !p.research);
    const research = projects.filter((p) => p.research);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<ProjectsAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* ── Header ──────────────────────────────────────────────── */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.PROJECTS.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.PROJECTS.subtitle}
                            </p>
                        </header>

                        {!showForm && (
                            <motion.button
                                data-tooltip="ADMIN_PROJ_ADD"
                                data-spotlight-id="admin-add-project-btn"
                                whileTap={{ scale: 0.95 }}
                                onClick={openCreate}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
                            >
                                <Plus size={16} /> New Project
                            </motion.button>
                        )}
                    </div>

                    {/* ── Form / List ──────────────────────────────────────────── */}
                    <AnimatePresence mode="wait">

                        {showForm ? (
                            /* ─────────── FORM ─────────── */
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5 sm:p-6 space-y-6"
                            >
                                {/* Form header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Folder size={18} className="text-orange-400" />
                                        <h2 className="text-base font-semibold opacity-80">
                                            {form.research
                                                ? (form.id ? "Edit Research" : "New Research")
                                                : (form.id ? "Edit Project" : "New Project")
                                            }
                                        </h2>
                                    </div>
                                    <button
                                        data-tooltip="ADMIN_PROJ_CLOSE_FORM"
                                        onClick={closeForm}
                                        className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] opacity-50 hover:opacity-100 transition cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Research toggle */}
                                <div
                                    data-tooltip="ADMIN_PROJ_RESEARCH_TOGGLE"
                                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors select-none
                                    ${form.research
                                            ? "bg-orange-500/10 border-orange-500/40"
                                            : "bg-[var(--os-bg)]/30 border-[var(--os-border)]"
                                        }`}
                                    onClick={() => setForm((f) => ({ ...f, research: !f.research }))}
                                >
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors
                                    ${form.research ? "bg-orange-500 border-orange-500" : "border-[var(--os-border)]"}`}
                                    >
                                        {form.research && <Check size={12} className="text-white" />}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FileText size={15} className="text-orange-400" />
                                        <span className="text-sm">This is a Research</span>
                                    </div>
                                </div>

                                {/* Project Name */}
                                <Field label="Project Name" required error={errorFields.has("name")}>
                                    <input
                                        data-tooltip="ADMIN_PROJ_NAME"
                                        value={form.name}
                                        onChange={(e) => {
                                            setForm((f) => ({ ...f, name: e.target.value }));
                                            clearError("name");
                                        }}
                                        maxLength={ADMIN_LIMITS.shared.shortText}
                                        className={`${inputCls} ${errorFields.has("name") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                        placeholder="My Awesome Project"
                                    />
                                    <AdminCharacterCount value={form.name} max={ADMIN_LIMITS.shared.shortText} />
                                </Field>

                                {/* Type + Year + Status */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    {/* Type — pill select + free text */}
                                    <Field label="Type">
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap gap-1.5">
                                                {TYPE_OPTIONS.map((opt) => (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        data-tooltip="ADMIN_PROJ_TYPE"
                                                        onClick={() =>
                                                            setForm((f) => ({
                                                                ...f,
                                                                type: f.type === opt ? "" : opt,
                                                            }))
                                                        }
                                                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer
                                                        ${form.type === opt
                                                                ? "bg-orange-500/20 border-orange-500/40 text-orange-400"
                                                                : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100"
                                                            }`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                            <input
                                                data-tooltip="ADMIN_PROJ_TYPE"
                                                value={form.type}
                                                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                                                maxLength={ADMIN_LIMITS.shared.shortText}
                                                className={inputCls}
                                                placeholder="Or type custom..."
                                            />
                                            <AdminCharacterCount value={form.type} max={ADMIN_LIMITS.shared.shortText} />
                                        </div>
                                    </Field>

                                    {/* Status — pill select */}
                                    <Field label="Status">
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap gap-1.5">
                                                {STATUS_OPTIONS.map((opt) => (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        data-tooltip="ADMIN_PROJ_STATUS"
                                                        onClick={() =>
                                                            setForm((f) => ({
                                                                ...f,
                                                                status: f.status === opt ? "" : opt,
                                                            }))
                                                        }
                                                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer
                                                        ${form.status === opt
                                                                ? "bg-orange-500/20 border-orange-500/40 text-orange-400"
                                                                : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100"
                                                            }`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                            <input
                                                data-tooltip="ADMIN_PROJ_STATUS"
                                                value={form.status}
                                                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                                                maxLength={ADMIN_LIMITS.shared.shortText}
                                                className={inputCls}
                                                placeholder="Or type custom..."
                                            />
                                            <AdminCharacterCount value={form.status} max={ADMIN_LIMITS.shared.shortText} />
                                        </div>
                                    </Field>

                                    {/* Year */}
                                    <Field label="Year">
                                        <input
                                            data-tooltip="ADMIN_PROJ_YEAR"
                                            value={form.year}
                                            onChange={(e) => {
                                                const nextValue = e.target.value.replace(/\D+/g, "");
                                                setForm((f) => ({ ...f, year: nextValue }));
                                            }}
                                            inputMode="numeric"
                                            pattern="[0-9]*"
                                            maxLength={4}
                                            className={inputCls}
                                            placeholder="2024"
                                        />
                                        <AdminCharacterCount value={form.year} max={4} />
                                    </Field>
                                </div>

                                {/* Overview */}
                                <Field label="Overview / Description" required error={errorFields.has("overview")}>
                                    <textarea
                                        data-tooltip="ADMIN_PROJ_OVERVIEW"
                                        rows={4}
                                        value={form.overview}
                                        onChange={(e) => {
                                            setForm((f) => ({ ...f, overview: e.target.value }));
                                            clearError("overview");
                                        }}
                                        maxLength={ADMIN_LIMITS.shared.longText}
                                        className={`${inputCls} ${errorFields.has("overview") ? "ring-1 ring-red-500/50 border-red-500/70" : ""} no-scrollbar`}
                                        placeholder="What does this project do?"
                                    />
                                    <AdminCharacterCount value={form.overview} max={ADMIN_LIMITS.shared.longText} />
                                </Field>

                                {/* Tech Stack */}
                                <Field label="Tech Stack" hint="Press Enter or click Add after each item.">
                                    <div className="space-y-2">
                                        {form.techStack.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {form.techStack.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/25 text-base text-[var(--os-text)] opacity-80"
                                                    >
                                                        {tag}
                                                        <button
                                                            onClick={() => removeTag(tag)}
                                                            className="text-red-500 transition cursor-pointer"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex gap-2">
                                            <div className="flex-1">
                                                <input
                                                    data-tooltip="ADMIN_PROJ_TECH"
                                                    value={tagInput}
                                                    onChange={(e) => setTagInput(e.target.value)}
                                                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                                                    maxLength={ADMIN_LIMITS.shared.listItem}
                                                    className={inputCls}
                                                    placeholder="e.g. Next.js, Spring Boot, PostgreSQL"
                                                />
                                                <AdminCharacterCount value={tagInput} max={ADMIN_LIMITS.shared.listItem} className="mt-1" />
                                            </div>
                                            <button
                                                data-tooltip="ADMIN_COMMON_ADD"
                                                onClick={addTag}
                                                className="shrink-0 px-4 py-2 h-[44px] border border-[var(--os-border)] rounded-xl text-sm hover:bg-orange-500/10 transition cursor-pointer"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </Field>

                                {/* Links */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <Field label="Repository URL" icon={<Github size={14} />}>
                                        <input
                                            data-tooltip="ADMIN_PROJ_SOURCE"
                                            value={form.sourceLink || ""}
                                            onChange={(e) => {
                                                setForm((f) => ({ ...f, sourceLink: e.target.value }));
                                                clearError("sourceLink");
                                            }}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            className={`${inputCls} ${errorFields.has("sourceLink") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                            placeholder="https://github.com/..."
                                        />
                                        <AdminCharacterCount value={form.sourceLink} max={ADMIN_LIMITS.shared.url} />
                                    </Field>

                                    <Field label="Live Demo URL" icon={<LinkIcon size={14} />}>
                                        <input
                                            data-tooltip="ADMIN_PROJ_LIVE"
                                            value={form.liveLink || ""}
                                            onChange={(e) => {
                                                setForm((f) => ({ ...f, liveLink: e.target.value }));
                                                clearError("liveLink");
                                            }}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            className={`${inputCls} ${errorFields.has("liveLink") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                            placeholder="https://demo.com"
                                        />
                                        <AdminCharacterCount value={form.liveLink} max={ADMIN_LIMITS.shared.url} />
                                    </Field>

                                    <Field label={<span className="flex items-center gap-2">PDF / Document URL <DriveLinkHelper /></span>} icon={<FileText size={14} />}>
                                        <input
                                            data-tooltip="ADMIN_PROJ_PDF"
                                            value={form.pdfLink || ""}
                                            onChange={(e) => {
                                                setForm((f) => ({ ...f, pdfLink: e.target.value }));
                                                clearError("pdfLink");
                                            }}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            className={`${inputCls} ${errorFields.has("pdfLink") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                            placeholder="https://example.com/research.pdf"
                                        />
                                        <AdminCharacterCount value={form.pdfLink} max={ADMIN_LIMITS.shared.url} />
                                    </Field>

                                    <Field label={<span className="flex items-center gap-2">Demo Video URL <DriveLinkHelper /></span>} icon={<Video size={14} />}>
                                        <input
                                            data-tooltip="ADMIN_PROJ_VIDEO"
                                            value={form.mediaVideo || ""}
                                            onChange={(e) => {
                                                setForm((f) => ({ ...f, mediaVideo: e.target.value }));
                                                clearError("mediaVideo");
                                            }}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            className={`${inputCls} ${errorFields.has("mediaVideo") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                            placeholder="https://example.com/demo.mp4"
                                        />
                                        <AdminCharacterCount value={form.mediaVideo} max={ADMIN_LIMITS.shared.url} />
                                    </Field>
                                </div>

                                {/* Screenshots */}
                                <Field
                                    label={<span className="flex items-center gap-2">Screenshot URLs <DriveLinkHelper /></span>}
                                    hint="One URL per entry. Press Enter or click Add."
                                >
                                    <div className="space-y-2">
                                        {(form.screenshots || []).length > 0 && (
                                            <div className="space-y-1.5">
                                                {(form.screenshots || []).map((url, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-2 p-2.5 rounded-lg bg-[var(--os-bg)]/30 border border-[var(--os-border)]/50 group"
                                                    >
                                                        <span className="text-xs opacity-35 shrink-0">{i + 1}.</span>
                                                        <span className="flex-1 text-xs opacity-70 truncate">{url}</span>
                                                        <button
                                                            onClick={() => removeScreenshot(url)}
                                                            className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition shrink-0 cursor-pointer"
                                                        >
                                                            <X size={18} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex gap-2">
                                            <div className="flex-1">
                                                <input
                                                    data-tooltip="ADMIN_PROJ_SCREENSHOT"
                                                    value={screenshotInput}
                                                    onChange={(e) => setScreenshotInput(e.target.value)}
                                                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addScreenshot())}
                                                    maxLength={ADMIN_LIMITS.shared.url}
                                                    className={inputCls}
                                                    placeholder="https://... or /media/screenshot.png"
                                                />
                                                <AdminCharacterCount value={screenshotInput} max={ADMIN_LIMITS.shared.url} className="mt-1" />
                                            </div>
                                            <button
                                                data-tooltip="ADMIN_COMMON_ADD"
                                                onClick={addScreenshot}
                                                className="shrink-0 px-4 py-2 h-[44px] border border-[var(--os-border)] rounded-xl text-sm hover:bg-orange-500/10 transition cursor-pointer"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </Field>

                                {/* Save / Cancel */}
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <motion.button
                                        data-tooltip="ADMIN_PROJ_SAVE"
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50"
                                    >
                                        <Save size={16} />
                                        {saving ? "Saving..." : "Commit Project"}
                                    </motion.button>
                                    <button
                                        data-tooltip="ADMIN_COMMON_CANCEL"
                                        onClick={closeForm}
                                        className="px-6 py-2.5 rounded-xl border border-[var(--os-border)] text-sm hover:bg-[var(--os-hover)]/30 transition cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </motion.div>

                        ) : (
                            /* ─────────── LIST ─────────── */
                            <motion.div
                                key="list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-10"
                            >
                                {projects.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-24 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40 gap-3">
                                        <Folder size={40} />
                                        <p className="italic text-sm">No projects in the archive.</p>
                                    </div>
                                ) : (
                                    <>
                                        {/* Regular projects */}
                                        {regular.length > 0 && (
                                            <div className="space-y-4">
                                                <SectionLabel icon={<Folder size={14} />} label="Projects" count={regular.length} />
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                    {regular.map((project) => (
                                                        <ProjectCard
                                                            key={project.id}
                                                            project={project}
                                                            onEdit={() => openEdit(project)}
                                                            onDelete={() => handleDelete(project.id)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Research projects */}
                                        {research.length > 0 && (
                                            <div className="space-y-4">
                                                <SectionLabel icon={<FileText size={14} />} label="Research Papers" count={research.length} />
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                    {research.map((project) => (
                                                        <ProjectCard
                                                            key={project.id}
                                                            project={project}
                                                            onEdit={() => openEdit(project)}
                                                            onDelete={() => handleDelete(project.id)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </SkeletonWrapper>
    );
});

export default ProjectsAdminApp;

// ─── Projects Skeleton ─────────────────────────────────────────────────────────
function ProjectsAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <header className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-64" />
                    </header>
                    <Skeleton className="h-[44px] w-32 rounded-xl" />
                </div>
                <div className="space-y-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Skeleton className="h-4 w-4" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/5 p-5 space-y-4 flex-1">
                                    <div className="space-y-2">
                                        <Skeleton className="h-5 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </div>
                                    <Skeleton className="h-10 w-full rounded-lg" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Section Label ─────────────────────────────────────────────────────────────
function SectionLabel({
    icon, label, count,
}: { icon: React.ReactNode; label: string; count: number }) {
    return (
        <div className="flex items-center gap-2 text-sm font-medium opacity-60">
            {icon}
            {label}
            <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-[var(--os-hover)]">
                {count}
            </span>
        </div>
    );
}

// ─── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({
    project, onEdit, onDelete,
}: {
    project: ProjectDto; onEdit: () => void; onDelete: () => void;
}) {
    const [expanded, setExpanded] = useState(false);

    const hasScreenshots = (project.screenshots || []).length > 0;
    const hasVideo = !!project.mediaVideo;
    const hasMedia = hasScreenshots || hasVideo;

    return (
        <motion.div
            layout
            className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 overflow-hidden group flex flex-col"
        >
            {/* Card body */}
            <div className="p-5 space-y-3 flex-1">

                {/* Title row */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[15px] leading-snug truncate">
                            {project.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            {project.status && (
                                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/20">
                                    {project.status}
                                </span>
                            )}
                            {project.research && (
                                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/20">
                                    Research
                                </span>
                            )}
                            {project.type && (
                                <span className="text-[10px] opacity-40 border border-[var(--os-border)]/50 px-1.5 py-0.5 rounded">
                                    {project.type}
                                </span>
                            )}
                            {project.year && (
                                <span className="text-[10px] opacity-35">{project.year}</span>
                            )}
                        </div>
                    </div>

                    {/* Actions — visible on hover */}
                    <div className="flex items-center gap-1 shrink-0 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                        {hasMedia && (
                            <button
                                data-tooltip={expanded ? "ADMIN_COMMON_COLLAPSE" : "ADMIN_COMMON_EXPAND"}
                                onClick={() => setExpanded((v) => !v)}
                                className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] opacity-60 hover:opacity-100 transition cursor-pointer"
                            >
                                {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                            </button>
                        )}
                        <button
                            data-tooltip="ADMIN_PROJ_EDIT"
                            onClick={onEdit}
                            className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] text-indigo-400 cursor-pointer"
                        >
                            <Edit2 size={15} />
                        </button>
                        <button
                            data-tooltip="ADMIN_PROJ_DELETE"
                            onClick={onDelete}
                            className="p-1.5 rounded-lg hover:bg-red-500/15 text-red-400 cursor-pointer"
                        >
                            <Trash2 size={15} />
                        </button>
                    </div>
                </div>

                {/* Overview */}
                {project.overview && (
                    <p className="text-sm opacity-60 line-clamp-2 leading-relaxed">
                        {project.overview}
                    </p>
                )}

                {/* Tech stack */}
                {project.techStack && project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.slice(0, 6).map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium"
                            >
                                {tag}
                            </span>
                        ))}
                        {project.techStack.length > 6 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--os-hover)] opacity-50">
                                +{project.techStack.length - 6}
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Links footer */}
            {(project.sourceLink || project.liveLink || project.pdfLink) && (
                <div className="flex gap-4 px-5 py-3 border-t border-[var(--os-border)]/40 bg-[var(--os-bg)]/10">
                    {project.sourceLink && (
                        <a
                            data-tooltip="SOURCE_CODE"
                            href={project.sourceLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs opacity-50 hover:opacity-100 transition-opacity"
                        >
                            <Github size={13} /> Repo
                        </a>
                    )}
                    {project.liveLink && (
                        <a
                            data-tooltip="LIVE_PROJECT"
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs opacity-50 hover:opacity-100 transition-opacity"
                        >
                            <LinkIcon size={13} /> Demo
                        </a>
                    )}
                    {project.pdfLink && (
                        <a
                            data-tooltip="VIEW_DOCUMENT"
                            href={project.pdfLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs opacity-50 hover:opacity-100 transition-opacity"
                        >
                            <FileText size={13} /> PDF
                        </a>
                    )}
                    {project.mediaVideo && (
                        <span className="flex items-center gap-1.5 text-xs opacity-35">
                            <Video size={13} /> Video attached
                        </span>
                    )}
                </div>
            )}

            {/* Expandable media preview */}
            <AnimatePresence>
                {expanded && hasMedia && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-[var(--os-border)]/40 px-5 py-4 space-y-3 bg-[var(--os-bg)]/10"
                    >
                        {hasScreenshots && (
                            <div>
                                <p className="text-[11px] uppercase tracking-wider opacity-40 mb-2">
                                    Screenshots ({(project.screenshots || []).length})
                                </p>
                                <div className="space-y-1">
                                    {(project.screenshots || []).map((url, i) => (
                                        <p key={i} className="text-xs opacity-50 truncate">
                                            {i + 1}. {url}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        )}
                        {hasVideo && (
                            <div>
                                <p className="text-[11px] uppercase tracking-wider opacity-40 mb-1">
                                    Video
                                </p>
                                <p className="text-xs opacity-50 truncate">{project.mediaVideo}</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ─── Field Wrapper ─────────────────────────────────────────────────────────────
function Field({
    label, icon, hint, required, error, children,
}: {
    label: React.ReactNode; icon?: React.ReactNode; hint?: string;
    required?: boolean; error?: boolean; children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className={`text-sm font-medium uppercase tracking-wider flex items-center gap-1.5 transition-colors
                ${error ? "text-red-400 opacity-100" : "opacity-70"}`}
            >
                {icon}
                {label}
                {required && (
                    <span className={`opacity-100 ${error ? "text-red-500" : "text-red-600"}`}>*</span>
                )}
            </label>
            {children}
            {hint && <p className="text-[12px] opacity-40 -mt-5 mb-10">{hint}</p>}
        </div>
    );
}
