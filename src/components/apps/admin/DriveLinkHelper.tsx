"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, FolderPlus, Link as LinkIcon, Share2, UploadCloud, X, HelpCircle } from "lucide-react";

export function DriveLinkHelper() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            <button
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 hover:text-orange-400 bg-orange-400/25 hover:bg-orange-400/20 px-2 py-1 rounded-md transition-colors cursor-pointer"
                data-tooltip="NEED_TO_UPLOAD_A_FILE"
            >
                <HelpCircle size={14} />
                <span>Upload a file URL?</span>
            </button>

            {mounted && createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                        >
                            <motion.div
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="modal-title"
                                initial={{ scale: 0.95, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.95, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-[95vw] max-w-lg max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)] shadow-2xl relative z-50"
                            >
                                <div className="flex items-center justify-between shrink-0 border-b border-[var(--os-border)] p-4 bg-[var(--os-hover)]/10">
                                    <div className="flex items-center gap-2">
                                        <Cloud size={20} className="text-orange-400" />
                                        <h3 id="modal-title" className="font-semibold text-lg text-[var(--os-text)]">Steps For Links</h3>
                                    </div>
                                    <button
                                        aria-label="Close modal"
                                        onClick={() => setIsOpen(false)}
                                        className="rounded-lg p-1.5 text-[var(--os-text)]/50 hover:bg-[var(--os-hover)] hover:text-[var(--os-text)] transition cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="p-5 sm:p-6 space-y-6 text-sm text-[var(--os-text)]/90 overflow-y-auto no-scrollbar">
                                    <p className="leading-relaxed opacity-80">
                                        <span className="font-semibold text-orange-400">You can use platforms (fast and organized) like Cloudinary, Google Photos (easiest for images), Google Drive, Dropbox, GitHub, AWS S3, GCP, etc.</span> <br />
                                        Recommended example steps to host media (images, PDFs, videos) on Google Drive which is simple and easy.
                                        <br />Follow these steps to generate a public link in Google Drive:
                                    </p>

                                    <div className="space-y-4">
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center gap-1 mt-0.5">
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 font-bold">1</div>
                                                <div className="w-px flex-1 bg-border/50 bg-[var(--os-border)]"></div>
                                            </div>
                                            <div className="space-y-1 pb-4">
                                                <div className="flex items-center gap-2 font-semibold">
                                                    <FolderPlus size={16} className="text-[var(--os-text)]/60" />
                                                    Create a Portfolio Folder
                                                </div>
                                                <p className="opacity-70 leading-relaxed">
                                                    Go to your Google Drive and create a dedicated folder named <span className="font-mono bg-[var(--os-hover)] px-1 py-0.5 rounded text-xs select-all">Portfolio</span> (or any name you like).
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center gap-1 mt-0.5">
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 font-bold">2</div>
                                                <div className="w-px flex-1 bg-border/50 bg-[var(--os-border)]"></div>
                                            </div>
                                            <div className="space-y-1 pb-4">
                                                <div className="flex items-center gap-2 font-semibold">
                                                    <UploadCloud size={16} className="text-[var(--os-text)]/60" />
                                                    Upload Your File
                                                </div>
                                                <p className="opacity-70 leading-relaxed">
                                                    Upload the file (image, PDF, video) you want to link into this new folder.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center gap-1 mt-0.5">
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 font-bold">3</div>
                                                <div className="w-px flex-1 bg-border/50 bg-[var(--os-border)]"></div>
                                            </div>
                                            <div className="space-y-1 pb-4">
                                                <div className="flex items-center gap-2 font-semibold">
                                                    <Share2 size={16} className="text-[var(--os-text)]/60" />
                                                    Make the Folder Public
                                                </div>
                                                <p className="opacity-70 leading-relaxed">
                                                    Right-click the <span className="font-semibold">folder</span>, select <strong>Share</strong>, and change General Access from "Restricted" to <strong className="text-orange-400">"Anyone with the link"</strong>.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center gap-1 mt-0.5">
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 font-bold">4</div>
                                            </div>
                                            <div className="space-y-1 pb-2">
                                                <div className="flex items-center gap-2 font-semibold">
                                                    <LinkIcon size={16} className="text-[var(--os-text)]/60" />
                                                    Get the Link
                                                </div>
                                                <p className="opacity-70 leading-relaxed">
                                                    Right-click your <span className="font-semibold">uploaded file</span>, click <strong>Share</strong> {"->"} <strong>Copy link</strong>. Paste that URL here.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-[var(--os-border)] p-4 bg-[var(--os-hover)]/10 flex justify-end">
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="px-5 py-2 rounded-xl bg-[var(--os-text)] text-[var(--os-bg)] font-medium text-sm hover:opacity-90 transition cursor-pointer"
                                    >
                                        Got it!
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}
