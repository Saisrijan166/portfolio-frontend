// src/components/apps/admin/ProfileAdminApp.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    MapPin,
    Shield,
    Terminal,
    Plus,
    Trash2,
    Mail,
    Github,
    Linkedin,
    Globe,
} from "lucide-react";

import { adminProfileApi, getApiErrorMessage } from "@/lib/api";
import { buildOsProfile } from "@/lib/osProfileAdapter";
import { useProfileStore } from "@/store/useProfileStore";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import type { ContactLinkDto, ProfileDto } from "@/lib/portfolio.types";

// ─── Shared input style ────────────────────────────────────────────────────────
const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function ProfileAdminApp() {
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // ── Local state — mirrors ProfileStore shape ───────────────────────────────
    // This app manages the system-facing OS profile.
    // Portfolio-facing about content is managed in AboutAdminApp.
    const [identity, setIdentity] = useState({ ...profile.identity });
    const [roleData, setRoleData] = useState({ ...profile.role });
    const [presence, setPresence] = useState({ ...profile.presence });
    const [primaryEmail, setPrimaryEmail] = useState("");
    const [linkedInUrl, setLinkedInUrl] = useState("");
    const [githubUrl, setGithubUrl] = useState("");
    const [extraLinks, setExtraLinks] = useState<ContactLinkDto[]>([]);
    const fetchedRef = useRef(false);

    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void loadProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function loadProfile() {
        try {
            setLoading(true);
            const profileData = await adminProfileApi.getProfile();
            const hydrated = buildOsProfile(profileData);
            setProfile(hydrated);
            setIdentity(hydrated.identity);
            setRoleData(hydrated.role);
            setPresence(hydrated.presence);
            setPrimaryEmail(profileData?.primaryEmail || "");
            const allLinks = [
                ...(profileData?.professionalLinks || []),
                ...(profileData?.socialLinks || []),
            ];

            const linkedInLink = allLinks.find((link) => normalizeLabel(link.label) === "linkedin");
            const githubLink = allLinks.find((link) => normalizeLabel(link.label) === "github");
            const remainingLinks = allLinks.filter((link) => {
                const normalized = normalizeLabel(link.label);
                return normalized !== "linkedin" && normalized !== "github";
            });

            setLinkedInUrl(linkedInLink?.url || "");
            setGithubUrl(githubLink?.url || "");
            setExtraLinks(remainingLinks);
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to load profile settings"));
        } finally {
            setLoading(false);
        }
    }

    async function handleSave() {
        if (!identity.name?.trim()) {
            setErrorFields(new Set(["name"]));
            notify.warning("Display Name is required.");
            return;
        }
        if (primaryEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(primaryEmail.trim())) {
            setErrorFields(new Set(["primaryEmail"]));
            notify.warning("Primary email must be valid.");
            return;
        }
        setErrorFields(new Set());

        try {
            setSaving(true);
            const payload: ProfileDto = {
                name: identity.name,
                roleTitle: roleData.title,
                location: presence.location,
                availability: presence.availability,
                osName: identity.osName,
                accountType: identity.accountType,
                access: roleData.access,
                roleDescription: roleData.description,
                primaryEmail: primaryEmail.trim() || null,
                professionalLinks: [
                    ...(linkedInUrl.trim() ? [{ label: "LinkedIn", url: linkedInUrl.trim() }] : []),
                    ...(githubUrl.trim() ? [{ label: "GitHub", url: githubUrl.trim() }] : []),
                    ...extraLinks.filter((link) => link.label.trim() && link.url.trim()),
                ],
                socialLinks: [],
            };

            const savedProfile = await adminProfileApi.updateProfile(payload);

            const nextProfile = buildOsProfile(savedProfile);
            setProfile(nextProfile);
            notify.success("OS profile updated successfully!");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to save profile"));
        } finally {
            setSaving(false);
        }
    }

    function clearError(field: string) {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete(field);
            return next;
        });
    }

    function addLink(type: "professional" | "social") {
        const blankLink: ContactLinkDto = { label: "", url: "" };
        if (type === "professional" || type === "social") {
            setExtraLinks((prev) => [...prev, blankLink]);
        }
    }

    function removeLink(type: "professional" | "social", index: number) {
        if (type === "professional" || type === "social") {
            setExtraLinks((prev) => prev.filter((_, currentIndex) => currentIndex !== index));
        }
    }

    function updateLink(
        type: "professional" | "social",
        index: number,
        field: keyof ContactLinkDto,
        value: string
    ) {
        if (type !== "professional" && type !== "social") {
            return;
        }
        setExtraLinks((prev) => {
            const next = [...prev];
            next[index] = { ...next[index], [field]: value };
            return next;
        });
    }

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-[var(--os-text)]/50 text-sm italic">
                Loading profile settings . . .
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto no-scrollbar px-4 sm:px-6 lg:px-10 py-8 text-[var(--os-text)]">
            <div className="max-w-3xl mx-auto space-y-10">

                {/* ── Header ──────────────────────────────────────────────── */}
                <header>
                    <h1 className="text-xl font-semibold text-[var(--os-text)]/80">
                        {ADMIN_HEADERS.PROFILE.title}
                    </h1>
                    <p className="text-sm text-[var(--os-text)]/65">
                        {ADMIN_HEADERS.PROFILE.subtitle}
                    </p>
                </header>

                {/* ── Identity ─────────────────────────────────────────────── */}
                <Section title="Identity" icon={<User size={15} />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <Field
                            label="Profile Name"
                            required
                            error={errorFields.has("name")}
                        >
                            <input
                                data-tooltip="ADMIN_PROFILE_NAME"
                                value={identity.name}
                                onChange={(e) => {
                                    setIdentity((p) => ({ ...p, name: e.target.value }));
                                    clearError("name");
                                }}
                                className={`${inputCls} ${errorFields.has("name")
                                    ? "ring-1 ring-red-500/50 border-red-500/70"
                                    : ""}`}
                                placeholder="John Doe"
                            />
                        </Field>

                        <Field label="OS Name">
                            <input
                                data-tooltip="ADMIN_PROFILE_OS_NAME"
                                value={identity.osName}
                                onChange={(e) =>
                                    setIdentity((p) => ({ ...p, osName: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="SrijanOS"
                            />
                        </Field>

                        <Field label="Account Type">
                            <input
                                data-tooltip="ADMIN_PROFILE_ACCOUNT_TYPE"
                                value={identity.accountType}
                                onChange={(e) =>
                                    setIdentity((p) => ({ ...p, accountType: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="Administrator"
                            />
                        </Field>

                    </div>
                </Section>

                {/* ── System Role ──────────────────────────────────────────── */}
                <Section title="System Role" icon={<Shield size={15} />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <Field label="Role Title">
                            <input
                                data-tooltip="ADMIN_PROFILE_ROLE_TITLE"
                                value={roleData.title}
                                onChange={(e) =>
                                    setRoleData((p) => ({ ...p, title: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="Portfolio Admin"
                            />
                        </Field>

                        <Field label="Access Level">
                            <input
                                data-tooltip="ADMIN_PROFILE_ACCESS"
                                value={roleData.access}
                                onChange={(e) =>
                                    setRoleData((p) => ({ ...p, access: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="Full Access"
                            />
                        </Field>

                        <Field label="Role Description" className="md:col-span-2">
                            <input
                                data-tooltip="ADMIN_PROFILE_ROLE_DESC"
                                value={roleData.description}
                                onChange={(e) =>
                                    setRoleData((p) => ({ ...p, description: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="Manages portfolio content and settings"
                            />
                        </Field>

                    </div>
                </Section>

                {/* ── Presence ─────────────────────────────────────────────── */}
                <Section title="Presence" icon={<MapPin size={15} />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <Field label="Based In">
                            <input
                                data-tooltip="ADMIN_PROFILE_LOCATION"
                                value={presence.location}
                                onChange={(e) =>
                                    setPresence((p) => ({ ...p, location: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="India"
                            />
                        </Field>

                        <Field label="Availability Status">
                            <input
                                data-tooltip="ADMIN_PROFILE_AVAILABILITY"
                                value={presence.availability}
                                onChange={(e) =>
                                    setPresence((p) => ({ ...p, availability: e.target.value }))
                                }
                                className={inputCls}
                                placeholder="Open to opportunities"
                            />
                        </Field>

                    </div>
                </Section>

                <Section title="Contacts" icon={<Terminal size={15} />}>
                    <div className="space-y-3">
                        <div className="rounded-xl border border-[var(--os-border)]/50 bg-[var(--os-hover)]/10 p-4 text-sm opacity-70">
                            Profile contacts are saved only to the Profile module. If none exist yet, the initial values are loaded from the global Contact module as fallback.
                        </div>

                        <Field
                            label="Primary Email"
                            error={errorFields.has("primaryEmail")}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`flex items-center justify-center w-10 h-10 rounded-xl border ${errorFields.has("primaryEmail")
                                    ? "border-red-500/50 bg-red-500/10"
                                    : "border-[var(--os-border)] bg-[var(--os-bg)]/40"
                                    }`}>
                                    <Mail size={16} className={errorFields.has("primaryEmail") ? "text-red-400" : "opacity-50"} />
                                </div>
                                <input
                                    value={primaryEmail}
                                    onChange={(event) => {
                                        setPrimaryEmail(event.target.value);
                                        clearError("primaryEmail");
                                    }}
                                    className={`${inputCls} ${errorFields.has("primaryEmail")
                                        ? "ring-1 ring-red-500/50 border-red-500/70"
                                        : ""}`}
                                    placeholder="you@example.com"
                                />
                            </div>
                        </Field>

                        <Field label="LinkedIn">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/40">
                                    <Linkedin size={16} className="opacity-60" />
                                </div>
                                <input
                                    value={linkedInUrl}
                                    onChange={(event) => setLinkedInUrl(event.target.value)}
                                    className={inputCls}
                                    placeholder="https://linkedin.com/in/username"
                                />
                            </div>
                        </Field>

                        <Field label="GitHub">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/40">
                                    <Github size={16} className="opacity-60" />
                                </div>
                                <input
                                    value={githubUrl}
                                    onChange={(event) => setGithubUrl(event.target.value)}
                                    className={inputCls}
                                    placeholder="https://github.com/username"
                                />
                            </div>
                        </Field>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="text-sm font-medium uppercase tracking-wider opacity-65">
                                    Additional Links
                                </div>
                                <button
                                    onClick={() => addLink("professional")}
                                    className="flex items-center gap-1 rounded-full bg-[var(--os-text)]/10 px-3 py-1 text-xs opacity-70 transition hover:opacity-100 cursor-pointer"
                                >
                                    <Plus size={12} />
                                    Add
                                </button>
                            </div>

                            {extraLinks.length === 0 && (
                                <div className="rounded-xl border border-dashed border-[var(--os-border)]/60 p-4 text-sm opacity-50">
                                    No additional links configured.
                                </div>
                            )}

                            {extraLinks.map((link, index) => (
                                <div
                                    key={`extra-link-${index}`}
                                    className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--os-border)]/60 p-4 md:grid-cols-[auto_0.9fr_1.8fr_auto]"
                                >
                                    <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/40">
                                        <Globe size={16} className="opacity-60" />
                                    </div>
                                    <input
                                        value={link.label}
                                        onChange={(event) => updateLink("professional", index, "label", event.target.value)}
                                        className={inputCls}
                                        placeholder="Label"
                                    />
                                    <input
                                        value={link.url}
                                        onChange={(event) => updateLink("professional", index, "url", event.target.value)}
                                        className={inputCls}
                                        placeholder="https://..."
                                    />
                                    <button
                                        onClick={() => removeLink("professional", index)}
                                        className="flex items-center justify-center rounded-xl border border-red-500/40 px-4 text-red-400 transition hover:bg-red-500/10 cursor-pointer"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* ── Save ─────────────────────────────────────────────────── */}
                <div className="pt-2">
                    <motion.button
                        data-tooltip="ADMIN_PROFILE_SAVE"
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50"
                    >
                        <Save size={16} />
                        {saving ? "Saving..." : "Save Profile"}
                    </motion.button>
                </div>

            </div>
        </div>
    );
}

// ─── Section ───────────────────────────────────────────────────────────────────
function Section({
    title, icon, children,
}: {
    title: string; icon?: React.ReactNode; children: React.ReactNode;
}) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium opacity-60 uppercase tracking-wider">
                {icon}
                {title}
            </div>
            <div className="pl-0.5">{children}</div>
        </div>
    );
}

// ─── Field Wrapper ─────────────────────────────────────────────────────────────
function Field({
    label, required, error, className = "", children,
}: {
    label: string; required?: boolean; error?: boolean;
    className?: string; children: React.ReactNode;
}) {
    return (
        <div className={`space-y-2 ${className}`}>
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

function normalizeLabel(label: string) {
    return label.trim().toLowerCase();
}
