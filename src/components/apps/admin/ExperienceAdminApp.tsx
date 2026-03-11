// src/components/apps/admin/ExperienceAdminApp.tsx
"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, X, Briefcase, GraduationCap, Check } from "lucide-react";
import { ExperienceDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

const emptyEntry: ExperienceDto = {
    company: "",
    roleTitle: "",
    duration: "",
    startYear: new Date().getFullYear(),
    endYear: new Date().getFullYear(),
    current: false,
    responsibilities: [],
    achievements: [],   // ✅ included
    skills: [],          // ✅ included
    academic: false,     // ✅ included
};

export default function ExperienceAdminApp() {
    const [entries, setEntries] = useState<ExperienceDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<ExperienceDto>(emptyEntry);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    // Tag input states
    const [skillInput, setSkillInput] = useState("");

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            setLoading(true);
            const data = await fetchMyPortfolio();
            if (data?.experiences) {
                setEntries(data.experiences);
            }
        } catch (e) {
            console.error("Failed to fetch experiences", e);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        const errors = new Set<string>();
        if (!form.company.trim()) errors.add("company");
        if (!form.roleTitle.trim()) errors.add("roleTitle");

        if (errors.size > 0) {
            setErrorFields(errors);
            notify.warning("Company and Role Title are required.");
            return;
        }

        setErrorFields(new Set());
        try {
            setSaving(true);
            let updatedEntries: ExperienceDto[];
            if (form.id) {
                updatedEntries = entries.map((e) => (e.id === form.id ? form : e));
            } else {
                updatedEntries = [...entries, form];
            }
            await apiClient.put(`/api/me/portfolio/experiences`, updatedEntries);
            clearMyPortfolioCache();
            setEntries(updatedEntries);
            setShowForm(false);
            setForm(emptyEntry);
            setSkillInput("");
            notify.success("Experience saved!");
        } catch (e) {
            notify.error("Failed to save experience.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (index: number) => {
        if (!confirm("Delete this experience?")) return;
        try {
            const updatedEntries = entries.filter((_, i) => i !== index);
            await apiClient.put(`/api/me/portfolio/experiences`, updatedEntries);
            clearMyPortfolioCache();
            setEntries(updatedEntries);
        } catch (e) {
            console.error("Failed to delete", e);
        }
    };

    const addSkillTag = () => {
        const trimmed = skillInput.trim();
        if (trimmed && !form.skills.includes(trimmed)) {
            setForm({ ...form, skills: [...form.skills, trimmed] });
            setSkillInput("");
        }
    };

    const removeSkillTag = (tag: string) => {
        setForm({ ...form, skills: form.skills.filter((s) => s !== tag) });
    };

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-[var(--os-text)]/50 text-sm italic">
                Scanning professional history . . .
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-6 overflow-x-hidden">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">{ADMIN_HEADERS.EXPERIENCE.title}</h1>
                    <p className="text-sm opacity-50 text-[var(--os-text)]">
                        {ADMIN_HEADERS.EXPERIENCE.subtitle}
                    </p>
                </div>
                {!showForm && (
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { setForm(emptyEntry); setSkillInput(""); setErrorFields(new Set()); setShowForm(true); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold cursor-pointer"
                    >
                        <Plus size={16} /> Add Experience
                    </motion.button>
                )}
            </div>


            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-6 rounded-2xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold">{form.id ? "Edit" : "New"} Entry</h2>
                            <button onClick={() => setShowForm(false)} className="opacity-50 hover:opacity-100">
                                <X size={20} />
                            </button>
                        </div>

                        {/* ✅ FIX: Academic toggle - was in DTO but never rendered */}
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--os-bg)] border border-[var(--os-border)]">
                            <button
                                type="button"
                                onClick={() => setForm({ ...form, academic: !form.academic })}
                                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${form.academic
                                    ? "bg-indigo-500 border-indigo-500"
                                    : "border-[var(--os-border)]"
                                    }`}
                            >
                                {form.academic && <Check size={12} className="text-white" />}
                            </button>
                            <div className="flex items-center gap-2">
                                <GraduationCap size={16} className="text-indigo-400 opacity-70" />
                                <span className="text-sm">This is an academic / education entry</span>
                            </div>
                        </div>

                        {/* Company + Role */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className={`text-xs font-medium uppercase tracking-wider transition-colors ${errorFields.has("company") ? "text-red-400 opacity-100" : "opacity-50"}`}>
                                    {form.academic ? "Institution Name" : "Company Name"} {errorFields.has("company") && <span className="text-red-500">*</span>}
                                </label>
                                <input
                                    type="text"
                                    value={form.company}
                                    onChange={(e) => {
                                        setForm({ ...form, company: e.target.value });
                                        if (errorFields.has("company")) {
                                            setErrorFields(prev => {
                                                const next = new Set(prev);
                                                next.delete("company");
                                                return next;
                                            });
                                        }
                                    }}
                                    className={`w-full bg-[var(--os-bg)] border rounded-xl px-4 py-2.5 outline-none transition-all focus:border-[var(--os-accent)] ${errorFields.has("company") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-xs font-medium uppercase tracking-wider transition-colors ${errorFields.has("roleTitle") ? "text-red-400 opacity-100" : "opacity-50"}`}>
                                    {form.academic ? "Degree / Program" : "Role Title"} {errorFields.has("roleTitle") && <span className="text-red-500">*</span>}
                                </label>
                                <input
                                    type="text"
                                    value={form.roleTitle}
                                    onChange={(e) => {
                                        setForm({ ...form, roleTitle: e.target.value });
                                        if (errorFields.has("roleTitle")) {
                                            setErrorFields(prev => {
                                                const next = new Set(prev);
                                                next.delete("roleTitle");
                                                return next;
                                            });
                                        }
                                    }}
                                    className={`w-full bg-[var(--os-bg)] border rounded-xl px-4 py-2.5 outline-none transition-all focus:border-[var(--os-accent)] ${errorFields.has("roleTitle") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                                />
                            </div>
                        </div>

                        {/* Duration + Current */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                    Duration (e.g. Jan 2020 – Dec 2021)
                                </label>
                                <input
                                    type="text"
                                    placeholder="Jan 2020 – Dec 2021"
                                    value={form.duration}
                                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                                    className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                />
                            </div>
                            <div className="space-y-2 flex items-center pt-8">
                                <label className="flex items-center gap-3 text-sm cursor-pointer select-none">
                                    <div
                                        className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${form.current
                                            ? "bg-[var(--os-accent)] border-[var(--os-accent)]"
                                            : "border-[var(--os-border)]"
                                            }`}
                                        onClick={() => setForm({ ...form, current: !form.current })}
                                    >
                                        {form.current && <Check size={14} className="text-white" />}
                                    </div>
                                    Currently Active
                                </label>
                            </div>
                        </div>

                        {/* Responsibilities */}
                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                Responsibilities (comma separated)
                            </label>
                            <textarea
                                rows={3}
                                value={form.responsibilities.join(", ")}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        responsibilities: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                                    })
                                }
                                className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--os-accent)] transition-all resize-none"
                                placeholder="Built feature X, Improved performance by Y%"
                            />
                        </div>

                        {/* ✅ FIX: Achievements field - was in DTO but never rendered */}
                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                Achievements (comma separated)
                            </label>
                            <textarea
                                rows={3}
                                value={(form.achievements || []).join(", ")}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        achievements: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                                    })
                                }
                                className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--os-accent)] transition-all resize-none"
                                placeholder="Published 3 papers, Reduced build time by 30%"
                            />
                        </div>

                        {/* ✅ FIX: Skills tags - was in DTO but never rendered */}
                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                Skills / Tech Used
                            </label>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {form.skills.map((tag) => (
                                    <span
                                        key={tag}
                                        className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--os-accent)]/20 text-[var(--os-accent)] text-xs border border-[var(--os-accent)]/30"
                                    >
                                        {tag}
                                        <button onClick={() => removeSkillTag(tag)} className="hover:text-red-500">
                                            <X size={12} />
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkillTag())}
                                    className="flex-1 bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2 text-sm outline-none focus:border-[var(--os-accent)]"
                                    placeholder="Add a skill (e.g. React)"
                                />
                                <button
                                    onClick={addSkillTag}
                                    className="px-4 py-2 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 text-sm transition-colors"
                                >
                                    Add
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-2">
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                disabled={saving}
                                className="px-8 py-2.5 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-semibold disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save Entry"}
                            </motion.button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-8 py-2.5 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {entries.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40 italic">
                                No records found.
                            </div>
                        ) : (
                            entries.map((entry, index) => (
                                <motion.div
                                    layout
                                    key={`${entry.id ?? ''}-${index}`}
                                    className="p-5 rounded-2xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] flex items-start gap-5 group relative"
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${entry.academic
                                        ? "bg-indigo-500/10 text-indigo-400"
                                        : "bg-[var(--os-accent)]/10 text-[var(--os-accent)]"
                                        }`}>
                                        {entry.academic ? <GraduationCap size={24} /> : <Briefcase size={24} />}
                                    </div>
                                    <div className="flex-1 space-y-1 overflow-hidden">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h3 className="font-semibold text-lg">{entry.company}</h3>
                                            {entry.current && (
                                                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/20">
                                                    Active
                                                </span>
                                            )}
                                            {entry.academic && (
                                                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/20">
                                                    Academic
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm opacity-70">{entry.roleTitle}</p>
                                        <p className="text-xs opacity-40">{entry.duration}</p>
                                        {entry.skills.length > 0 && (
                                            <div className="flex flex-wrap gap-1 pt-1">
                                                {entry.skills.map((s) => (
                                                    <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--os-accent)]/10 text-[var(--os-accent)] border border-[var(--os-accent)]/20">
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => { setForm(entry); setSkillInput(""); setErrorFields(new Set()); setShowForm(true); }}
                                            className="p-2 rounded-lg hover:bg-[var(--os-hover)] text-indigo-400 cursor-pointer"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(index)}
                                            className="p-2 rounded-lg hover:bg-red-500/20 text-red-500"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
