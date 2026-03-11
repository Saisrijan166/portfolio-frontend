// src/components/apps/admin/ResumeAdminApp.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Upload, Trash2, FileText, CheckCircle2 } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { ResumeDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

export default function ResumeAdminApp() {
    const [resumeData, setResumeData] = useState<ResumeDto>({ resumeUrl: "", lastUpdated: "" });
    const [isSaving, setIsSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const data = await fetchMyPortfolio();
                if (data?.resume) {
                    setResumeData(data.resume);
                }
            } catch (error) {
                console.error("Failed to load resume info", error);
            }
        };
        fetchResume();
    }, []);

    const handleSave = async () => {
        if (!resumeData.resumeUrl?.trim()) {
            setErrorFields(new Set(["resumeUrl"]));
            notify.warning("Resume URL is required.");
            return;
        }

        setErrorFields(new Set());
        setIsSaving(true);
        try {
            await apiClient.put("/api/me/portfolio/resume", resumeData);
            clearMyPortfolioCache();
            notify.success("Resume updated!");
        } catch (error) {
            console.error("Failed to save resume", error);
            notify.error("Failed to save resume.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)] p-6 overflow-y-auto no-scrollbar">
            <div className="max-w-2xl mx-auto w-full space-y-8">

                {/* Header */}
                <header className="flex justify-between items-center border-b border-[var(--os-border)] pb-4">
                    <div>
                        <h2 className="text-xl font-semibold">{ADMIN_HEADERS.RESUME.title}</h2>
                        <p className="text-sm opacity-60">{ADMIN_HEADERS.RESUME.subtitle}</p>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-[var(--os-accent)] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? (
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            >
                                <Save size={18} />
                            </motion.div>
                        ) : (
                            <Save size={18} />
                        )}
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                </header>

                {/* File Upload Section */}
                {/* ✅ FIX: JSX structure corrected - all divs properly closed */}
                <section className="space-y-4">
                    <h3 className="text-sm font-medium uppercase tracking-wider opacity-50">Resume Document</h3>

                    <div className="border-2 border-dashed border-[var(--os-border)] rounded-xl p-8 flex flex-col items-center justify-center space-y-4 bg-[var(--os-hover)]/20">
                        {resumeData.resumeUrl ? (
                            <div className="flex items-center gap-4 p-4 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-lg w-full max-w-md">
                                <FileText className="text-[var(--os-accent)]" size={32} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                        {resumeData.resumeUrl.split("/").pop() || "resume.pdf"}
                                    </p>
                                    <p className="text-xs opacity-50">Last updated: {resumeData.lastUpdated}</p>
                                </div>
                                <button
                                    onClick={() => setResumeData({ ...resumeData, resumeUrl: "" })}
                                    className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="text-center space-y-2">
                                <Upload className="mx-auto opacity-20" size={48} />
                                <p className="text-sm opacity-60">No resume URL specified</p>
                            </div>
                        )}

                        <div className="space-y-2 w-full max-w-md mt-4">
                            <label className={`text-xs font-medium transition-colors ${errorFields.has("resumeUrl") ? "text-red-400 opacity-100" : "opacity-70"}`}>
                                Resume URL {errorFields.has("resumeUrl") && <span className="text-red-500">*</span>}
                            </label>
                            <input
                                type="text"
                                value={resumeData.resumeUrl || ""}
                                onChange={(e) => {
                                    setResumeData({ ...resumeData, resumeUrl: e.target.value });
                                    if (errorFields.has("resumeUrl")) {
                                        setErrorFields(prev => {
                                            const next = new Set(prev);
                                            next.delete("resumeUrl");
                                            return next;
                                        });
                                    }
                                }}
                                placeholder="https://link-to-resume.pdf"
                                className={`w-full bg-[var(--os-bg)] border rounded-lg px-4 py-2.5 text-sm outline-none transition focus:border-[var(--os-accent)] ${errorFields.has("resumeUrl") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="px-6 py-2 bg-[var(--os-hover)] border border-[var(--os-border)] rounded-full text-sm font-medium hover:bg-[var(--os-hover)]/80 transition cursor-pointer">
                            Upload New PDF
                        </button>
                        <p className="text-[11px] opacity-40 italic">Max file size: 5MB. PDF format only.</p>
                    </div>
                </section>

                {/* Metadata Section */}
                <section className="space-y-4">
                    <h3 className="text-sm font-medium uppercase tracking-wider opacity-50">Metadata</h3>

                    <div className="grid grid-cols-1 gap-6 p-6 bg-[var(--os-hover)]/30 rounded-xl border border-[var(--os-border)]">
                        <div className="space-y-2">
                            <label className="text-xs font-medium opacity-70">Display Date (Last Updated)</label>
                            <input
                                type="text"
                                value={resumeData.lastUpdated || ""}
                                onChange={(e) => setResumeData({ ...resumeData, lastUpdated: e.target.value })}
                                placeholder="e.g. October 2023"
                                className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--os-accent)] transition"
                            />
                        </div>
                    </div>
                </section>

                {/* Visibility Info */}
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <p className="text-xs text-blue-400 leading-relaxed">
                        <span className="font-semibold block mb-1 uppercase tracking-tight">Public Visibility</span>
                        Your resume is accessible to any visitor. Ensure it does not contain sensitive personal
                        information like your private home address or personal phone number unless you intend to share it.
                    </p>
                </div>

            </div>
        </div>
    );
}
