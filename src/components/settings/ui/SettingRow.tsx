// src/components/settings/ui/SettingRow.tsx

import React from "react";

type Props = {
  title: string;
  description?: React.ReactNode;
  control?: React.ReactNode;
  onClick?: () => void;
  clickable?: boolean;
  disabled?: boolean;
};

export default function SettingRow({
  title,
  description,
  control,
  onClick,
  clickable,
  disabled
}: Props) {
  return (
    <div
      onClick={onClick}
      data-tooltip={disabled ? "TEMP_DIS" : ""}
      className={`
        flex
        items-center
        justify-between
        gap-4
        px-5
        py-6
        min-h-[64px]
        ${clickable && !disabled ? "cursor-pointer hover:bg-[var(--os-hover)]/20" : ""}
        ${disabled ? "cursor-not-allowed hover:bg-[var(--os-hover)]/20" : ""}
      `}
    >
      {/* TEXT */}
      <div className="flex-1">
        <div className="text-sm lg:text-[15px] font-medium">{title}</div>
        {description && (
          <div className="text-xs lg:text-[13px] text-[var(--os-text)]/60 mt-1">
            {description}
          </div>
        )}
      </div>

      {/* CONTROL */}
      {control && (
        <div className="shrink-0 text-[var(--os-text)]/60">
          {control}
        </div>
      )}
    </div>
  );
}
