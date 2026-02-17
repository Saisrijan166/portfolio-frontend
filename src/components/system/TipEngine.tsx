// src/components/system/TipEngine.tsx

"use client";

import { useEffect, useRef } from "react";
import { useWindowManager } from "@/lib/windowManager";
import { showFirstTimeTip } from "@/lib/notifyHelpers";
import { tipRegistry } from "./tipRegistry";

const IDLE_TIME = 15000;

export default function TipEngine() {
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const noAppTimer = useRef<NodeJS.Timeout | null>(null);
  const previousCount = useRef(0);

  function runOnLoadTips() {
    tipRegistry
      .filter(t => t.trigger === "onLoad")
      .forEach(tip => {
        showFirstTimeTip(tip.id, tip.message, {
          delay: tip.delay,
        });
      });
  }

  function runConditionalTips(trigger: string) {
    tipRegistry
      .filter(t => t.trigger === trigger)
      .forEach(tip => {
        if (!tip.condition || tip.condition()) {
          showFirstTimeTip(tip.id, tip.message);
        }
      });
  }


  useEffect(() => {

    runOnLoadTips();

    // Subscribe to window changes
    const unsub = useWindowManager.subscribe((state) => {
      const running = Object.values(state.windows);

      // First window opened
      if (running.length === 1 && previousCount.current === 0) {
        showFirstTimeTip(
          "shortcuts-max",
          "Tip: shift + ↑ to maximize",
          { duration: 3000 }
        );
      }

      // Multiple apps opened
      if (running.length >= 2 && previousCount.current < 2) {
        showFirstTimeTip(
          "multitasking-msg1",
          "Multitasking enabled",
          { duration: 3000 }
        );
        showFirstTimeTip(
          "multitasking-msg2",
          "You can switch between apps instantly",
          { duration: 3000 }
        );
      }

      if (running.length >= 7 && previousCount.current < 7) {
        showFirstTimeTip(
          "explorer-mode",
          "You love exploring apps!",
          { duration: 3000 }
        );
      }

      runConditionalTips("custom");

      previousCount.current = running.length;
    });

    // Idle detection
    const resetIdle = () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);

      idleTimer.current = setTimeout(() => {
        const activeApps =
          useWindowManager.getState().getActiveApps();

        if (activeApps.length === 0) {
          showFirstTimeTip(
            "no-app-opened",
            "Need help? Try opening any app",
            { duration: 3500 }
          );
        }
      }, IDLE_TIME);
    };

    window.addEventListener("mousemove", resetIdle);
    window.addEventListener("keydown", resetIdle);

    resetIdle();

    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (noAppTimer.current) clearTimeout(noAppTimer.current);

      window.removeEventListener("mousemove", resetIdle);
      window.removeEventListener("keydown", resetIdle);

      unsub();
    };
  }, []);

  return null;
}
