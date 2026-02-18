// src/components/system/TipEngine.tsx

"use client";

import { useEffect, useRef } from "react";
import { useWindowManager } from "@/lib/windowManager";
import { showFirstTimeTip } from "@/lib/notifyHelpers";
import { tipRegistry } from "./tipRegistry";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";

const IDLE_TIME = 15000;

export function runConditionalTips(trigger: string) {
  tipRegistry
    .filter(t => t.trigger === trigger)
    .forEach(tip => {
      if (!tip.condition || tip.condition()) {
        showFirstTimeTip(tip.id, tip.message, {
          delay: tip.delay,
        });
      }
    });
}

export default function TipEngine() {
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const noAppTimer = useRef<NodeJS.Timeout | null>(null);
  const previousCount = useRef(0);

  useEffect(() => {

    runConditionalTips("onLoad");

    // Subscribe to window changes
    useWindowManager.subscribe((state) => {
      const running = Object.values(state.windows);
      const openAppIds = running.map(w => w.appId);
      const activeApps = state.getActiveApps();

      if (activeApps.length === 0) {
        if (!idleTimer.current) {
          startIdleTracking();
        }
      } else {
        stopIdleTracking();
      }

      // First window opened
      if (running.length === 1 && previousCount.current === 0) {
        showFirstTimeTip(
          "shortcuts-max",
          "Tip: shift + ↑ to maximize",
          { duration: 3000, delay: 3000 }
        );
      }

      // Multiple apps opened
      if (running.length >= 2 && previousCount.current < 2) {

        useGlobalNotifyStore.getState().showDelayed(
          {
            message: "Multitasking enabled",
            type: "system",
            duration: 2000
          },
          1000
        );

        useGlobalNotifyStore.getState().showDelayed(
          {
            message: "You can now switch between apps",
            type: "system",
            duration: 3000
          },
          2000
        );
      }

      if (running.length >= 7 && previousCount.current < 7) {
        showFirstTimeTip(
          "explorer-mode",
          "You love exploring apps!",
          { duration: 3000, delay: 3000 }
        );
      }




      if (openAppIds.includes("showApps")) {
        runConditionalTips("showAppsOpen");
      }

      runConditionalTips("custom");

      previousCount.current = running.length;
    });


    // Idle system controls
    const interactionEvents = ["pointerdown", "pointermove", "keydown"];

    const stopIdleTracking = () => {
      if (idleTimer.current) {
        clearTimeout(idleTimer.current);
        idleTimer.current = null;
      }

      interactionEvents.forEach(event =>
        window.removeEventListener(event, resetIdle)
      );
    };

    const resetIdle = () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);

      idleTimer.current = setTimeout(() => {
        const activeApps =
          useWindowManager.getState().getActiveApps();

        if (activeApps.length === 0) {
          showFirstTimeTip(
            "no-app-opened",
            "Need help? Try opening Settings.",
            { duration: 3500 }
          );
        }
      }, IDLE_TIME);
    };

    const startIdleTracking = () => {
      interactionEvents.forEach(event =>
        window.addEventListener(event, resetIdle, { passive: true })
      );

      resetIdle();
    };


  }, []);

  return null;
}
