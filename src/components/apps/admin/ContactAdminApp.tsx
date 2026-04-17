// src/components/apps/admin/ContactAdminApp.tsx
"use client";

import React, { memo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    Save,
    Plus,
    Trash2,
    Mail,
    Linkedin,
    Github,
    Instagram,
    Twitter,
    Youtube,
    Globe,
    type LucideIcon,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    sanitizeLinks,
    trimValue,
    validateEmail,
    validateLinkRows,
    type ValidationIssue,
} from "@/lib/adminValidation";
import { ContactDto, ContactLinkDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";

// ─── Icon map ──────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
    LinkedIn: Linkedin,
    GitHub: Github,
    Instagram: Instagram,
    Twitter: Twitter,
    YouTube: Youtube,
    Mail: Mail,
    Website: Globe,
};

// ─── Preset platform labels ────────────────────────────────────────────────────
const PROFESSIONAL_PRESETS = ["LinkedIn", "GitHub", "Website"];
const SOCIAL_PRESETS = ["Instagram", "YouTube", "Twitter", "Reddit", "Discord"];

// ─── Shared input style ────────────────────────────────────────────────────────
const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Main ──────────────────────────────────────────────────────────────────────
const ContactAdminApp = memo(function ContactAdminApp() {
    const { refresh } = usePortfolio();
    const [primaryEmail, setPrimaryEmail] = useState("");
    const [professional, setProfessional] = useState<ContactLinkDto[]>([]);
    const [social, setSocial] = useState<ContactLinkDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void fetchContact();
    }, []);

    // ── API: Load ──────────────────────────────────────────────────────────────
    async function fetchContact() {
        try {
            setLoading(true);
            const contact = await adminPortfolioApi.getContact();

            setPrimaryEmail(contact?.primaryEmail || "");
            setProfessional(contact?.professionalLinks || []);
            setSocial(contact?.socialLinks || []);
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load contact info"));
        } finally {
            setLoading(false);
        }
    }

    // ── API: Save ──────────────────────────────────────────────────────────────
    async function handleSave() {
        const professionalLinks = sanitizeLinks(professional);
        const socialLinks = sanitizeLinks(social);
        const issues: ValidationIssue[] = [];

        validateEmail(issues, "primaryEmail", primaryEmail, "Primary email", true);
        validateLinkRows(
            issues,
            professionalLinks,
            "professional",
            "Professional links",
            ADMIN_LIMITS.contact.maxProfessionalLinks
        );
        validateLinkRows(
            issues,
            socialLinks,
            "social",
            "Social links",
            ADMIN_LIMITS.contact.maxSocialLinks
        );

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);
            const payload: ContactDto = {
                primaryEmail: trimValue(primaryEmail),
                professionalLinks,
                socialLinks,
            };
            await adminPortfolioApi.updateContact(payload);
            await refresh();
            notify.success("Contact information saved!");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save contact"));
        } finally {
            setSaving(false);
        }
    }

    // ── Link helpers ───────────────────────────────────────────────────────────
    function addLink(type: "professional" | "social") {
        const blank: ContactLinkDto = { label: "", url: "" };
        if (type === "professional") setProfessional((p) => [...p, blank]);
        else setSocial((s) => [...s, blank]);
    }

    function removeLink(type: "professional" | "social", index: number) {
        if (type === "professional")
            setProfessional((p) => p.filter((_, i) => i !== index));
        else
            setSocial((s) => s.filter((_, i) => i !== index));
    }

    function updateLink(
        type: "professional" | "social",
        index: number,
        field: keyof ContactLinkDto,
        value: string
    ) {
        if (type === "professional") {
            setProfessional((prev) => {
                const next = [...prev];
                next[index] = { ...next[index], [field]: value };
                return next;
            });
        } else {
            setSocial((prev) => {
                const next = [...prev];
                next[index] = { ...next[index], [field]: value };
                return next;
            });
        }
        clearLinkError(type, index, field);
    }

    function clearLinkError(
        type: "professional" | "social",
        index: number,
        field: keyof ContactLinkDto
    ) {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete(`${type}.${index}.${field}`);
            return next;
        });
    }

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<ContactAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
                <div className="max-w-3xl mx-auto space-y-10">

                    {/* ── Header ──────────────────────────────────────────────── */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <header>
                            <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                                {ADMIN_HEADERS.CONTACT.title}
                            </h1>
                            <p className="text-sm text-[var(--os-text)]/65">
                                {ADMIN_HEADERS.CONTACT.subtitle}
                            </p>
                        </header>

                        <motion.button
                            data-tooltip="ADMIN_CONTACT_SAVE"
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSave}
                            disabled={saving}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50 shrink-0 self-start sm:self-auto"
                        >
                            <Save size={16} />
                            {saving ? "Saving..." : "Save Changes"}
                        </motion.button>
                    </div>

                    {/* ── Primary Email ────────────────────────────────────────── */}
                    <section className="space-y-3">
                        <SectionLabel label="Primary Contact" />

                        <div className="p-4 sm:p-5 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10">
                            <Field
                                label="Primary Email Address"
                                required
                                error={errorFields.has("primaryEmail")}
                            >
                                <div className="flex gap-3 items-center">
                                    <div className={`flex items-center justify-center w-10 h-10 shrink-0 rounded-xl border transition-colors
                                    ${errorFields.has("primaryEmail")
                                            ? "border-red-500/50 bg-red-500/10"
                                            : "border-[var(--os-border)] bg-[var(--os-bg)]/40"
                                        }`}
                                    >
                                        <Mail
                                            size={16}
                                            className={errorFields.has("primaryEmail") ? "text-red-400" : "opacity-50"}
                                        />
                                    </div>
                                    <input
                                        data-tooltip="ADMIN_CONTACT_EMAIL"
                                        type="email"
                                        value={primaryEmail}
                                        onChange={(e) => {
                                            setPrimaryEmail(e.target.value);
                                            if (errorFields.has("primaryEmail")) {
                                                setErrorFields((prev) => {
                                                    const next = new Set(prev);
                                                    next.delete("primaryEmail");
                                                    return next;
                                                });
                                            }
                                        }}
                                        maxLength={ADMIN_LIMITS.shared.email}
                                        className={`${inputCls} ${errorFields.has("primaryEmail")
                                            ? "ring-1 ring-red-500/50 border-red-500/70"
                                            : ""}`}
                                        placeholder="you@example.com"
                                    />
                                </div>
                                <AdminCharacterCount value={primaryEmail} max={ADMIN_LIMITS.shared.email} />
                            </Field>
                        </div>
                    </section>

                    {/* ── Professional Links ───────────────────────────────────── */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between">
                            <SectionLabel label="Professional Connections" />
                            <button
                                data-tooltip="ADMIN_CONTACT_ADD_PROFESSIONAL"
                                onClick={() => addLink("professional")}
                                className="flex items-center gap-1.5 text-xs opacity-60 hover:opacity-100 bg-[var(--os-text)]/30 hover:bg-[var(--os-hover)] transition cursor-pointer rounded-full px-2 py-1"
                            >
                                <Plus size={13} /> Add Link
                            </button>
                        </div>
                        <p className="text-xs opacity-35 -mt-2">LinkedIn, GitHub . . .</p>

                        <div className="space-y-3">
                            {professional.length === 0 && (
                                <EmptyState label="No professional links yet." />
                            )}
                            {professional.map((item, idx) => (
                                <LinkRow
                                    key={idx}
                                    item={item}
                                    index={idx}
                                    type="professional"
                                    presets={PROFESSIONAL_PRESETS}
                                    onUpdate={updateLink}
                                    onRemove={removeLink}
                                    errorFields={errorFields}
                                />
                            ))}
                        </div>
                    </section>

                    {/* ── Social Links ─────────────────────────────────────────── */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between">
                            <SectionLabel label="Social Presence" />
                            <button
                                data-tooltip="ADMIN_CONTACT_ADD_SOCIAL"
                                onClick={() => addLink("social")}
                                className="flex items-center gap-1.5 text-xs opacity-60 hover:opacity-100 bg-[var(--os-text)]/30 hover:bg-[var(--os-hover)] transition cursor-pointer rounded-full px-2 py-1"
                            >
                                <Plus size={13} /> Add Social
                            </button>
                        </div>
                        <p className="text-xs opacity-35 -mt-2">Instagram, YouTube . . .</p>

                        <div className="space-y-3">
                            {social.length === 0 && (
                                <EmptyState label="No social links yet." />
                            )}
                            {social.map((item, idx) => (
                                <LinkRow
                                    key={idx}
                                    item={item}
                                    index={idx}
                                    type="social"
                                    presets={SOCIAL_PRESETS}
                                    onUpdate={updateLink}
                                    onRemove={removeLink}
                                    errorFields={errorFields}
                                />
                            ))}
                        </div>
                    </section>

                    <div className="h-6" />
                </div>
            </div>
        </SkeletonWrapper>
    );
});

