// src/components/system/PeelButton.tsx

"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface PeelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function PeelButton({
  children,
  className = "",
  ...props
}: PeelButtonProps) {
  return (
    <button
      {...props}
      className={`peel-btn ${className}`}
      data-label={typeof children === "string" ? children : ""}
    >
      <span className="peel-content">{children}</span>
    </button>
  );
}