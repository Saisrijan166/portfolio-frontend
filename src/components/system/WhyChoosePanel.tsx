"use client";

import type { WhyChooseContent } from "@/data/whyChooseContent";

type WhyChoosePanelProps = {
  content: WhyChooseContent;
  tone?: "auth" | "system";
};

export default function WhyChoosePanel({
  content,
  tone = "auth",
}: WhyChoosePanelProps) {
  const panelClassName =
    tone === "system"
      ? "border-[var(--os-border)] bg-[var(--os-hover)]/14 text-[var(--os-text)]/74"
      : "border-white/10 bg-black/20 text-white/72";

  const descriptionClassName =
    tone === "system"
      ? "text-[var(--os-text)]/72"
      : "text-white/50";

  return (
    <div className="flex w-full flex-col gap-1">
      {content.items.map((item) => (
        <div key={item} className={`rounded-sm border px-4 py-3 text-sm leading-6 ${panelClassName}`}>
          <a href="https://portfoliooss.vercel.app" target="_blank" rel="noopener noreferrer">
            {item}
          </a>
        </div>
      ))}
    </div>
  );
}
