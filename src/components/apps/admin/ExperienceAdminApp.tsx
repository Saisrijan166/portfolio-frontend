// src/components/apps/admin/ExperienceAdminApp.tsx
"use client";

import React, { memo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Trash2,
    Edit2,
    X,
    Briefcase,
    GraduationCap,
    Check,
    Save,
    ChevronDown,
    ChevronUp,
    MapPin,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    nullIfBlank,
    sanitizeStringArray,
    trimValue,
    validateListCount,
    validateMaxLength,
    validateRequired,
    validateYearRange,
    type ValidationIssue,
} from "@/lib/adminValidation";
import {
    compareExperiencePeriods,
    emptyParsedDuration,
    formatExperienceDuration,
    MONTH_OPTIONS,
    parseExperienceDuration,
    calculateTotalDuration,
} from "@/lib/experienceDuration";
import { ExperienceDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSpotlight } from "@/hooks/useSpotlight";
import { ADMIN_EMPTY_EXPERIENCE_STEP } from "@/data/spotlightTours";

// ─── Extended types ────────────────────────────────────────────────────────────
// Academic entries carry extra fields the professional form doesn't need.
// These are merged into the payload on save so the backend can split them.
type AcademicEntry = ExperienceDto & {
    level?: string | null;
    institute?: string | null;
    location?: string | null;
    degree?: string | null;
    scoreLabel?: string | null;
    scoreValue?: string | null;
};

type FormState = AcademicEntry;

// ─── Preset options ────────────────────────────────────────────────────────────
const LEVEL_OPTIONS = [
    "High School",
    "Associate Degree",
    "Bachelor's Degree",
    "Master's Degree",
    "Doctorate (PhD)",
    "Diploma",
    "Certification",
    "Bootcamp",
    "Postdoctoral",
    "Other",
];

const SCORE_LABEL_OPTIONS = ["GPA", "CGPA", "Percentage", "Score", "Grade"];

// ─── Empty templates ───────────────────────────────────────────────────────────
const emptyProfessional = (): FormState => ({
    company: "",
    roleTitle: "",
    duration: "",
    startMonth: null,
    startYear: null,
    endMonth: null,
    endYear: null,
    current: false,
    responsibilities: [],
    achievements: [],
    skills: [],
    academic: false,
});

const emptyAcademic = (): FormState => ({
    company: "",
    roleTitle: "",
    duration: "",
    startMonth: null,
    startYear: null,
    endMonth: null,
    endYear: null,
    current: false,
    responsibilities: [],
    achievements: [],
    skills: [],
    academic: true,
    // academic-specific
    level: "",
    institute: "",
    location: "",
    degree: "",
    scoreLabel: "",
    scoreValue: "",
});

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

type Tab = "professional" | "academic";

