// src/components/apps/admin/ProfileAdminApp.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    MapPin,
    Shield,
    Terminal,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import { buildOsProfile } from "@/lib/osProfileAdapter";
import { useProfileStore } from "@/store/useProfileStore";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

// ─── Shared input style ────────────────────────────────────────────────────────
const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function ProfileAdminApp() {
    const { profile, setProfile } = useProfileStore();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // ── Local state — mirrors ProfileStore shape ───────────────────────────────
    // This app manages the system-facing OS profile.
    // Portfolio-facing about content is managed in AboutAdminApp.
    const [identity, setIdentity] = useState({ ...profile.identity });
    const [roleData, setRoleData] = useState({ ...profile.role });
    const [presence, setPresence] = useState({ ...profile.presence });

    useEffect(() => {
        void loadProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function loadProfile() {
        try {
            setLoading(true);
            const profileData = await adminPortfolioApi.getProfile();
            const hydrated = buildOsProfile(profileData);
            setProfile(hydrated);
            setIdentity(hydrated.identity);
            setRoleData(hydrated.role);
            setPresence(hydrated.presence);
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
        setErrorFields(new Set());

        try {
            setSaving(true);
            const savedProfile = await adminPortfolioApi.updateProfile({
                name: identity.name,
                roleTitle: roleData.title,
                location: presence.location,
                availability: presence.availability,
                osName: identity.osName,
                accountType: identity.accountType,
                access: roleData.access,
                roleDescription: roleData.description,
            });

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
                            label="Display Name"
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
                                placeholder="AntiGravity OS"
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
                            Contact links are sourced from the Contact module and shown here as part of the system profile view.
                        </div>

                        {profile.contacts.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-[var(--os-border)]/60 p-4 text-sm opacity-50">
                                No contact links configured yet.
                            </div>
                        ) : (
                            profile.contacts.map((contact) => {
                                const Icon = contact.icon;

                                return (
                                    <div
                                        key={contact.id}
                                        className="flex items-center justify-between rounded-xl border border-[var(--os-border)]/60 px-4 py-3 text-sm"
                                    >
                                        <div>
                                            <div className="font-medium">{contact.label}</div>
                                            <div className="opacity-60">{contact.value}</div>
                                        </div>
                                        <Icon size={16} className="opacity-55" />
                                    </div>
                                );
                            })
                        )}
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
