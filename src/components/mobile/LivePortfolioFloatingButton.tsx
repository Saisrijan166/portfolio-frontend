"use client";

import { ExternalLink } from "lucide-react";
import { buildLandingPageUrl } from "@/lib/publicUrls";

type Props = {
  username: string;
  align?: "left" | "right";
  className?: string;
};

export default function LivePortfolioFloatingButton({
  username,
  align = "right",
  className = "",
}: Props) {
  const landingPageUrl = buildLandingPageUrl(username);
  const alignmentClass = align === "left" ? "left-0 top-1" : "right-2 top-10 mt-2";

  return (
    <button
      type="button"
      data-spotlight-id="live-portfolio-btn"
      onClick={() => window.open(landingPageUrl, "_blank", "noopener,noreferrer")}
      className={`group absolute  z-20 inline-flex cursor-pointer items-center gap-1 overflow-hidden rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 ${alignmentClass} ${className}`}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500 opacity-100 blur-[6px] group-hover:blur-[10px] transition-all duration-300" />

      <span className="absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute -left-1/2 top-0 h-full w-1/2 bg-white/30 skew-x-[-25deg] opacity-0 group-hover:animate-shine" />
      </span>

      <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
        <span className="-ml-3 absolute flex h-[65%] w-[75%]">
          <span className="absolute inline-flex h-full w-full rounded-full bg-black opacity-45 animate-ping" />
          <span className="relative inline-flex" />
        </span>

        <ExternalLink size={13} className="transition-transform group-hover:scale-110" />
        <span>Your Live Portfolio</span>
      </span>
    </button>
  );
}