// ─── Main ──────────────────────────────────────────────────────────────────────
const ExperienceAdminApp = memo(function ExperienceAdminApp() {
    const { refresh } = usePortfolio();
    const confirm = useConfirmationDialogStore((state) => state.confirm);
    const [activeTab, setActiveTab] = useState<Tab>("professional");
    const [entries, setEntries] = useState<FormState[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<FormState>(emptyProfessional());
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // whether user is typing a custom level value
    const [levelIsCustom, setLevelIsCustom] = useState(false);

    // Professional-only list inputs
    const [skillInput, setSkillInput] = useState("");
    const [responsibilityInput, setResponsibilityInput] = useState("");
    const [achievementInput, setAchievementInput] = useState("");
    const fetchedRef = useRef(false);
    const { showSpotlight, hideSpotlight } = useSpotlight();

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void (async () => {
            try {
                setLoading(true);
                setEntries((await adminPortfolioApi.getExperience()).map(hydrateEntry));
            } catch (err: unknown) {
                notify.error(getApiErrorMessage(err, "Failed to load experience records"));
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Empty state spotlight
    const spotlightShownRef = useRef(false);
    useEffect(() => {
        if (!loading && fetchedRef.current && entries.length === 0 && !showForm && !spotlightShownRef.current) {
            spotlightShownRef.current = true;
            const timer = setTimeout(() => {
                showSpotlight(ADMIN_EMPTY_EXPERIENCE_STEP);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [loading, entries.length, showForm]);

    async function handleSave() {
        const duration = formatExperienceDuration({
            startMonth: form.startMonth ?? null,
            startYear: form.startYear ?? null,
            endMonth: form.current ? null : form.endMonth ?? null,
            endYear: form.current ? null : form.endYear ?? null,
            current: form.current,
        });
        const payload: FormState = {
            ...form,
            company: trimValue(form.company),
            roleTitle: trimValue(form.roleTitle),
            duration,
            responsibilities: sanitizeStringArray(form.responsibilities),
            achievements: sanitizeStringArray(form.achievements),
            skills: sanitizeStringArray(form.skills),
            level: nullIfBlank(form.level) || "",
            institute: nullIfBlank(form.institute) || "",
            location: nullIfBlank(form.location) || "",
            degree: nullIfBlank(form.degree) || "",
            scoreLabel: nullIfBlank(form.scoreLabel) || "",
            scoreValue: nullIfBlank(form.scoreValue) || "",
        };
        const issues: ValidationIssue[] = [];

        if (form.academic) {
            validateRequired(issues, "level", payload.level, "Academic level");
            validateRequired(issues, "institute", payload.institute, "Institution name");
            validateRequired(issues, "degree", payload.degree, "Degree / program");
        } else {
            validateRequired(issues, "company", payload.company, "Company name");
            validateRequired(issues, "roleTitle", payload.roleTitle, "Role title");
        }

        if (!payload.startMonth) {
            issues.push({ field: "startMonth", message: "Start month is required." });
        }
        if (!payload.startYear) {
            issues.push({ field: "startYear", message: "Start year is required." });
        }
        if (!payload.current && !payload.endMonth) {
            issues.push({ field: "endMonth", message: "End month is required." });
        }
        if (!payload.current && !payload.endYear) {
            issues.push({ field: "endYear", message: "End year is required." });
        }
        validateMaxLength(issues, "company", payload.company, ADMIN_LIMITS.shared.shortText, "Company name");
        validateMaxLength(issues, "roleTitle", payload.roleTitle, ADMIN_LIMITS.shared.shortText, "Role title");
        validateMaxLength(issues, "duration", payload.duration, 25, "Duration");
        validateMaxLength(issues, "level", payload.level, ADMIN_LIMITS.about.shortTags, "Academic level");
        validateMaxLength(issues, "institute", payload.institute, ADMIN_LIMITS.shared.shortText, "Institution name");
        validateMaxLength(issues, "location", payload.location, ADMIN_LIMITS.shared.shortText, "Location");
        validateMaxLength(issues, "degree", payload.degree, ADMIN_LIMITS.shared.shortText, "Degree / program");
        validateMaxLength(issues, "scoreLabel", payload.scoreLabel, ADMIN_LIMITS.about.shortTags, "Score label");
        validateMaxLength(issues, "scoreValue", payload.scoreValue, ADMIN_LIMITS.about.shortTags, "Score value");
        validateListCount(issues, "responsibilities", payload.responsibilities, ADMIN_LIMITS.experience.maxResponsibilities, "Responsibilities");
        validateListCount(issues, "achievements", payload.achievements || [], ADMIN_LIMITS.experience.maxAchievements, "Achievements");
        validateListCount(issues, "skills", payload.skills, ADMIN_LIMITS.experience.maxSkills, "Skills");
        validateYearRange(issues, payload.startYear, payload.endYear, payload.current);
        if (
            payload.startMonth &&
            payload.startYear &&
            !payload.current &&
            payload.endMonth &&
            payload.endYear &&
            compareExperiencePeriods(payload.startYear, payload.startMonth, payload.endYear, payload.endMonth) > 0
        ) {
            issues.push({ field: "startMonth", message: "Start duration must be before or equal to end duration." });
        }

        payload.responsibilities.forEach((item, index) =>
            validateMaxLength(issues, `responsibilities.${index}`, item, ADMIN_LIMITS.shared.listItem, `Responsibility ${index + 1}`)
        );
        (payload.achievements || []).forEach((item, index) =>
            validateMaxLength(issues, `achievements.${index}`, item, ADMIN_LIMITS.shared.listItem, `Achievement ${index + 1}`)
        );
        payload.skills.forEach((item, index) =>
            validateMaxLength(issues, `skills.${index}`, item, ADMIN_LIMITS.about.shortTags, `Skill ${index + 1}`)
        );

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);
            if (payload.id) {
                const updated = await adminPortfolioApi.updateExperience(payload.id, payload);
                setEntries((prev) =>
                    prev.map((e) => (e.id === payload.id ? hydrateEntry(updated) : e))
                );
                await refresh();
                notify.success(form.academic ? "Education updated" : "Experience updated");
            } else {
                const created = await adminPortfolioApi.createExperience(payload);
                setEntries((prev) => [...prev, hydrateEntry(created)]);
                await refresh();
                notify.success(form.academic ? "Education added" : "Experience added");
            }
            closeForm();
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save entry"));
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id?: string | number) {
        if (!id) return;
        const confirmed = await confirm({
            title: "Delete entry",
            message: "This entry will be removed from your portfolio.",
            confirmText: "Delete",
            cancelText: "Cancel",
            variant: "danger",
        });
        if (!confirmed) return;
        try {
            await adminPortfolioApi.deleteExperience(id);
            setEntries((prev) => prev.filter((e) => String(e.id) !== String(id)));
            await refresh();
            notify.success("Entry deleted");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to delete entry"));
        }
    }

    // ── Form helpers ───────────────────────────────────────────────────────────
    function openCreate() {
        hideSpotlight();
        const blank = activeTab === "academic" ? emptyAcademic() : emptyProfessional();
        setForm(blank);
        setLevelIsCustom(false);
        resetInputs();
        setErrorFields(new Set());
        setShowForm(true);
    }

    function openEdit(entry: FormState) {
        setForm(hydrateEntry(entry));
        // if entry's level is not in presets, show custom input
        setLevelIsCustom(
            entry.academic
                ? !!entry.level && !LEVEL_OPTIONS.includes(entry.level)
                : false
        );
        resetInputs();
        setErrorFields(new Set());
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setForm(activeTab === "academic" ? emptyAcademic() : emptyProfessional());
        setLevelIsCustom(false);
        resetInputs();
        setErrorFields(new Set());
    }

    function resetInputs() {
        setSkillInput("");
        setResponsibilityInput("");
        setAchievementInput("");
    }

    function clearError(field: string) {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete(field);
            return next;
        });
    }

    function setAcadField(key: keyof FormState, value: string) {
        setForm((f) => ({ ...f, [key]: value }));
        clearError(key as string);
    }

    function hydrateEntry(entry: FormState): FormState {
        const parsed = entry.duration ? parseExperienceDuration(entry.duration) : emptyParsedDuration();
        const current = Boolean(entry.current ?? parsed.current);
        const next: FormState = {
            ...entry,
            startMonth: entry.startMonth ?? parsed.startMonth,
            startYear: entry.startYear ?? parsed.startYear,
            endMonth: current ? null : entry.endMonth ?? parsed.endMonth,
            endYear: current ? null : entry.endYear ?? parsed.endYear,
            current,
            responsibilities: entry.responsibilities || [],
            achievements: entry.achievements || [],
            skills: entry.skills || [],
        };

        return {
            ...next,
            duration: formatExperienceDuration({
                startMonth: next.startMonth ?? null,
                startYear: next.startYear ?? null,
                endMonth: next.current ? null : next.endMonth ?? null,
                endYear: next.current ? null : next.endYear ?? null,
                current: next.current,
            }) || trimValue(entry.duration),
        };
    }

    function setPeriodField(
        key: "startMonth" | "startYear" | "endMonth" | "endYear",
        value: number | null
    ) {
        setForm((currentForm) => {
            const next = { ...currentForm, [key]: value };
            next.duration = formatExperienceDuration({
                startMonth: next.startMonth ?? null,
                startYear: next.startYear ?? null,
                endMonth: next.current ? null : next.endMonth ?? null,
                endYear: next.current ? null : next.endYear ?? null,
                current: next.current,
            });
            return next;
        });
        clearError(key);
        if (key === "startMonth" || key === "startYear") {
            clearError("duration");
        }
    }

    function toggleCurrent() {
        setForm((currentForm) => {
            const nextCurrent = !currentForm.current;
            const next = {
                ...currentForm,
                current: nextCurrent,
                endMonth: nextCurrent ? null : currentForm.endMonth ?? currentForm.startMonth,
                endYear: nextCurrent ? null : currentForm.endYear ?? currentForm.startYear,
            };
            next.duration = formatExperienceDuration({
                startMonth: next.startMonth ?? null,
                startYear: next.startYear ?? null,
                endMonth: next.current ? null : next.endMonth ?? null,
                endYear: next.current ? null : next.endYear ?? null,
                current: next.current,
            });
            return next;
        });
        clearError("endMonth");
        clearError("endYear");
    }

    // ── Level select handler ───────────────────────────────────────────────────
    function handleLevelSelect(value: string) {
        if (value === "__custom__") {
            setLevelIsCustom(true);
            setForm((f) => ({ ...f, level: "" }));
        } else {
            setLevelIsCustom(false);
            setForm((f) => ({ ...f, level: value }));
        }
        clearError("level");
    }

    // ── Professional list helpers ──────────────────────────────────────────────
    function addSkill() {
        const t = skillInput.trim();
        if (!t) return;
        if (t.length > ADMIN_LIMITS.about.shortTags) {
            notify.warning(`Skill exceeds ${ADMIN_LIMITS.about.shortTags} characters.`);
            return;
        }
        if (form.skills.length >= ADMIN_LIMITS.experience.maxSkills) {
            notify.warning(`Skills cannot contain more than ${ADMIN_LIMITS.experience.maxSkills} items.`);
            return;
        }
        // Case-insensitive duplicate check
        const isDuplicate = form.skills.some(
            (existing) => existing.toLowerCase() === t.toLowerCase()
        );
        if (!isDuplicate) {
            setForm((f) => ({ ...f, skills: [...f.skills, t] }));
            setSkillInput("");
        } else {
            notify.warning(`"${t}" is already in the skills list.`);
        }
    }
    function removeSkill(tag: string) {
        setForm((f) => ({ ...f, skills: f.skills.filter((s) => s !== tag) }));
    }

    function addResponsibility() {
        const t = responsibilityInput.trim();
        if (!t) return;
        if (t.length > ADMIN_LIMITS.shared.listItem) {
            notify.warning(`Responsibility exceeds ${ADMIN_LIMITS.shared.listItem} characters.`);
            return;
        }
        if (form.responsibilities.length >= ADMIN_LIMITS.experience.maxResponsibilities) {
            notify.warning(`Responsibilities cannot contain more than ${ADMIN_LIMITS.experience.maxResponsibilities} items.`);
            return;
        }
        const isDuplicate = form.responsibilities.some(
            (existing) => existing.toLowerCase() === t.toLowerCase()
        );
        if (!isDuplicate) {
            setForm((f) => ({ ...f, responsibilities: [...f.responsibilities, t] }));
            setResponsibilityInput("");
        } else {
            notify.warning(`This responsibility is already added.`);
        }
    }
    function removeResponsibility(i: number) {
        setForm((f) => ({
            ...f,
            responsibilities: f.responsibilities.filter((_, idx) => idx !== i),
        }));
    }

    function addAchievement() {
        const t = achievementInput.trim();
        if (!t) return;
        if (t.length > ADMIN_LIMITS.shared.listItem) {
            notify.warning(`Achievement exceeds ${ADMIN_LIMITS.shared.listItem} characters.`);
            return;
        }
        if ((form.achievements || []).length >= ADMIN_LIMITS.experience.maxAchievements) {
            notify.warning(`Achievements cannot contain more than ${ADMIN_LIMITS.experience.maxAchievements} items.`);
            return;
        }
        const currentAchievements = form.achievements || [];
        const isDuplicate = currentAchievements.some(
            (existing) => existing.toLowerCase() === t.toLowerCase()
        );
        if (!isDuplicate) {
            setForm((f) => ({ ...f, achievements: [...currentAchievements, t] }));
            setAchievementInput("");
        } else {
            notify.warning(`This achievement is already added.`);
        }
    }
    function removeAchievement(i: number) {
        setForm((f) => ({
            ...f,
            achievements: (f.achievements || []).filter((_, idx) => idx !== i),
        }));
    }

    // ── Derived ────────────────────────────────────────────────────────────────
    const professional = entries.filter((e) => !e.academic);
    const academic = entries.filter((e) => e.academic);
    const visibleEntries = activeTab === "professional" ? professional : academic;

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<ExperienceAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
                <div className="max-w-4xl mx-auto space-y-8">

                    {/* ── Header ──────────────────────────────────────────────── */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.EXPERIENCE.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.EXPERIENCE.subtitle}
                            </p>
                        </header>

                        {!showForm && (
                            <motion.button
                                data-tooltip="ADMIN_EXP_ADD"
                                data-spotlight-id="admin-add-experience-btn"
                                whileTap={{ scale: 0.95 }}
                                onClick={openCreate}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
                            >
                                <Plus size={16} />
                                {activeTab === "professional" ? "Add Experience" : "Add Education"}
                            </motion.button>
                        )}
                    </div>

                    {/* ── Tabs ────────────────────────────────────────────────── */}
                    {!showForm && (
                        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] w-fit">
                            <TabBtn
                                data-tooltip="ADMIN_EXP_TAB_PROFESSIONAL"
                                active={activeTab === "professional"}
                                onClick={() => setActiveTab("professional")}
                                icon={<Briefcase size={14} />}
                                label="Professional"
                                count={professional.length}
                            />
                            <TabBtn
                                data-tooltip="ADMIN_EXP_TAB_ACADEMIC"
                                active={activeTab === "academic"}
                                onClick={() => setActiveTab("academic")}
                                icon={<GraduationCap size={14} />}
                                label="Academic"
                                count={academic.length}
                            />
                        </div>
                    )}

                    {/* ── Form / List ──────────────────────────────────────────── */}
                    <AnimatePresence mode="wait">

                        {showForm ? (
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
                                        {form.academic
                                            ? <GraduationCap size={18} className="text-orange-400" />
                                            : <Briefcase size={18} className="text-orange-400" />
                                        }
                                        <h2 className="text-base font-semibold opacity-80">
                                            {form.id ? "Edit" : "New"}{" "}
                                            {form.academic ? "Academic Entry" : "Experience Entry"}
                                        </h2>
                                    </div>
                                    <button
                                        data-tooltip="ADMIN_EXP_CLOSE_FORM"
                                        onClick={closeForm}
                                        className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] opacity-50 hover:opacity-100 transition cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* ══════════ PROFESSIONAL FORM ══════════ */}
                                {!form.academic && (
                                    <>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <Field label="Company Name" required error={errorFields.has("company")}>
                                                <input
                                                    data-tooltip="ADMIN_EXP_COMPANY"
                                                    value={form.company}
                                                    onChange={(e) => {
                                                        setForm((f) => ({ ...f, company: e.target.value }));
                                                        clearError("company");
                                                    }}
                                                    maxLength={ADMIN_LIMITS.shared.shortText}
                                                    className={`${inputCls} capitalize ${errorFields.has("company") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                    placeholder="Google, Startup..."
                                                />
                                                <AdminCharacterCount value={form.company} max={ADMIN_LIMITS.shared.shortText} />
                                            </Field>

                                            <Field label="Role Title" required error={errorFields.has("roleTitle")}>
                                                <input
                                                    data-tooltip="ADMIN_EXP_ROLE"
                                                    value={form.roleTitle}
                                                    onChange={(e) => {
                                                        setForm((f) => ({ ...f, roleTitle: e.target.value }));
                                                        clearError("roleTitle");
                                                    }}
                                                    maxLength={ADMIN_LIMITS.shared.shortText}
                                                    className={`${inputCls} capitalize ${errorFields.has("roleTitle") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                    placeholder="Senior Engineer, Intern..."
                                                />
                                                <AdminCharacterCount value={form.roleTitle} max={ADMIN_LIMITS.shared.shortText} />
                                            </Field>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <Field
                                                label="Duration"
                                                required
                                                error={
                                                    errorFields.has("startMonth") ||
                                                    errorFields.has("startYear") ||
                                                    errorFields.has("endMonth") ||
                                                    errorFields.has("endYear")
                                                }
                                            >
                                                <DurationEditor
                                                    form={form}
                                                    setPeriodField={setPeriodField}
                                                    errorFields={errorFields}
                                                />
                                                <AdminCharacterCount value={form.duration} max={25} />
                                            </Field>

                                            <div className="flex items-end pb-5">
                                                <div
                                                    data-tooltip="ADMIN_EXP_CURRENT"
                                                    className={`flex items-center gap-3 p-3 w-[50%] rounded-xl border cursor-pointer select-none transition-colors
                                                    ${form.current ? "bg-orange-500/10 border-orange-500/40" : "bg-[var(--os-bg)]/30 border-[var(--os-border)]"}`}
                                                    onClick={toggleCurrent}
                                                >
                                                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors
                                                    ${form.current ? "bg-orange-500 border-orange-500" : "border-[var(--os-border)]"}`}>
                                                        {form.current && <Check size={12} className="text-white" />}
                                                    </div>
                                                    <span className="text-sm">Current Position</span>
                                                </div>
                                            </div>
                                        </div>

                                        <Field label="Responsibilities" hint="Press Enter or click Add after each item.">
                                            <div className="space-y-2">
                                                {form.responsibilities.length > 0 && (
                                                    <div className="space-y-1.5">
                                                        {form.responsibilities.map((item, i) => (
                                                            <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--os-bg)]/30 border border-[var(--os-border)]/50 group">
                                                                <span className="text-xs mt-1 opacity-35 shrink-0">{i + 1}.</span>
                                                                <span className="flex-1 text-sm opacity-80 leading-relaxed">{item}</span>
                                                                <button
                                                                    data-tooltip="ADMIN_COMMON_REMOVE"
                                                                    onClick={() => removeResponsibility(i)}
                                                                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition shrink-0 mt-0.5 cursor-pointer"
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
                                                            data-tooltip="ADMIN_EXP_RESPONSIBILITY"
                                                            value={responsibilityInput}
                                                            onChange={(e) => setResponsibilityInput(e.target.value)}
                                                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addResponsibility())}
                                                            maxLength={ADMIN_LIMITS.shared.listItem}
                                                            className={inputCls}
                                                            placeholder="e.g. Built REST APIs using Spring Boot"
                                                        />
                                                        <AdminCharacterCount value={responsibilityInput} max={ADMIN_LIMITS.shared.listItem} className="mt-1" />
                                                    </div>
                                                    <button
                                                        data-tooltip="ADMIN_COMMON_ADD"
                                                        onClick={addResponsibility}
                                                        className="shrink-0 px-4 py-2 h-[45px] border border-[var(--os-border)] rounded-xl text-sm hover:bg-orange-500/10 transition cursor-pointer"
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                        </Field>

                                        <Field label="Achievements" hint="Press Enter or click Add after each item.">
                                            <div className="space-y-2">
                                                {(form.achievements || []).length > 0 && (
                                                    <div className="space-y-1.5">
                                                        {(form.achievements || []).map((item, i) => (
                                                            <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--os-bg)]/30 border border-[var(--os-border)]/50 group">
                                                                <span className="text-xs mt-1 opacity-35 shrink-0">★</span>
                                                                <span className="flex-1 text-sm opacity-80 leading-relaxed">{item}</span>
                                                                <button
                                                                    data-tooltip="ADMIN_COMMON_REMOVE"
                                                                    onClick={() => removeAchievement(i)}
                                                                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition shrink-0 mt-0.5 cursor-pointer"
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
                                                            data-tooltip="ADMIN_EXP_ACHIEVEMENT"
                                                            value={achievementInput}
                                                            onChange={(e) => setAchievementInput(e.target.value)}
                                                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAchievement())}
                                                            maxLength={ADMIN_LIMITS.shared.listItem}
                                                            className={inputCls}
                                                            placeholder="e.g. Reduced build time by 40%"
                                                        />
                                                        <AdminCharacterCount value={achievementInput} max={ADMIN_LIMITS.shared.listItem} className="mt-1" />
                                                    </div>
                                                    <button
                                                        data-tooltip="ADMIN_COMMON_ADD"
                                                        onClick={addAchievement}
                                                        className="shrink-0 px-4 py-2 h-[45px] border border-[var(--os-border)] rounded-xl text-sm hover:bg-orange-500/10 transition cursor-pointer"
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                        </Field>

                                        <Field label="Skills / Tech Used" hint="Press Enter or click Add after each item.">
                                            <div className="space-y-2">
                                                {form.skills.length > 0 && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {form.skills.map((tag) => (
                                                            <span key={tag} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/25 text-base text-[var(--os-text)] opacity-80">
                                                                {tag}
                                                                <button
                                                                    data-tooltip="ADMIN_COMMON_REMOVE"
                                                                    onClick={() => removeSkill(tag)}
                                                                    className="text-red-500 transition cursor-pointer opacity-90"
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
                                                            data-tooltip="ADMIN_EXP_SKILL"
                                                            value={skillInput}
                                                            onChange={(e) => setSkillInput(e.target.value)}
                                                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                                                            maxLength={ADMIN_LIMITS.about.shortTags}
                                                            className={inputCls}
                                                            placeholder="e.g. React, Spring Boot, PostgreSQL"
                                                        />
                                                        <AdminCharacterCount value={skillInput} max={ADMIN_LIMITS.about.shortTags} className="mt-1" />
                                                    </div>
                                                    <button
                                                        data-tooltip="ADMIN_COMMON_ADD"
                                                        onClick={addSkill}
                                                        className="shrink-0 px-4 py-2 h-[45px] border border-[var(--os-border)] rounded-xl text-sm hover:bg-orange-500/10 transition cursor-pointer"
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                        </Field>
                                    </>
                                )}

                                {/* ══════════ ACADEMIC FORM ══════════ */}
                                {form.academic && (
                                    <>
                                        {/* Level */}
                                        <Field label="Level" required error={errorFields.has("level")}>
                                            <div className="space-y-2">
                                                {/* preset options as pill buttons */}
                                                <div className="flex flex-wrap gap-2">
                                                    {LEVEL_OPTIONS.map((opt) => {
                                                        const isOther = opt === "Other";
                                                        const isActive = isOther
                                                            ? levelIsCustom
                                                            : !levelIsCustom && form.level === opt;
                                                        return (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                data-tooltip="ADMIN_EXP_LEVEL"
                                                                onClick={() => handleLevelSelect(isOther ? "__custom__" : opt)}
                                                                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer
                                                                ${isActive
                                                                        ? "bg-orange-500/20 border-orange-500/50 text-orange-400"
                                                                        : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"
                                                                    }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        );
                                                    })}
                                                </div>

                                                {/* custom input shown when "Other" is selected */}
                                                {levelIsCustom && (
                                                    <input
                                                        data-tooltip="ADMIN_EXP_LEVEL_CUSTOM"
                                                        value={form.level || ""}
                                                        onChange={(e) => {
                                                            setForm((f) => ({ ...f, level: e.target.value }));
                                                            clearError("level");
                                                        }}
                                                        maxLength={ADMIN_LIMITS.about.shortTags}
                                                        className={`${inputCls} capitalize ${errorFields.has("level") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                        placeholder="Enter your academic level . . ."
                                                        autoFocus
                                                    />
                                                )}
                                            </div>
                                            <AdminCharacterCount value={form.level} max={ADMIN_LIMITS.about.shortTags} />
                                        </Field>

                                        {/* Institution + Location */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <Field label="Institution Name" required error={errorFields.has("institute")}>
                                                <input
                                                    data-tooltip="ADMIN_EXP_INSTITUTION"
                                                    value={form.institute || ""}
                                                    onChange={(e) => setAcadField("institute", e.target.value)}
                                                    maxLength={ADMIN_LIMITS.shared.shortText}
                                                    className={`${inputCls} capitalize ${errorFields.has("institute") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                    placeholder="IIT Delhi, Stanford, MIT..."
                                                />
                                                <AdminCharacterCount value={form.institute} max={ADMIN_LIMITS.shared.shortText} />
                                            </Field>

                                            <Field label="Location">
                                                <div className="relative">
                                                    <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40" />
                                                    <input
                                                        data-tooltip="ADMIN_EXP_LOCATION"
                                                        value={form.location || ""}
                                                        onChange={(e) => setAcadField("location", e.target.value)}
                                                        maxLength={ADMIN_LIMITS.shared.shortText}
                                                        className={`${inputCls} pl-9 capitalize`}
                                                        placeholder="Hyderabad, Telangana, India"
                                                    />
                                                </div>
                                                <AdminCharacterCount value={form.location} max={ADMIN_LIMITS.shared.shortText} />
                                            </Field>
                                        </div>

                                        {/* Degree */}
                                        <Field label="Degree / Program" required error={errorFields.has("degree")}>
                                            <input
                                                data-tooltip="ADMIN_EXP_DEGREE"
                                                value={form.degree || ""}
                                                onChange={(e) => setAcadField("degree", e.target.value)}
                                                maxLength={ADMIN_LIMITS.shared.shortText}
                                                className={`${inputCls} capitalize ${errorFields.has("degree") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                                placeholder="Bachelor of Computer Science Engineering"
                                            />
                                            <AdminCharacterCount value={form.degree} max={ADMIN_LIMITS.shared.shortText} />
                                        </Field>

                                        {/* Duration */}
                                        <Field
                                            label="Duration"
                                            required
                                            error={
                                                errorFields.has("startMonth") ||
                                                errorFields.has("startYear") ||
                                                errorFields.has("endMonth") ||
                                                errorFields.has("endYear")
                                            }
                                        >
                                            <DurationEditor
                                                form={form}
                                                setPeriodField={setPeriodField}
                                                errorFields={errorFields}
                                            />
                                            <AdminCharacterCount value={form.duration} max={25} />
                                        </Field>

                                        {/* Score label + value */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <Field label="Score Label">
                                                <div className="space-y-2">
                                                    {/* preset score label pills */}
                                                    <div className="flex flex-wrap gap-2">
                                                        {SCORE_LABEL_OPTIONS.map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                data-tooltip="ADMIN_EXP_SCORE_LABEL"
                                                                onClick={() => setForm((f) => ({ ...f, scoreLabel: f.scoreLabel === opt ? "" : opt }))}
                                                                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer
                                                                ${form.scoreLabel === opt
                                                                        ? "bg-orange-500/20 border-orange-500/50 text-orange-400"
                                                                        : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100 hover:border-orange-500/30"
                                                                    }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    {/* or type a custom one */}
                                                    <input
                                                        data-tooltip="ADMIN_EXP_SCORE_LABEL_CUSTOM"
                                                        value={form.scoreLabel || ""}
                                                        onChange={(e) => setForm((f) => ({ ...f, scoreLabel: e.target.value }))}
                                                        maxLength={ADMIN_LIMITS.about.shortTags}
                                                        className={inputCls}
                                                        placeholder="Or type custom label..."
                                                    />
                                                    <AdminCharacterCount value={form.scoreLabel} max={ADMIN_LIMITS.about.shortTags} />
                                                </div>
                                            </Field>

                                            <Field label="Score Value">
                                                <input
                                                    data-tooltip="ADMIN_EXP_SCORE_VALUE"
                                                    value={form.scoreValue || ""}
                                                    onChange={(e) => setForm((f) => ({ ...f, scoreValue: e.target.value }))}
                                                    maxLength={ADMIN_LIMITS.about.shortTags}
                                                    className={inputCls}
                                                    placeholder="8.3 / 10, 94%, A+"
                                                />
                                                <AdminCharacterCount value={form.scoreValue} max={ADMIN_LIMITS.about.shortTags} />
                                            </Field>
                                        </div>
                                    </>
                                )}

                                {/* ── Save / Cancel — shared ────────────────────── */}
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <motion.button
                                        data-tooltip="ADMIN_EXP_SAVE"
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50"
                                    >
                                        <Save size={16} />
                                        {saving ? "Saving..." : "Save Entry"}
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
                                className="space-y-4"
                            >
                                {visibleEntries.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40 italic text-sm gap-2">
                                        {activeTab === "professional"
                                            ? "No professional experience yet."
                                            : "No academic entries yet."
                                        }
                                    </div>
                                ) : (
                                    visibleEntries.map((entry) => (
                                        <EntryCard
                                            key={entry.id}
                                            entry={entry}
                                            onEdit={() => openEdit(entry)}
                                            onDelete={() => handleDelete(entry.id)}
                                        />
                                    ))
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </SkeletonWrapper>
    );
});

export default ExperienceAdminApp;

// ─── Tab Button ────────────────────────────────────────────────────────────────
function TabBtn({
    active, onClick, icon, label, count, ...props
}: {
    active: boolean; onClick: () => void;
    icon: React.ReactNode; label: string; count: number;
    [key: string]: string | number | boolean | React.ReactNode | (() => void);
}) {
    return (
        <button
            onClick={onClick}
            {...props}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer
                ${active
                    ? "bg-[var(--os-text)] text-[var(--os-bg)]"
                    : "hover:bg-[var(--os-hover)]/50 opacity-60 hover:opacity-100"
                }`}
        >
            {icon}
            {label}
            <span className={`text-[11px] px-1.5 py-0.5 rounded-full
                ${active ? "bg-[var(--os-bg)]/20" : "bg-[var(--os-hover)]"}`}
            >
                {count}
            </span>
        </button>
    );
}

// ─── Entry Card ────────────────────────────────────────────────────────────────
function EntryCard({
    entry, onEdit, onDelete,
}: {
    entry: FormState; onEdit: () => void; onDelete: () => void;
}) {
    const [expanded, setExpanded] = useState(false);

    const hasDetails =
        !entry.academic && (
            (entry.responsibilities?.length ?? 0) > 0 ||
            (entry.achievements?.length ?? 0) > 0
        );

    // For academic cards, use dedicated fields with fallback to DTO fields
    const displayName = entry.academic
        ? (entry.institute || entry.company)
        : entry.company;

    const displayRole = entry.academic
        ? (entry.degree || entry.roleTitle)
        : entry.roleTitle;

    return (
        <motion.div
            layout
            className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 overflow-hidden group"
        >
            <div className="flex items-center gap-4 p-4 sm:p-5">

                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0
                    ${entry.academic
                        ? "bg-orange-500/15 text-orange-400"
                        : "bg-orange-500/15 text-orange-400"
                    }`}
                >
                    {entry.academic ? <GraduationCap size={22} /> : <Briefcase size={22} />}
                </div>

                <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[15px] truncate">{displayName}</h3>
                        {entry.academic && entry.level && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20 shrink-0">
                                {entry.level}
                            </span>
                        )}
                        {!entry.academic && entry.current && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20 shrink-0">
                                Active
                            </span>
                        )}
                    </div>
                    <p className="text-sm opacity-65">{displayRole}</p>

                    {/* academic: show location + score inline */}
                    {entry.academic && (
                        <div className="flex flex-wrap items-center gap-3 pt-0.5">
                            {entry.location && (
                                <span className="flex items-center gap-1 text-xs opacity-40">
                                    <MapPin size={11} /> {entry.location}
                                </span>
                            )}
                            {entry.scoreLabel && entry.scoreValue && (
                                <span className="text-xs opacity-50">
                                    {entry.scoreLabel}: <span className="font-medium opacity-80">{entry.scoreValue}</span>
                                </span>
                            )}
                        </div>
                    )}

                    {entry.duration && (
                        <p
                            data-tooltip="DURATION_DETAILS"
                            data-tooltip-title={calculateTotalDuration(
                                entry.startMonth,
                                entry.startYear,
                                entry.endMonth,
                                entry.endYear,
                                entry.current ?? false
                            )}
                            className="text-xs opacity-40 cursor-help"
                        >
                            {entry.duration}
                        </p>
                    )}

                    {/* skills — professional only */}
                    {!entry.academic && entry.skills && entry.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                            {entry.skills.slice(0, 5).map((s) => (
                                <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--os-accent)]/10 text-[var(--os-accent)] border border-[var(--os-accent)]/20">
                                    {s}
                                </span>
                            ))}
                            {entry.skills.length > 5 && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--os-hover)] opacity-50">
                                    +{entry.skills.length - 5}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-1 shrink-0 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                    {hasDetails && (
                        <button
                            data-tooltip={expanded ? "ADMIN_COMMON_COLLAPSE" : "ADMIN_COMMON_EXPAND"}
                            onClick={() => setExpanded((v) => !v)}
                            className="p-2 rounded-lg hover:bg-[var(--os-hover)] opacity-60 hover:opacity-100 transition cursor-pointer"
                        >
                            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                    )}
                    <button
                        data-tooltip="ADMIN_EXP_EDIT"
                        onClick={onEdit}
                        className="p-2 rounded-lg hover:bg-[var(--os-hover)] text-indigo-400 cursor-pointer"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        data-tooltip="ADMIN_EXP_DELETE"
                        onClick={onDelete}
                        className="p-2 rounded-lg hover:bg-red-500/15 text-red-400 cursor-pointer"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            {/* Expandable — professional only */}
            <AnimatePresence>
                {expanded && hasDetails && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-[var(--os-border)]/40 px-5 py-4 space-y-4 text-sm"
                    >
                        {entry.responsibilities && entry.responsibilities.length > 0 && (
                            <div className="space-y-1.5">
                                <p className="text-[11px] uppercase tracking-wider opacity-40">Responsibilities</p>
                                <ul className="space-y-1">
                                    {entry.responsibilities.map((r, i) => (
                                        <li key={i} className="flex gap-2 opacity-70 text-[13px]">
                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-current shrink-0" />
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {entry.achievements && entry.achievements.length > 0 && (
                            <div className="space-y-1.5">
                                <p className="text-[11px] uppercase tracking-wider opacity-40">Achievements</p>
                                <ul className="space-y-1">
                                    {entry.achievements.map((a, i) => (
                                        <li key={i} className="flex gap-2 opacity-70 text-[13px]">
                                            <span className="text-[var(--os-accent)] shrink-0">★</span>
                                            {a}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function DurationEditor({
    form,
    setPeriodField,
    errorFields,
}: {
    form: FormState;
    setPeriodField: (key: "startMonth" | "startYear" | "endMonth" | "endYear", value: number | null) => void;
    errorFields: Set<string>;
}) {
    return (
        <div className="space-y-3 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-wider opacity-45">Start</p>
                    <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-2">
                        <select
                            data-tooltip="ADMIN_EXP_DURATION_START_MONTH"
                            value={form.startMonth ?? ""}
                            onChange={(event) => setPeriodField("startMonth", event.target.value ? Number(event.target.value) : null)}
                            className={`${inputCls} ${errorFields.has("startMonth") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                        >
                            <option value="">Month</option>
                            {MONTH_OPTIONS.map((month) => (
                                <option key={month.value} value={month.value}>
                                    {month.label}
                                </option>
                            ))}
                        </select>
                        <input
                            data-tooltip="ADMIN_EXP_DURATION_START_YEAR"
                            type="number"
                            inputMode="numeric"
                            min={ADMIN_LIMITS.experience.minYear}
                            max={ADMIN_LIMITS.experience.maxYear}
                            value={form.startYear ?? ""}
                            onChange={(event) => setPeriodField("startYear", event.target.value ? Number(event.target.value) : null)}
                            className={`${inputCls} ${errorFields.has("startYear") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                            placeholder="Year"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-wider opacity-45">End</p>
                    {form.current ? (
                        <div className="rounded-xl border border-dashed border-orange-500/35 bg-orange-500/8 px-4 py-2.5 text-sm text-[var(--os-text)]/70">
                            Present
                        </div>
                    ) : (
                        <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-2">
                            <select
                                data-tooltip="ADMIN_EXP_DURATION_END_MONTH"
                                value={form.endMonth ?? ""}
                                onChange={(event) => setPeriodField("endMonth", event.target.value ? Number(event.target.value) : null)}
                                className={`${inputCls} ${errorFields.has("endMonth") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                            >
                                <option value="">Month</option>
                                {MONTH_OPTIONS.map((month) => (
                                    <option key={month.value} value={month.value}>
                                        {month.label}
                                    </option>
                                ))}
                            </select>
                            <input
                                data-tooltip="ADMIN_EXP_DURATION_END_YEAR"
                                type="number"
                                inputMode="numeric"
                                min={ADMIN_LIMITS.experience.minYear}
                                max={ADMIN_LIMITS.experience.maxYear}
                                value={form.endYear ?? ""}
                                onChange={(event) => setPeriodField("endYear", event.target.value ? Number(event.target.value) : null)}
                                className={`${inputCls} ${errorFields.has("endYear") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                                placeholder="Year"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="rounded-xl border border-[var(--os-border)]/60 bg-[var(--os-bg)]/25 px-4 py-3 text-sm opacity-75">
                {form.duration || "Select month and year to generate duration"}
            </div>
        </div>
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
            {hint && <p className="text-[12px] opacity-40 -mt-5 mb-8">{hint}</p>}
        </div>
    );
}

// ─── Experience Skeleton ───────────────────────────────────────────────────────
function ExperienceAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <header className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-72" />
                    </header>
                    <Skeleton className="h-[44px] w-40 rounded-xl" />
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl w-fit border border-[var(--os-border)]">
                    <Skeleton className="h-8 w-28 rounded-lg" />
                    <Skeleton className="h-8 w-28 rounded-lg" />
                </div>

                <div className="space-y-10">
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={`exp-${i}`} className="p-5 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/5">
                                <div className="flex justify-between items-start gap-3">
                                    <div className="space-y-2 flex-1">
                                        <Skeleton className="h-5 w-1/3" />
                                        <Skeleton className="h-4 w-1/4" />
                                        <Skeleton className="h-3 w-1/5 mt-2" />
                                    </div>
                                    <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