export default ContactAdminApp;

// ─── Link Row ──────────────────────────────────────────────────────────────────
function LinkRow({
    item,
    index,
    type,
    presets,
    onUpdate,
    onRemove,
    errorFields,
}: {
    item: ContactLinkDto;
    index: number;
    type: "professional" | "social";
    presets: string[];
    onUpdate: (type: "professional" | "social", index: number, field: keyof ContactLinkDto, value: string) => void;
    onRemove: (type: "professional" | "social", index: number) => void;
    errorFields: Set<string>;
}) {
    const Icon = ICON_MAP[item.label];

    return (
        <div className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-4 space-y-3 group">

            {/* Label preset pills */}
            <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] uppercase opacity-40 font-medium mr-1">Platform:</span>
                {presets.map((p) => {
                    const PresetIcon = ICON_MAP[p];
                    const isActive = item.label === p;
                    return (
                        <button
                            key={p}
                            type="button"
                            data-tooltip="ADMIN_CONTACT_LINK_LABEL"
                            onClick={() => onUpdate(type, index, "label", isActive ? "" : p)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border transition-all cursor-pointer
                                ${isActive
                                    ? "bg-orange-500/20 border-orange-500/50 text-orange-400"
                                    : "bg-[var(--os-bg)]/30 border-[var(--os-border)] opacity-60 hover:opacity-100"
                                }`}
                        >
                            {PresetIcon && <PresetIcon size={11} />}
                            {p}
                        </button>
                    );
                })}
            </div>

            {/* Label + URL inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex gap-2 items-center">
                    {/* Dynamic icon based on label */}
                    <div className="w-10 h-10 -mt-4 shrink-0 rounded-lg border border-[var(--os-border)] bg-[var(--os-bg)]/40 flex items-center justify-center">
                        {Icon
                            ? <Icon size={15} className="opacity-60" />
                            : <Globe size={15} className="opacity-25" />
                        }
                    </div>
                    <div className="flex-1">
                        <input
                            data-tooltip="ADMIN_CONTACT_LINK_LABEL"
                            value={item.label}
                            onChange={(e) => onUpdate(type, index, "label", e.target.value)}
                            maxLength={ADMIN_LIMITS.shared.shortText}
                            className={`${inputCls} ${errorFields.has(`${type}.${index}.label`)
                                ? "ring-1 ring-red-500/50 border-red-500/70"
                                : ""}`}
                            placeholder="Platform name"
                        />
                        <AdminCharacterCount value={item.label} max={ADMIN_LIMITS.shared.shortText} className="mt-1" />
                    </div>
                </div>

                <div>
                    <input
                        data-tooltip="ADMIN_CONTACT_LINK_URL"
                        value={item.url}
                        onChange={(e) => onUpdate(type, index, "url", e.target.value)}
                        maxLength={ADMIN_LIMITS.shared.url}
                        className={`${inputCls} ${errorFields.has(`${type}.${index}.url`)
                            ? "ring-1 ring-red-500/50 border-red-500/70"
                            : ""}`}
                        placeholder="https://..."
                    />
                    <AdminCharacterCount value={item.url} max={ADMIN_LIMITS.shared.url} className="mt-1" />
                </div>
            </div>

            {/* Remove */}
            <div className="flex justify-end">
                <button
                    data-tooltip="ADMIN_CONTACT_REMOVE_LINK"
                    onClick={() => onRemove(type, index)}
                    className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                >
                    <Trash2 size={13} /> Remove
                </button>
            </div>
        </div>
    );
}

// ─── Section Label ─────────────────────────────────────────────────────────────
function SectionLabel({ label }: { label: string }) {
    return (
        <h3 className="text-sm font-medium uppercase tracking-wider opacity-60">
            {label}
        </h3>
    );
}

// ─── Empty State ───────────────────────────────────────────────────────────────
function EmptyState({ label }: { label: string }) {
    return (
        <div className="py-8 border-2 border-dashed border-[var(--os-border)] rounded-2xl text-center text-sm opacity-45 italic">
            {label}
        </div>
    );
}

// ─── Field Wrapper ─────────────────────────────────────────────────────────────
function Field({
    label, required, error, children,
}: {
    label: string; required?: boolean; error?: boolean; children: React.ReactNode;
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
        </div>
    );
}

// ─── Contact Skeleton ──────────────────────────────────────────────────────────
function ContactAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-3xl mx-auto space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <header className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-72" />
                    </header>
                    <Skeleton className="h-[44px] w-40 rounded-xl" />
                </div>

                <section className="space-y-3">
                    <Skeleton className="h-5 w-40" />
                    <div className="p-4 sm:p-5 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 space-y-2">
                        <div className="flex items-center gap-1.5">
                            <Skeleton className="h-4 w-40" />
                        </div>
                        <div className="flex gap-3 items-center">
                            <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
                            <Skeleton className="h-[44px] w-full rounded-xl" />
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-5 w-48" />
                        <Skeleton className="h-[26px] w-24 rounded-full" />
                    </div>
                    <Skeleton className="h-3 w-32 -mt-2" />

                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-4 space-y-3">
                                <div className="flex gap-1.5 items-center">
                                    <Skeleton className="h-3 w-16" />
                                    {[1, 2, 3].map((j) => (
                                        <Skeleton key={`pl-${i}-${j}`} className="h-6 w-20 rounded-lg" />
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex gap-2 items-center">
                                        <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
                                        <Skeleton className="h-[44px] w-full rounded-xl" />
                                    </div>
                                    <Skeleton className="h-[44px] w-full rounded-xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-5 w-48" />
                        <Skeleton className="h-[26px] w-24 rounded-full" />
                    </div>
                    <Skeleton className="h-3 w-32 -mt-2" />

                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-4 space-y-3">
                                <div className="flex gap-1.5 items-center">
                                    <Skeleton className="h-3 w-16" />
                                    {[1, 2, 3, 4, 5].map((j) => (
                                        <Skeleton key={`sl-${i}-${j}`} className="h-6 w-20 rounded-lg" />
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex gap-2 items-center">
                                        <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
                                        <Skeleton className="h-[44px] w-full rounded-xl" />
                                    </div>
                                    <Skeleton className="h-[44px] w-full rounded-xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
