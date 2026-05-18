import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUsername } from "@/lib/username";
import { FileEdit, Loader2, AlertCircle, Download, FileCheck, Info, FileText } from "lucide-react";
import { notify } from "@/store/useGlobalNotifyStore";

export default function ResumeGeneratorApp() {
  const [status, setStatus] = useState<"idle" | "generating" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [texBlob, setTexBlob] = useState<Blob | null>(null);

  const handleGenerate = async () => {
    try {
      setStatus("generating");
      setErrorMessage("");
      setPdfBlob(null);
      setTexBlob(null);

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

      try {
        const texResponse = await fetch(`${baseUrl}/api/public/portfolio/${username}/resume/generate/tex`);
        if (texResponse.ok) {
          const tBlob = await texResponse.blob();
          setTexBlob(tBlob);
        }
      } catch (err) {
        console.error("Failed to fetch tex source", err);
      }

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
 
  const handleDownloadTex = () => {
    if (!texBlob) {
      notify.error("LaTeX source not available.");
      return;
    }
    const url = URL.createObjectURL(texBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${getUsername()}_resume.tex`;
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
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-2 sm:px-6 lg:px-10 flex flex-col items-center justify-start">
        <div className="w-full max-w-5xl mx-auto my-auto py-4">
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-[var(--os-bg)]/60 backdrop-blur-xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[450px]"
              >
                {/* Left Pane (Controls) */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--os-border)] relative">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <span className="text-[11px] font-bold tracking-wider text-blue-400 uppercase">
                      PROFESSIONAL AND ATS-FRIENDLY RESUME GENERATED FROM YOUR LATEST PORTFOLIO CONTENT
                    </span>
                    
                    <div>
                      <h4 className="text-3xl font-extrabold text-[var(--os-text)] tracking-tight">Ready to Generate</h4>
                    </div>

                    <div className="flex items-start gap-3 bg-blue-500/5 border-l-4 border-blue-500 p-4 rounded-r-lg text-left text-[var(--os-text)]/80 text-[14px] w-full">
                      <Info className="w-5 h-5 mt-0.5 shrink-0 text-blue-500" />
                      <span>Important: Please make sure your portfolio content is completely filled out for the best results. Empty sections will be omitted.</span>
                    </div>

                    <button
                      onClick={handleGenerate}
                      data-tooltip="RESUME_GEN_START"
                      className="cursor-pointer group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white text-base font-bold shadow-lg shadow-blue-500/30 transition-all active:scale-95 w-full sm:w-auto flex items-center justify-center gap-2 overflow-hidden"
                    >
                      <span>Start Generation</span>
                      <FileEdit size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Right Pane (Preview) */}
                <div className="w-full lg:w-[320px] bg-[var(--os-hover)]/10 p-6 flex items-center justify-center">
                  <div className="relative w-full max-w-[240px] aspect-[1/1.4] bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl shadow-lg p-5 overflow-hidden group">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--os-hover)]"></div>
                        <div className="space-y-1.5 flex-1">
                          <div className="h-3 bg-[var(--os-text)]/20 rounded w-3/4"></div>
                          <div className="h-2 bg-[var(--os-text)]/10 rounded w-1/2"></div>
                        </div>
                      </div>
                      <div className="h-px bg-[var(--os-border)] my-3"></div>
                      <div className="space-y-1.5">
                        <div className="h-2 bg-[var(--os-text)]/15 rounded w-full"></div>
                        <div className="h-2 bg-[var(--os-text)]/15 rounded w-5/6"></div>
                        <div className="h-2 bg-[var(--os-text)]/15 rounded w-4/5"></div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </motion.div>
            )}

            {status === "generating" && (
              <motion.div
                key="generating"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-[var(--os-bg)]/60 backdrop-blur-xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[450px]"
              >
                {/* Left Pane (Controls) */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--os-border)] relative">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Loader2 size={24} className="animate-spin" />
                    </div>
                    
                    <div>
                      <h4 className="text-3xl font-extrabold text-[var(--os-text)] tracking-tight">Compiling PDF...</h4>
                      <p className="text-[15px] text-[var(--os-text)]/60 mt-1 leading-relaxed">
                        Our servers are running pdflatex on your data right now. Please wait a few seconds.
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="w-full bg-[var(--os-border)] h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-full w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Right Pane */}
                <div className="w-full lg:w-[320px] bg-[var(--os-hover)]/10 p-6 flex items-center justify-center">
                  <div className="relative w-full max-w-[240px] aspect-[1/1.4] bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl shadow-lg p-5 overflow-hidden flex flex-col items-center justify-center gap-4">
                    <Loader2 size={32} className="text-blue-500 animate-spin" />
                    <div className="w-full space-y-2 mt-2">
                      <div className="h-2 bg-[var(--os-text)]/10 rounded w-3/4 mx-auto"></div>
                      <div className="h-2 bg-[var(--os-text)]/10 rounded w-1/2 mx-auto"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {status === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-[var(--os-bg)]/60 backdrop-blur-xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[450px]"
              >
                {/* Left Pane (Controls) */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--os-border)] relative">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shadow-lg">
                      <FileCheck size={24} />
                    </div>
                    
                    <div>
                      <h4 className="text-3xl font-extrabold text-[var(--os-text)] tracking-tight">Generation Complete</h4>
                      <p className="text-[15px] text-[var(--os-text)]/60 mt-1 mb-4 leading-relaxed">
                        Your resume has been successfully created. You can now download it directly to your device.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                      <button
                        onClick={handleDownload}
                        data-tooltip="RESUME_GEN_DOWNLOAD"
                        className="cursor-pointer px-6 py-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white text-base font-bold shadow-lg shadow-green-500/20 transition-all active:scale-95 w-full border border-green-500/50 col-span-1 sm:col-span-2"
                      >
                        <Download size={18} />
                        Download PDF
                      </button>
                      <button
                        onClick={handleDownloadTex}
                        data-tooltip="RESUME_GEN_SOURCE_CODE"
                        className="cursor-pointer px-2 py-3 flex items-center justify-center gap-2 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/70 text-[var(--os-text)]/70 text-sm font-medium transition-colors w-full"
                      >
                        <FileText size={18} />
                        Download LaTeX
                      </button>
                      <button
                        onClick={() => { setStatus("idle"); setPdfBlob(null); setTexBlob(null); }}
                        data-tooltip="RESUME_GEN_AGAIN"
                        className="cursor-pointer px-4 py-3 rounded-xl border border-[var(--os-border)] hover:bg-[var(--os-hover)]/70 text-[var(--os-text)]/70 text-sm font-medium transition-colors w-full"
                      >
                        Generate Another
                      </button>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-start gap-2 bg-[var(--os-hover)]/20 p-3 rounded-lg text-left text-[var(--os-text)]/70 text-[13px] w-full mt-4">
                    <Info className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" />
                    <span>
                      <strong className="text-[var(--os-text)]/90">What is the LaTeX File ?</strong>
                      <br />
                      # This is the original <strong>.tex</strong> source file used to generate your resume PDF.
                      <br /># You can open and edit it in free online LaTeX editors like{" "}
                      <a
                        href="https://www.overleaf.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                        data-tooltip="RESUME_GEN_OVERLEAF"
                      >
                        Overleaf
                      </a>
                      {" "}to fully customize your resume layout, styling, fonts, sections, and content.
                      <br /># It is useful if you want advanced manual editing, version control, collaboration,
                      or need to regenerate the PDF later with custom changes.
                    </span>
                  </div>
                </div>

                {/* Right Pane */}
                <div className="w-full lg:w-[320px] bg-[var(--os-hover)]/10 p-6 flex items-center justify-center">
                  <div className="relative w-full max-w-[240px] aspect-[1/1.4] bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl shadow-lg p-5 overflow-hidden">
                    <div className="space-y-3 opacity-50">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--os-hover)]"></div>
                        <div className="space-y-1.5 flex-1">
                          <div className="h-3 bg-[var(--os-text)]/20 rounded w-3/4"></div>
                          <div className="h-2 bg-[var(--os-text)]/10 rounded w-1/2"></div>
                        </div>
                      </div>
                      <div className="h-px bg-[var(--os-border)] my-3"></div>
                      <div className="space-y-1.5">
                        <div className="h-2 bg-[var(--os-text)]/15 rounded w-full"></div>
                        <div className="h-2 bg-[var(--os-text)]/15 rounded w-5/6"></div>
                      </div>
                    </div>
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--os-bg)]/80 backdrop-blur-sm">
                      <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shadow-lg">
                        <FileCheck size={28} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-[var(--os-bg)]/60 backdrop-blur-xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[450px]"
              >
                {/* Left Pane (Controls) */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--os-border)] relative">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shadow-lg">
                      <AlertCircle size={24} />
                    </div>
                    
                    <div>
                      <h4 className="text-3xl font-extrabold text-[var(--os-text)] tracking-tight">Generation Failed</h4>
                      <p className="text-[14px] text-red-500 mt-2 leading-relaxed">
                        {errorMessage}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <button
                      onClick={handleGenerate}
                      className="cursor-pointer px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white text-base font-bold shadow-lg shadow-red-500/20 transition-all active:scale-95 w-full sm:w-auto"
                    >
                      Try Again
                    </button>
                  </div>
                </div>

                {/* Right Pane */}
                <div className="w-full lg:w-[320px] bg-[var(--os-hover)]/10 p-6 flex items-center justify-center">
                  <div className="relative w-full max-w-[240px] aspect-[1/1.4] bg-[var(--os-bg)] border border-[var(--os-border)] rounded-xl shadow-lg p-5 overflow-hidden flex flex-col items-center justify-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shadow-lg">
                      <AlertCircle size={28} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
