// src/components/apps/PdfViewerApp.tsx

"use client";

import { memo, useRef } from "react";
import { motion } from "framer-motion";
import { PDFViewer } from "@/components/system/PDFViewer";
import { useDocumentViewerStore } from "@/store/useDocumentViewerStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { ChevronLeft } from "lucide-react";

const DocumentViewerApp = memo(function DocumentViewerApp() {
    const inputRef = useRef<HTMLInputElement>(null);
    const alertDialog = useConfirmationDialogStore((state) => state.alert);

    const { file, title, openDocument, clearDocument } = useDocumentViewerStore();

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;

        if (selected.type !== "application/pdf") {
            void alertDialog({
                title: "Unsupported file",
                message: "Only PDF files are supported.",
                confirmText: "OK",
            });
            e.target.value = "";
            return;
        }

        const url = URL.createObjectURL(selected);
        openDocument(url, selected.name);
    };

    if (!file) {
        return (
            <div className="flex flex-col items-center justify-center h-full w-full bg-[var(--os-bg)] text-[var(--os-text)] p-6">

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="text-lg font-medium opacity-80">
                        No document opened
                    </div>



                    <button
                        onClick={() => inputRef.current?.click()}
                        data-tooltip="OPEN_DOCUMENT"
                        className="
                            mt-4
                            px-4 py-2
                            rounded-md
                            border border-[var(--os-border)]
                            bg-[var(--os-bg)]
                            hover:bg-[var(--os-hover)]
                            transition
                            text-sm
                            cursor-pointer
                        "
                    >
                        Open Document
                    </button>
                    {/* <div className="text-sm opacity-60">
                        Select a file to view
                    </div> */}

                    <input
                        ref={inputRef}
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={handleFileSelect}
                    />
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

            {/* Header */}
            <div className="relative flex items-center justify-between shrink-0">

                <button
                    onClick={clearDocument}
                    data-tooltip="BACK"
                    className="
                        z-10 absolute top-1.5 left-1
                        flex items-center gap-1
                        px-2 py-0.5
                        rounded-md
                        hover:text-[var(--os-text)]/60
                        transition
                        cursor-pointer
                    "
                >
                    <ChevronLeft size={17} />
                    <span className="hidden sm:inline text-[13.5px]">Back</span>
                </button>
            </div>

            {/* PDF Area */}
            <div className="flex-1 overflow-hidden">
                <PDFViewer
                    src={file}
                    title={title ?? "Document Viewer"}
                />
            </div>

        </div>
    );
});

export default DocumentViewerApp;
