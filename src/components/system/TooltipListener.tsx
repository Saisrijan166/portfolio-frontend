"use client";

import { useEffect } from "react";
import { TOOLTIP, TooltipKey } from "@/lib/tooltips";
import { useTooltipContext } from "./TooltipProvider";

export const TooltipListener = () => {
  const { showTooltip, hideTooltip } = useTooltipContext();

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // First, check data-tooltip attribute
      const el = target.closest<HTMLElement>("[data-tooltip]") as HTMLElement | null;
      if (!el) {
        hideTooltip();
        return;
      }

      const tooltipId = el.dataset.tooltip as TooltipKey;
      if (!tooltipId) {
        hideTooltip();
        return;
      }

      let content: React.ReactNode;

      const value = TOOLTIP[tooltipId];

      // If function, check for dynamic value
      if (typeof value === "function") {
        // Pass data-tooltip-title if available, else fallback
        const title = el.dataset.tooltipTitle;
        content = title ? value(title) : value("");
      } else {
        content = value;
      }

      // Decide mode
      const mode =
  el.dataset.tooltipMode === "element"
    ? "element"
    : "mouse";


      // If element mode, pass anchorRect
      showTooltip({
        content,
        mode,
        anchorRect: mode === "element" ? el.getBoundingClientRect() : undefined,
        mouseX: mode === "mouse" ? e.clientX : undefined,
        mouseY: mode === "mouse" ? e.clientY : undefined,
        delay: mode === "element" ? 15 : 0 
      });
    };

    const onMouseLeave = () => hideTooltip();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [showTooltip, hideTooltip]);

  return null;
};
