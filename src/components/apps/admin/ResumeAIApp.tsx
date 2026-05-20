"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Upload, FileText, CheckCircle, AlertCircle, X, RotateCcw,
    User, Mail, MapPin, Briefcase, GraduationCap, Code,
    Award, Link, BookOpen, Save, Sparkles, Loader2, ChevronDown,
    ChevronUp, Cpu, Zap, Database, Plus, Trash2, Info
} from "lucide-react";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { ADMIN_LIMITS } from "@/lib/adminValidation";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import {
    adminResumeAiApi,
    getApiErrorMessage
} from "@/lib/api";
import { notify } from "@/store/useGlobalNotifyStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import ModalRoot from "@/components/system/modal/ModalRoot";
import { useBodyScrollLock } from "@/components/system/modal/useBodyScrollLock";
import { usePortfolio } from "@/context/PortfolioContext";
import { getExtractedResumeAiSections, getResumeAiSectionDefinition, type ResumeAiSectionDefinition, type ResumeAiSectionId } from "@/lib/resumeAiSections";
import { saveResumeAiSections } from "@/lib/resumeAiSave";
import type {
    ResumeParseResponse, ParsedExperience, ParsedEducation,
    ParsedProject, ParsedLink, ParsedPrinciple, ParsedCertificationAchievement, ParsedSkill, ResumeScore
} from "@/lib/portfolio.types";

