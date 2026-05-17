import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUsername } from "@/lib/username";
import { FileEdit, Loader2, AlertCircle, Download, FileCheck, Info } from "lucide-react";
import { notify } from "@/store/useGlobalNotifyStore";

export default function ResumeGeneratorApp() {
  const [status, setStatus] = useState<"idle" | "generating" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);

  const handleGenerate = async () => {
    try {
      setStatus("generating");
      setErrorMessage("");
      setPdfBlob(null);

      const username = getUsername();
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
      const response = await fetch(`${baseUrl}/api/public/portfolio/${username}/resume/generate`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to generate resume.");
      }

      const blob = await response.blob();
      setPdfBlob(blob);
      setStatus("success");
      notify.success("Resume generated successfully!");
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred.");
      setStatus("error");
      notify.error(err.message || "Failed to generate resume.");
    }
  };

  const handleDownload = () => {
    if (!pdfBlob) return;
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${getUsername()}_resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[var(--os-bg)] text-[var(--os-text)]">
      {/* Header matching ResumeAIApp style */}
      <div className="sticky top-0 z-10 px-3 lg:px-6 pt-8 lg:pt-2 pb-1 mt-1 lg:pb-3 border-b border-[var(--os-border)] bg-[var(--os-bg)]/90 backdrop-blur-xl">
        <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="flex items-center gap-2 text-[15px] font-bold capitalize sm:text-[16px] lg:text-[17px]">
              <FileEdit className="w-5 h-5 text-blue-400" />
              Resume Generator
            </h1>
            <p className="mt-1 text-[12px] text-[var(--os-text)] sm:text-[13px] lg:text-[13.5px]">
              Generate a professional, print-ready PDF resume directly from your portfolio data.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-4 sm:px-4 lg:px-6 lg:py-5 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {status === "idle" && (
            <motion.div key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center max-w-lg w-full space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-2 shadow-lg">
                <FileEdit size={32} />
              </div>
               <div>
                <h4 className="text-lg font-semibold text-[var(--os-text)]">Ready to Generate</h4>
                <p className="text-[13px] text-[var(--os-text)]/60 mt-1 mb-3 leading-relaxed">
                  RESUME IS GENERATED FROM YOUR LATEST PORTFOLIO CONTENT
                </p>
                <div className="flex items-start gap-2 bg-blue-500/10 border border-blue-500/20 p-2.5 rounded-lg text-left text-[var(--os-text)]/80 text-[14px] mb-2">
                  <Info className="w-3.5 h-4 mt-0.5 shrink-0 text-blue-500" />
                  <span>Important: Please make sure your portfolio content is completely filled out for the best results. Empty sections will be omitted.</span>
                </div>
              </div>
              <button
                onClick={handleGenerate}
                data-tooltip="RESUME_GEN_START"
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-base font-semibold shadow-md transition-all active:scale-95 w-[100%] border border-blue-500/50"
              >
                Start Generation
              </button>
            </motion.div>
          )}

          {status === "generating" && (
            <motion.div key="generating" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center max-w-sm w-full space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-2">
                <Loader2 size={32} className="animate-spin" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-[var(--os-text)]">Compiling PDF...</h4>
                <p className="text-[15px] text-[var(--os-text)]/60 mt-1">
                  Our servers are running pdflatex on your data right now. Please wait a few seconds.
                </p>
              </div>
            </motion.div>
          )}

          {status === "success" && (
            <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center max-w-sm w-full space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-2 shadow-lg">
                <FileCheck size={32} />
              </div>
               <div>
                <h4 className="text-lg font-semibold text-[var(--os-text)]">Generation Complete</h4>
                <p className="text-[15px] text-[var(--os-text)]/60 mt-1 mb-4 leading-relaxed">
                  Your resume has been successfully created. You can now download it directly to your device.
                </p>
              </div>
              <div className="w-full space-y-2">
                <button
                  onClick={handleDownload}
                  data-tooltip="RESUME_GEN_DOWNLOAD"
                  className="px-6 py-2.5 flex items-center justify-center gap-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-base font-semibold shadow-md transition-all active:scale-95 w-full border border-green-500/50"
                >
                  <Download size={18} />
                  Download PDF
                </button>
                <button
                  onClick={() => { setStatus("idle"); setPdfBlob(null); }}
                  data-tooltip="RESUME_GEN_AGAIN"
                  className="px-6 py-2.5 mt-2 rounded-lg border border-[var(--os-border)] hover:bg-[var(--os-hover)]/70 text-[var(--os-text)]/70 text-base font-medium transition-colors w-full"
                >
                  Generate Another
                </button>
              </div>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div key="error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center max-w-sm w-full space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-2 shadow-lg">
                <AlertCircle size={32} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-[var(--os-text)]">Generation Failed</h4>
                <p className="text-[13px] text-red-500 mt-1 mb-4 leading-relaxed">
                  {errorMessage}
                </p>
              </div>
              <button
                onClick={handleGenerate}
                className="px-6 py-2.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-sm font-semibold transition-all active:scale-95 w-full"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
