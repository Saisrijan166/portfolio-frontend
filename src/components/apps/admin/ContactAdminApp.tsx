// src/components/apps/admin/ContactAdminApp.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Plus, Trash2, Mail, Linkedin, Github, Instagram, CheckCircle2, type LucideIcon } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { clearMyPortfolioCache, fetchMyPortfolio } from "@/lib/portfolioCache";
import { ContactDto, ContactLinkDto } from "@/lib/portfolio.types";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

export default function ContactAdminApp() {
    const [primaryEmail, setPrimaryEmail] = useState("");
    const [professional, setProfessional] = useState<ContactLinkDto[]>([]);
    const [social, setSocial] = useState<ContactLinkDto[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    useEffect(() => {
        const fetchContact = async () => {
            try {
                const data = await fetchMyPortfolio();
                if (data?.contact) {
                    setPrimaryEmail(data.contact.primaryEmail || "");
                    setProfessional(data.contact.professionalLinks || []);
                    setSocial(data.contact.socialLinks || []);
                }
            } catch (error) {
                console.error("Failed to load contact info", error);
            }
        };
        fetchContact();
    }, []);

    const iconMap: Record<string, LucideIcon> = {
        LinkedIn: Linkedin,
        GitHub: Github,
        Instagram: Instagram,
        Mail: Mail,
    };

    const handleSave = async () => {
        if (!primaryEmail.trim()) {
            setErrorFields(new Set(["primaryEmail"]));
            notify.error("Primary Email is required.");
            return;
        }

        setErrorFields(new Set());
        setIsSaving(true);
        try {
            const contactDto: ContactDto = {
                primaryEmail,
                professionalLinks: professional,
                socialLinks: social,
            };
            await apiClient.put("/api/me/portfolio/contact", contactDto);
            clearMyPortfolioCache();
            notify.success("Contact information saved!");
        } catch (error) {
            console.error("Failed to save contact", error);
            notify.error("Failed to save contact");
        } finally {
            setIsSaving(false);
        }
    };


    const addConnection = (type: "professional" | "social") => {
        const newItem: ContactLinkDto = { label: "New Link", url: "https://" };
        if (type === "professional") setProfessional([...professional, newItem]);
        else setSocial([...social, newItem]);
    };

    const removeConnection = (type: "professional" | "social", index: number) => {
        if (type === "professional") setProfessional(professional.filter((_, i) => i !== index));
        else setSocial(social.filter((_, i) => i !== index));
    };

    const updateConnection = (
        type: "professional" | "social",
        index: number,
        field: keyof ContactLinkDto,
        value: string
    ) => {
        if (type === "professional") {
            const updated = [...professional];
            updated[index] = { ...updated[index], [field]: value };
            setProfessional(updated);
        } else {
            const updated = [...social];
            updated[index] = { ...updated[index], [field]: value };
            setSocial(updated);
        }
    };

    const renderLinkRow = (
        items: ContactLinkDto[],
        type: "professional" | "social"
    ) =>
        items.map((item, idx) => {
            const IconComponent = iconMap[item.label];
            return (
                <div
                    key={idx}
                    className="flex gap-3 p-4 bg-[var(--os-hover)]/20 rounded-xl border border-[var(--os-border)] items-start"
                >
                    <div className="flex items-center justify-center bg-[var(--os-bg)] border border-[var(--os-border)] rounded-lg w-10 h-10 shrink-0 mt-1">
                        {IconComponent ? (
                            <IconComponent size={18} className="opacity-60" />
                        ) : (
                            <Plus size={18} className="opacity-20" />
                        )}
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase opacity-40 font-bold">Platform Label</label>
                            <input
                                value={item.label}
                                onChange={(e) => updateConnection(type, idx, "label", e.target.value)}
                                className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-md px-3 py-1.5 text-xs outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase opacity-40 font-bold">URL / Address</label>
                            <input
                                value={item.url}
                                onChange={(e) => updateConnection(type, idx, "url", e.target.value)}
                                className="w-full bg-[var(--os-bg)] border border-[var(--os-border)] rounded-md px-3 py-1.5 text-xs outline-none"
                            />
                        </div>
                    </div>
                    <button
                        onClick={() => removeConnection(type, idx)}
                        className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition mt-4"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            );
        });

    return (
        <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)] p-6 overflow-y-auto no-scrollbar">
            <div className="max-w-3xl mx-auto w-full space-y-8">

                {/* Header */}
                <header className="flex justify-between items-center border-b border-[var(--os-border)] pb-4">
                    <div>
                        <h2 className="text-xl font-semibold">{ADMIN_HEADERS.CONTACT.title}</h2>
                        <p className="text-sm opacity-60">{ADMIN_HEADERS.CONTACT.subtitle}</p>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-[var(--os-accent)] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? (
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            >
                                <Save size={18} />
                            </motion.div>
                        ) : (
                            <Save size={18} />
                        )}
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                </header>

                {/* Primary Email */}
                <section className="space-y-4">
                    <h3 className="text-sm font-medium uppercase tracking-wider opacity-50">Primary Contact</h3>
                    <div className="p-5 bg-[var(--os-hover)]/30 rounded-xl border border-[var(--os-border)]">
                        <div className="space-y-2">
                            <label className={`text-xs font-medium transition-colors ${errorFields.has("primaryEmail") ? "text-red-400 opacity-100" : "opacity-70"}`}>
                                Primary Email Address {errorFields.has("primaryEmail") && <span className="text-red-500">*</span>}
                            </label>
                            <div className="flex gap-3">
                                <div className={`flex items-center justify-center bg-[var(--os-bg)] border rounded-lg w-11 h-11 shrink-0 transition-colors ${errorFields.has("primaryEmail") ? "border-red-500/50" : "border-[var(--os-border)]"}`}>
                                    <Mail size={18} className={`transition-opacity ${errorFields.has("primaryEmail") ? "text-red-400 opacity-100" : "opacity-60"}`} />
                                </div>
                                <input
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
                                    className={`flex-1 bg-[var(--os-bg)] border rounded-lg px-4 py-2 text-sm outline-none transition focus:border-[var(--os-accent)] ${errorFields.has("primaryEmail") ? "ring-2 ring-red-500/50 border-red-500/50" : "border-[var(--os-border)]"}`}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Professional Links */}
                <section className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-sm font-medium uppercase tracking-wider opacity-50">
                            Professional Connections
                        </h3>
                        <button
                            onClick={() => addConnection("professional")}
                            className="text-xs flex items-center gap-1.5 opacity-60 hover:opacity-100 hover:text-[var(--os-accent)] transition"
                        >
                            <Plus size={14} /> Add Link
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {renderLinkRow(professional, "professional")}
                    </div>
                </section>

                {/* Social Links */}
                <section className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-sm font-medium uppercase tracking-wider opacity-50">Social Presence</h3>
                        <button
                            onClick={() => addConnection("social")}
                            className="text-xs flex items-center gap-1.5 opacity-60 hover:opacity-100 hover:text-[var(--os-accent)] transition"
                        >
                            <Plus size={14} /> Add Social
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {renderLinkRow(social, "social")}
                    </div>
                </section>

                <div className="h-10" />
            </div>
        </div>
    );
}