// ─── Constants ──────────────────────────────────────────────────────────────
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const MIN_PROCESSING_MS = 2200;
const ACCEPTED_TYPES: Record<string, string> = {
    "application/pdf": "pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";
const inputErrCls =
    "w-full bg-[var(--os-hover)]/30 border border-red-500/60 rounded-xl px-4 py-2.5 outline-none focus:border-red-500 transition-all text-sm ring-1 ring-red-500/20";
const tagCls =
    "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-medium border border-orange-500/20";
const addBtnCls =
    "flex items-center gap-1 px-3 py-1.5 rounded-lg border border-dashed border-[var(--os-border)] text-xs text-[var(--os-text)] hover:text-orange-400 hover:border-orange-400/50 transition-colors";
const delBtnCls =
    "p-1 rounded-lg hover:bg-red-500/10 hover:text-red-400 text-[var(--os-text)] transition-colors";

function getDetailMessageLines(message: string): string[] {
    return message
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
}

type AppState = "upload" | "processing" | "preview" | "success";
type SelectionMode = "save" | "regenerate";

// ─── Main ───────────────────────────────────────────────────────────────────
const ResumeAIApp = memo(function ResumeAIApp() {
    const { title, subtitle } = ADMIN_HEADERS.RESUME_AI;
    const { patchProfile, patchAbout, refresh } = usePortfolio();

    const [state, setState] = useState<AppState>("upload");
    const [error, setError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [data, setData] = useState<ResumeParseResponse | null>(null);
    const [saving, setSaving] = useState(false);
    const [regenerating, setRegenerating] = useState(false);
    const [resumeScore, setResumeScore] = useState<ResumeScore | null>(null);
    const [saveResult, setSaveResult] = useState<{
        ok: boolean;
        msg: string;
        details?: Array<{ label: string; message: string; ok: boolean }>;
    } | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [reopenFilePicker, setReopenFilePicker] = useState(false);
    const [selectionModalOpen, setSelectionModalOpen] = useState(false);
    const [selectedSectionIds, setSelectedSectionIds] = useState<ResumeAiSectionId[]>([]);
    const [selectionMode, setSelectionMode] = useState<SelectionMode>("save");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const parseAbortRef = useRef<AbortController | null>(null);
    const activeRequestIdRef = useRef(0);
    const confirm = useConfirmationDialogStore((state) => state.confirm);

    const cancelActiveParse = useCallback(() => {
        activeRequestIdRef.current += 1;
        parseAbortRef.current?.abort();
        parseAbortRef.current = null;
    }, []);

    const clearFlow = useCallback(() => {
        cancelActiveParse();
        setState("upload");
        setFile(null);
        setData(null);
        setResumeScore(null);
        setError(null);
        setSaveResult(null);
        setValidationErrors({});
        setSelectionModalOpen(false);
        setSelectedSectionIds([]);
        setSelectionMode("save");
        if (fileInputRef.current) fileInputRef.current.value = "";
    }, [cancelActiveParse]);

    useBodyScrollLock(selectionModalOpen);

    useEffect(() => {
        if (state !== "upload" || !reopenFilePicker) return;

        const timer = window.setTimeout(() => {
            fileInputRef.current?.click();
            setReopenFilePicker(false);
        }, 80);

        return () => window.clearTimeout(timer);
    }, [reopenFilePicker, state]);

    useEffect(() => {
        return () => {
            parseAbortRef.current?.abort();
        };
    }, []);

    // ─── Collapsed sections ─────────────────────────────────────────────
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
    const toggle = (key: string) =>
        setCollapsed((p) => ({ ...p, [key]: !p[key] }));

    // ─── File validation ────────────────────────────────────────────────
    const validateFile = useCallback((f: File): string | null => {
        if (!Object.keys(ACCEPTED_TYPES).includes(f.type)) {
            return "Unsupported format. Please upload a PDF or DOCX file.";
        }
        if (f.size > MAX_FILE_SIZE) {
            return `File is too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB.`;
        }
        return null;
    }, []);

    // ─── File to base64 ────────────────────────────────────────────────
    const toBase64 = useCallback((f: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                const base64 = result.split(",")[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(f);
        });
    }, []);

    // ─── Upload and parse ───────────────────────────────────────────────
    const handleUpload = useCallback(async (selectedFile: File) => {
        const err = validateFile(selectedFile);
        if (err) { setError(err); return; }

        cancelActiveParse();
        const requestId = activeRequestIdRef.current;
        const controller = new AbortController();
        parseAbortRef.current = controller;
        const processingStartedAt = Date.now();

        setFile(selectedFile);
        setError(null);
        setState("processing");
        setSaveResult(null);
        setValidationErrors({});
        setReopenFilePicker(false);

        try {
            const base64 = await toBase64(selectedFile);
            if (activeRequestIdRef.current !== requestId || controller.signal.aborted) return;
            const fileType = ACCEPTED_TYPES[selectedFile.type] || "pdf";
            const job = await adminResumeAiApi.createParseJob({
                fileBase64: base64, fileType, fileName: selectedFile.name,
            });

            let result = await adminResumeAiApi.getParseJob(job.jobId);
            let pollAttempts = 0;
            const MAX_POLLS = 12; // 60 seconds max waiting
            while ((result.status === "PENDING" || result.status === "PROCESSING") && !controller.signal.aborted) {
                if (pollAttempts >= MAX_POLLS) {
                    throw new Error("Parsing is taking too long. Please try again later.");
                }
                await new Promise((resolve) => window.setTimeout(resolve, 5000));
                result = await adminResumeAiApi.getParseJob(job.jobId);
                pollAttempts++;
            }

            const remainingProcessingTime = MIN_PROCESSING_MS - (Date.now() - processingStartedAt);
            if (remainingProcessingTime > 0) {
                await new Promise((resolve) => window.setTimeout(resolve, remainingProcessingTime));
            }

            if (activeRequestIdRef.current !== requestId || controller.signal.aborted) return;
            if (result.status === "FAILED" || !result.result) {
                throw new Error(result.error || "Failed to parse resume. Please try again.");
            }
            setData(result.result);
            setResumeScore(result.score);
            setState("preview");
        } catch (e) {
            if ((e as { code?: string })?.code === "ERR_CANCELED") {
                return;
            }
            setError(getApiErrorMessage(e, "Failed to parse resume. Please try again."));
            setState("upload");
        } finally {
            if (parseAbortRef.current === controller) {
                parseAbortRef.current = null;
            }
        }
    }, [cancelActiveParse, validateFile, toBase64]);

    // ─── Drop handler ───────────────────────────────────────────────────
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault(); setDragActive(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) handleUpload(droppedFile);
    }, [handleUpload]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) handleUpload(selectedFile);
    }, [handleUpload]);

    // ─── Data mutation helpers ──────────────────────────────────────────
    const updateField = (field: keyof ResumeParseResponse, value: unknown) => {
        setData((prev) => prev ? { ...prev, [field]: value } : prev);
        // Clear validation error for this field
        if (validationErrors[field]) {
            setValidationErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
        }
    };

    // Skills
    const updateSkill = (idx: number, key: keyof ParsedSkill, value: string | boolean) => {
        if (!data?.skills) return;
        const arr = [...data.skills];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("skills", arr);
    };
    const removeSkill = (idx: number) => {
        if (!data?.skills) return;
        updateField("skills", data.skills.filter((_, i) => i !== idx));
    };

    // Experience
    const updateExp = (idx: number, key: keyof ParsedExperience, value: unknown) => {
        if (!data?.experience) return;
        const arr = [...data.experience];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("experience", arr);
    };
    const removeExp = (idx: number) => {
        if (!data?.experience) return;
        updateField("experience", data.experience.filter((_, i) => i !== idx));
    };

    // Education
    const updateEdu = (idx: number, key: keyof ParsedEducation, value: unknown) => {
        if (!data?.education) return;
        const arr = [...data.education];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("education", arr);
    };
    const removeEdu = (idx: number) => {
        if (!data?.education) return;
        updateField("education", data.education.filter((_, i) => i !== idx));
    };

    // Projects
    const updateProj = (idx: number, key: keyof ParsedProject, value: unknown) => {
        if (!data?.projects) return;
        const arr = [...data.projects];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("projects", arr);
    };
    const removeProj = (idx: number) => {
        if (!data?.projects) return;
        updateField("projects", data.projects.filter((_, i) => i !== idx));
    };

    // Certifications & Achievements
    const updateCertAchievement = (idx: number, key: keyof ParsedCertificationAchievement, value: string) => {
        if (!data?.certificationAchievements) return;
        const arr = [...data.certificationAchievements];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("certificationAchievements", arr);
    };
    const removeCertAchievement = (idx: number) => {
        if (!data?.certificationAchievements) return;
        updateField("certificationAchievements", data.certificationAchievements.filter((_, i) => i !== idx));
    };

    // Principles
    const updatePrinciple = (idx: number, key: keyof ParsedPrinciple, value: string) => {
        if (!data?.principles) return;
        const arr = [...data.principles];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("principles", arr);
    };
    const removePrinciple = (idx: number) => {
        if (!data?.principles) return;
        updateField("principles", data.principles.filter((_, i) => i !== idx));
    };

    // Other Links
    const updateLink = (idx: number, key: keyof ParsedLink, value: string) => {
        if (!data?.otherLinks) return;
        const arr = [...data.otherLinks];
        arr[idx] = { ...arr[idx], [key]: value };
        updateField("otherLinks", arr);
    };
    const removeLink = (idx: number) => {
        if (!data?.otherLinks) return;
        updateField("otherLinks", data.otherLinks.filter((_, i) => i !== idx));
    };

    // Experience responsibilities
    const updateExpResp = (expIdx: number, respIdx: number, value: string) => {
        if (!data?.experience) return;
        const arr = [...data.experience];
        const resps = [...(arr[expIdx].responsibilities ?? [])];
        resps[respIdx] = value;
        arr[expIdx] = { ...arr[expIdx], responsibilities: resps };
        updateField("experience", arr);
    };
    const removeExpResp = (expIdx: number, respIdx: number) => {
        if (!data?.experience) return;
        const arr = [...data.experience];
        arr[expIdx] = { ...arr[expIdx], responsibilities: (arr[expIdx].responsibilities ?? []).filter((_, i) => i !== respIdx) };
        updateField("experience", arr);
    };
    const addExpResp = (expIdx: number) => {
        if (!data?.experience) return;
        const arr = [...data.experience];
        arr[expIdx] = { ...arr[expIdx], responsibilities: [...(arr[expIdx].responsibilities ?? []), ""] };
        updateField("experience", arr);
    };

    // Project tech stack
    const updateProjTech = (projIdx: number, techIdx: number, value: string) => {
        if (!data?.projects) return;
        const arr = [...data.projects];
        const techs = [...(arr[projIdx].techStack ?? [])];
        techs[techIdx] = value;
        arr[projIdx] = { ...arr[projIdx], techStack: techs };
        updateField("projects", arr);
    };
    const removeProjTech = (projIdx: number, techIdx: number) => {
        if (!data?.projects) return;
        const arr = [...data.projects];
        arr[projIdx] = { ...arr[projIdx], techStack: (arr[projIdx].techStack ?? []).filter((_, i) => i !== techIdx) };
        updateField("projects", arr);
    };
    const addProjTech = (projIdx: number) => {
        if (!data?.projects) return;
        const arr = [...data.projects];
        arr[projIdx] = { ...arr[projIdx], techStack: [...(arr[projIdx].techStack ?? []), ""] };
        updateField("projects", arr);
    };

    // ─── Reset ──────────────────────────────────────────────────────────
    const handleReupload = useCallback(() => {
        clearFlow();
        setReopenFilePicker(true);
    }, [clearFlow]);

    // ─── Validation ─────────────────────────────────────────────────────
    const validateBeforeSave = (): boolean => {
        if (!data) return false;
        const errors: Record<string, string> = {};

        if (!data.name?.trim()) errors.name = "Full name is required";
        if (!data.headline?.trim()) errors.headline = "Headline / Role is required";

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const extractedSections = useMemo(
        () => (data ? getExtractedResumeAiSections(data) : []),
        [data]
    );
    const regeneratableSections = useMemo(
        () => extractedSections.filter((section) => !["profile", "contact"].includes(section.id)),
        [extractedSections]
    );

    useEffect(() => {
        if (!selectionModalOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectionModalOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectionModalOpen]);

    // ─── Save ───────────────────────────────────────────────────────────
    const handleSave = async () => {
        if (!data || !validateBeforeSave()) return;

        if (extractedSections.length === 0) {
            notify.warning("No extracted sections are available to save.");
            return;
        }

        setSelectionMode("save");
        setSelectedSectionIds(extractedSections.map((section) => section.id));
        setSelectionModalOpen(true);
    };

    const handleRegenerate = async () => {
        if (!data) return;
        if (regeneratableSections.length === 0) {
            notify.warning("No extracted sections are available to regenerate.");
            return;
        }

        setSelectionMode("regenerate");
        setSelectedSectionIds(regeneratableSections.map((section) => section.id));
        setSelectionModalOpen(true);
    };

    const handleConfirmSectionSelection = async () => {
        if (!data || selectedSectionIds.length === 0) {
            notify.warning("Select at least one section to continue.");
            return;
        }

        const selectedDefinitions = selectedSectionIds.map((id) => getResumeAiSectionDefinition(id));
        const selectedLabels = selectedDefinitions.map((section) => section.label).join(", ");
        const replaceLabels = selectedDefinitions
            .filter((section) => section.mode === "replace")
            .map((section) => section.label)
            .join(", ");
        const mergeLabels = selectedDefinitions
            .filter((section) => section.mode === "merge")
            .map((section) => section.label)
            .join(", ");

        setSelectionModalOpen(false);
        await new Promise((resolve) => window.setTimeout(resolve, 0));

        if (selectionMode === "regenerate") {
            setRegenerating(true);
            try {
                const regenerated = await adminResumeAiApi.regenerateSections({
                    existingResume: data,
                    sections: selectedSectionIds,
                });
                setData(regenerated);
                try {
                    setResumeScore(await adminResumeAiApi.scoreResume(regenerated));
                } catch (scoreError) {
                    console.error("Failed to score regenerated resume:", scoreError);
                    notify.warning(`Regenerated: ${selectedLabels}, but scoring failed.`);
                    return; // Skip the success notify below since we showed a warning
                }
                notify.success(`Regenerated: ${selectedLabels}.`);
            } catch (e) {
                notify.error(getApiErrorMessage(e, "Failed to regenerate selected sections."));
            } finally {
                setRegenerating(false);
            }
            return;
        }

        const confirmed = await confirm({
            title: "Confirm Resume Update",
            message: [
                "You're about to update your Portfolio with your resume. This action may overwrite existing information.",
            ].filter(Boolean).join(" "),
            confirmText: "Update Sections",
            cancelText: "Cancel",
            variant: "danger",
        });

        if (!confirmed) {
            return;
        }

        setSaving(true);
        setSaveResult(null);

        try {
            const result = await saveResumeAiSections(data, selectedSectionIds);
            const savedLabels = result.savedSectionIds.map((id) => getResumeAiSectionDefinition(id).label);
            const details = [
                ...result.savedSectionIds.map((id) => ({
                    label: getResumeAiSectionDefinition(id).label,
                    message: "Saved successfully.",
                    ok: true,
                })),
                ...result.failedSections.map((section) => ({
                    label: section.label,
                    message: section.message,
                    ok: false,
                })),
            ];

            if (result.savedProfile) {
                patchProfile(result.savedProfile);
            }
            if (result.savedAbout) {
                patchAbout(result.savedAbout);
            }
            if (result.savedSectionIds.length > 0) {
                void refresh();
            }

            if (savedLabels.length > 0 && result.failedSections.length === 0) {
                const successMessage = `Saved successfully: ${savedLabels.join(", ")}.`;
                setSaveResult({ ok: true, msg: successMessage, details });
                setState("success");
                notify.success(successMessage);
                return;
            }

            if (savedLabels.length > 0) {
                const failedLabels = result.failedSections.map((section) => section.label).join(", ");
                const warningMessage = `Updated ${savedLabels.join(", ")}. Please fix the issues in: ${failedLabels}.`;
                setSaveResult({ ok: false, msg: warningMessage, details });
                notify.warning(warningMessage);
                setTimeout(() => {
                    scrollContainerRef.current?.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: "smooth" });
                }, 100);
                return;
            }

            const failureMessage = result.failedSections.length > 0
                ? `No sections were saved. Please fix the issues in: ${result.failedSections.map((section) => section.label).join(", ")}.`
                : "No data was saved. Please check your entries.";
            setSaveResult({ ok: false, msg: failureMessage, details });
            notify.error(failureMessage);
            setTimeout(() => {
                scrollContainerRef.current?.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: "smooth" });
            }, 100);
        } catch (e) {
            const message = getApiErrorMessage(e, "Save failed. Please try again.");
            setSaveResult({
                ok: false,
                msg: message,
                details: [{ label: "Save process", message, ok: false }],
            });
            notify.error(message);
            setTimeout(() => {
                scrollContainerRef.current?.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: "smooth" });
            }, 100);
        } finally {
            setSaving(false);
        }
    };

    // ─── Field error helper ─────────────────────────────────────────────
    const fieldCls = (key: string) => validationErrors[key] ? inputErrCls : inputCls;
    const hasItems = (items?: Array<string | object | null> | null) =>
        Array.isArray(items) && items.some((item) => {
            if (typeof item === "string") return item.trim().length > 0;
            if (!item || typeof item !== "object") return false;
            return Object.values(item).some((value) => {
                if (typeof value === "string") return value.trim().length > 0;
                if (typeof value === "number") return true;
                if (typeof value === "boolean") return value;
                if (Array.isArray(value)) return value.some((entry) => typeof entry === "string" ? entry.trim().length > 0 : Boolean(entry));
                return false;
            });
        });
    const showSummarySection = Boolean(data?.summary?.trim() || hasItems(data?.about));
    const showSkillsSection = hasItems(data?.skills);
    const showExperienceSection = hasItems(data?.experience);
    const showEducationSection = hasItems(data?.education);
    const showProjectsSection = hasItems(data?.projects);
    const showCertificationsSection = hasItems(data?.certificationAchievements);
    const showLinksSection = Boolean(
        data?.linkedinUrl?.trim() ||
        data?.githubUrl?.trim() ||
        data?.websiteUrl?.trim() ||
        hasItems(data?.otherLinks)
    );
    const showPrinciplesSection = hasItems(data?.principles);

    // ─── Render ─────────────────────────────────────────────────────────
    return (
        <div className="flex flex-col h-full bg-[var(--os-bg)] text-[var(--os-text)]">
            {/* Header */}
            <div className="sticky top-0 z-10 px-3 lg:px-6 pt-8 lg:pt-2 pb-1 mt-1 lg:pb-3 border-b border-[var(--os-border)] bg-[var(--os-bg)]/90 backdrop-blur-xl">
                <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                        <h1 className="flex items-center gap-2 text-[15px] font-bold capitalize sm:text-[16px] lg:text-[17px]">
                            <Sparkles className="w-5 h-5 text-orange-400" />
                            {title}
                            <span data-tooltip="ADMIN_RESUME_AI_TITLE_INFO" className="inline-flex cursor-help">
                                <Info className="w-3.5 h-3.5 text-[var(--os-text)]/60" />
                            </span>
                        </h1>
                        <p className="mt-1 text-[12px] text-[var(--os-text)] sm:text-[13px] lg:text-[13.5px]">{subtitle}</p>

                    </div>
                    {(state === "preview" || state === "processing" || state === "success") && (
                        <div className="flex flex-wrap items-center gap-2 sm:justify-end -mt-2 mb-1 lg:mt-0 lg:pt-1">
                            {state === "preview" && data && <ProviderBadge provider={data.provider} />}
                            <button onClick={handleReupload}
                                data-tooltip="ADMIN_RESUME_AI_REUPLOAD"
                                className="cursor-pointer flex lg:h-10 h-7 items-center gap-1.5 rounded-lg border border-[var(--os-border)] px-1 lg:px-3 py-0 lg:py-2 text-xs transition-colors hover:bg-[var(--os-hover)] sm:text-sm">
                                <RotateCcw className="lg:w-4 lg:h-4 w-3 h-3" />
                                {state === "processing" ? "Cancel & Re-upload" : state === "success" ? "Upload Another Resume" : "Re-upload"}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto no-scrollbar px-3 py-4 sm:px-4 lg:px-6 lg:py-5 space-y-5">
                <AnimatePresence mode="wait">
                    {state === "upload" && (
                        <motion.div key="upload" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            <UploadZone
                                dragActive={dragActive} error={error} fileInputRef={fileInputRef}
                                onDrop={handleDrop}
                                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                onDragLeave={() => setDragActive(false)}
                                onFileChange={handleFileChange}
                                onClearError={() => setError(null)}
                            />
                        </motion.div>
                    )}

                    {state === "processing" && (
                        <motion.div key="processing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            <ProcessingView fileName={file?.name ?? "document"} onReupload={handleReupload} />
                        </motion.div>
                    )}

                    {state === "preview" && data && (
                        <motion.div key="preview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            className="space-y-4 lg:px-6 px-0">

                            {/* Preview guidance banner */}
                            <div className="flex items-start gap-3 px-3 py-2 rounded-xl bg-blue-500/8 border border-blue-500/15 text-xs lg:text-sm">
                                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-blue-400 font-semibold">Review your extracted data</p>
                                    <p className="text-[var(--os-text)] mt-0.5">
                                        Edit the fields below, remove anything incorrect, then click &quot;Save Resume Data&quot; to choose exactly which sections should be updated. AI can make mistakes, so please check the data carefully.
                                    </p>
                                </div>
                            </div>

                            {state === "preview" && resumeScore && (
                                <div className="inline-flex flex-col gap-1 rounded-xl border border-orange-500/20 bg-orange-500/8 px-3 py-2">
                                    <span className="font-semibold text-orange-400 text-base">Resume score: {resumeScore.score} / 100</span>
                                    {resumeScore.suggestions.length > 0 && (
                                        <span className="text-sm text-[var(--os-text)]/75 whitespace-pre-wrap">
                                            Suggestions:
                                            <br />
                                            {resumeScore.suggestions.slice(0, 2).map((suggestion, idx) => (
                                                <span key={idx} className="block mt-1">• {suggestion}</span>
                                            ))}
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Validation errors banner */}
                            {Object.keys(validationErrors).length > 0 && (
                                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                                    className="flex items-start gap-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 text-xs border border-red-500/20">
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold">Please fix the following:</p>
                                        <ul className="mt-1 space-y-0.5">
                                            {Object.values(validationErrors).map((msg, i) => (
                                                <li key={i}>• {msg}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            )}

                            {/* Identity */}
                            <CollapsibleSection title="Identity" icon={<User className="w-4 h-4" />}
                                collapsed={collapsed["identity"]} onToggle={() => toggle("identity")}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <Field label="Full Name *" icon={<User className="w-3.5 h-3.5" />} error={validationErrors.name} data-tooltip="ADMIN_RESUME_AI_NAME">
                                        <input className={fieldCls("name")} placeholder="Name" value={data.name ?? ""} onChange={(e) => updateField("name", e.target.value)} />
                                        <AdminCharacterCount value={data.name} max={ADMIN_LIMITS.shared.shortText} />
                                    </Field>
                                    <Field label="Headline / Role *" icon={<Briefcase className="w-3.5 h-3.5" />} error={validationErrors.headline} data-tooltip="ADMIN_RESUME_AI_HEADLINE">
                                        <input className={fieldCls("headline")} placeholder="e.g. Full Stack Developer" value={data.headline ?? ""} onChange={(e) => updateField("headline", e.target.value)} />
                                        <AdminCharacterCount value={data.headline} max={ADMIN_LIMITS.shared.shortText} />
                                    </Field>
                                    <Field label="Email" icon={<Mail className="w-3.5 h-3.5" />} data-tooltip="ADMIN_RESUME_AI_EMAIL">
                                        <input className={inputCls} type="email" placeholder="e.g. hello@example.com" value={data.email ?? ""} onChange={(e) => updateField("email", e.target.value)} />
                                        <AdminCharacterCount value={data.email} max={ADMIN_LIMITS.shared.email} />
                                    </Field>
                                    <Field label="Location" icon={<MapPin className="w-3.5 h-3.5" />} data-tooltip="ADMIN_RESUME_AI_LOCATION">
                                        <input className={inputCls} placeholder="e.g. Hyderabad, India" value={data.location ?? ""} onChange={(e) => updateField("location", e.target.value)} />
                                        <AdminCharacterCount value={data.location} max={ADMIN_LIMITS.shared.shortText} />
                                    </Field>
                                    <Field label="Experience Years" data-tooltip="ADMIN_RESUME_AI_EXP_YEARS">
                                        <input className={inputCls} placeholder="e.g. 3+ years" value={data.experienceYears ?? ""} onChange={(e) => updateField("experienceYears", e.target.value)} />
                                        <AdminCharacterCount value={data.experienceYears} max={25} />
                                    </Field>
                                </div>
                            </CollapsibleSection>

                            {/* Summary & About */}
                            {showSummarySection && (
                                <CollapsibleSection title="Summary & About" icon={<BookOpen className="w-4 h-4" />}
                                    collapsed={collapsed["summary"]} onToggle={() => toggle("summary")}>
                                    <div className="space-y-3">
                                        <Field label="Short Bio" data-tooltip="ADMIN_RESUME_AI_BIO">
                                            <textarea className={`${inputCls} min-h-[60px] resize-y`} rows={2}
                                                placeholder="A short professional summary"
                                                value={data.summary ?? ""} onChange={(e) => updateField("summary", e.target.value)} />
                                            <AdminCharacterCount value={data.summary} max={ADMIN_LIMITS.about.shortBio} />
                                        </Field>
                                        <Field label="About (detailed)" data-tooltip="ADMIN_RESUME_AI_ABOUT">
                                            <textarea className={`${inputCls} min-h-[100px] resize-y`} rows={4}
                                                placeholder="Detailed about paragraphs separated by blank lines"
                                                value={(data.about ?? []).join("\n\n")}
                                                onChange={(e) => updateField("about", e.target.value.split("\n\n").filter(Boolean))} />
                                            <AdminCharacterCount value={(data.about ?? []).join("\n\n")} max={ADMIN_LIMITS.shared.longText} />
                                        </Field>
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Skills */}
                            {showSkillsSection && (
                                <CollapsibleSection title={`Skills (${data.skills?.length ?? 0})`} icon={<Code className="w-4 h-4" />}
                                    collapsed={collapsed["skills"]} onToggle={() => toggle("skills")}>
                                    <div className="space-y-3">
                                        {(data.skills ?? []).map((skill, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-[var(--os-text)]">Skill {i + 1}</span>
                                                    <button onClick={() => removeSkill(i)} data-tooltip="ADMIN_COMMON_DELETE" className={delBtnCls}><Trash2 className="cursor-pointer w-3.5 h-3.5" /></button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Skill Name">
                                                        <input className={inputCls} placeholder="e.g. React" value={skill.name ?? ""} onChange={(e) => updateSkill(i, "name", e.target.value)} />
                                                        <AdminCharacterCount value={skill.name} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Domain">
                                                        <input className={inputCls} placeholder="e.g. Frontend" value={skill.domain ?? ""} onChange={(e) => updateSkill(i, "domain", e.target.value)} />
                                                        <AdminCharacterCount value={skill.domain} max={ADMIN_LIMITS.skills.shortTags} />
                                                    </Field>
                                                </div>
                                                <div className="flex items-center justify-start gap-4 flex-wrap sm:flex-nowrap">
                                                    <label className="flex items-center gap-2 text-xs shrink-0 cursor-pointer">
                                                        <input type="checkbox" checked={skill.metaSkill ?? false}
                                                            onChange={(e) => updateSkill(i, "metaSkill", e.target.checked)}
                                                            className="rounded border-[var(--os-border)] cursor-pointer" />
                                                        Is Meta Skill
                                                    </label>
                                                    {skill.metaSkill && (
                                                        <div className="flex-1 space-y-1">
                                                            <input className={`${inputCls} w-full`} placeholder="Meta description" value={skill.metaDescription ?? ""} onChange={(e) => updateSkill(i, "metaDescription", e.target.value)} />
                                                            <AdminCharacterCount value={skill.metaDescription} max={ADMIN_LIMITS.skills.metaDescription} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Experience */}
                            {showExperienceSection && (
                                <CollapsibleSection title={`Experience (${data.experience?.length ?? 0})`}
                                    icon={<Briefcase className="w-4 h-4" />}
                                    collapsed={collapsed["experience"]} onToggle={() => toggle("experience")}>
                                    <div className="space-y-3">
                                        {(data.experience ?? []).map((exp, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-[var(--os-text)]">Entry {i + 1}</span>
                                                    <button onClick={() => removeExp(i)} data-tooltip="ADMIN_COMMON_DELETE" className={delBtnCls}><Trash2 className="cursor-pointer w-3.5 h-3.5" /></button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Role Title" data-tooltip="ADMIN_RESUME_AI_EXP_ROLE">
                                                        <input className={inputCls} placeholder="e.g. Software Engineer" value={exp.roleTitle ?? ""} onChange={(e) => updateExp(i, "roleTitle", e.target.value)} />
                                                        <AdminCharacterCount value={exp.roleTitle} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Company" data-tooltip="ADMIN_RESUME_AI_EXP_COMPANY">
                                                        <input className={inputCls} placeholder="e.g. Acme Technologies" value={exp.company ?? ""} onChange={(e) => updateExp(i, "company", e.target.value)} />
                                                        <AdminCharacterCount value={exp.company} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Duration" data-tooltip="ADMIN_RESUME_AI_EXP_DURATION">
                                                        <input className={inputCls} placeholder="e.g. Jan 2023 - Present" value={exp.duration ?? ""} onChange={(e) => updateExp(i, "duration", e.target.value)} />
                                                        <AdminCharacterCount value={exp.duration} max={25} />
                                                    </Field>
                                                    <Field label="Location" data-tooltip="ADMIN_RESUME_AI_EXP_LOCATION">
                                                        <input className={inputCls} placeholder="e.g. Remote / Pune, India" value={exp.location ?? ""} onChange={(e) => updateExp(i, "location", e.target.value)} />
                                                        <AdminCharacterCount value={exp.location} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                </div>
                                                <label className="flex items-center gap-2 text-xs">
                                                    <input type="checkbox" checked={exp.current ?? false}
                                                        onChange={(e) => updateExp(i, "current", e.target.checked)}
                                                        className="rounded border-[var(--os-border)]" />
                                                    Currently working here
                                                </label>
                                                <div className="space-y-1.5">
                                                    <p className="text-xs font-medium text-[var(--os-text)]">Responsibilities</p>
                                                    {(exp.responsibilities ?? []).map((r, j) => (
                                                        <div key={j} className="flex items-center gap-2">
                                                            <div className="flex-1">
                                                                <input className={`${inputCls} text-xs w-full`} placeholder="Responsibility or achievement" value={r} onChange={(e) => updateExpResp(i, j, e.target.value)} />
                                                                <AdminCharacterCount value={r} max={ADMIN_LIMITS.shared.listItem} className="mt-1" />
                                                            </div>
                                                            <button onClick={() => removeExpResp(i, j)} data-tooltip="ADMIN_COMMON_REMOVE" className={delBtnCls}><X className="cursor-pointer w-3 h-3" /></button>
                                                        </div>
                                                    ))}
                                                    <button onClick={() => addExpResp(i)} className={addBtnCls}><Plus className="cursor-pointer w-3 h-3" /> Add</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Education */}
                            {showEducationSection && (
                                <CollapsibleSection title={`Education (${data.education?.length ?? 0})`}
                                    icon={<GraduationCap className="w-4 h-4" />}
                                    collapsed={collapsed["education"]} onToggle={() => toggle("education")}>
                                    <div className="space-y-3">
                                        {(data.education ?? []).map((edu, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-[var(--os-text)]">Entry {i + 1}</span>
                                                    <button onClick={() => removeEdu(i)} data-tooltip="ADMIN_COMMON_DELETE" className={delBtnCls}><Trash2 className="cursor-pointer w-3.5 h-3.5" /></button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Degree" data-tooltip="ADMIN_RESUME_AI_EDU_DEGREE">
                                                        <input className={inputCls} placeholder="e.g. B.Tech in Computer Science" value={edu.degree ?? ""} onChange={(e) => updateEdu(i, "degree", e.target.value)} />
                                                        <AdminCharacterCount value={edu.degree} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Institute" data-tooltip="ADMIN_RESUME_AI_EDU_INSTITUTE">
                                                        <input className={inputCls} placeholder="e.g. XYZ University" value={edu.institute ?? ""} onChange={(e) => updateEdu(i, "institute", e.target.value)} />
                                                        <AdminCharacterCount value={edu.institute} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Level" data-tooltip="ADMIN_RESUME_AI_EDU_LEVEL">
                                                        <input className={inputCls} value={edu.level ?? ""} placeholder="e.g. Bachelors, Masters"
                                                            onChange={(e) => updateEdu(i, "level", e.target.value)} />
                                                        <AdminCharacterCount value={edu.level} max={ADMIN_LIMITS.about.shortTags} />
                                                    </Field>
                                                    <Field label="Duration" data-tooltip="ADMIN_RESUME_AI_EDU_DURATION">
                                                        <input className={inputCls} placeholder="e.g. 2019 - 2023" value={edu.duration ?? ""} onChange={(e) => updateEdu(i, "duration", e.target.value)} />
                                                        <AdminCharacterCount value={edu.duration} max={25} />
                                                    </Field>
                                                    <Field label="Score Label" data-tooltip="ADMIN_RESUME_AI_EDU_SCORE_LABEL">
                                                        <input className={inputCls} value={edu.scoreLabel ?? ""} placeholder="GPA / CGPA / Percentage"
                                                            onChange={(e) => updateEdu(i, "scoreLabel", e.target.value)} />
                                                        <AdminCharacterCount value={edu.scoreLabel} max={ADMIN_LIMITS.about.shortTags} />
                                                    </Field>
                                                    <Field label="Score Value" data-tooltip="ADMIN_RESUME_AI_EDU_SCORE_VALUE">
                                                        <input className={inputCls} value={edu.scoreValue ?? ""} placeholder="e.g. 3.8/4.0"
                                                            onChange={(e) => updateEdu(i, "scoreValue", e.target.value)} />
                                                        <AdminCharacterCount value={edu.scoreValue} max={ADMIN_LIMITS.about.shortTags} />
                                                    </Field>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Projects */}
                            {showProjectsSection && (
                                <CollapsibleSection title={`Projects (${data.projects?.length ?? 0})`}
                                    icon={<Code className="w-4 h-4" />}
                                    collapsed={collapsed["projects"]} onToggle={() => toggle("projects")}>
                                    <div className="space-y-3">
                                        {(data.projects ?? []).map((proj, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-[var(--os-text)]">Project {i + 1}</span>
                                                    <button onClick={() => removeProj(i)} data-tooltip="ADMIN_COMMON_DELETE" className={delBtnCls}><Trash2 className="cursor-pointer w-3.5 h-3.5" /></button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Name" data-tooltip="ADMIN_RESUME_AI_PROJ_NAME">
                                                        <input className={inputCls} placeholder="e.g. Resume AI" value={proj.name ?? ""} onChange={(e) => updateProj(i, "name", e.target.value)} />
                                                        <AdminCharacterCount value={proj.name} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Type" data-tooltip="ADMIN_RESUME_AI_PROJ_TYPE">
                                                        <input className={inputCls} value={proj.type ?? ""} placeholder="Personal / Academic"
                                                            onChange={(e) => updateProj(i, "type", e.target.value)} />
                                                        <AdminCharacterCount value={proj.type} max={ADMIN_LIMITS.shared.shortText} />
                                                    </Field>
                                                    <Field label="Status" data-tooltip="ADMIN_RESUME_AI_PROJ_STATUS">
                                                        <input className={inputCls} value={proj.status ?? ""} placeholder="Completed / In Progress"
                                                            onChange={(e) => updateProj(i, "status", e.target.value)} />
                                                        <AdminCharacterCount value={proj.status} max={ADMIN_LIMITS.about.shortTags} />
                                                    </Field>
                                                    <Field label="Year" data-tooltip="ADMIN_RESUME_AI_PROJ_YEAR">
                                                        <input className={inputCls} placeholder="e.g. 2025" value={proj.year ?? ""} onChange={(e) => updateProj(i, "year", e.target.value)} />
                                                        <AdminCharacterCount value={proj.year} max={4} />
                                                    </Field>
                                                </div>
                                                <Field label="Overview" data-tooltip="ADMIN_RESUME_AI_PROJ_OVERVIEW">
                                                    <textarea className={`${inputCls} min-h-[60px] resize-y text-xs`} rows={2}
                                                        placeholder="Brief project overview"
                                                        value={proj.overview ?? ""} onChange={(e) => updateProj(i, "overview", e.target.value)} />
                                                    <AdminCharacterCount value={proj.overview} max={ADMIN_LIMITS.shared.longText} />
                                                </Field>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Live Link" data-tooltip="ADMIN_RESUME_AI_PROJ_LIVE">
                                                        <input className={inputCls} placeholder="https://example.com" value={proj.liveLink ?? ""} onChange={(e) => updateProj(i, "liveLink", e.target.value)} />
                                                        <AdminCharacterCount value={proj.liveLink} max={ADMIN_LIMITS.shared.url} />
                                                    </Field>
                                                    <Field label="Source Link" data-tooltip="ADMIN_RESUME_AI_PROJ_SOURCE">
                                                        <input className={inputCls} placeholder="https://github.com/..." value={proj.sourceLink ?? ""} onChange={(e) => updateProj(i, "sourceLink", e.target.value)} />
                                                        <AdminCharacterCount value={proj.sourceLink} max={ADMIN_LIMITS.shared.url} />
                                                    </Field>
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-xs font-medium text-[var(--os-text)]">Tech Stack</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {(proj.techStack ?? []).map((t, j) => (
                                                            <div key={j} className="flex flex-col gap-1">
                                                                <span className={tagCls}>
                                                                    <input className="bg-transparent outline-none w-auto min-w-[40px] text-xs"
                                                                        style={{ width: `${Math.max(40, (t?.length ?? 0) * 7 + 10)}px` }}
                                                                        placeholder="Tech"
                                                                        value={t ?? ""} onChange={(e) => updateProjTech(i, j, e.target.value)} />
                                                                    <button onClick={() => removeProjTech(i, j)} data-tooltip="ADMIN_COMMON_REMOVE" className="cursor-pointer hover:text-red-400 transition-colors">
                                                                        <X className="w-3 h-3" />
                                                                    </button>
                                                                </span>
                                                                <AdminCharacterCount value={t} max={ADMIN_LIMITS.about.shortTags} />
                                                            </div>
                                                        ))}
                                                        <button onClick={() => addProjTech(i)} className={addBtnCls}><Plus className="cursor-pointer w-3 h-3" /> Add</button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Certifications & Achievements */}
                            {showCertificationsSection && (
                                <CollapsibleSection title={`Certifications & Achievements (${data.certificationAchievements?.length ?? 0})`}
                                    icon={<Award className="w-4 h-4" />}
                                    collapsed={collapsed["certs"]} onToggle={() => toggle("certs")}>
                                    <div className="space-y-3">
                                        {(data.certificationAchievements ?? []).map((entry, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-3">
                                                <div className="flex items-center justify-between gap-3">
                                                    <span className="text-xs font-semibold text-[var(--os-text)]">
                                                        Entry {i + 1}
                                                    </span>
                                                    <button onClick={() => removeCertAchievement(i)} data-tooltip="ADMIN_COMMON_DELETE" className={delBtnCls}>
                                                        <Trash2 className="cursor-pointer w-3.5 h-3.5" />
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Field label="Type" data-tooltip="ADMIN_RESUME_AI_CERT_TYPE">
                                                        <select
                                                            className={inputCls}
                                                            value={entry.type ?? "certification"}
                                                            onChange={(e) => updateCertAchievement(i, "type", e.target.value)}
                                                        >
                                                            <option value="certification">Certification</option>
                                                            <option value="achievement">Achievement</option>
                                                        </select>
                                                    </Field>
                                                    <Field label="Title" data-tooltip="ADMIN_RESUME_AI_CERT_TITLE">
                                                        <input
                                                            className={inputCls}
                                                            placeholder="Certification or achievement title"
                                                            value={entry.title ?? ""}
                                                            onChange={(e) => updateCertAchievement(i, "title", e.target.value)}
                                                        />
                                                        <AdminCharacterCount value={entry.title} max={ADMIN_LIMITS.certificationAchievements.text} />
                                                    </Field>
                                                    <Field label="Issuer" data-tooltip="ADMIN_RESUME_AI_CERT_ISSUER">
                                                        <input
                                                            className={inputCls}
                                                            placeholder="Issuer or awarding body"
                                                            value={entry.issuer ?? ""}
                                                            onChange={(e) => updateCertAchievement(i, "issuer", e.target.value)}
                                                        />
                                                        <AdminCharacterCount value={entry.issuer} max={ADMIN_LIMITS.certificationAchievements.text} />
                                                    </Field>
                                                    <Field label="Date" data-tooltip="ADMIN_RESUME_AI_CERT_DATE">
                                                        <input
                                                            className={inputCls}
                                                            placeholder="e.g. 2025 or Mar 2025"
                                                            value={entry.issuedOn ?? ""}
                                                            onChange={(e) => updateCertAchievement(i, "issuedOn", e.target.value)}
                                                        />
                                                        <AdminCharacterCount value={entry.issuedOn} max={ADMIN_LIMITS.certificationAchievements.text} />
                                                    </Field>
                                                    <Field label="Reference URL" data-tooltip="ADMIN_RESUME_AI_CERT_REFERENCE">
                                                        <input
                                                            className={inputCls}
                                                            placeholder="https://reference-link"
                                                            value={entry.referenceUrl ?? ""}
                                                            onChange={(e) => updateCertAchievement(i, "referenceUrl", e.target.value)}
                                                        />
                                                        <AdminCharacterCount value={entry.referenceUrl} max={ADMIN_LIMITS.shared.url} />
                                                    </Field>
                                                    <Field label="Image URL" data-tooltip="ADMIN_RESUME_AI_CERT_IMAGE">
                                                        <input
                                                            className={inputCls}
                                                            placeholder="https://image-link"
                                                            value={entry.imageUrl ?? ""}
                                                            onChange={(e) => updateCertAchievement(i, "imageUrl", e.target.value)}
                                                        />
                                                        <AdminCharacterCount value={entry.imageUrl} max={ADMIN_LIMITS.shared.url} />
                                                    </Field>
                                                </div>

                                                <Field label="Description" data-tooltip="ADMIN_RESUME_AI_CERT_DESCRIPTION">
                                                    <textarea
                                                        className={`${inputCls} min-h-[70px] resize-y text-xs`}
                                                        rows={3}
                                                        placeholder="Optional extra context"
                                                        value={entry.description ?? ""}
                                                        onChange={(e) => updateCertAchievement(i, "description", e.target.value)}
                                                    />
                                                    <AdminCharacterCount value={entry.description} max={ADMIN_LIMITS.certificationAchievements.description} />
                                                </Field>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Links */}
                            {showLinksSection && (
                                <CollapsibleSection title="Links" icon={<Link className="w-4 h-4" />}
                                    collapsed={collapsed["links"]} onToggle={() => toggle("links")}>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <Field label="LinkedIn" data-tooltip="ADMIN_RESUME_AI_LINKEDIN">
                                            <input className={inputCls} placeholder="https://linkedin.com/in/username" value={data.linkedinUrl ?? ""} onChange={(e) => updateField("linkedinUrl", e.target.value)} />
                                            <AdminCharacterCount value={data.linkedinUrl} max={ADMIN_LIMITS.shared.url} />
                                        </Field>
                                        <Field label="GitHub" data-tooltip="ADMIN_RESUME_AI_GITHUB">
                                            <input className={inputCls} placeholder="https://github.com/username" value={data.githubUrl ?? ""} onChange={(e) => updateField("githubUrl", e.target.value)} />
                                            <AdminCharacterCount value={data.githubUrl} max={ADMIN_LIMITS.shared.url} />
                                        </Field>
                                        <Field label="Website" data-tooltip="ADMIN_RESUME_AI_WEBSITE">
                                            <input className={inputCls} placeholder="https://your-site.com" value={data.websiteUrl ?? ""} onChange={(e) => updateField("websiteUrl", e.target.value)} />
                                            <AdminCharacterCount value={data.websiteUrl} max={ADMIN_LIMITS.shared.url} />
                                        </Field>
                                    </div>
                                    <div className="mt-3 space-y-2">
                                        <p className="text-xs font-medium text-[var(--os-text)]">Other Links</p>
                                        {(data.otherLinks ?? []).map((link, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <div className="w-24">
                                                    <input className={`${inputCls} text-xs w-full`} value={link.label ?? ""} placeholder="Label"
                                                        onChange={(e) => updateLink(i, "label", e.target.value)} />
                                                    <AdminCharacterCount value={link.label} max={ADMIN_LIMITS.shared.shortText} className="mt-1" />
                                                </div>
                                                <div className="flex-1">
                                                    <input className={`${inputCls} text-xs w-full`} value={link.url ?? ""} placeholder="URL"
                                                        onChange={(e) => updateLink(i, "url", e.target.value)} />
                                                    <AdminCharacterCount value={link.url} max={ADMIN_LIMITS.shared.url} className="mt-1" />
                                                </div>
                                                <button onClick={() => removeLink(i)} data-tooltip="ADMIN_COMMON_REMOVE" className={delBtnCls}><X className="cursor-pointer w-3 h-3" /></button>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Principles */}
                            {showPrinciplesSection && (
                                <CollapsibleSection title={`Principles (${data.principles?.length ?? 0})`}
                                    icon={<Sparkles className="w-4 h-4" />}
                                    collapsed={collapsed["principles"]} onToggle={() => toggle("principles")}>
                                    <div className="space-y-2">
                                        {(data.principles ?? []).map((p, i) => (
                                            <div key={i} className="p-3 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <input className={`${inputCls} font-semibold text-xs w-full`} value={p.title ?? ""} placeholder="Title"
                                                            onChange={(e) => updatePrinciple(i, "title", e.target.value)} />
                                                        <AdminCharacterCount value={p.title} max={ADMIN_LIMITS.about.principleTitle} className="mt-1" />
                                                    </div>
                                                    <button onClick={() => removePrinciple(i)} data-tooltip="ADMIN_COMMON_REMOVE" className={`${delBtnCls} ml-2 cursor-pointer`}><X className="w-3 h-3" /></button>
                                                </div>
                                                <textarea className={`${inputCls} text-xs min-h-[40px] resize-y`} rows={2} value={p.description ?? ""} placeholder="Description"
                                                    onChange={(e) => updatePrinciple(i, "description", e.target.value)} />
                                                <AdminCharacterCount value={p.description} max={ADMIN_LIMITS.about.principleDescription} />
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {saveResult && (
                                <div className={`rounded-2xl border px-4 py-4 text-sm ${saveResult.ok
                                    ? "border-emerald-500/25 bg-emerald-500/10"
                                    : "border-amber-500/25 bg-amber-500/10"
                                    }`}>
                                    <p className={`font-semibold ${saveResult.ok ? "text-emerald-300" : "text-amber-300"
                                        }`}>
                                        {saveResult.msg}
                                    </p>
                                    {saveResult.details && saveResult.details.length > 0 && (
                                        <div className="mt-3 space-y-2">
                                            {saveResult.details.map((detail, index) => (
                                                <div
                                                    key={`${detail.label}-${index}`}
                                                    className="flex items-start gap-2 rounded-xl bg-black/10 px-3 py-2"
                                                >
                                                    {detail.ok ? (
                                                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                                                    ) : (
                                                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                                                    )}
                                                    <div className="min-w-0">
                                                        <p className="font-medium text-[var(--os-text)]">{detail.label}</p>
                                                        {getDetailMessageLines(detail.message).length > 1 ? (
                                                            <ul className="mt-1 space-y-1 text-xs text-[var(--os-text)]/75">
                                                                {getDetailMessageLines(detail.message).map((messageLine, messageIndex) => (
                                                                    <li key={`${detail.label}-${index}-${messageIndex}`} className="flex gap-1.5">
                                                                        <span aria-hidden="true">•</span>
                                                                        <span>{messageLine}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <p className="text-xs text-[var(--os-text)]/75">{detail.message}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                        </motion.div>
                    )}

                    {state === "success" && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <SaveSuccessView
                                message={saveResult?.msg ?? "Everything was saved successfully."}
                                onUploadAnother={handleReupload}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom bar (preview mode) */}
            {state === "preview" && data && (
                <div className="sticky bottom-0 px-3 py-3 sm:px-4 lg:px-10.5 lg:py-4 border-t border-[var(--os-border)] bg-[var(--os-bg)]/90 backdrop-blur-xl">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button onClick={handleRegenerate} disabled={regenerating || saving || selectionModalOpen}
                            className="cursor-pointer w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--os-border)] text-[var(--os-text)] font-semibold text-base sm:text-lg transition-all hover:border-orange-400/50 hover:text-orange-300 disabled:opacity-50">
                            {regenerating ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Regenerating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4" />
                                    Regenerate Sections
                                </>
                            )}
                        </button>
                        <button onClick={handleSave} data-tooltip="ADMIN_RESUME_AI_SAVE_ALL" disabled={saving || selectionModalOpen || regenerating}
                            className="cursor-pointer w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                                   bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-base sm:text-lg
                                   hover:from-orange-600 hover:to-amber-600 disabled:opacity-50 
                                   transition-all shadow-lg shadow-orange-500/20">
                            {saving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Save Resume Data
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {state === "preview" && data && (
                <ResumeSectionSelectionModal
                    open={selectionModalOpen}
                    sections={selectionMode === "regenerate" ? regeneratableSections : extractedSections}
                    selectedSectionIds={selectedSectionIds}
                    title={selectionMode === "regenerate" ? "Select Sections To Regenerate" : "Select Sections To Update"}
                    subtitle={selectionMode === "regenerate"
                        ? "Only the selected sections will be re-generated and merged into the preview."
                        : "Only sections extracted from the AI response are shown here."}
                    confirmLabel={selectionMode === "regenerate" ? "Regenerate" : "Confirm"}
                    onClose={() => setSelectionModalOpen(false)}
                    onToggleSection={(id) =>
                        setSelectedSectionIds((prev) =>
                            prev.includes(id)
                                ? prev.filter((item) => item !== id)
                                : [...prev, id]
                        )
                    }
                    onToggleAll={(checked) =>
                        setSelectedSectionIds(
                            checked
                                ? (selectionMode === "regenerate" ? regeneratableSections : extractedSections).map((section) => section.id)
                                : []
                        )
                    }
                    onConfirm={() => {
                        void handleConfirmSectionSelection();
                    }}
                />
            )}
        </div>
    );
});

export default ResumeAIApp;

function ResumeSectionSelectionModal({
    open,
    sections,
    selectedSectionIds,
    title,
    subtitle,
    confirmLabel,
    onClose,
    onToggleSection,
    onToggleAll,
    onConfirm,
}: {
    open: boolean;
    sections: ResumeAiSectionDefinition[];
    selectedSectionIds: ResumeAiSectionId[];
    title: string;
    subtitle: string;
    confirmLabel: string;
    onClose: () => void;
    onToggleSection: (id: ResumeAiSectionId) => void;
    onToggleAll: (checked: boolean) => void;
    onConfirm: () => void;
}) {
    const allSelected = sections.length > 0 && selectedSectionIds.length === sections.length;

    return (
        <ModalRoot>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[280] flex items-end justify-center bg-black/60 px-2 pb-2 pt-6 backdrop-blur-sm sm:z-[280] sm:items-center sm:px-4 sm:pb-4"
                        onClick={onClose}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            transition={{ duration: 0.18 }}
                            onClick={(event) => event.stopPropagation()}
                            className="flex  w-full max-w-xl flex-col overflow-hidden rounded-[1.35rem] border border-[var(--os-border)] bg-[var(--os-bg)]/96 text-[var(--os-text)] shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[1.5rem]"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="resume-section-selection-title"
                        >
                            <div className="border-b border-[var(--os-border)] bg-[var(--os-hover)]/25 px-4 py-3 sm:px-5 sm:py-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-400">
                                            Resume Update
                                        </p>
                                        <h2 id="resume-section-selection-title" className="mt-1 text-lg font-semibold">
                                            {title}
                                        </h2>
                                        <p className="mt-1 text-sm text-[var(--os-text)]/75">
                                            {subtitle}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="cursor-pointer rounded-full border border-[var(--os-border)] p-2 text-[var(--os-text)]/70 transition hover:bg-[var(--os-hover)]/45 hover:text-[var(--os-text)]"
                                        aria-label="Close section selection"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-3 px-4 py-4 sm:space-y-4 sm:px-5 sm:py-5">
                                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/18 px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={allSelected}
                                            onChange={(event) => onToggleAll(event.target.checked)}
                                            className="h-4 w-4 rounded border-[var(--os-border)] text-orange-500"
                                        />
                                        <div>
                                            <p className="text-sm font-semibold">Select All</p>
                                            <p className="text-xs text-[var(--os-text)]/65">
                                                Apply the extracted resume data to every available section.
                                            </p>
                                        </div>
                                    </div>
                                    <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 text-[11px] font-semibold text-orange-400">
                                        {selectedSectionIds.length}/{sections.length}
                                    </span>
                                </label>

                                <div className="max-h-[34dvh] space-y-2 overflow-y-auto no-scrollbar pr-1 sm:max-h-[36dvh] sm:space-y-3">
                                    {sections.map((section) => {
                                        const checked = selectedSectionIds.includes(section.id);

                                        return (
                                            <label
                                                key={section.id}
                                                className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition ${checked
                                                    ? "border-orange-500/40 bg-orange-500/10"
                                                    : "border-[var(--os-border)] bg-[var(--os-hover)]/12 hover:bg-[var(--os-hover)]/24"
                                                    }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => onToggleSection(section.id)}
                                                    className="mt-1 h-4 w-4 rounded border-[var(--os-border)] text-orange-500"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <p className="text-sm font-semibold">{section.label}</p>
                                                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${section.mode === "replace"
                                                            ? "bg-red-500/12 text-red-300"
                                                            : "bg-emerald-500/12 text-emerald-300"
                                                            }`}>
                                                            {section.mode === "replace" ? "Replace" : "Merge"}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 text-xs leading-5 text-[var(--os-text)]/68">
                                                        {section.summary}
                                                    </p>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3 border-t border-[var(--os-border)] bg-[var(--os-hover)]/18 px-4 py-3 sm:px-5 sm:py-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="cursor-pointer rounded-full border border-[var(--os-border)] px-4 py-2 text-sm font-medium transition hover:bg-[var(--os-hover)]/55"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={onConfirm}
                                    disabled={selectedSectionIds.length === 0}
                                    className="cursor-pointer rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {confirmLabel}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </ModalRoot>
    );
}

// ─── Upload Zone ───────────────────────────────────────────────────────────
function UploadZone({
    dragActive, error, fileInputRef, onDrop, onDragOver, onDragLeave, onFileChange, onClearError,
}: {
    dragActive: boolean;
    error: string | null;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    onDrop: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: () => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClearError: () => void;
}) {
    return (
        <div className="flex flex-col items-center gap-5 pt-4">
            <div className="text-center space-y-2">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/20 mb-2">
                    <Sparkles className="w-8 h-8 text-orange-400" />
                </div>
                <h2 className="text-[19px] font-bold">Upload Your Resume</h2>
                <p className="text-[14px] text-[var(--os-text)] max-w-sm leading-relaxed">
                    Drop your resume and let AI extract all your information.
                    You can review everything before saving.
                </p>
            </div>

            <div
                onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full max-w-md cursor-pointer rounded-2xl border-2 border-dashed p-6 sm:p-10 text-center
                    transition-all duration-200
                    ${dragActive
                        ? "border-orange-500 bg-orange-500/10 scale-[1.02]"
                        : "border-[var(--os-border)] hover:border-orange-500/50 hover:bg-[var(--os-hover)]/30"
                    }`}
            >
                <Upload className={`w-12 h-12 mx-auto mb-3 transition-colors ${dragActive ? "text-orange-400" : "text-[var(--os-text)]"}`} />
                <p className="text-[15px] font-medium">
                    {dragActive ? "Drop to upload" : "Drag & drop your resume here"}
                </p>
                <p className="text-[15px] text-[var(--os-text)] mt-1">
                    or <span className="text-orange-400 underline underline-offset-2">browse files</span>
                </p>
                <p className="text-[13px] text-[var(--os-text)] mt-3">PDF, DOCX · Max 2MB</p>
                <input ref={fileInputRef} type="file" accept=".pdf,.docx" className="hidden" onChange={onFileChange} />
            </div>

            {error && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 text-xs border border-red-500/20 max-w-md w-full">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span className="flex-1">{error}</span>
                    <button onClick={onClearError} className="cursor-pointer hover:text-red-300 transition-colors">
                        <X className="w-3.5 h-3.5" />
                    </button>
                </motion.div>
            )}

            <div className="flex items-center -mt-1 text-[13px] text-[var(--os-text)] max-w-sm">
                Upload . Review . Done
            </div>
        </div>
    );
}

// ─── Processing View ───────────────────────────────────────────────────────
function ProcessingView({ fileName, onReupload }: { fileName: string; onReupload: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center gap-5 pt-16">
            <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
                <FileText className="w-8 h-8 text-orange-400 absolute inset-0 m-auto" />
            </div>
            <div className="text-center space-y-1.5">
                <h2 className="text-lg font-bold">Analyzing your resume...</h2>
                <p className="text-sm text-[var(--os-text)]">
                    Reading <span className="text-[var(--os-fg)] font-medium">{fileName}</span>
                </p>
                <p className="text-[14px] text-[var(--os-text)]">
                    This usually takes 3–8 seconds
                </p>
            </div>

            <button
                onClick={onReupload}
                data-tooltip="ADMIN_RESUME_AI_REUPLOAD"
                className="flex min-h-10 items-center gap-2 rounded-lg border border-[var(--os-border)] px-4 py-2 text-sm transition-colors hover:bg-[var(--os-hover)] sm:text-base"
            >
                <RotateCcw className="w-3.5 h-3.5" />
                Cancel and choose another file
            </button>

            <div className="space-y-2 text-sm text-[var(--os-text)] mt-1">
                {["Extracting resume content . .", "Identifying structure & sections . .", "Organizing everything neatly . .", "Generating structured data . .", "Almost done . ."].map((step, i) => (
                    <motion.div key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 1.2 }}
                        className="flex items-center gap-2">
                        <motion.div
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                            className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                        {step}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function SaveSuccessView({
    message,
    onUploadAnother,
}: {
    message: string;
    onUploadAnother: () => void;
}) {
    return (
        <div className="flex flex-col items-center justify-center gap-5 pt-10 text-center">
            <div className="inline-flex p-4 rounded-2xl bg-emerald-500/12 border border-emerald-500/20">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
            </div>

            <div className="space-y-2 max-w-xl">
                <h2 className="text-[20px] font-bold">Resume data saved successfully</h2>
                <p className="text-[14px] text-[var(--os-text)] leading-relaxed">
                    {message}
                </p>
                <p className="text-[13px] text-[var(--os-text)]/75">
                    You can now review the imported content in the individual admin apps anytime.
                </p>
            </div>

            <button
                onClick={onUploadAnother}
                data-tooltip="ADMIN_RESUME_AI_REUPLOAD"
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-[var(--os-border)] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--os-hover)]"
            >
                <RotateCcw className="w-4 h-4" />
                Upload Another Resume
            </button>
        </div>
    );
}

// ─── Provider Badge ─────────────────────────────────────────────────────────
function ProviderBadge({ provider }: { provider: string }) {
    const config: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
        gemini: { icon: <Cpu className="w-4 h-4" />, label: "AI", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        groq: { icon: <Zap className="w-4 h-4" />, label: "AI", color: "text-green-400 bg-green-500/10 border-green-500/20" },
        internal: { icon: <Database className="w-4 h-4" />, label: "Internal Parser", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    };
    const p = config[provider] ?? config.internal;
    return (
        <span className={`inline-flex items-center gap-1 px-1 lg:px-2 py-1 lg:py-2 rounded-lg text-[12px] lg:text-[13px] font-medium border ${p.color}`}>
            {p.icon} {p.label}
        </span>
    );
}

// ─── Collapsible Section ────────────────────────────────────────────────────
function CollapsibleSection({
    title, icon, collapsed, onToggle, children,
}: {
    title: string; icon: React.ReactNode; collapsed?: boolean;
    onToggle: () => void; children: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-[var(--os-border)] overflow-hidden">
            <button onClick={onToggle}
                className="cursor-pointer w-full flex items-center gap-2 px-5 py-3 bg-[var(--os-hover)]/20 hover:bg-[var(--os-hover)]/40 transition-colors text-left">
                <span className="text-orange-400">{icon}</span>
                <span className="font-semibold text-sm flex-1">{title}</span>
                {collapsed ? <ChevronDown className="w-4 h-4 text-[var(--os-text)]" /> : <ChevronUp className="w-4 h-4 text-[var(--os-text)]" />}
            </button>
            <AnimatePresence>
                {!collapsed && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden">
                        <div className="px-5 py-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Field ──────────────────────────────────────────────────────────────────
function Field({
    label, icon, error, "data-tooltip": dataTooltip, children,
}: {
    label: string; icon?: React.ReactNode; error?: string;
    "data-tooltip"?: string; children: React.ReactNode;
}) {
    return (
        <div className="space-y-1">
            <label className="flex items-center gap-1 text-xs font-medium text-[var(--os-text)]">
                {icon}
                {label}
                {dataTooltip && (
                    <span data-tooltip={dataTooltip} className="inline-flex cursor-help">
                        <Info className="w-3.5 h-3.5 text-[var(--os-text)]/70" />
                    </span>
                )}
            </label>
            {children}
            {error && <p className="text-[10px] text-red-400 mt-0.5">{error}</p>}
        </div>
    );
}
