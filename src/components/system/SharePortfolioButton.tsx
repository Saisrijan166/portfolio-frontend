"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, Share2 } from "lucide-react";
import { useOutsideClick } from "@/hooks";
import { notify } from "@/store/useGlobalNotifyStore";
import {
  buildShareChannelUrl,
  buildSharePortfolioContent,
  type ShareChannel,
  type SharePortfolioVariant,
} from "@/lib/sharePortfolio";

type SharePortfolioButtonProps = {
  variant: SharePortfolioVariant;
  portfolioUrl?: string;
  adminLoginUrl?: string;
  className?: string;
  label?: string;
  compact?: boolean;
  desktopApp?: boolean;
  tooltip?: string;
};

const shareChannels: Array<{ id: ShareChannel; label: string }> = [
  { id: "email", label: "Email" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram" },
  { id: "x", label: "X" },
  { id: "telegram", label: "Telegram" },
  { id: "facebook", label: "Facebook" },
];

function openShareWindow(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function SharePortfolioButton({
  variant,
  portfolioUrl,
  adminLoginUrl,
  className,
  label = "Share",
  compact = false,
  desktopApp = false,
  tooltip = "SHARE_PORTFOLIO",
}: SharePortfolioButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOutsideClick(ref, () => setOpen(false));

  const content = useMemo(
    () => buildSharePortfolioContent({ variant, portfolioUrl, adminLoginUrl }),
    [adminLoginUrl, portfolioUrl, variant]
  );

  const buttonClassName = compact
    ? "inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/30 p-1.5 transition hover:bg-[var(--os-hover)]/55"
    : desktopApp
      ? "group flex cursor-pointer flex-col items-center gap-1.5 select-none transition-transform duration-150 active:scale-100"
    : "inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/20 px-4 py-2 text-sm font-semibold transition hover:bg-[var(--os-hover)]/40";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content.text);
      setCopied(true);
      notify.success("Share message copied");
      window.setTimeout(() => setCopied(false), 1200);
      setOpen(false);
    } catch {
      notify.error("Unable to copy the share message.");
    }
  }

  function handleChannelClick(channel: ShareChannel) {
    const url = buildShareChannelUrl(channel, content);
    openShareWindow(url);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`${buttonClassName} ${className ?? ""}`.trim()}
        data-tooltip={tooltip}
        aria-label={label}
      >
        {desktopApp ? (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-inherit transition-all duration-200 group-hover:bg-[var(--os-bg)]/45 group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
              <Share2 size={34} strokeWidth={1.2} />
            </div>
            <span className="max-w-[72px] text-center text-[12px] font-medium leading-tight text-inherit drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
              {label}
            </span>
          </>
        ) : (
          <>
            <Share2 size={compact ? 14 : 15} />
            {!compact && <span>{label}</span>}
          </>
        )}
      </button>

      {open && (
        <div className={`absolute z-120 min-w-[180px] rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/98 p-2 text-[var(--os-text)] shadow-2xl backdrop-blur-xl ${desktopApp ? "left-[calc(100%+0.75rem)] top-0" : "right-0 top-[calc(100%+0.6rem)]"}`}>

          {shareChannels.map((channel) => (
            <button
              key={channel.id}
              type="button"
              onClick={() => handleChannelClick(channel.id)}
              className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-[var(--os-hover)]/35"
            >
              {channel.id === "email" ? <Mail size={15} /> : <ExternalLink size={15} />}
              {channel.label}
            </button>
          ))}

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-[var(--os-hover)]/35"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy Message"}
          </button>
        </div>
      )}
    </div>
  );
}
