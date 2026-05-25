// src/components/apps/admin/AboutAdminApp.tsx
"use client";

import React, { memo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    Save,
    User,
    Briefcase,
    Image as ImageIcon,
    MapPin,
    Calendar,
    AlignLeft,
    Plus,
    Trash2,
} from "lucide-react";

import { adminAboutApi, getApiErrorMessage } from "@/lib/api";
import { DriveLinkHelper } from "@/components/apps/admin/DriveLinkHelper";
import {
    ADMIN_LIMITS,
    collectErrorFields,
    notifyValidationIssue,
    nullIfBlank,
    sanitizeStringArray,
    trimValue,
    validateListCount,
    validateMaxLength,
    validateRequired,
    type ValidationIssue,
} from "@/lib/adminValidation";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { notify } from "@/store/useGlobalNotifyStore";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { usePortfolio } from "@/context/PortfolioContext";
import { useAuthStore } from "@/store/useAuthStore";
import { isAdminUsername } from "@/lib/osName";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";

interface Principle {
    title: string;
    description: string;
}

interface AboutState {
    name: string;
    roleTitle: string;
    bio: string;
    image: string;
    location: string;
    availability: string;
    experienceYears: string;
    aboutText: string;
    principles: Principle[];
}

const AboutAdminApp = memo(function AboutAdminApp() {
    const { patchAbout, refresh } = usePortfolio();
    const authUser = useAuthStore((state) => state.user);
    const aboutTextLimit = isAdminUsername(authUser?.username)
        ? ADMIN_LIMITS.about.aboutText
        : ADMIN_LIMITS.shared.longText;
    const [aboutData, setAboutData] = useState<AboutState>({
        name: "",
        roleTitle: "",
        bio: "",
        image: "",
        location: "",
        availability: "",
        experienceYears: "",
        aboutText: "",
        principles: [],
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorFields, setErrorFields] = useState<Set<string>>(new Set());
    const fetchedRef = useRef(false);
    useEffect(() => {
        if (fetchedRef.current) {
            return;
        }
        fetchedRef.current = true;
        void loadAboutData();
    }, []);

    async function loadAboutData() {
        try {
            setLoading(true);

            const data = await adminAboutApi.getAbout();

            setAboutData({
                name: data?.name || "",
                roleTitle: data?.roleTitle || "",
                bio: data?.bio || "",
                image: data?.image || "",
                location: data?.location || "",
                availability: data?.availability || "",
                experienceYears: data?.experienceYears || "",
                aboutText: data?.about ? data.about.join("\n\n") : "",
                principles: data?.principles || [],
            });
        } catch (err) {
            notify.error(getApiErrorMessage(err, "Failed loading about content"));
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
        const aboutParagraphs = sanitizeStringArray(aboutData.aboutText.split("\n\n"));
        const principles = aboutData.principles
            .map((principle) => ({
                title: trimValue(principle.title),
                description: trimValue(principle.description),
            }))
            .filter((principle) => principle.title || principle.description);

        const issues: ValidationIssue[] = [];

        validateRequired(issues, "name", aboutData.name, "Name");
        validateRequired(issues, "roleTitle", aboutData.roleTitle, "Your role");
        validateRequired(issues, "aboutText", aboutData.aboutText, "About me text");

        validateMaxLength(issues, "name", aboutData.name, ADMIN_LIMITS.shared.shortText, "Name");
        validateMaxLength(issues, "roleTitle", aboutData.roleTitle, ADMIN_LIMITS.shared.shortText, "Your role");
        validateMaxLength(issues, "bio", aboutData.bio, ADMIN_LIMITS.about.shortBio, "Short bio");
        validateMaxLength(issues, "image", aboutData.image, ADMIN_LIMITS.shared.url, "Profile image URL");
        validateMaxLength(issues, "location", aboutData.location, ADMIN_LIMITS.shared.shortText, "Location");
        validateMaxLength(issues, "availability", aboutData.availability, 30, "Availability");
        validateMaxLength(issues, "experienceYears", aboutData.experienceYears, ADMIN_LIMITS.shared.shortText, "Experience");
        validateMaxLength(issues, "aboutText", aboutData.aboutText, aboutTextLimit, "About me text");
        validateListCount(issues, "aboutText", aboutParagraphs, ADMIN_LIMITS.about.maxParagraphs, "About paragraphs");
        validateListCount(issues, "principles", principles, ADMIN_LIMITS.about.maxPrinciples, "Principles");

        principles.forEach((principle, index) => {
            validateRequired(issues, `principles.${index}.title`, principle.title, `Principle ${index + 1} title`);
            validateRequired(issues, `principles.${index}.description`, principle.description, `Principle ${index + 1} description`);
            validateMaxLength(
                issues,
                `principles.${index}.title`,
                principle.title,
                ADMIN_LIMITS.about.principleTitle,
                `Principle ${index + 1} title`
            );
            validateMaxLength(
                issues,
                `principles.${index}.description`,
                principle.description,
                ADMIN_LIMITS.about.principleDescription,
                `Principle ${index + 1} description`
            );
        });

        if (issues.length > 0) {
            setErrorFields(collectErrorFields(issues));
            notifyValidationIssue(issues);
            return;
        }

        setErrorFields(new Set());

        try {
            setSaving(true);

            const payload = {
                name: nullIfBlank(aboutData.name),
                roleTitle: nullIfBlank(aboutData.roleTitle),
                bio: nullIfBlank(aboutData.bio),
                image: nullIfBlank(aboutData.image),
                location: nullIfBlank(aboutData.location),
                availability: nullIfBlank(aboutData.availability),
                experienceYears: nullIfBlank(aboutData.experienceYears),
                about: aboutParagraphs,
                principles,
            };

            const saved = await adminAboutApi.updateAbout(payload);
            patchAbout(saved);
            await refresh();
            notify.success("About content updated successfully");
        } catch (err: unknown) {
            notify.error(getApiErrorMessage(err, "Failed to update about content"));
        } finally {
            setSaving(false);
        }
    }

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<AboutAdminSkeleton />}>
            <div className="h-full overflow-y-auto no-scrollbar px-6 lg:px-10 py-8 text-[var(--os-text)]">

                <div className="max-w-4xl mx-auto space-y-10">

                    <header>
                        <h1 className="text-xl font-semibold text-[var(--os-text)]/80">{ADMIN_HEADERS.ABOUT.title}</h1>
                        <p className="text-sm text-[var(--os-text)]/65">
                            {ADMIN_HEADERS.ABOUT.subtitle}
                        </p>
                    </header>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Name" required icon={<User size={16} />} error={errorFields.has("name")}>
                            <input
                                data-tooltip="ADMIN_ABOUT_NAME"
                                value={aboutData.name}
                                onChange={setField("name")}
                                maxLength={ADMIN_LIMITS.shared.shortText}
                                className={`${inputCls} capitalize ${errorFields.has("name")
                                    ? "ring-1 ring-red-500/50 border-red-500/70"
                                    : ""}`}
                                placeholder="Name"
                            />
                            <AdminCharacterCount value={aboutData.name} max={ADMIN_LIMITS.shared.shortText} />
                        </Field>

                        <Field
                            label="Your Role"
                            icon={<Briefcase size={16} />}
                            required
                            error={errorFields.has("roleTitle")}
                        >
                            <input
                                data-tooltip="ADMIN_ABOUT_ROLE"
                                value={aboutData.roleTitle}
                                onChange={(event) => {
                                    setField("roleTitle")(event);
                                }}
                                maxLength={ADMIN_LIMITS.shared.shortText}
                                className={`${inputCls} capitalize ${errorFields.has("roleTitle")
                                    ? "ring-1 ring-red-500/50 border-red-500/70"
                                    : ""}`}
                                placeholder="Full-Stack Developer • Creative Technologist"
                            />
                            <AdminCharacterCount value={aboutData.roleTitle} max={ADMIN_LIMITS.shared.shortText} />
                        </Field>

                        <Field label="Short Bio" icon={<AlignLeft size={16} />} className="md:col-span-2">
                            <textarea
                                data-tooltip="ADMIN_ABOUT_BIO"
                                rows={3}
                                value={aboutData.bio}
                                onChange={setField("bio")}
                                maxLength={ADMIN_LIMITS.about.shortBio}
                                className={`${inputCls} no-scrollbar`}
                                placeholder="A concise portfolio introduction..."
                            />
                            <AdminCharacterCount value={aboutData.bio} max={ADMIN_LIMITS.about.shortBio} />
                        </Field>

                        <Field label={<span className="flex items-center gap-2">Profile Image URL <DriveLinkHelper /></span>} icon={<ImageIcon size={16} />} className="md:col-span-2">
                            <input
                                data-tooltip="ADMIN_ABOUT_IMAGE"
                                value={aboutData.image}
                                onChange={setField("image")}
                                maxLength={ADMIN_LIMITS.shared.url}
                                className={inputCls}
                                placeholder="https://example.com/avatar.jpg"
                            />
                            <AdminCharacterCount value={aboutData.image} max={ADMIN_LIMITS.shared.url} />
                        </Field>

                        <Field label="Location" icon={<MapPin size={16} />}>
                            <input
                                data-tooltip="ADMIN_ABOUT_LOCATION"
                                value={aboutData.location}
                                onChange={setField("location")}
                                maxLength={ADMIN_LIMITS.about.shortTags}
                                className={`${inputCls} capitalize`}
                                placeholder="India"
                            />
                            <AdminCharacterCount value={aboutData.location} max={ADMIN_LIMITS.about.shortTags} />
                        </Field>

                        <Field label="Experience" icon={<Briefcase size={16} />}>
                            <input
                                data-tooltip="ADMIN_ABOUT_EXPERIENCE"
                                value={aboutData.experienceYears}
                                onChange={setField("experienceYears")}
                                maxLength={ADMIN_LIMITS.about.shortTags}
                                className={inputCls}
                                placeholder="3+ Years"
                            />
                            <AdminCharacterCount value={aboutData.experienceYears} max={ADMIN_LIMITS.about.shortTags} />
                        </Field>

                        <Field label="Availability" icon={<Calendar size={16} />}>
                            <input
                                data-tooltip="ADMIN_ABOUT_AVAILABILITY"
                                value={aboutData.availability}
                                onChange={setField("availability")}
                                maxLength={30}
                                className={`${inputCls} capitalize`}
                                placeholder="Open to opportunities"
                            />
                            <AdminCharacterCount value={aboutData.availability} max={30} />
                        </Field>
                    </section>

                    <Field
                        label="About Me Text"
                        icon={<AlignLeft size={16} />}
                        hint="Separate paragraphs with a blank line."
                        required
                        error={errorFields.has("aboutText")}
                    >
                        <textarea
                            data-tooltip="ADMIN_ABOUT_ABOUT_ME"
                            rows={10}
                            value={aboutData.aboutText}
                            onChange={(event) => {
                                setField("aboutText")(event);
                            }}
                            maxLength={aboutTextLimit}
                            className={`${inputCls} no-scrollbar ${errorFields.has("aboutText")
                                ? "ring-1 ring-red-500/50 border-red-500/70"
                                : ""}`}
                            placeholder={"Paragraph 1 . . .\n\nParagraph 2 . . ."}
                        />
                        <AdminCharacterCount value={aboutData.aboutText} max={aboutTextLimit} />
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
                                        data-tooltip="ADMIN_COMMON_REMOVE"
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
                                        maxLength={ADMIN_LIMITS.about.principleTitle}
                                        className={`${inputCls} !w-[50%] capitalize`}
                                        placeholder="Clarity First, Continuous Improvement . . ."
                                    />
                                    <AdminCharacterCount value={p.title} max={ADMIN_LIMITS.about.principleTitle} className="!w-[50%] -mt-2" />

                                    <textarea
                                        data-tooltip="ADMIN_ABOUT_PRINCIPLE_DESC"
                                        rows={2}
                                        value={p.description}
                                        onChange={(e) =>
                                            updatePrinciple(i, "description", e.target.value)
                                        }
                                        maxLength={ADMIN_LIMITS.about.principleDescription}
                                        className={`${inputCls} resize-none no-scrollbar !w-[90%]`}
                                        placeholder="A short description of the principle . . ."
                                    />
                                    <AdminCharacterCount value={p.description} max={ADMIN_LIMITS.about.principleDescription} className="!w-[90%] -mt-2" />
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
        </SkeletonWrapper>
    );
});

