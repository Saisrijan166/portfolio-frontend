// src/components/apps/admin/SkillsAdminApp.tsx
"use client";

import React, { memo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Trash2,
    Edit2,
    X,
    Code2,
    Brain,
    Save,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    nullIfBlank,
    trimValue,
    validateMaxLength,
    validateRequired,
    type ValidationIssue,
} from "@/lib/adminValidation";
import { SkillDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSpotlight } from "@/hooks/useSpotlight";
import { ADMIN_EMPTY_SKILLS_STEP } from "@/data/spotlightTours";

// ─── Constants ─────────────────────────────────────────────────────────────────
const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"] as const;

const DOMAIN_SUGGESTIONS = [
    "Frontend",
    "Backend",
    "Full-Stack",
    "DevOps & Cloud",
    "Database",
    "Mobile Development",
    "AI / Machine Learning",
    "Data Science",
    "Cybersecurity",
    "Testing / QA",
    "Tools & Infrastructure",
    "Languages",
];

const emptySkill = (): SkillDto => ({
    name: "",
    domain: "",
    level: 1,
    metaSkill: false,
    metaDescription: "",
});

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Main ──────────────────────────────────────────────────────────────────────
const SkillsAdminApp = memo(function SkillsAdminApp() {
    const { refresh } = usePortfolio();
    const confirm = useConfirmationDialogStore((state) => state.confirm);
    const [skills, setSkills] = useState<SkillDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<SkillDto>(emptySkill());
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);
    const { showSpotlight, hideSpotlight } = useSpotlight();

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void fetchSkills();
    }, []);

    // ── API ────────────────────────────────────────────────────────────────────
    async function fetchSkills() {
        try {
            setLoading(true);
            setSkills(await adminPortfolioApi.getSkills());
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load skills"));
        } finally {
            setLoading(false);
        }
    }

    // Empty state spotlight
    const spotlightShownRef = useRef(false);
    useEffect(() => {
        if (!loading && fetchedRef.current && skills.length === 0 && !showForm && !spotlightShownRef.current) {
            spotlightShownRef.current = true;
            const timer = setTimeout(() => {
                showSpotlight(ADMIN_EMPTY_SKILLS_STEP);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [loading, skills.length, showForm]);

    async function handleSave() {
        const payload: SkillDto = {
            ...form,
            name: trimValue(form.name),
            domain: form.metaSkill ? "" : trimValue(form.domain),
            metaDescription: form.metaSkill ? nullIfBlank(form.metaDescription) : null,
            metaSkill: form.metaSkill,
        };
        const issues: ValidationIssue[] = [];

        validateRequired(issues, "name", payload.name, "Skill name");
        validateMaxLength(issues, "name", payload.name, ADMIN_LIMITS.shared.shortText, "Skill name");
        validateMaxLength(issues, "domain", payload.domain, ADMIN_LIMITS.shared.shortText, "Domain");
        validateMaxLength(issues, "metaDescription", payload.metaDescription, ADMIN_LIMITS.skills.metaDescription, "Meta description");

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);
            if (payload.id) {
                const updated = await adminPortfolioApi.updateSkill(payload.id, payload);
                setSkills((prev) => prev.map((s) => (s.id === payload.id ? updated : s)));
                await refresh();
                notify.success("Skill updated");
            } else {
                const created = await adminPortfolioApi.createSkill(payload);
                setSkills((prev) => [...prev, created]);
                await refresh();
                notify.success("Skill added");
            }
            closeForm();
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save skill"));
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id?: string | number) {
        if (!id) return;
        const confirmed = await confirm({
            title: "Delete skill",
            message: "This skill will be removed from your portfolio.",
            confirmText: "Delete",
            cancelText: "Cancel",
            variant: "danger",
        });
        if (!confirmed) return;
        try {
            await adminPortfolioApi.deleteSkill(id);
            setSkills((prev) => prev.filter((s) => String(s.id) !== String(id)));
            await refresh();
            notify.success("Skill deleted");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to delete skill"));
        }
    }

    // ── Form helpers ───────────────────────────────────────────────────────────
    function openCreate() {
        hideSpotlight();
        setForm(emptySkill());
        setErrorFields(new Set());
        setShowForm(true);
    }

    function openEdit(skill: SkillDto) {
        setForm(skill);
        setErrorFields(new Set());
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setForm(emptySkill());
        setErrorFields(new Set());
    }

    function clearNameError() {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete("name");
            return next;
        });
    }

    // ── Derived — grouped for list view ───────────────────────────────────────
    const technical = skills.filter((s) => !s.metaSkill);
    const meta = skills.filter((s) => s.metaSkill);

    // group technical by domain
    const grouped = technical.reduce<Record<string, SkillDto[]>>((acc, skill) => {
        const key = skill.domain?.trim() || "Other";
        if (!acc[key]) acc[key] = [];
        acc[key].push(skill);
        return acc;
    }, {});

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<SkillsAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* ── Header ──────────────────────────────────────────────── */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.SKILLS.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.SKILLS.subtitle}
                            </p>
                        </header>

                        {!showForm && (
                            <motion.button
                                data-tooltip="ADMIN_SKILLS_ADD"
                                data-spotlight-id="admin-add-skill-btn"
                                whileTap={{ scale: 0.95 }}
                                onClick={openCreate}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
                            >
                                <Plus size={16} /> Add Skill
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
                                        <Code2 size={18} className="text-orange-400" />
                                        <h2 className="text-base font-semibold opacity-80">
                                            {form.id ? "Edit Skill" : "New Skill"}
                                        </h2>
                                    </div>
                                    <button
                                        data-tooltip="ADMIN_SKILLS_CLOSE_FORM"
                                        onClick={closeForm}
                                        className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] opacity-50 hover:opacity-100 transition cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    {/* ── Left: Technical fields ───────────────── */}
                                    <div className="space-y-5">

                                        {/* Skill Name */}
                                        <Field label="Skill Name" required error={errorFields.has("name")}>
                                            <input
                                                data-tooltip="ADMIN_SKILLS_NAME"
                                                value={form.name}
                                                onChange={(e) => {
                                                    setForm((f) => ({ ...f, name: e.target.value }));
                                                    clearNameError();
                                                }}
                                                maxLength={ADMIN_LIMITS.shared.shortText}
                                                className={`${inputCls} capitalize ${errorFields.has("name") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                placeholder="React, Java, Docker..."
                                            />
                                            <AdminCharacterCount value={form.name} max={ADMIN_LIMITS.shared.shortText} />
                                        </Field>

                                        {/* Domain — pill suggestions + free input */}
                                        {!form.metaSkill && (
                                            <Field
                                                label="Domain / Group"
                                                hint="Which group the skill should be categorized under."
                                            >
                                                <div className="space-y-2">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {DOMAIN_SUGGESTIONS.map((d) => (
                                                            <button
                                                                key={d}
                                                                type="button"
                                                                data-tooltip="ADMIN_SKILLS_DOMAIN"
                                                                onClick={() =>
                                                                    setForm((f) => ({
                                                                        ...f,
                                                                        domain: f.domain === d ? "" : d,
                                                                    }))
                                                                }
                                                                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer
                                                                ${form.domain === d
                                                                        ? "bg-orange-500/20 border-orange-500/40 text-orange-400"
                                                                        : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"
                                                                    }`}
                                                            >
                                                                {d}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <input
                                                        data-tooltip="ADMIN_SKILLS_DOMAIN_CUSTOM"
                                                        value={form.domain}
                                                        onChange={(e) =>
                                                            setForm((f) => ({ ...f, domain: e.target.value }))
                                                        }
                                                        maxLength={ADMIN_LIMITS.shared.shortText}
                                                        className={`${inputCls} capitalize`}
                                                        placeholder="Or type custom domain..."
                                                    />
                                                    <AdminCharacterCount value={form.domain} max={ADMIN_LIMITS.shared.shortText} />
                                                </div>
                                            </Field>
                                        )}

                                        {/* Mastery Level */}
                                        <Field label="Mastery Level">
                                            <div className="flex gap-2">
                                                {LEVELS.map((l, i) => (
                                                    <button
                                                        key={l}
                                                        type="button"
                                                        data-tooltip="ADMIN_SKILLS_LEVEL"
                                                        onClick={() =>
                                                            setForm((f) => ({
                                                                ...f,
                                                                // clicking same level deselects it
                                                                level: f.level === i + 1 ? 0 : i + 1,
                                                            }))
                                                        }
                                                        className={`flex-1 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer
                                                        ${form.level === i + 1
                                                                ? "bg-orange-500 border-orange-500 text-white"
                                                                : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"
                                                            }`}
                                                    >
                                                        {l}
                                                    </button>
                                                ))}
                                            </div>
                                        </Field>

                                        {/* Meta Skill Toggle */}
                                        <Field label="Skill Classification" hint="Is this a technical skill or cognitive meta skill?">
                                            <div className="flex gap-2 pb-4">
                                                <button
                                                    type="button"
                                                    data-tooltip="ADMIN_SKILLS_META_DIV"
                                                    onClick={() => setForm(f => ({ ...f, metaSkill: false, metaDescription: "" }))}
                                                    className={`flex-1 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${!form.metaSkill ? "bg-orange-500 border-orange-500 text-white" : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"}`}
                                                >
                                                    Technical Skill
                                                </button>
                                                <button
                                                    type="button"
                                                    data-tooltip="ADMIN_SKILLS_META_DIV"
                                                    onClick={() => setForm(f => ({ ...f, metaSkill: true, domain: "" }))}
                                                    className={`flex-1 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${form.metaSkill ? "bg-orange-500 border-orange-500 text-white" : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"}`}
                                                >
                                                    Meta Skill
                                                </button>
                                            </div>
                                        </Field>
                                    </div>

                                    {/* ── Right: Meta skill ────────────────────── */}
                                    <div>
                                        <div
                                            data-tooltip={!form.metaSkill ? "ADMIN_SKILLS_META_DIV" : undefined}
                                            className={`h-full p-4 rounded-xl border space-y-3 transition-colors
                                            ${form.metaSkill
                                                    ? "bg-orange-500/10 border-orange-500/40"
                                                    : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-70"
                                                }`}
                                        >
                                            <div className="flex items-center gap-2 text-orange-400">
                                                <Brain size={16} />
                                                <span className="text-xs font-bold uppercase tracking-widest">
                                                    Cognitive / Meta Skill
                                                </span>
                                            </div>

                                            <p className="text-[12px] opacity-50 leading-relaxed px-1">
                                                Non-technical skill like "Problem Solving" or "Leadership"?<br />
                                                Fill this field, it will be auto-categorised as a Meta Skill
                                                and shown in the dedicated section on the viewer.
                                            </p>
                                            <textarea
                                                data-tooltip={form.metaSkill ? "ADMIN_SKILLS_META_DESC" : undefined}
                                                disabled={!form.metaSkill}
                                                rows={4}
                                                value={form.metaDescription || ""}
                                                onChange={(e) =>
                                                    setForm((f) => ({ ...f, metaDescription: e.target.value }))
                                                }
                                                maxLength={ADMIN_LIMITS.skills.metaDescription}
                                                className={`w-full bg-[var(--os-bg)]/40 border border-orange-500/20 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-orange-500/50 resize-none no-scrollbar transition-colors ${!form.metaSkill ? "cursor-not-allowed opacity-85" : ""}`}
                                                placeholder={form.metaSkill ? "Describe your meta proficiency in detail..." : "Select the Meta Skill tag to unlock"}
                                            />
                                            <AdminCharacterCount value={form.metaDescription} max={ADMIN_LIMITS.skills.metaDescription} />
                                            {form.metaSkill && (
                                                <p className="text-[10px] text-orange-400/70 flex items-center gap-1">
                                                    <Brain size={10} /> Will be saved as Meta Skill
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Save / Cancel */}
                                <div className="flex flex-wrap gap-3">
                                    <motion.button
                                        data-tooltip="ADMIN_SKILLS_SAVE"
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50"
                                    >
                                        <Save size={16} />
                                        {saving ? "Saving..." : "Save Skill"}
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
                                {skills.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40 italic text-sm">
                                        No skills defined yet.
                                    </div>
                                ) : (
                                    <>
                                        {/* Technical skills — grouped by domain */}
                                        {Object.entries(grouped).map(([domain, domainSkills]) => (
                                            <div key={domain} className="space-y-3">
                                                <SectionLabel
                                                    icon={<Code2 size={13} />}
                                                    label={domain}
                                                    count={domainSkills.length}
                                                    color="accent"
                                                />
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                    {domainSkills.map((skill) => (
                                                        <SkillCard
                                                            key={skill.id}
                                                            skill={skill}
                                                            onEdit={() => openEdit(skill)}
                                                            onDelete={() => handleDelete(skill.id)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}

                                        {/* Meta skills */}
                                        {meta.length > 0 && (
                                            <div className="space-y-3">
                                                <SectionLabel
                                                    icon={<Brain size={13} />}
                                                    label="Meta Skills"
                                                    count={meta.length}
                                                    color="indigo"
                                                />
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                    {meta.map((skill) => (
                                                        <SkillCard
                                                            key={skill.id}
                                                            skill={skill}
                                                            onEdit={() => openEdit(skill)}
                                                            onDelete={() => handleDelete(skill.id)}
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

export default SkillsAdminApp;

// ─── Section Label ─────────────────────────────────────────────────────────────
function SectionLabel({
    icon, label, count,
}: {
    icon: React.ReactNode; label: string; count: number; color?: string;
}) {
    return (
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] pl-0.5 text-[var(--os-text)] opacity-70">
            {icon}
            {label}
            <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-[var(--os-hover)] opacity-70 tracking-normal normal-case font-normal">
                {count}
            </span>
        </div>
    );
}

// ─── Skill Card ────────────────────────────────────────────────────────────────
function SkillCard({
    skill, onEdit, onDelete,
}: {
    skill: SkillDto; onEdit: () => void; onDelete: () => void;
}) {
    return (
        <motion.div
            layout
            className="p-4 rounded-xl bg-[var(--os-hover)]/10 border border-[var(--os-border)] hover:bg-[var(--os-hover)]/20 transition-colors group flex items-center gap-3"
        >
            {/* Icon */}
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0
                ${skill.metaSkill
                    ? "bg-orange-500/15 text-orange-400"
                    : "bg-orange-500/15 text-orange-400"
                }`}
            >
                {skill.metaSkill ? <Brain size={18} /> : <Code2 size={18} />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0 space-y-0.5">
                <p className="font-mono text-xs font-bold truncate">{skill.name}</p>
                {skill.level > 0 && (
                    <p className="text-[10px] opacity-40 uppercase tracking-widest">
                        {LEVELS[skill.level - 1]}
                    </p>
                )}
                {skill.metaSkill && skill.metaDescription && (
                    <p className="text-[11px] opacity-50 line-clamp-1 leading-relaxed">
                        {skill.metaDescription}
                    </p>
                )}
            </div>

            {/* Actions */}
            <div className="flex gap-1 shrink-0 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    data-tooltip="ADMIN_SKILLS_EDIT"
                    onClick={onEdit}
                    className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] text-orange-400 cursor-pointer"
                >
                    <Edit2 size={14} />
                </button>
                <button
                    data-tooltip="ADMIN_SKILLS_DELETE"
                    onClick={onDelete}
                    className="p-1.5 rounded-lg hover:bg-red-500/15 text-red-400 cursor-pointer"
                >
                    <Trash2 size={14} />
                </button>
            </div>
        </motion.div>
    );
}

// ─── Field Wrapper ─────────────────────────────────────────────────────────────
function Field({
    label, hint, required, error, children,
}: {
    label: string; hint?: string; required?: boolean; error?: boolean; children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className={`text-sm font-medium uppercase tracking-wider flex items-center gap-1.5 transition-colors
                ${error ? "text-red-400 opacity-100" : "opacity-70"}`}
            >
                {label}
                {required && (
                    <span className={`opacity-100 ${error ? "text-red-500" : "text-red-600"}`}>*</span>
                )}
            </label>
            {children}
            {hint && <p className="text-[12px] opacity-40 -mt-4 mb-8">{hint}</p>}
        </div>
    );
}

// ─── Skills Skeleton ───────────────────────────────────────────────────────────
function SkillsAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <header className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-72" />
                    </header>
                    <Skeleton className="h-[44px] w-32 rounded-xl" />
                </div>

                <div className="space-y-10">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 mb-2">
                            <Skeleton className="h-4 w-4" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={`sk-${i}`} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/5 flex items-center gap-3">
                                    <Skeleton className="w-9 h-9 rounded-lg" />
                                    <div className="space-y-1.5 flex-1 w-full">
                                        <Skeleton className="h-4 w-1/2" />
                                        <Skeleton className="h-2 w-1/3" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
