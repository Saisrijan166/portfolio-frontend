// src/components/apps/admin/ProfileAdminApp.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, User, MapPin, Shield, Terminal, Link, Plus, Trash2 } from "lucide-react";
import { useProfileStore } from "@/store/useProfileStore";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

// ─── Types mirror OS_PROFILE_DEFAULTS shape ───────────────────────────────────
interface ContactLink {
    id: string;
    label: string;
    value: string;
    href: string;
    icon: any;
}

export default function ProfileAdminApp() {
    const { profile, setProfile } = useProfileStore();
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // Local editable state — initialized from store
    const [identity, setIdentity] = useState({ ...profile.identity });
    const [roleData, setRoleData] = useState({ ...profile.role });
    const [presence, setPresence] = useState({ ...profile.presence });

    const handleSave = () => {
        if (!identity.name?.trim()) {
            setErrorFields(new Set(["name"]));
            notify.warning("Display Name is required.");
            return;
        }

        setErrorFields(new Set());
        // Update the zustand store — ProfileSettings reads from this store
        setProfile({
            identity,
            role: roleData,
            presence,
            contacts: profile.contacts, // contacts unchanged for now
        });
        notify.success("Profile updated successfully!");
    };

    return (
        <div className="p-6 lg:p-10 max-w-3xl mx-auto space-y-8 overflow-y-auto no-scrollbar">

            <div className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight">{ADMIN_HEADERS.PROFILE.title}</h1>
                <p className="text-sm opacity-50">
                    {ADMIN_HEADERS.PROFILE.subtitle}
                </p>
            </div>


            {/* ── IDENTITY ────────────────────────────────────────────────────── */}
            <Section title="Identity" icon={<User size={15} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Display Name" error={errorFields.has("name")}>
                        <input
                            value={identity.name}
                            onChange={(e) => {
                                setIdentity({ ...identity, name: e.target.value });
                                if (errorFields.has("name")) {
                                    setErrorFields(prev => {
                                        const next = new Set(prev);
                                        next.delete("name");
                                        return next;
                                    });
                                }
                            }}
                            className={`${inputCls} ${errorFields.has("name") ? "ring-2 ring-red-500/50 border-red-500/50" : ""}`}
                            placeholder="John Doe"
                        />
                    </Field>
                    <Field label="OS Name">
                        <input
                            value={identity.osName}
                            onChange={(e) => setIdentity({ ...identity, osName: e.target.value })}
                            className={inputCls}
                            placeholder="AntiGravity OS"
                        />
                    </Field>
                    <Field label="Account Type">
                        <input
                            value={identity.accountType}
                            onChange={(e) => setIdentity({ ...identity, accountType: e.target.value })}
                            className={inputCls}
                            placeholder="Administrator"
                        />
                    </Field>
                </div>
            </Section>

            {/* ── ROLE ────────────────────────────────────────────────────────── */}
            <Section title="System Role" icon={<Shield size={15} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Role Title">
                        <input
                            value={roleData.title}
                            onChange={(e) => setRoleData({ ...roleData, title: e.target.value })}
                            className={inputCls}
                            placeholder="Portfolio Admin"
                        />
                    </Field>
                    <Field label="Access Level">
                        <input
                            value={roleData.access}
                            onChange={(e) => setRoleData({ ...roleData, access: e.target.value })}
                            className={inputCls}
                            placeholder="Full Access"
                        />
                    </Field>
                    <Field label="Role Description" className="md:col-span-2">
                        <input
                            value={roleData.description}
                            onChange={(e) => setRoleData({ ...roleData, description: e.target.value })}
                            className={inputCls}
                            placeholder="Manages portfolio content and settings"
                        />
                    </Field>
                </div>
            </Section>

            {/* ── PRESENCE ────────────────────────────────────────────────────── */}
            <Section title="Presence" icon={<MapPin size={15} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Based In">
                        <input
                            value={presence.location}
                            onChange={(e) => setPresence({ ...presence, location: e.target.value })}
                            className={inputCls}
                            placeholder="India"
                        />
                    </Field>
                    <Field label="Availability Status">
                        <input
                            value={presence.availability}
                            onChange={(e) => setPresence({ ...presence, availability: e.target.value })}
                            className={inputCls}
                            placeholder="Open to opportunities"
                        />
                    </Field>
                </div>
            </Section>

            {/* ── NOTE: Contact links ───────────────────────────────────────── */}
            <div className="rounded-xl border border-[var(--os-border)]/50 p-4 text-sm opacity-60 flex items-start gap-3">
                <Terminal size={16} className="mt-0.5 shrink-0" />
                <p>
                    Social and professional contact links are managed in the{" "}
                    <span className="font-semibold opacity-100">Contact Editor</span>.
                    They will automatically appear in the contacts section of this profile.
                </p>
            </div>

            <div className="pt-2">
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex items-center gap-2 px-7 py-3 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                    <Save size={16} />
                    Save Profile
                </motion.button>
            </div>
        </div>
    );
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const inputCls = "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all text-sm";

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium opacity-60 uppercase tracking-wider">
                {icon}
                {title}
            </div>
            <div className="pl-1">{children}</div>
        </div>
    );
}

function Field({ label, children, error, className = "" }: { label: string; children: React.ReactNode; error?: boolean; className?: string }) {
    return (
        <div className={`space-y-2 ${className}`}>
            <label className={`text-xs font-medium uppercase tracking-wider transition-colors ${error ? "text-red-400 opacity-100" : "opacity-50"}`}>
                {label} {error && <span className="text-red-500">*</span>}
            </label>
            {children}
        </div>
    );
}