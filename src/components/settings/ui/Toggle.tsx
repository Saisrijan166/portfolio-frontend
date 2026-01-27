// src/components/settings/ui/Toggle.tsx

type ToggleProps = {
  checked: boolean;
  onChange: () => void;
};

export default function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={`
        relative
        w-11
        h-6
        rounded-full
        transition-colors
        cursor-pointer
        ${checked
          ? "bg-orange-500"
          : "bg-[var(--os-border)]"}
      `}
      aria-checked={checked}
      role="switch"
      data-tooltip="THEME_ITEM"
      data-tooltip-title={checked ? "Enabled" : "Disabled"}
    >
      <span
        className={`
          absolute
          top-0.5
          left-0.5
          w-5
          h-5
          rounded-full
          bg-white
          shadow-md
          transition-transform
          ${checked ? "translate-x-5" : ""}
        `}
      />
    </button>
  );
}
