// src/components/apps/admin/SkillsAdminApp.tsx
"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, X, Code2, Brain } from "lucide-react";

import { SkillDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

const emptySkill: SkillDto = {
    name: "",
    domain: "",
    level: 0,
    isMetaSkill: false,
    metaDescription: "",
};

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

export default function SkillsAdminApp() {
    const [skills, setSkills] = useState<SkillDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState<SkillDto>(emptySkill);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            setLoading(true);
            const data = await fetchMyPortfolio();
            if (data?.skills) {
                setSkills(data.skills);
            }
        } catch (e) {
            console.error("Failed to fetch skills", e);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!form.name.trim()) {
            setErrorFields(new Set(["name"]));
            notify.warning("Skill name is required.");
            return;
        }

        setErrorFields(new Set());
        try {
            setSaving(true);
            // Auto-set isMetaSkill based on whether metaDescription is filled
            const submission: SkillDto = { ...form, isMetaSkill: !!form.metaDescription?.trim() };
            let updatedSkills: SkillDto[];

            if (form.id) {
                // ✅ FIX: ID-based update (was also ID-based before, kept consistent)
                updatedSkills = skills.map((s) => (s.id === form.id ? submission : s));
            } else {
                updatedSkills = [...skills, submission];
            }

            await apiClient.put(`/api/me/portfolio/skills`, updatedSkills);
            clearMyPortfolioCache();
            setSkills(updatedSkills);
            setShowForm(false);
            setForm(emptySkill);
            notify.success("Skill updated successfully!");
        } catch (e) {
            notify.error("Failed to save skill.");
        } finally {
            setSaving(false);
        }
    };

    // ✅ FIX: Use ID-based deletion when ID exists, fallback to index
    const handleDelete = async (skill: SkillDto, index: number) => {
        if (!confirm("Delete this skill?")) return;
        try {
            let updatedSkills: SkillDto[];
            if (skill.id) {
                updatedSkills = skills.filter((s) => s.id !== skill.id);
            } else {
                updatedSkills = skills.filter((_, i) => i !== index);
            }
            await apiClient.put(`/api/me/portfolio/skills`, updatedSkills);
            clearMyPortfolioCache();
            setSkills(updatedSkills);
        } catch (e) {
            console.error("Failed to delete", e);
        }
    };

    const grouped = skills.reduce((acc: Record<string, SkillDto[]>, skill) => {
        const domain = skill.isMetaSkill ? "Meta Skills" : skill.domain || "Technical";
        if (!acc[domain]) acc[domain] = [];
        acc[domain].push(skill);
        return acc;
    }, {});

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-[var(--os-text)]/50 text-sm italic">
                Scanning proficiency index . . .
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">{ADMIN_HEADERS.SKILLS.title}</h1>
                    <p className="text-sm opacity-50 text-[var(--os-text)]">
                        {ADMIN_HEADERS.SKILLS.subtitle}
                    </p>
                </div>
                {!showForm && (
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { setForm(emptySkill); setErrorFields(new Set()); setShowForm(true); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] text-sm font-semibold shadow-lg cursor-pointer"
                    >
                        <Plus size={16} /> Add Skill
                    </motion.button>
                )}
            </div>


            <AnimatePresence mode="wait">
                {showForm ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 rounded-2xl bg-[var(--os-hover)]/20 border border-[var(--os-border)] space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold">{form.id ? "Edit" : "New"} Skill Definition</h2>
                            <button onClick={() => setShowForm(false)} className="opacity-50 hover:opacity-100">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Left: Core fields */}
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className={`text-xs font-medium uppercase tracking-wider transition-colors ${errorFields.has("name") ? "text-red-400 opacity-100" : "opacity-50"}`}>
                                        Skill Name {errorFields.has("name") && <span className="text-red-500">*</span>}
                                    </label>
                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={(e) => {
                                            setForm({ ...form, name: e.target.value });
                                            if (errorFields.has("name")) {
                                                setErrorFields(prev => {
                                                    const next = new Set(prev);
                                                    next.delete("name");
                                                    return next;
                                                });
                                            }
                                        }}
                                        className={`w-full bg-[var(--os-bg)] border rounded-xl px-4 py-2.5 outline-none transition-all focus:border-[var(--os-accent)] ${errorFields.has("name") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                                        placeholder="React, Java, etc."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                        Domain / Group
                                    </label>
                                    <input
                                        type="text"
                                        value={form.domain}
                                        onChange={(e) => setForm({ ...form, domain: e.target.value })}
                                        className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-[var(--os-accent)] transition-all"
                                        placeholder="Frontend, Backend, Tools"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider opacity-50">
                                        Mastery Level
                                    </label>
                                    <div className="flex gap-2">
                                        {LEVELS.map((l, index) => (
                                            <button
                                                key={l}
                                                type="button"
                                                onClick={() => setForm({ ...form, level: index + 1 })}
                                                className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold uppercase transition-all ${form.level === index + 1
                                                    ? "bg-[var(--os-accent)] border-[var(--os-accent)] text-white shadow-lg"
                                                    : "bg-[var(--os-bg)] border-[var(--os-border)] opacity-60 hover:opacity-100"
                                                    }`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Meta skill */}
                            <div className="space-y-4">
                                <div className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/50 space-y-3">
                                    <div className="flex items-center gap-2 text-indigo-400">
                                        <Brain size={16} />
                                        <span className="text-xs font-bold uppercase tracking-widest">
                                            Cognitive / Meta Skill
                                        </span>
                                    </div>
                                    <p className="text-[11px] opacity-40">
                                        If this is a non-technical skill like "Problem Solving" or "Leadership",
                                        fill this field to separate it from the technical stack.
                                    </p>
                                    <textarea
                                        rows={4}
                                        value={form.metaDescription || ""}
                                        onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                                        className="w-full bg-black/20 border border-[var(--os-border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500/50 resize-none"
                                        placeholder="Detailed description of your meta proficiency..."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-[var(--os-border)]">
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                disabled={saving}
                                className="px-8 py-3 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-semibold disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Update Matrix"}
                            </motion.button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-8 py-3 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="space-y-12">
                        {skills.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--os-border)] rounded-2xl opacity-40 italic">
                                No skills defined yet.
                            </div>
                        ) : (
                            Object.entries(grouped).map(([domain, domainSkills]) => (
                                <div key={domain} className="space-y-4">
                                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--os-accent)] mb-4 pl-1">
                                        {domain}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {domainSkills.map((skill, index) => (
                                            <motion.div
                                                layout
                                                key={skill.id ?? `${domain}-${index}`}
                                                className="p-4 rounded-xl bg-[var(--os-hover)]/10 border border-[var(--os-border)] hover:bg-[var(--os-hover)]/30 transition-colors group flex items-center gap-4 relative"
                                            >
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${skill.isMetaSkill
                                                    ? "bg-indigo-500/10 text-indigo-400"
                                                    : "bg-[var(--os-accent)]/10 text-[var(--os-accent)]"
                                                    }`}>
                                                    {skill.isMetaSkill ? <Brain size={20} /> : <Code2 size={20} />}
                                                </div>
                                                <div className="flex-1 overflow-hidden">
                                                    <p className="font-mono text-xs font-bold line-clamp-1">{skill.name}</p>
                                                    {skill.level > 0 && (
                                                        <p className="text-[10px] opacity-40 uppercase tracking-widest mt-0.5">
                                                            {LEVELS[skill.level - 1]}
                                                        </p>
                                                    )}
                                                </div>
                                                {/* ✅ FIX: Pass full skill object to handleDelete for ID-based removal */}
                                                <div className="flex gap-1 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => { setForm(skill); setErrorFields(new Set()); setShowForm(true); }}
                                                        className="p-1.5 rounded-lg hover:bg-[var(--os-hover)] text-indigo-400 cursor-pointer"
                                                    >
                                                        <Edit2 size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(skill, index)}
                                                        className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-500"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
