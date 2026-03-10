// src/components/apps/admin/AboutAdminApp.tsx
"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { motion } from "framer-motion";
import { Save, User, MapPin, Briefcase, Calendar, Image as ImageIcon, AlignLeft } from "lucide-react";

// ─── State mirrors backend ProfileDto exactly ─────────────────────────────────
// Backend fields: name | roleTitle | bio | image | location | availability | experienceYears
interface ProfileState {
    name: string;
    roleTitle: string;
    bio: string;           // Short bio
    about: string;         // Long "About Me" text — paragraphs separated by \n\n
    image: string;
    location: string;
    availability: string;
    experienceYears: string;
    principles: { title: string; description: string }[];
}

export default function AboutAdminApp() {
    const [profile, setProfile] = useState<ProfileState>({
        name: "",
        roleTitle: "",
        bio: "",
        about: "",
        image: "",
        location: "",
        availability: "",
        experienceYears: "",
        principles: [],
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    useEffect(() => { fetchProfile(); }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const data = await fetchMyPortfolio();
            if (data?.profile) {
                const p = data.profile;
                setProfile({
                    name: p.name ?? "",
                    roleTitle: p.roleTitle ?? "",
                    bio: p.bio ?? "",
                    about: p.about ? p.about.join("\n\n") : "",
                    image: p.image ?? "",
                    location: p.location ?? "",
                    availability: p.availability ?? "",
                    experienceYears: p.experienceYears ?? "",
                    principles: p.principles ?? [],
                });
            }
        } catch (err) {
            console.error("Failed to fetch profile", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!profile.name.trim()) {
            setMessage({ type: "error", text: "Name is required." });
            return;
        }
        try {
            setSaving(true);
            setMessage({ type: "", text: "" });

            const payload = {
                ...profile,
                about: profile.about ? profile.about.split("\n\n").filter(Boolean) : [],
            };

            await apiClient.put("/api/me/portfolio/profile", payload);
            clearMyPortfolioCache();
            setMessage({ type: "success", text: "About page updated successfully!" });
        } catch (err) {
            console.error("Failed to save profile", err);
            setMessage({ type: "error", text: "Failed to update profile." });
        } finally {
            setSaving(false);
            setTimeout(() => setMessage({ type: "", text: "" }), 3000);
        }
    };

    const set = (key: keyof ProfileState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setProfile((prev) => ({ ...prev, [key]: e.target.value }));

    const handlePrincipleChange = (index: number, field: "title" | "description", value: string) => {
        const newPrinciples = [...profile.principles];
        newPrinciples[index] = { ...newPrinciples[index], [field]: value };
        setProfile((prev) => ({ ...prev, principles: newPrinciples }));
    };

    const addPrinciple = () => {
        setProfile((prev) => ({
            ...prev,
            principles: [...prev.principles, { title: "", description: "" }],
        }));
    };

    const removePrinciple = (index: number) => {
        setProfile((prev) => ({
            ...prev,
            principles: prev.principles.filter((_, i) => i !== index),
        }));
    };

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-[var(--os-text)]/50 text-sm">
                Loading about data...
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-10 max-w-3xl mx-auto space-y-8 overflow-y-auto no-scrollbar">

            <div className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight">About Editor</h1>
                <p className="text-sm opacity-50">Edit your public-facing About page.</p>
            </div>

            {message.text && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-xl text-sm border ${message.type === "success"
                        ? "bg-green-500/10 border-green-500/20 text-green-500"
                        : "bg-red-500/10 border-red-500/20 text-red-500"
                        }`}
                >
                    {message.text}
                </motion.div>
            )}

            <div className="space-y-6">

                {/* Name + Role Title */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Full Name" icon={<User size={13} />} required>
                        <input value={profile.name} onChange={set("name")}
                            className={inputCls} placeholder="John Doe" />
                    </Field>
                    <Field label="Role / Title" icon={<Briefcase size={13} />}>
                        <input value={profile.roleTitle} onChange={set("roleTitle")}
                            className={inputCls} placeholder="Full Stack Developer" />
                    </Field>
                </div>

                {/* Image URL + Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Profile Image URL" icon={<ImageIcon size={13} />}>
                        <input type="url" value={profile.image} onChange={set("image")}
                            className={inputCls} placeholder="https://example.com/avatar.png" />
                    </Field>
                    <Field label="Location" icon={<MapPin size={13} />}>
                        <input value={profile.location} onChange={set("location")}
                            className={inputCls} placeholder="San Francisco, CA" />
                    </Field>
                </div>

                {/* Availability + Experience Years */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Availability" icon={<Calendar size={13} />}>
                        <input value={profile.availability} onChange={set("availability")}
                            className={inputCls} placeholder="Open to opportunities" />
                    </Field>
                    <Field label="Experience" icon={<Calendar size={13} />}>
                        <input value={profile.experienceYears} onChange={set("experienceYears")}
                            className={inputCls} placeholder="3+ years" />
                    </Field>
                </div>

                {/* Short Bio */}
                <Field
                    label='Short Bio'
                    icon={<AlignLeft size={13} />}
                >
                    <textarea
                        rows={3}
                        value={profile.bio}
                        onChange={set("bio")}
                        className={`${inputCls} resize-none`}
                        placeholder={"A brief description about yourself..."}
                    />
                </Field>

                {/* About — long about text */}
                <Field
                    label='About Me Text'
                    icon={<AlignLeft size={13} />}
                    hint="Use a blank line between paragraphs to create separate sections."
                >
                    <textarea
                        rows={7}
                        value={profile.about}
                        onChange={set("about")}
                        className={`${inputCls} resize-none`}
                        placeholder={"Paragraph one about yourself...\n\nParagraph two about yourself..."}
                    />
                </Field>

                {/* Principles Section */}
                <div className="space-y-4 pt-4 border-t border-[var(--os-border)]/50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60 flex items-center gap-1.5"><AlignLeft size={13} /> Principles</h3>
                            <p className="text-[11px] opacity-40 mt-0.5">Define your core work principles or philosophy.</p>
                        </div>
                        <button
                            onClick={addPrinciple}
                            className="text-xs px-3 py-1.5 bg-[var(--os-hover)] rounded-md font-medium text-[var(--os-text)]/80 hover:bg-[var(--os-accent)]/80 hover:text-white transition-colors"
                        >
                            + Add Principle
                        </button>
                    </div>

                    <div className="space-y-3">
                        {profile.principles.map((principle, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-[var(--os-border)]/50 bg-[var(--os-bg)]/30 space-y-3 relative">
                                <button
                                    onClick={() => removePrinciple(idx)}
                                    className="absolute -top-2 -right-2 p-1.5 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500/20 transition-colors"
                                    title="Remove Principle"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                </button>

                                <input
                                    value={principle.title}
                                    onChange={(e) => handlePrincipleChange(idx, "title", e.target.value)}
                                    className={inputCls}
                                    placeholder="Principle Title (e.g. Clarity First)"
                                />
                                <textarea
                                    rows={2}
                                    value={principle.description}
                                    onChange={(e) => handlePrincipleChange(idx, "description", e.target.value)}
                                    className={`${inputCls} resize-none`}
                                    placeholder="Brief description of this principle..."
                                />
                            </div>
                        ))}
                        {profile.principles.length === 0 && (
                            <div className="text-center py-6 border border-dashed border-[var(--os-border)]/50 rounded-xl text-xs opacity-40">
                                No principles added yet.
                            </div>
                        )}
                    </div>
                </div>

                <div className="pt-2">
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-2 px-7 py-3 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                    >
                        <Save size={16} />
                        {saving ? "Saving..." : "Save Changes"}
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

// ─── Shared input style ───────────────────────────────────────────────────────
const inputCls = "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all text-sm";

// ─── Field wrapper ────────────────────────────────────────────────────────────
function Field({ label, icon, hint, required, children }: {
    label: string;
    icon?: React.ReactNode;
    hint?: string;
    required?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider opacity-50 flex items-center gap-1.5">
                {icon}{label}{required && <span className="text-orange-500 ml-0.5">*</span>}
            </label>
            {children}
            {hint && <p className="text-[11px] opacity-40 mt-1">{hint}</p>}
        </div>
    );
}
