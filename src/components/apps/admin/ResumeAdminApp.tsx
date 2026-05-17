// src/components/apps/admin/ResumeAdminApp.tsx
"use client";

import React, { memo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    Save,
    Trash2,
    FileText,
    Eye,
    Upload,
    Info,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import { DriveLinkHelper } from "@/components/apps/admin/DriveLinkHelper";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    trimValue,
    type ValidationIssue,
} from "@/lib/adminValidation";
import { ResumeDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import { useWindowManager } from "@/lib/windowManager";
import { useDocumentViewerStore } from "@/store/useDocumentViewerStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { getResumePreviewDisplayTitle, parseResumeSource, validateResumeSource } from "@/lib/resumeDocument";

// ─── Shared input style ────────────────────────────────────────────────────────
const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatSavedDate(iso: string): string {
    if (!iso) return "—";
    try {
        return new Date(iso).toLocaleString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return iso;
    }
}

// ─── Main ──────────────────────────────────────────────────────────────────────
const ResumeAdminApp = memo(function ResumeAdminApp() {
    const { refresh } = usePortfolio();
    const [resumeUrl, setResumeUrl] = useState("");
    const [lastSaved, setLastSaved] = useState(""); // ISO string set by backend or on save
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);

    const { open } = useWindowManager.getState();
    const { openDocument } = useDocumentViewerStore();

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void fetchResume();
    }, []);

    // ── API: Load ──────────────────────────────────────────────────────────────
    async function fetchResume() {
        try {
            setLoading(true);
            const resume = await adminPortfolioApi.getResume();

            setResumeUrl(resume?.resumeUrl || "");
            setLastSaved(resume?.lastUpdated || "");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load resume info"));
        } finally {
            setLoading(false);
        }
    }

    // ── API: Save ──────────────────────────────────────────────────────────────
    async function handleSave() {
        const nextResumeUrl = trimValue(resumeUrl);
        const issues: ValidationIssue[] = [];
        const validation = validateResumeSource(nextResumeUrl, { allowBlob: false });

        if (!validation.valid && validation.message) {
            issues.push({ field: "resumeUrl", message: validation.message });
        }

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);
            const payload: ResumeDto = {
                resumeUrl: validation.normalized,
            };
            const saved = await adminPortfolioApi.updateResume(payload);
            setResumeUrl(saved.resumeUrl || validation.normalized);
            setLastSaved(saved.lastUpdated || "");
            await refresh();
            notify.success("Resume updated!");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save resume."));
        } finally {
            setSaving(false);
        }
    }

    // ── Preview in document viewer ─────────────────────────────────────────────
    function handlePreview() {
        const url = resumeUrl.trim();
        if (!url) {
            notify.warning("Add a resume URL first.");
            return;
        }

        const validation = validateResumeSource(url);
        if (!validation.valid) {
            notify.warning(validation.message || "Resume URL is invalid.");
            return;
        }

        openDocument(validation.normalized, getResumePreviewDisplayTitle(validation.normalized));
        open("documentViewer");
    }

    const parsedResume = parseResumeSource(resumeUrl);
    const hasUrl = !!parsedResume;
    const filename = parsedResume?.filename || "";
    const resumeValidation = validateResumeSource(resumeUrl);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<ResumeAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
                <div className="max-w-2xl mx-auto space-y-8">

                    {/* ── Header ──────────────────────────────────────────────── */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.RESUME.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.RESUME.subtitle}
                            </p>
                        </header>

                        <motion.button
                            data-tooltip="ADMIN_RESUME_SAVE"
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSave}
                            disabled={saving}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50 shrink-0 self-start sm:self-auto"
                        >
                            <Save size={16} />
                            {saving ? "Saving..." : "Save Changes"}
                        </motion.button>
                    </div>

                    {/* ── Last saved info row ───────────────────────────────────── */}
                    {lastSaved && (
                        <div className="flex items-center gap-2 text-sm opacity-70" data-tooltip="RESUME_LAST_UPDATED">
                            <Info size={15} />
                            Last saved on {formatSavedDate(lastSaved)}
                        </div>
                    )}

                    {/* ── Current file preview card ────────────────────────────── */}
                    <section className="space-y-3">
                        <SectionLabel label="Resume Document" />

                        <div className={`rounded-2xl border-2 border-dashed p-6 transition-colors
                        ${hasUrl
                                ? "border-[var(--os-border)] bg-[var(--os-hover)]/10"
                                : "border-[var(--os-border)]/40 bg-[var(--os-hover)]/5"
                            }`}
                        >
                            {hasUrl ? (
                                /* ── File loaded state ────────────────────────── */
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0">
                                        <FileText size={24} />
                                    </div>

                                    <div className="flex-1 min-w-0 space-y-0.5">
                                        <p className="text-sm font-medium truncate">{filename}</p>
                                        <p className="text-xs opacity-40 truncate">{resumeUrl}</p>
                                        {!resumeValidation.valid && (
                                            <p className="text-[11px] text-red-400 truncate">
                                                {resumeValidation.message}
                                            </p>
                                        )}
                                        {lastSaved && (
                                            <p className="text-[11px] opacity-40">
                                                Last saved: {formatSavedDate(lastSaved)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                        {/* Preview in document viewer */}
                                        <button
                                            data-tooltip="ADMIN_RESUME_PREVIEW"
                                            onClick={handlePreview}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--os-border)] text-xs hover:bg-[var(--os-hover)]/40 transition cursor-pointer"
                                        >
                                            <Eye size={13} /> Preview
                                        </button>

                                        {/* Clear URL */}
                                        <button
                                            data-tooltip="ADMIN_RESUME_DELETE"
                                            onClick={() => setResumeUrl("")}
                                            className="p-2 rounded-lg hover:bg-red-500/15 text-red-400 cursor-pointer transition"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                /* ── Empty state ──────────────────────────────── */
                                <div className="flex flex-col items-center justify-center py-6 gap-3">
                                    <Upload size={36} className="opacity-20" />
                                    <p className="text-sm opacity-50">No resume URL specified yet.</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* ── URL input ────────────────────────────────────────────── */}
                    <section className="space-y-3">
                        <SectionLabel label="Resume URL" />

                        <div className="space-y-2">
                            <label className={`text-sm font-medium uppercase tracking-wider flex items-center gap-1.5 transition-colors
                            ${errorFields.has("resumeUrl") ? "text-red-400 opacity-100" : "opacity-70"}`}
                            >
                                URL / Path
                                <span className={`opacity-100 ${errorFields.has("resumeUrl") ? "text-red-500" : "text-red-600"}`}>*</span>
                                <DriveLinkHelper />
                            </label>

                            <input
                                data-tooltip="ADMIN_RESUME_URL"
                                type="url"
                                value={resumeUrl}
                                onChange={(e) => {
                                    setResumeUrl(e.target.value);
                                    if (errorFields.has("resumeUrl")) {
                                        setErrorFields((prev) => {
                                            const next = new Set(prev);
                                            next.delete("resumeUrl");
                                            return next;
                                        });
                                    }
                                }}
                                maxLength={ADMIN_LIMITS.shared.url}
                                placeholder="https://... or /documents/resume.pdf"
                                className={`${inputCls} ${errorFields.has("resumeUrl")
                                    ? "ring-1 ring-red-500/50 border-red-500/70"
                                    : ""}`}
                            />
                            <AdminCharacterCount value={resumeUrl} max={ADMIN_LIMITS.shared.url} />

                            <p className="text-[12px] opacity-40 -mt-5">
                                Use a direct <span className="italic">`https://...`</span> PDF link or an absolute site path like <span className="italic">`/documents/resume.pdf`</span>.
                            </p>
                        </div>

                        {/* Upload hint row */}
                        <div className="flex items-center gap-3">
                            {/* <button
                            data-tooltip="ADMIN_RESUME_UPLOAD"
                            className="flex items-center gap-1.5 px-4 py-2 border border-[var(--os-border)] rounded-full text-xs font-medium hover:bg-[var(--os-hover)]/40 transition cursor-pointer opacity-70 hover:opacity-100"
                        >
                            <Upload size={12} /> Upload PDF
                        </button> */}
                            {/* <p className="text-[11px] opacity-35 italic -mt-2">
                                Max 5 MB · PDF only
                            </p> */}
                        </div>

                        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-[12px] text-amber-500">
                            Check the Preview first. Save the resume only if the preview opens and shows the PDF correctly; if preview fails, fix the link before saving.
                        </div>
                    </section>

                    {/* ── Public visibility note ────────────────────────────────── */}
                    <div className="flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4 text-xs text-blue-400">
                        <Info size={14} className="mt-0.5 shrink-0" />
                        <div className="space-y-0.5">
                            <p className="font-semibold uppercase tracking-tight mb-1">Public Visibility</p>
                            <p className="leading-relaxed opacity-80">
                                Your resume is accessible to any visitor. Ensure it does not contain
                                sensitive personal information like your private home address or personal
                                phone number unless you intend to share it.
                            </p>
                        </div>
                    </div>

                    {/* ── Dynamic Resume Generation ────────────────────────── */}
                    <section className="space-y-3">
                        <SectionLabel label="Dynamic Resume Generation" />
                        <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-xs text-[var(--os-text)]/80">
                            <p className="mb-3 leading-relaxed">
                                Want to create a professional PDF resume instantly? Use our resume generator. It will fetch your latest projects, skills, experience, education, etc directly from your portfolio.
                            </p>
                            <button
                                onClick={() => open("resume_generator")}
                                data-tooltip="ADMIN_RESUME_GEN_OPEN"
                                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-medium transition cursor-pointer shadow-sm active:scale-95"
                            >
                                <FileText size={14} /> Open Resume Generator
                            </button>
                        </div>
                    </section>

                </div>
            </div>
        </SkeletonWrapper>
    );
});

export default ResumeAdminApp;

// ─── Section Label ─────────────────────────────────────────────────────────────
function SectionLabel({ label }: { label: string }) {
    return (
        <h3 className="text-sm font-medium uppercase tracking-wider opacity-60">
            {label}
        </h3>
    );
}

// ─── Resume Skeleton ───────────────────────────────────────────────────────────
function ResumeAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-2xl mx-auto space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <header className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-72" />
                    </header>
                    <Skeleton className="h-[44px] w-36 rounded-xl" />
                </div>

                <section className="space-y-3">
                    <Skeleton className="h-4 w-32" />
                    <div className="rounded-2xl border-2 border-dashed border-[var(--os-border)]/40 bg-[var(--os-hover)]/5 p-6 space-y-4">
                        <div className="flex items-center gap-4">
                            <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
                            <div className="space-y-2 flex-1">
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-3 w-1/3" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-3">
                    <Skeleton className="h-4 w-32" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-[46px] w-full" />
                        <Skeleton className="h-3 w-1/2 mt-2" />
                    </div>
                </section>
            </div>
        </div>
    );
}
