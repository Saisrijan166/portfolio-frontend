// src/components/apps/admin/ProfileAdminApp.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    MapPin,
    Shield,
    Terminal,
} from "lucide-react";

import { useProfileStore } from "@/store/useProfileStore";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

// ─── Shared input style ────────────────────────────────────────────────────────
const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function ProfileAdminApp() {
    const { profile, setProfile } = useProfileStore();
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // ── Local state — mirrors ProfileStore shape ───────────────────────────────
    // This app manages OS-level identity (shown in ProfileSettings / ProfileApp).
    // Portfolio content (name, bio, about paragraphs) is managed in AboutAdminApp.
    const [identity, setIdentity] = useState({ ...profile.identity });
    const [roleData, setRoleData] = useState({ ...profile.role });
    const [presence, setPresence] = useState({ ...profile.presence });

    // ── Save — writes to Zustand store only (OS client-side state) ─────────────
    function handleSave() {
        if (!identity.name?.trim()) {
            setErrorFields(new Set(["name"]));
            notify.warning("Display Name is required.");
            return;
        }
        setErrorFields(new Set());

        setProfile({
            identity,
            role: roleData,
            presence,
            contacts: profile.contacts, // contacts managed in ContactAdminApp
        });
        notify.success("OS profile updated successfully!");
    }

    function clearError(field: string) {
        setErrorFields((prev) => {
            const next = new Set(prev);
            next.delete(field);
            return next;
        });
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

                {/* ── Contact links note ────────────────────────────────────── */}
                <div className="flex items-start gap-3 rounded-xl border border-[var(--os-border)]/50 bg-[var(--os-hover)]/10 p-4 text-sm">
                    <Terminal size={15} className="mt-0.5 shrink-0 opacity-50" />
                    <p className="opacity-60 leading-relaxed">
                        Social and professional contact links are managed in the{" "}
                        <span className="font-semibold opacity-100 text-[var(--os-text)]">
                            Contact Editor
                        </span>
                        . They will automatically appear in the contacts section of this profile.
                    </p>
                </div>

                {/* ── Save ─────────────────────────────────────────────────── */}
                <div className="pt-2">
                    <motion.button
                        data-tooltip="ADMIN_PROFILE_SAVE"
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer"
                    >
                        <Save size={16} />
                        Save Profile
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