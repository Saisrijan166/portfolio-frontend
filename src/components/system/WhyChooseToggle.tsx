"use client";

type WhyChooseToggleProps = {
  active: boolean;
  onClick: () => void;
  tone?: "auth" | "system";
  className?: string;
};

export default function WhyChooseToggle({
  active,
  onClick,
  tone = "auth",
  className = "",
}: WhyChooseToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-tooltip={active ? "WHY_CHOOSE_BACK" : "WHY_CHOOSE"}
      className={`absolute left-4 top-3.5 z-[1] cursor-pointer font-semibold tracking-[0.18em] ${active ? "sm:text-[14px] text-[12px]" : "sm:text-[11px] text-[10px]"} ${tone === "system" ? "text-[var(--os-text)]/46 hover:text-[var(--os-text)]/82" : "text-white/46 hover:text-white/82"
        } ${className}`}
    >
      {active ? "Back" : "Why Choose?"}
    </button>
  );
}
