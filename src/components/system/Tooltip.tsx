// src/components/system/Tooltip.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLayoutEffect, useRef } from "react";

interface Props {
  visible: boolean;
  content: React.ReactNode | null;
  x: number; // mouseX OR anchorX
  y: number; // mouseY OR anchorY
  mode: "mouse" | "element";
  hideArrow?: boolean;
}

const OFFSET = 12;
const CURSOR_OFFSET = 14;
const PREVIEW_SHIFT_X = 0; // tweak if needed
const PREVIEW_SHIFT_Y = -64;


const Tooltip: React.FC<Props> = ({ visible, content, x, y, mode, hideArrow }) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!visible || !ref.current) return;

    const el = ref.current;

    // Wait for layout + motion styles
    requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let finalX = 0;
      let finalY = 0;

      if (mode === "mouse") {
        // Default: bottom-right of cursor
        let nextX = x + CURSOR_OFFSET;
        let nextY = y + CURSOR_OFFSET;

        // Flip horizontally
        if (nextX + rect.width + OFFSET > vw) {
          nextX = x - rect.width - CURSOR_OFFSET;
        }

        // Flip vertically
        if (nextY + rect.height + OFFSET > vh) {
          nextY = y - rect.height - CURSOR_OFFSET;
        }

        // Hard clamp (safety)
        finalX = Math.min(
          Math.max(nextX, OFFSET),
          vw - rect.width - OFFSET
        );

        finalY = Math.min(
          Math.max(nextY, OFFSET),
          vh - rect.height - OFFSET
        );
      }

      // ELEMENT MODE
      if (mode === "element") {
        let nextX = x;
        let nextY = y;

        if (hideArrow) {
          nextX += PREVIEW_SHIFT_X;
          nextY += PREVIEW_SHIFT_Y;
        }

        finalX = Math.min(
          Math.max(nextX, OFFSET),
          vw - rect.width - OFFSET
        );

        finalY = Math.min(
          Math.max(nextY, OFFSET),
          vh - rect.height - OFFSET
        );
      }

      el.style.left = `${finalX}px`;
      el.style.top = `${finalY}px`;
    });
  }, [visible, x, y, mode, hideArrow]);

  if (!content) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
          className="fixed z-[9999] pointer-events-none"
        >
          <div
            className="
              relative
              px-3 py-1.5
              rounded-xl
              text-xs font-medium tracking-wide
              shadow-lg
              backdrop-blur-xl
              border-2
              bg-[var(--os-bg)]
              text-[var(--os-text)]
              border-[var(--os-border)]
            "
          >
            {/* Arrow only for element mode */}
            {mode === "element" && !hideArrow && (
              <>
                <span
                  className="
                    absolute left-0 top-1/2
                    -translate-x-full -translate-y-1/2
                    w-0 h-0
                    border-y-[7px] border-y-transparent
                    border-r-[7px] border-r-[var(--os-border)]
                  "
                />
                <span
                  className="
                    absolute left-0 top-1/2
                    -translate-x-[calc(100%-1px)] -translate-y-1/2
                    w-0 h-0
                    border-y-[6px] border-y-transparent
                    border-r-[5px] border-r-[var(--os-bg)]
                  "
                />
              </>
            )}

            {content}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Tooltip;
