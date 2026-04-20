"use client";

import { memo, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Edit2, ExternalLink, ImageIcon, Plus, Save, Sparkles, Trash2, Trophy, X } from "lucide-react";

import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import { DriveLinkHelper } from "@/components/apps/admin/DriveLinkHelper";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    nullIfBlank,
    trimValue,
    validateHttpUrl,
    validateListCount,
    validateMaxLength,
    validateRequired,
    type ValidationIssue,
} from "@/lib/adminValidation";
import type { CertificationAchievementDto } from "@/lib/portfolio.types";
import { usePortfolio } from "@/context/PortfolioContext";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import { notify } from "@/store/useGlobalNotifyStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { useSpotlight } from "@/hooks/useSpotlight";
import { ADMIN_EMPTY_CERTIFICATIONS_STEP } from "@/data/spotlightTours";

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

const emptyEntry = (): CertificationAchievementDto => ({
    type: "certification",
    title: "",
    issuer: "",
    issuedOn: "",
    description: "",
    referenceUrl: "",
    imageUrl: "",
});

const CertificationsAdminApp = memo(function CertificationsAdminApp() {
    const { refresh } = usePortfolio();
    const confirm = useConfirmationDialogStore((state) => state.confirm);
    const [entries, setEntries] = useState<CertificationAchievementDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<CertificationAchievementDto>(emptyEntry());
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);
    const { showSpotlight, hideSpotlight } = useSpotlight();

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void fetchEntries();
    }, []);

    async function fetchEntries() {
        try {
            setLoading(true);
            setEntries(await adminPortfolioApi.getCertificationAchievements());
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load certifications and achievements"));
        } finally {
            setLoading(false);
        }
    }

    // Empty state spotlight
    const spotlightShownRef = useRef(false);
    useEffect(() => {
        if (!loading && fetchedRef.current && entries.length === 0 && !showForm && !spotlightShownRef.current) {
            spotlightShownRef.current = true;
            const timer = setTimeout(() => {
                showSpotlight(ADMIN_EMPTY_CERTIFICATIONS_STEP);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [loading, entries.length, showForm]);

    async function handleSave() {
        const payload: CertificationAchievementDto = {
            ...form,
            title: trimValue(form.title),
            issuer: nullIfBlank(form.issuer),
            issuedOn: nullIfBlank(form.issuedOn),
            description: nullIfBlank(form.description),
            referenceUrl: nullIfBlank(form.referenceUrl),
            imageUrl: nullIfBlank(form.imageUrl),
        };

        const issues: ValidationIssue[] = [];
        validateRequired(issues, "title", payload.title, "Title");
        validateMaxLength(issues, "title", payload.title, ADMIN_LIMITS.shared.shortText, "Title");
        validateMaxLength(issues, "issuer", payload.issuer, ADMIN_LIMITS.shared.shortText, "Issuer");
        validateMaxLength(issues, "issuedOn", payload.issuedOn, ADMIN_LIMITS.shared.shortText, "Date");
        validateMaxLength(
            issues,
            "description",
            payload.description,
            ADMIN_LIMITS.certificationAchievements.description,
            "Description"
        );
        validateHttpUrl(issues, "referenceUrl", payload.referenceUrl, "Reference link");
        validateHttpUrl(issues, "imageUrl", payload.imageUrl, "Image link");
        validateListCount(
            issues,
            "entries",
            form.id ? entries : [...entries, payload],
            ADMIN_LIMITS.certificationAchievements.maxItems,
            "Certifications and achievements"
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
                const updated = await adminPortfolioApi.updateCertificationAchievement(payload.id, payload);
                setEntries((prev) => prev.map((entry) => (entry.id === payload.id ? updated : entry)));
                notify.success("Entry updated");
            } else {
                const created = await adminPortfolioApi.createCertificationAchievement(payload);
                setEntries((prev) => [...prev, created]);
                notify.success("Entry added");
            }
            await refresh();
            closeForm();
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save entry"));
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id?: number) {
        if (!id) return;

        const confirmed = await confirm({
            title: "Delete entry",
            message: "This certification or achievement will be removed from your portfolio.",
            confirmText: "Delete",
            cancelText: "Cancel",
            variant: "danger",
        });
        if (!confirmed) return;

        try {
            await adminPortfolioApi.deleteCertificationAchievement(id);
            setEntries((prev) => prev.filter((entry) => entry.id !== id));
            await refresh();
            notify.success("Entry deleted");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to delete entry"));
        }
    }

    function openCreate() {
        hideSpotlight();
        setForm(emptyEntry());
        setErrorFields(new Set());
        setShowForm(true);
    }

    function openEdit(entry: CertificationAchievementDto) {
        setForm({
            ...entry,
            issuer: entry.issuer ?? "",
            issuedOn: entry.issuedOn ?? "",
            description: entry.description ?? "",
            referenceUrl: entry.referenceUrl ?? "",
            imageUrl: entry.imageUrl ?? "",
        });
        setErrorFields(new Set());
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setForm(emptyEntry());
        setErrorFields(new Set());
    }

    const certifications = entries.filter((entry) => entry.type === "certification");
    const achievements = entries.filter((entry) => entry.type === "achievement");

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<CertificationsAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-6 sm:px-6 lg:px-10 py-10 text-[var(--os-text)]">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.CERTIFICATIONS.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.CERTIFICATIONS.subtitle}
                            </p>
                        </header>

                        {!showForm && (
                            <motion.button
                                data-tooltip="ADMIN_CERTS_ADD"
                                data-spotlight-id="admin-add-certification-btn"
                                whileTap={{ scale: 0.95 }}
                                onClick={openCreate}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
                            >
                                <Plus size={16} /> Add Entry
                            </motion.button>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        {showForm ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-5 sm:p-6 space-y-6"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2">
                                        <Sparkles size={18} className="text-orange-400" />
                                        <h2 className="text-base font-semibold opacity-80">
                                            {form.id ? "Edit Entry" : "New Entry"}
                                        </h2>
                                    </div>
                                    <button
                                        data-tooltip="ADMIN_CERTS_CLOSE_FORM"
                                        onClick={closeForm}
                                        className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] opacity-50 hover:opacity-100 transition cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {(["certification", "achievement"] as const).map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            data-tooltip="ADMIN_CERTS_TYPE"
                                            onClick={() => setForm((prev) => ({ ...prev, type }))}
                                            className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm border transition-colors ${form.type === type
                                                ? "border-orange-500 bg-orange-500/10 text-orange-400"
                                                : "border-[var(--os-border)] bg-[var(--os-hover)]/20 text-[var(--os-text)]"
                                                }`}
                                        >
                                            {type === "certification" ? <Award size={16} /> : <Trophy size={16} />}
                                            {type === "certification" ? "Certification" : "Achievement"}
                                        </button>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Field label="Title" required error={errorFields.has("title")}>
                                        <input
                                            data-tooltip="ADMIN_CERTS_TITLE"
                                            className={`${inputCls} ${errorFields.has("title") ? "border-red-500/60 ring-1 ring-red-500/20" : ""}`}
                                            value={form.title}
                                            maxLength={ADMIN_LIMITS.certificationAchievements.text}
                                            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                                            placeholder={form.type === "certification" ? "e.g. AWS Certified Cloud Practitioner" : "e.g. Hackathon Winner 2025"}
                                        />
                                        <AdminCharacterCount value={form.title} max={ADMIN_LIMITS.certificationAchievements.text} />
                                    </Field>

                                    <Field label="Issuer / Awarding Body">
                                        <input
                                            data-tooltip="ADMIN_CERTS_ISSUER"
                                            className={inputCls}
                                            value={form.issuer ?? ""}
                                            maxLength={ADMIN_LIMITS.certificationAchievements.text}
                                            onChange={(event) => setForm((prev) => ({ ...prev, issuer: event.target.value }))}
                                            placeholder="e.g. Google, AWS, University, Hackathon Organizer"
                                        />
                                        <AdminCharacterCount value={form.issuer} max={ADMIN_LIMITS.certificationAchievements.text} />
                                    </Field>

                                    <Field label="Date / Timeline">
                                        <input
                                            data-tooltip="ADMIN_CERTS_DATE"
                                            className={inputCls}
                                            value={form.issuedOn ?? ""}
                                            maxLength={ADMIN_LIMITS.certificationAchievements.text}
                                            onChange={(event) => setForm((prev) => ({ ...prev, issuedOn: event.target.value }))}
                                            placeholder="e.g. Mar 2025, 2024, Final Year"
                                        />
                                        <AdminCharacterCount value={form.issuedOn} max={ADMIN_LIMITS.certificationAchievements.text} />
                                    </Field>

                                    <Field label={<span className="flex items-center gap-2">Reference Link <DriveLinkHelper /></span>} error={errorFields.has("referenceUrl")}>
                                        <input
                                            data-tooltip="ADMIN_CERTS_REFERENCE"
                                            className={`${inputCls} ${errorFields.has("referenceUrl") ? "border-red-500/60 ring-1 ring-red-500/20" : ""}`}
                                            value={form.referenceUrl ?? ""}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            onChange={(event) => setForm((prev) => ({ ...prev, referenceUrl: event.target.value }))}
                                            placeholder="https://credential-or-reference-link"
                                        />
                                        <AdminCharacterCount value={form.referenceUrl} max={ADMIN_LIMITS.shared.url} />
                                    </Field>

                                    <Field label={<span className="flex items-center gap-2">Image Link <DriveLinkHelper /></span>} error={errorFields.has("imageUrl")}>
                                        <input
                                            data-tooltip="ADMIN_CERTS_IMAGE"
                                            className={`${inputCls} ${errorFields.has("imageUrl") ? "border-red-500/60 ring-1 ring-red-500/20" : ""}`}
                                            value={form.imageUrl ?? ""}
                                            maxLength={ADMIN_LIMITS.shared.url}
                                            onChange={(event) => setForm((prev) => ({ ...prev, imageUrl: event.target.value }))}
                                            placeholder="https://image-link"
                                        />
                                        <AdminCharacterCount value={form.imageUrl} max={ADMIN_LIMITS.shared.url} />
                                    </Field>
                                </div>

                                <Field label="Description" error={errorFields.has("description")}>
                                    <textarea
                                        data-tooltip="ADMIN_CERTS_DESCRIPTION"
                                        className={`${inputCls} min-h-[120px] resize-y ${errorFields.has("description") ? "border-red-500/60 ring-1 ring-red-500/20" : ""}`}
                                        rows={5}
                                        value={form.description ?? ""}
                                        maxLength={ADMIN_LIMITS.certificationAchievements.description}
                                        onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                                        placeholder="Optional notes, context, highlights, or what this recognition represents."
                                    />
                                    <AdminCharacterCount
                                        value={form.description}
                                        max={ADMIN_LIMITS.certificationAchievements.description}
                                    />
                                </Field>

                                <div className="flex justify-end">
                                    <button
                                        data-tooltip="ADMIN_CERTS_SAVE"
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-[var(--os-text)] px-4 py-2.5 text-sm font-semibold text-[var(--os-bg)] transition hover:bg-[var(--os-text)]/70 disabled:opacity-60"
                                    >
                                        <Save size={16} />
                                        {saving ? "Saving..." : "Save Entry"}
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="list"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                className="space-y-8"
                            >
                                <EntrySection
                                    title="Certifications"
                                    icon={<Award className="w-4 h-4 text-orange-400" />}
                                    entries={certifications}
                                    onEdit={openEdit}
                                    onDelete={handleDelete}
                                />
                                <EntrySection
                                    title="Achievements"
                                    icon={<Trophy className="w-4 h-4 text-amber-400" />}
                                    entries={achievements}
                                    onEdit={openEdit}
                                    onDelete={handleDelete}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </SkeletonWrapper>
    );
});

export default CertificationsAdminApp;

function EntrySection({
    title,
    icon,
    entries,
    onEdit,
    onDelete,
}: {
    title: string;
    icon: React.ReactNode;
    entries: CertificationAchievementDto[];
    onEdit: (entry: CertificationAchievementDto) => void;
    onDelete: (id?: number) => void;
}) {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-2">
                {icon}
                <h2 className="text-base font-semibold opacity-80">{title}</h2>
                <span className="text-xs text-[var(--os-text)]/55">({entries.length})</span>
            </div>

            {entries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--os-border)] bg-[var(--os-hover)]/10 px-5 py-8 text-sm text-[var(--os-text)]/60">
                    No {title.toLowerCase()} added yet.
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {entries.map((entry) => (
                        <motion.article
                            key={entry.id}
                            layout
                            whileHover={{ y: -2 }}
                            className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 overflow-hidden"
                        >
                            {entry.imageUrl ? (
                                <div className="h-40 w-full bg-[var(--os-hover)]/20">
                                    <img src={entry.imageUrl} alt={entry.title} className="h-full w-full object-cover" />
                                </div>
                            ) : (
                                <div className="flex h-24 items-center justify-center bg-[var(--os-hover)]/12 text-[var(--os-text)]/35">
                                    <ImageIcon className="h-7 w-7" />
                                </div>
                            )}

                            <div className="space-y-4 p-5">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-1 min-w-0">
                                        <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange-400">
                                            {entry.type}
                                        </div>
                                        <h3 className="text-base font-semibold break-words">{entry.title}</h3>
                                        {(entry.issuer || entry.issuedOn) && (
                                            <p className="text-sm text-[var(--os-text)]/65">
                                                {[entry.issuer, entry.issuedOn].filter(Boolean).join(" • ")}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-1">
                                        <button
                                            data-tooltip="ADMIN_CERTS_EDIT"
                                            onClick={() => onEdit(entry)}
                                            className="cursor-pointer rounded-lg p-2 hover:bg-[var(--os-hover)] transition"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            data-tooltip="ADMIN_CERTS_DELETE"
                                            onClick={() => onDelete(entry.id)}
                                            className="cursor-pointer rounded-lg p-2 hover:bg-red-500/10 hover:text-red-400 transition"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {entry.description && (
                                    <p className="text-sm leading-6 text-[var(--os-text)]/75">{entry.description}</p>
                                )}

                                {entry.referenceUrl && (
                                    <a
                                        href={entry.referenceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300"
                                    >
                                        <ExternalLink size={15} />
                                        Open reference
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            )}
        </section>
    );
}

function Field({
    label,
    required = false,
    error = false,
    children,
}: {
    label: React.ReactNode;
    required?: boolean;
    error?: boolean;
    children: React.ReactNode;
}) {
    return (
        <label className="space-y-2 block">
            <div className="flex items-center gap-1 text-sm font-medium text-[var(--os-text)]/75">
                <span>{label}</span>
                {required && <span className="text-orange-400">*</span>}
                {error && <span className="text-xs text-red-400">Invalid</span>}
            </div>
            {children}
        </label>
    );
}

function CertificationsAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-64" />
                        <Skeleton className="h-4 w-96" />
                    </div>
                    <Skeleton className="h-11 w-32 rounded-xl" />
                </div>

                {[1, 2].map((section) => (
                    <div key={section} className="space-y-4">
                        <Skeleton className="h-5 w-40" />
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                            {[1, 2].map((card) => (
                                <div key={card} className="rounded-2xl border border-[var(--os-border)] p-5 space-y-4">
                                    <Skeleton className="h-24 w-full rounded-xl" />
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-5 w-2/3" />
                                    <Skeleton className="h-4 w-1/2" />
                                    <Skeleton className="h-12 w-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