export default AboutAdminApp;

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";

function Field({
    label,
    icon,
    hint,
    required,
    error,
    className,
    children,
}: {
    label: React.ReactNode;
    icon?: React.ReactNode;
    hint?: string;
    required?: boolean;
    error?: boolean;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={`space-y-2 ${className || ""}`}>
            <label className={`text-sm font-medium uppercase tracking-wider flex items-center gap-2 transition-colors ${error ? "text-red-400 opacity-100" : "opacity-70"}`}>
                {icon}
                {label}
                {required && <span className={`opacity-100 ${error ? "text-red-500" : "text-red-600"}`}>*</span>}
            </label>

            {children}

            {hint && <p className="text-[14px] opacity-50 -mt-4">{hint}</p>}
        </div>
    );
}

// ─── About Skeleton ────────────────────────────────────────────────────────────
function AboutAdminSkeleton() {
    return (
        <div className="h-full overflow-y-auto no-scrollbar px-6 lg:px-10 py-8 text-[var(--os-text)] pointer-events-none select-none">
            <div className="max-w-4xl mx-auto space-y-10">
                <header className="space-y-2">
                    <Skeleton className="h-7 w-48" />
                    <Skeleton className="h-5 w-72" />
                </header>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={`space-y-2 ${(i === 3 || i === 4) ? 'md:col-span-2' : ''}`}>
                            <div className="flex items-center gap-2">
                                <Skeleton className="h-4 w-4" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                            <Skeleton className={`h-[44px] w-full rounded-xl ${(i === 3 || i === 4) ? 'md:h-[88px]' : ''}`} />
                        </div>
                    ))}
                </section>

                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-[240px] w-full rounded-xl" />
                </div>

                <section className="space-y-4 border-t border-[var(--os-border)] pt-6">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-[34px] w-20 rounded-md" />
                    </div>

                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="border border-[var(--os-border)] rounded-xl p-4 bg-[var(--os-bg)]/30 space-y-3">
                                <Skeleton className="h-[44px] w-[50%] rounded-xl" />
                                <Skeleton className="h-[66px] w-[90%] rounded-xl" />
                            </div>
                        ))}
                    </div>
                </section>

                <div className="pt-2">
                    <Skeleton className="h-[48px] w-40 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
