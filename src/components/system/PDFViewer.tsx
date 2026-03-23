// src/components/system/PDFViewer.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useDeviceType } from "@/hooks/useDeviceType";
import { type ParsedResumeSource, validateResumeSource } from "@/lib/resumeDocument";

type PDFViewerProps = {
  src: string;
  title?: string;
};

export function PDFViewer({ src, title }: PDFViewerProps) {
  const { isMobile } = useDeviceType();
  const validation = validateResumeSource(src);

  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full text-center p-6 space-y-4">

        <div className="text-sm opacity-70">
          Open the document in full screen for the best experience.
        </div>

        {validation.valid ? (
          <a
            href={validation.normalized}
            target="_blank"
            rel="noopener noreferrer"
            className="
              px-4 py-2
              rounded-md
              border border-[var(--os-border)]
              hover:bg-[var(--os-hover)]
              transition
              text-sm
            "
          >
            Open PDF
          </a>
        ) : (
          <div className="text-xs text-red-400">
            {validation.message || "This document URL is invalid."}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full bg-[var(--os-bg)] text-[var(--os-text)]">

      {/* Header */}
      {title && (
        <div className="justify-center flex px-4 py-2 border-b border-[var(--os-border)] text-[12px] lg:text-[14px] font-medium opacity-80 font-mono">
          {title}
        </div>
      )}

      {/* Viewer */}
      <div className="relative flex-1">
        {!src && (
          <ViewerState
            title="Document not found"
            description="No document URL is configured yet."
          />
        )}

        {src && !validation.valid && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-sm opacity-80 gap-3 p-6 text-center">
            <span className="text-red-400 font-medium tracking-wide">
              Invalid document URL
            </span>
            <span className="text-xs opacity-60">
              {validation.message || "The URL format is not valid."}
            </span>
          </div>
        )}

        {validation.valid && validation.parsed && (
          <EmbeddedPdfFrame key={validation.normalized} src={validation.normalized} parsed={validation.parsed} />
        )}
      </div>
    </div>
  );
}

function EmbeddedPdfFrame({ src, parsed }: { src: string; parsed: ParsedResumeSource }) {
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "timeout" | "blocked">("loading");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    timeoutRef.current = window.setTimeout(() => {
      if (active) {
        setStatus("timeout");
      }
    }, 12000);

    if (parsed.kind === "path") {
      void fetch(parsed.normalized, { method: "HEAD" })
        .then((response) => {
          if (!active) {
            return;
          }

          if (!response.ok) {
            setStatus(response.status === 404 ? "missing" : "blocked");
            return;
          }

          const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
          if (contentType && !contentType.includes("pdf")) {
            setStatus("blocked");
          }
        })
        .catch(() => {
          if (active) {
            setStatus("blocked");
          }
        });
    }

    return () => {
      active = false;
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [parsed]);

  return (
    <>
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center text-sm opacity-80 gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-[var(--os-text)] border-t-transparent animate-spin" />
          Loading document...
        </div>
      )}

      {status !== "loading" && status !== "ready" && (
        <ViewerState
          title={
            status === "missing"
              ? "Document not found"
              : status === "timeout"
                ? "Preview timed out"
                : "Preview unavailable"
          }
          description={
            status === "missing"
              ? "The file could not be found at the configured path."
              : status === "timeout"
                ? "The source did not finish loading. It may be unavailable, private, or block embedded previews."
                : "The source is not a PDF, is unreachable, is private, or refuses to load inside the embedded viewer."
          }
          href={status === "timeout" ? undefined : src}
        />
      )}

      <motion.iframe
        initial={{ opacity: 0 }}
        animate={{ opacity: status === "ready" ? 1 : 0 }}
        onLoad={() => {
          if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          setStatus("ready");
        }}
        onError={() => {
          if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          setStatus("blocked");
        }}
        src={src}
        className="w-full h-full border-none bg-white/5"
      />
    </>
  );
}

function ViewerState({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href?: string;
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center text-sm opacity-80 gap-3 p-6 text-center">
      <span className="text-red-400 font-medium tracking-wide">{title}</span>
      <span className="text-xs opacity-60">{description}</span>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 mt-2 rounded-md border border-[var(--os-border)] hover:bg-[var(--os-hover)] transition text-xs cursor-pointer font-medium"
        >
          Open in new tab
        </a>
      )}
    </div>
  );
}
