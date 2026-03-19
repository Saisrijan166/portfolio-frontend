// src/components/apps/admin/AboutAdminApp.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    MapPin,
    Briefcase,
    Calendar,
    Image as ImageIcon,
    AlignLeft,
    Plus,
    Trash2,
} from "lucide-react";

import { adminPortfolioApi, getApiErrorMessage } from "@/lib/api";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";

interface Principle {
    title: string;
    description: string;
}

interface AboutState {
    name: string;
    roleTitle: string;
    bio: string;
    about: string;
    image: string;
    location: string;
    availability: string;
    experienceYears: string;
    principles: Principle[];
}

export default function AboutAdminApp() {
    const [aboutData, setAboutData] = useState<AboutState>({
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
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

    useEffect(() => {
        loadAboutData();
    }, []);

    async function loadAboutData() {
        try {
            setLoading(true);

            const data = await adminPortfolioApi.getProfile();

            setAboutData({
                name: data?.name || "",
                roleTitle: data?.roleTitle || "",
                bio: data?.bio || "",
                about: data?.about ? data.about.join("\n\n") : "",
                image: data?.image || "",
                location: data?.location || "",
                availability: data?.availability || "",
                experienceYears: data?.experienceYears || "",
                principles: data?.principles || [],
            });
        } catch (err) {
            notify.error(getApiErrorMessage(err, "Failed loading about settings"));
        } finally {
            setLoading(false);
        }
    }

    const setField =
        (field: keyof AboutState) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                setAboutData((prev) => ({ ...prev, [field]: e.target.value }));
                if (errorFields.has(field)) {
                    setErrorFields((prev) => {
                        const next = new Set(prev);
                        next.delete(field);
                        return next;
                    });
                }
            };

    function updatePrinciple(
        index: number,
        field: "title" | "description",
        value: string
    ) {
        const updated = [...aboutData.principles];
        updated[index] = { ...updated[index], [field]: value };
        setAboutData((p) => ({ ...p, principles: updated }));
    }

    function addPrinciple() {
        setAboutData((p) => ({
            ...p,
            principles: [...p.principles, { title: "", description: "" }],
        }));
    }

    function removePrinciple(index: number) {
        setAboutData((p) => ({
            ...p,
            principles: p.principles.filter((_, i) => i !== index),
        }));
    }

    async function saveAboutData() {
        if (!aboutData.name.trim()) {
            setErrorFields(new Set(["name"]));
            notify.error("Name is required");
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);

            const payload = {
                ...aboutData,
                about: aboutData.about
                    ? aboutData.about.split("\n\n").filter(Boolean)
                    : [],
            };

            await adminPortfolioApi.updateProfile(payload);

            notify.success("About settings updated successfully");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to update about settings"));
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center text-sm text-[var(--os-text)]/60">
                Loading about settings...
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto no-scrollbar px-6 lg:px-10 py-8 text-[var(--os-text)]">

            <div className="max-w-4xl mx-auto space-y-10">

                <header>
                    <h1 className="text-xl font-semibold text-[var(--os-text)]/80">{ADMIN_HEADERS.ABOUT.title}</h1>
                    <p className="text-sm text-[var(--os-text)]/65">
                        {ADMIN_HEADERS.ABOUT.subtitle}
                    </p>
                </header>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Full Name" icon={<User size={16} />} required error={errorFields.has("name")}>
                        <input
                            data-tooltip="ADMIN_ABOUT_NAME"
                            value={aboutData.name}
                            onChange={setField("name")}
                            className={`${inputCls} ${errorFields.has("name") ? "ring-1 ring-red-500/50 border-red-500/70" : ""}`}
                            placeholder="John Doe"
                        />
                    </Field>

                    <Field label="Role / Title" icon={<Briefcase size={16} />}>
                        <input
                            data-tooltip="ADMIN_ABOUT_ROLE"
                            value={aboutData.roleTitle}
                            onChange={setField("roleTitle")}
                            className={inputCls}
                            placeholder="Full Stack Developer"
                        />
                    </Field>

                    <Field label="Profile Image URL" icon={<ImageIcon size={16} />}>
                        <input
                            data-tooltip="ADMIN_ABOUT_IMAGE"
                            value={aboutData.image}
                            onChange={setField("image")}
                            className={inputCls}
                            placeholder="https://example.com/avatar.jpg"
                        />
                    </Field>
                </section>

                <Field label="Short Bio" icon={<AlignLeft size={16} />}>
                    <textarea
                        data-tooltip="ADMIN_ABOUT_BIO"
                        rows={3}
                        value={aboutData.bio}
                        onChange={setField("bio")}
                        className={`${inputCls} resize-none no-scrollbar`}
                        placeholder="Short introduction . . ."
                    />
                </Field>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Location" icon={<MapPin size={16} />}>
                        <input
                            data-tooltip="ADMIN_ABOUT_LOCATION"
                            value={aboutData.location}
                            onChange={setField("location")}
                            className={inputCls}
                            placeholder="Delhi, India"
                        />
                    </Field>

                    <Field label="Availability" icon={<Calendar size={16} />}>
                        <input
                            data-tooltip="ADMIN_ABOUT_AVAILABILITY"
                            value={aboutData.availability}
                            onChange={setField("availability")}
                            className={inputCls}
                            placeholder="Open to opportunities"
                        />
                    </Field>

                    <Field label="Experience" icon={<Calendar size={16} />}>
                        <input
                            data-tooltip="ADMIN_ABOUT_EXPERIENCE"
                            value={aboutData.experienceYears}
                            onChange={setField("experienceYears")}
                            className={inputCls}
                            placeholder="3+ years"
                        />
                    </Field>
                </section>

                <Field
                    label="About Me Text"
                    icon={<AlignLeft size={16} />}
                    hint="Separate paragraphs with a blank line."
                >
                    <textarea
                        data-tooltip="ADMIN_ABOUT_ABOUT_ME"
                        rows={7}
                        value={aboutData.about}
                        onChange={setField("about")}
                        className={`${inputCls} resize-none no-scrollbar`}
                        placeholder={"Paragraph 1 . . .\n\nParagraph 2 . . ."}
                    />
                </Field>

                <section className="space-y-4 border-t border-[var(--os-border)] pt-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm uppercase tracking-wider opacity-80 font-medium">
                            Principles
                        </h3>

                        <button
                            data-tooltip="ADMIN_ABOUT_ADD_PRINCIPLE"
                            onClick={addPrinciple}
                            className="active:translate-y-1 flex items-center gap-1 text-sm px-4 py-1.5 cursor-pointer rounded-md bg-[var(--os-hover)] hover:bg-[var(--os-hover)] hover:text-[var(--os-text)] transition"
                        >
                            <Plus size={16} /> Add
                        </button>
                    </div>

                    {aboutData.principles.length === 0 && (
                        <div className="text-center text-lg opacity-40 py-6 border border-dashed border-[var(--os-border)] rounded-xl">
                            No principles yet
                        </div>
                    )}

                    <div className="space-y-3">
                        {aboutData.principles.map((p: Principle, i: number) => (
                            <div
                                key={i}
                                className="relative border border-[var(--os-border)] rounded-xl p-4 bg-[var(--os-bg)]/30 space-y-3"
                            >
                                <button
                                    data-tooltip="ADMIN_ABOUT_REMOVE_PRINCIPLE"
                                    onClick={() => removePrinciple(i)}
                                    className="absolute right-4 top-4 text-red-400 hover:text-red-500 cursor-pointer"
                                >
                                    <Trash2 size={18} />
                                </button>

                                <input
                                    data-tooltip="ADMIN_ABOUT_PRINCIPLE_TITLE"
                                    value={p.title}
                                    onChange={(e) =>
                                        updatePrinciple(i, "title", e.target.value)
                                    }
                                    className={`${inputCls} !w-[50%]`}
                                    placeholder="Principle Title"
                                />

                                <textarea
                                    data-tooltip="ADMIN_ABOUT_PRINCIPLE_DESC"
                                    rows={2}
                                    value={p.description}
                                    onChange={(e) =>
                                        updatePrinciple(i, "description", e.target.value)
                                    }
                                    className={`${inputCls} resize-none no-scrollbar !w-[90%]`}
                                    placeholder="Principle description..."
                                />
                            </div>
                        ))}
                    </div>
                </section>

                <div className="pt-2">
                    <motion.button
                        data-tooltip="ADMIN_ABOUT_SAVE"
                        whileTap={{ scale: 0.8 }}
                        onClick={saveAboutData}
                        disabled={saving}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium hover:opacity-85 cursor-pointer disabled:opacity-50"
                    >
                        <Save size={16} />
                        {saving ? "Saving..." : "Save Changes"}
                    </motion.button>
                </div>

            </div>
        </div>
    );
}

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

function Field({
    label,
    icon,
    hint,
    required,
    error,
    children,
}: {
    label: string;
    icon?: React.ReactNode;
    hint?: string;
    required?: boolean;
    error?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className={`text-sm font-medium uppercase tracking-wider flex items-center gap-2 transition-colors ${error ? "text-red-400 opacity-100" : "opacity-70"}`}>
                {icon}
                {label}
                {required && <span className={`opacity-100 ${error ? "text-red-500" : "text-red-600"}`}>*</span>}
            </label>

            {children}

            {hint && <p className="text-[14px] opacity-50">{hint}</p>}
        </div>
    );
}
