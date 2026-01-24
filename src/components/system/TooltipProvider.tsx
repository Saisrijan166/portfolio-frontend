// src/components/system/TooltipProvider.tsx

"use client";

import React, { createContext, useContext, useState, useRef } from "react";
import Tooltip from "./Tooltip";
import { TooltipListener } from "./TooltipListener";
import { useDeviceType } from "@/hooks";

type TooltipMode = "mouse" | "element";

interface TooltipState {
  visible: boolean;
  content: React.ReactNode | null;
  x: number;
  y: number;
  mode: TooltipMode;
  hideArrow?: boolean
}

interface TooltipContextValue {
  showTooltip: (payload: {
    content: React.ReactNode;
    mode?: TooltipMode;
    anchorRect?: DOMRect;
    mouseX?: number;
    mouseY?: number;
    delay?: number;
    hideArrow?: boolean;
  }) => void;
  hideTooltip: () => void;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

export const TooltipProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobile, isTablet } = useDeviceType();
  const [state, setState] = useState<TooltipState>({
    visible: false,
    content: null,
    x: 0,
    y: 0,
    mode: "mouse"
  });

  const timeoutRef = useRef<number | null>(null);

  const showTooltip: TooltipContextValue["showTooltip"] = ({
    content,
    mode = "mouse",
    anchorRect,
    mouseX,
    mouseY,
    delay = 0,
    hideArrow = false,
  }) => {
    if (isMobile || isTablet) return;

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

    timeoutRef.current = window.setTimeout(() => {
      let x = 0;
      let y = 0;

      if (mode === "mouse" && mouseX != null && mouseY != null) {
        x = mouseX + 14;
        y = mouseY + 14;
      }

      if (mode === "element" && anchorRect) {
        x = anchorRect.left + anchorRect.width + 22;
        y = anchorRect.top + 12;
      }

      setState({ visible: true, content, x, y, mode, hideArrow });
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setState((s) => ({ ...s, visible: false }));
  };

  return (
    <TooltipContext.Provider value={{ showTooltip, hideTooltip }}>
      {children}
      {!isMobile && !isTablet && (
        <>
          <TooltipListener />
          <Tooltip {...state} />
        </>
      )}
    </TooltipContext.Provider>
  );
};

export const useTooltipContext = () => {
  const ctx = useContext(TooltipContext);
  if (!ctx) throw new Error("useTooltip must be used inside TooltipProvider");
  return ctx;
};
