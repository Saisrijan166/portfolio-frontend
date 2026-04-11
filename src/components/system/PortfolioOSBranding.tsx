"use client";

type PortfolioOSBrandingProps = {
  className?: string;
  tone?: "auth" | "system";
};

export default function PortfolioOSBranding({
  className = "",
  tone = "auth",
}: PortfolioOSBrandingProps) {
  return (
    <div
      className={`pointer-events-none absolute right-4 top-4 z-[1] text-[10px] font-semibold uppercase tracking-[0.24em] sm:text-[11px] ${
        tone === "system" ? "text-[var(--os-text)]/46" : "text-white/46"
      } ${className}`}
    >
      Portfolio OS
    </div>
  );
}
