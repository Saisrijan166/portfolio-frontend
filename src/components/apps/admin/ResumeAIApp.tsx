"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Upload, FileText, CheckCircle, AlertCircle, X, RotateCcw,
    User, Mail, Phone, MapPin, Briefcase, GraduationCap, Code,
    Award, Link, BookOpen, Save, Sparkles, Loader2, ChevronDown,
    ChevronUp, Cpu, Zap, Database
} from "lucide-react";
import { ADMIN_HEADERS } from "@/constants/adminHeaders";
import { adminResumeAiApi, getApiErrorMessage } from "@/lib/api";
import type { ResumeParseResponse } from "@/lib/portfolio.types";

// ─── Constants ──────────────────────────────────────────────────────────────
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ACCEPTED_TYPES: Record<string, string> = {
    "application/pdf": "pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

const inputCls =
    "w-full bg-[var(--os-hover)]/30 border border-[var(--os-border)] rounded-xl px-4 py-2.5 outline-none focus:border-orange-500 transition-all text-sm";
const tagCls =
    "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-medium border border-orange-500/20";

type AppState = "upload" | "processing" | "preview";

// ─── Main ───────────────────────────────────────────────────────────────────
export default function ResumeAIApp() {
    const { title, subtitle } = ADMIN_HEADERS.RESUME_AI;

    const [state, setState] = useState<AppState>("upload");
    const [error, setError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [data, setData] = useState<ResumeParseResponse | null>(null);
    const [saving, setSaving] = useState(false);
    const [saveResult, setSaveResult] = useState<{ ok: boolean; msg: string } | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // ─── Collapsed sections ─────────────────────────────────────────────
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
    const toggle = (key: string) =>
        setCollapsed((p) => ({ ...p, [key]: !p[key] }));

    // ─── File validation ────────────────────────────────────────────────
    const validateFile = useCallback((f: File): string | null => {
        if (!Object.keys(ACCEPTED_TYPES).includes(f.type)) {
            return "Unsupported format. Please upload a PDF or DOCX file.";
        }
        if (f.size > MAX_FILE_SIZE) {
            return `File is too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB.`;
        }
        return null;
    }, []);

    // ─── File to base64 ────────────────────────────────────────────────
    const toBase64 = useCallback((f: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                // Remove data URL prefix like "data:application/pdf;base64,"
                const base64 = result.split(",")[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(f);
        });
    }, []);

    // ─── Upload and parse ───────────────────────────────────────────────
    const handleUpload = useCallback(async (selectedFile: File) => {
        const err = validateFile(selectedFile);
        if (err) {
            setError(err);
            return;
        }

        setFile(selectedFile);
        setError(null);
        setState("processing");
        setSaveResult(null);

        try {
            const base64 = await toBase64(selectedFile);
            const fileType = ACCEPTED_TYPES[selectedFile.type] || "pdf";
            const result = await adminResumeAiApi.parseResume({
                fileBase64: base64,
                fileType,
                fileName: selectedFile.name,
            });

            setData(result);
            setState("preview");
        } catch (e) {
            setError(getApiErrorMessage(e, "Failed to parse resume. Please try again."));
            setState("upload");
        }
    }, [validateFile, toBase64]);

    // ─── Drop handler ───────────────────────────────────────────────────
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) handleUpload(droppedFile);
    }, [handleUpload]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) handleUpload(selectedFile);
    }, [handleUpload]);

    // ─── Data mutation helpers ──────────────────────────────────────────
    const updateField = (field: keyof ResumeParseResponse, value: unknown) => {
        setData((prev) => prev ? { ...prev, [field]: value } : prev);
    };

    const updateSkill = (idx: number, value: string) => {
        if (!data?.skills) return;
        const newSkills = [...data.skills];
        newSkills[idx] = value;
        updateField("skills", newSkills);
    };

    const removeSkill = (idx: number) => {
        if (!data?.skills) return;
        updateField("skills", data.skills.filter((_, i) => i !== idx));
    };

    const addSkill = () => {
        updateField("skills", [...(data?.skills ?? []), ""]);
    };

    // ─── Reset ──────────────────────────────────────────────────────────
    const handleReset = () => {
        setState("upload");
        setFile(null);
        setData(null);
        setError(null);
        setSaveResult(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    // ─── Save ───────────────────────────────────────────────────────────
    const handleSave = async () => {
        if (!data) return;
        setSaving(true);
        setSaveResult(null);

        try {
            // For now, show the extracted data in the console and notify user
            // The actual save to individual admin APIs would be done here:
            // await adminProfileApi.updateProfile({ name, email, phone, ... })
            // await adminAboutApi.updateAbout({ bio, about, ... })
            // etc.
            console.log("Resume data to save:", data);

            // Simulate save delay for now 
            await new Promise(resolve => setTimeout(resolve, 800));

            setSaveResult({ ok: true, msg: "Resume data extracted successfully! Copy values to individual admin apps to save." });
        } catch (e) {
            setSaveResult({ ok: false, msg: getApiErrorMessage(e, "Save failed. Please try again.") });
        } finally {
            setSaving(false);
        }
    };

    // ─── Render ─────────────────────────────────────────────────────────
    return (
        <div className="flex flex-col h-full bg-[var(--os-bg)] text-[var(--os-text)]">
            {/* Header */}
            <div className="sticky top-0 z-10 px-2 lg:px-6 pt-5 lg:pb-4 pb-2 border-b border-[var(--os-border)] bg-[var(--os-bg)]/90 backdrop-blur-xl">
                <div className="flex items-center px-1 justify-between">
                    <div>
                        <h1 className="lg:text-[17px] text-[14.5px] font-bold flex items-center gap-2 capitalize lg:mt-0 mt-6">
                            <Sparkles className="w-5 h-5 text-orange-400" />
                            {title}
                        </h1>
                        <p className="lg:text-[13.5px] text-[12px] text-[var(--os-text)] mt-1">{subtitle}</p>
                    </div>
                    {state === "preview" && data && (
                        <div className="flex items-center gap-2">
                            {/* <ProviderBadge provider={data.provider} /> */}
                            <button onClick={handleReset}
                                className="flex items-center gap-1 lg:gap-1.5 px-1 py-1 lg:px-3 lg:py-1.5 rounded-lg lg:text-base text-xs
                                         border border-[var(--os-border)] hover:bg-[var(--os-hover)] transition-colors lg:mt-0 mt-1">
                                <RotateCcw className="lg:w-4 lg:h-4 w-3 h-3" />
                                Re-upload
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5 space-y-5">
                <AnimatePresence mode="wait">
                    {state === "upload" && (
                        <motion.div key="upload" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            <UploadZone
                                dragActive={dragActive}
                                error={error}
                                fileInputRef={fileInputRef}
                                onDrop={handleDrop}
                                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                onDragLeave={() => setDragActive(false)}
                                onFileChange={handleFileChange}
                                onClearError={() => setError(null)}
                            />
                        </motion.div>
                    )}

                    {state === "processing" && (
                        <motion.div key="processing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                            <ProcessingView fileName={file?.name ?? "document"} />
                        </motion.div>
                    )}

                    {state === "preview" && data && (
                        <motion.div key="preview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            className="space-y-4 lg:px-6 px-0">
                            {/* Identity */}
                            <CollapsibleSection title="Identity" icon={<User className="w-4 h-4" />}
                                collapsed={collapsed["identity"]} onToggle={() => toggle("identity")}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <Field label="Full Name" icon={<User className="w-3.5 h-3.5" />}>
                                        <input className={inputCls} value={data.name ?? ""} onChange={(e) => updateField("name", e.target.value)} />
                                    </Field>
                                    <Field label="Headline / Role" icon={<Briefcase className="w-3.5 h-3.5" />}>
                                        <input className={inputCls} value={data.headline ?? ""} onChange={(e) => updateField("headline", e.target.value)} />
                                    </Field>
                                    <Field label="Email" icon={<Mail className="w-3.5 h-3.5" />}>
                                        <input className={inputCls} type="email" value={data.email ?? ""} onChange={(e) => updateField("email", e.target.value)} />
                                    </Field>
                                    <Field label="Phone" icon={<Phone className="w-3.5 h-3.5" />}>
                                        <input className={inputCls} value={data.phone ?? ""} onChange={(e) => updateField("phone", e.target.value)} />
                                    </Field>
                                    <Field label="Location" icon={<MapPin className="w-3.5 h-3.5" />}>
                                        <input className={inputCls} value={data.location ?? ""} onChange={(e) => updateField("location", e.target.value)} />
                                    </Field>
                                    <Field label="Experience Years">
                                        <input className={inputCls} value={data.experienceYears ?? ""} onChange={(e) => updateField("experienceYears", e.target.value)} />
                                    </Field>
                                </div>
                            </CollapsibleSection>

                            {/* Summary & About */}
                            <CollapsibleSection title="Summary & About" icon={<BookOpen className="w-4 h-4" />}
                                collapsed={collapsed["summary"]} onToggle={() => toggle("summary")}>
                                <div className="space-y-3">
                                    <Field label="Short Bio">
                                        <textarea className={`${inputCls} min-h-[60px] resize-y`} rows={2}
                                            value={data.summary ?? ""} onChange={(e) => updateField("summary", e.target.value)} />
                                    </Field>
                                    <Field label="About (detailed)">
                                        <textarea className={`${inputCls} min-h-[100px] resize-y`} rows={4}
                                            value={(data.about ?? []).join("\n\n")}
                                            onChange={(e) => updateField("about", e.target.value.split("\n\n").filter(Boolean))} />
                                    </Field>
                                </div>
                            </CollapsibleSection>

                            {/* Skills */}
                            <CollapsibleSection title={`Skills (${data.skills?.length ?? 0})`} icon={<Code className="w-4 h-4" />}
                                collapsed={collapsed["skills"]} onToggle={() => toggle("skills")}>
                                <div className="flex flex-wrap gap-2">
                                    {(data.skills ?? []).map((skill, i) => (
                                        <span key={i} className={tagCls}>
                                            <input className="bg-transparent outline-none w-auto min-w-[40px] text-xs"
                                                style={{ width: `${Math.max(40, (skill?.length ?? 0) * 7 + 10)}px` }}
                                                value={skill ?? ""} onChange={(e) => updateSkill(i, e.target.value)} />
                                            <button onClick={() => removeSkill(i)}
                                                className="hover:text-red-400 transition-colors">
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    ))}
                                    <button onClick={addSkill}
                                        className="px-2.5 py-1 rounded-lg border border-dashed border-[var(--os-border)] 
                                                   text-xs text-[var(--os-text)] hover:text-orange-400 hover:border-orange-400/50 transition-colors">
                                        + Add
                                    </button>
                                </div>
                            </CollapsibleSection>

                            {/* Experience */}
                            {(data.experience?.length ?? 0) > 0 && (
                                <CollapsibleSection title={`Experience (${data.experience!.length})`}
                                    icon={<Briefcase className="w-4 h-4" />}
                                    collapsed={collapsed["experience"]} onToggle={() => toggle("experience")}>
                                    <div className="space-y-3">
                                        {data.experience!.map((exp, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-2">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <p className="font-semibold text-sm">{exp.roleTitle ?? "Role"}</p>
                                                        <p className="text-xs text-[var(--os-text)]">
                                                            {exp.company ?? "Company"} {exp.duration ? `· ${exp.duration}` : ""}
                                                            {exp.current && <span className="ml-1.5 text-green-400 text-[10px] font-medium">CURRENT</span>}
                                                        </p>
                                                    </div>
                                                    {exp.location && (
                                                        <span className="text-[10px] text-[var(--os-text)] flex items-center gap-1">
                                                            <MapPin className="w-3 h-3" /> {exp.location}
                                                        </span>
                                                    )}
                                                </div>
                                                {(exp.responsibilities?.length ?? 0) > 0 && (
                                                    <ul className="text-xs text-[var(--os-text)] space-y-1 pl-3.5">
                                                        {exp.responsibilities!.map((r, j) => (
                                                            <li key={j} className="list-disc">{r}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                                {(exp.skills?.length ?? 0) > 0 && (
                                                    <div className="flex flex-wrap gap-1 mt-1">
                                                        {exp.skills!.map((s, j) => (
                                                            <span key={j} className="px-1.5 py-0.5 rounded text-[10px] bg-[var(--os-hover)] text-[var(--os-text)]">
                                                                {s}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Education */}
                            {(data.education?.length ?? 0) > 0 && (
                                <CollapsibleSection title={`Education (${data.education!.length})`}
                                    icon={<GraduationCap className="w-4 h-4" />}
                                    collapsed={collapsed["education"]} onToggle={() => toggle("education")}>
                                    <div className="space-y-3">
                                        {data.education!.map((edu, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-1">
                                                <p className="font-semibold text-sm">{edu.degree ?? "Degree"}</p>
                                                <p className="text-xs text-[var(--os-text)]">
                                                    {edu.institute ?? "Institute"}
                                                    {edu.duration ? ` · ${edu.duration}` : ""}
                                                </p>
                                                {edu.level && (
                                                    <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-blue-500/15 text-blue-400 border border-blue-500/20 mt-1">
                                                        {edu.level}
                                                    </span>
                                                )}
                                                {edu.scoreLabel && edu.scoreValue && (
                                                    <p className="text-xs text-[var(--os-text)] mt-1">
                                                        {edu.scoreLabel}: <span className="text-[var(--os-fg)] font-medium">{edu.scoreValue}</span>
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Projects */}
                            {(data.projects?.length ?? 0) > 0 && (
                                <CollapsibleSection title={`Projects (${data.projects!.length})`}
                                    icon={<Code className="w-4 h-4" />}
                                    collapsed={collapsed["projects"]} onToggle={() => toggle("projects")}>
                                    <div className="space-y-3">
                                        {data.projects!.map((proj, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20 space-y-2">
                                                <div className="flex items-start justify-between gap-2">
                                                    <p className="font-semibold text-sm">{proj.name ?? "Project"}</p>
                                                    <div className="flex items-center gap-1.5">
                                                        {proj.type && (
                                                            <span className="px-1.5 py-0.5 rounded text-[10px] bg-purple-500/15 text-purple-400 border border-purple-500/20">
                                                                {proj.type}
                                                            </span>
                                                        )}
                                                        {proj.status && (
                                                            <span className="px-1.5 py-0.5 rounded text-[10px] bg-green-500/15 text-green-400 border border-green-500/20">
                                                                {proj.status}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                {proj.overview && (
                                                    <p className="text-xs text-[var(--os-text)]">{proj.overview}</p>
                                                )}
                                                {(proj.techStack?.length ?? 0) > 0 && (
                                                    <div className="flex flex-wrap gap-1">
                                                        {proj.techStack!.map((t, j) => (
                                                            <span key={j} className="px-1.5 py-0.5 rounded text-[10px] bg-orange-500/10 text-orange-400 border border-orange-500/15">
                                                                {t}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                                {(proj.liveLink || proj.sourceLink) && (
                                                    <div className="flex gap-3 mt-1">
                                                        {proj.liveLink && (
                                                            <a href={proj.liveLink} target="_blank" rel="noreferrer"
                                                                className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5">
                                                                <Link className="w-3 h-3" /> Live
                                                            </a>
                                                        )}
                                                        {proj.sourceLink && (
                                                            <a href={proj.sourceLink} target="_blank" rel="noreferrer"
                                                                className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5">
                                                                <Code className="w-3 h-3" /> Source
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Certifications */}
                            {(data.certifications?.length ?? 0) > 0 && (
                                <CollapsibleSection title={`Certifications (${data.certifications!.length})`}
                                    icon={<Award className="w-4 h-4" />}
                                    collapsed={collapsed["certs"]} onToggle={() => toggle("certs")}>
                                    <ul className="space-y-1.5">
                                        {data.certifications!.map((cert, i) => (
                                            <li key={i} className="flex items-center gap-2 text-xs text-[var(--os-text)]">
                                                <Award className="w-3 h-3 text-yellow-400 shrink-0" />
                                                {cert}
                                            </li>
                                        ))}
                                    </ul>
                                </CollapsibleSection>
                            )}

                            {/* Links */}
                            <CollapsibleSection title="Links" icon={<Link className="w-4 h-4" />}
                                collapsed={collapsed["links"]} onToggle={() => toggle("links")}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <Field label="LinkedIn">
                                        <input className={inputCls} value={data.linkedinUrl ?? ""} onChange={(e) => updateField("linkedinUrl", e.target.value)} />
                                    </Field>
                                    <Field label="GitHub">
                                        <input className={inputCls} value={data.githubUrl ?? ""} onChange={(e) => updateField("githubUrl", e.target.value)} />
                                    </Field>
                                    <Field label="Website">
                                        <input className={inputCls} value={data.websiteUrl ?? ""} onChange={(e) => updateField("websiteUrl", e.target.value)} />
                                    </Field>
                                </div>
                                {(data.otherLinks?.length ?? 0) > 0 && (
                                    <div className="mt-3 space-y-2">
                                        <p className="text-xs font-medium text-[var(--os-text)]">Other Links</p>
                                        {data.otherLinks!.map((link, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs">
                                                <span className="text-[var(--os-text)] w-20 shrink-0">{link.label}:</span>
                                                <a href={link.url} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline truncate">
                                                    {link.url}
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CollapsibleSection>

                            {/* Principles */}
                            {(data.principles?.length ?? 0) > 0 && (
                                <CollapsibleSection title={`Principles (${data.principles!.length})`}
                                    icon={<Sparkles className="w-4 h-4" />}
                                    collapsed={collapsed["principles"]} onToggle={() => toggle("principles")}>
                                    <div className="space-y-2">
                                        {data.principles!.map((p, i) => (
                                            <div key={i} className="p-3 rounded-xl border border-[var(--os-border)] bg-[var(--os-hover)]/20">
                                                <p className="font-semibold text-xs">{p.title}</p>
                                                <p className="text-xs text-[var(--os-text)] mt-0.5">{p.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {/* Save */}
                            {saveResult && (
                                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                                    className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-medium ${saveResult.ok ? "bg-green-500/10 text-green-400 border border-green-500/20"
                                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                                        }`}>
                                    {saveResult.ok ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                                    {saveResult.msg}
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom bar (preview mode) */}
            {state === "preview" && data && (
                <div className="sticky bottom-0 px-6 lg:px-10.5 py-4 border-t border-[var(--os-border)] bg-[var(--os-bg)]/90 backdrop-blur-xl">
                    <button onClick={handleSave} disabled={saving}
                        className="w-full flex items-center justify-center gap-2 px-6 py-2 rounded-xl
                                   bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-lg
                                   hover:from-orange-600 hover:to-amber-600 disabled:opacity-50 
                                   transition-all shadow-lg shadow-orange-500/20">
                        {saving ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                Confirm & Save All
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
}

// ─── Upload Zone ───────────────────────────────────────────────────────────
function UploadZone({
    dragActive, error, fileInputRef, onDrop, onDragOver, onDragLeave, onFileChange, onClearError,
}: {
    dragActive: boolean;
    error: string | null;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    onDrop: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: () => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClearError: () => void;
}) {
    return (
        <div className="flex flex-col items-center gap-5 pt-4">
            {/* Hero text */}
            <div className="text-center space-y-2">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/20 mb-2">
                    <Sparkles className="w-8 h-8 text-orange-400" />
                </div>
                <h2 className="text-[19px] font-bold">Upload Your Resume</h2>
                <p className="text-[14px] text-[var(--os-text)] max-w-sm leading-relaxed">
                    Drop your resume and let AI extract all your information.
                    You can review everything before saving.
                </p>
            </div>

            {/* Drop zone */}
            <div
                onDrop={onDrop}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full max-w-md cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center
                    transition-all duration-200
                    ${dragActive
                        ? "border-orange-500 bg-orange-500/10 scale-[1.02]"
                        : "border-[var(--os-border)] hover:border-orange-500/50 hover:bg-[var(--os-hover)]/30"
                    }`}
            >
                <Upload className={`w-12 h-12 mx-auto mb-3 transition-colors ${dragActive ? "text-orange-400" : "text-[var(--os-text)]"}`} />
                <p className="text-[15px] font-medium">
                    {dragActive ? "Drop to upload" : "Drag & drop your resume here"}
                </p>
                <p className="text-[15px] text-[var(--os-text)] mt-1">
                    or <span className="text-orange-400 underline underline-offset-2">browse files</span>
                </p>
                <p className="text-[13px] text-[var(--os-text)] mt-3">PDF, DOCX · Max 2MB</p>
                <input ref={fileInputRef} type="file" accept=".pdf,.docx" className="hidden" onChange={onFileChange} />
            </div>

            {/* Error */}
            {error && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 text-xs border border-red-500/20 max-w-md w-full">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span className="flex-1">{error}</span>
                    <button onClick={onClearError} className="hover:text-red-300 transition-colors">
                        <X className="w-3.5 h-3.5" />
                    </button>
                </motion.div>
            )}

            <div className="flex items-center -mt-1 text-[13px] text-[var(--os-text)] max-w-sm">
                Upload . Review . Done
            </div>
            {/* Provider info */}
            {/* <div className="flex items-center gap-4 text-[10px] text-[var(--os-text)] max-w-sm">
                <div className="flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-blue-400" />
                    <span>Gemini 2.0 Flash</span>
                </div>
                <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-green-400" />
                    <span>Groq Fallback</span>
                </div>
                <div className="flex items-center gap-1">
                    <Database className="w-3 h-3 text-purple-400" />
                    <span>Internal Parser</span>
                </div>
            </div> */}
        </div>
    );
}

// ─── Processing View ───────────────────────────────────────────────────────
function ProcessingView({ fileName }: { fileName: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-5 pt-16">
            <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
                <FileText className="w-8 h-8 text-orange-400 absolute inset-0 m-auto" />
            </div>
            <div className="text-center space-y-1.5">
                <h2 className="text-base font-bold">Analyzing your resume...</h2>
                <p className="text-xs text-[var(--os-text)]">
                    Reading <span className="text-[var(--os-fg)] font-medium">{fileName}</span>
                </p>
                <p className="text-[10px] text-[var(--os-text)]">
                    This usually takes 3–8 seconds
                </p>
            </div>

            {/* Animated steps */}
            <div className="space-y-2 text-xs text-[var(--os-text)] mt-4">
                {["Extracting document content", "Identifying structure & sections", "Parsing skills & experience", "Generating structured data"].map((step, i) => (
                    <motion.div key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 1.2 }}
                        className="flex items-center gap-2">
                        <motion.div
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                            className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                        {step}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

// ─── Provider Badge ─────────────────────────────────────────────────────────
function ProviderBadge({ provider }: { provider: string }) {
    const config: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
        gemini: { icon: <Cpu className="w-3 h-3" />, label: "Gemini 2.0", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        groq: { icon: <Zap className="w-3 h-3" />, label: "Groq", color: "text-green-400 bg-green-500/10 border-green-500/20" },
        internal: { icon: <Database className="w-3 h-3" />, label: "Internal", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    };

    const p = config[provider] ?? config.internal;

    return (
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium border ${p.color}`}>
            {p.icon} {p.label}
        </span>
    );
}

// ─── Collapsible Section ────────────────────────────────────────────────────
function CollapsibleSection({
    title, icon, collapsed, onToggle, children,
}: {
    title: string; icon: React.ReactNode; collapsed?: boolean;
    onToggle: () => void; children: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-[var(--os-border)] overflow-hidden">
            <button onClick={onToggle}
                className="w-full flex items-center gap-2 px-5 py-3 bg-[var(--os-hover)]/20 hover:bg-[var(--os-hover)]/40 transition-colors text-left">
                <span className="text-orange-400">{icon}</span>
                <span className="font-semibold text-sm flex-1">{title}</span>
                {collapsed ? <ChevronDown className="w-4 h-4 text-[var(--os-text)]" /> : <ChevronUp className="w-4 h-4 text-[var(--os-text)]" />}
            </button>
            <AnimatePresence>
                {!collapsed && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden">
                        <div className="px-5 py-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Field ──────────────────────────────────────────────────────────────────
function Field({
    label, icon, children,
}: {
    label: string; icon?: React.ReactNode; children: React.ReactNode;
}) {
    return (
        <div className="space-y-1">
            <label className="flex items-center gap-1 text-xs font-medium text-[var(--os-text)]">
                {icon}
                {label}
            </label>
            {children}
        </div>
    );
}
