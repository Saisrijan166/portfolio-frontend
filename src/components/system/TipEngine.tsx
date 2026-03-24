// src/components/system/TipEngine.tsx

"use client";

import { useEffect, useRef } from "react";
import { useWindowManager } from "@/lib/windowManager";
import { showFirstTimeTip } from "@/lib/notifyHelpers";
import { getTipRegistry, IDLE_TIPS } from "./tipRegistry";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";

const IDLE_TIME = 15000;

export function runConditionalTips(trigger: string) {
  getTipRegistry()
    .filter(t => t.trigger === trigger)
    .forEach(tip => {
      if (!tip.condition || tip.condition()) {
        showFirstTimeTip(tip.id, tip.message, {
          delay: tip.delay,
          duration: tip.duration,
          priority: tip.priority,
        });
      }
    });
}

export default function TipEngine() {
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const singleWindowTimer = useRef<NodeJS.Timeout | null>(null);
  const previousCount = useRef(0);
  const lastIdleTip = useRef<string | null>(null);

  useEffect(() => {

    runConditionalTips("onLoad");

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
          const availableTips = IDLE_TIPS.filter(
            tip => tip !== lastIdleTip.current
          );

          const randomTip =
            availableTips[
            Math.floor(Math.random() * availableTips.length)
            ];

          lastIdleTip.current = randomTip;

          useGlobalNotifyStore.getState().show({
            id: `idle-${Date.now()}`,
            message: randomTip,
            type: "tip",
            duration: 3500,
            priority: "low",
          });

        }
      }, IDLE_TIME);
    };

    const startIdleTracking = () => {
      interactionEvents.forEach(event =>
        window.addEventListener(event, resetIdle, { passive: true })
      );

      resetIdle();
    };

    const handleStateChange = (state: any) => {
      const running = Object.values(state.windows);
      const activeApps = state.getActiveApps();

      // IDLE CONTROL
      if (activeApps.length === 0) {
        if (!idleTimer.current) {
          startIdleTracking();
        }
      } else {
        stopIdleTracking();
      }

      // SINGLE WINDOW STABLE DETECTION
      if (running.length === 1) {
        if (!singleWindowTimer.current) {
          singleWindowTimer.current = setTimeout(() => {
            const currentCount =
              Object.keys(useWindowManager.getState().windows).length;

            if (currentCount === 1) {
              showFirstTimeTip(
                "multiple-windows",
                "Tip: You can open multiple apps and multitask seamlessly",
                { duration: 5000 }
              );
            }

            singleWindowTimer.current = null;
          }, 30000);
        }
      } else {
        if (singleWindowTimer.current) {
          clearTimeout(singleWindowTimer.current);
          singleWindowTimer.current = null;
        }
      }

      // MULTIPLE APPS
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

      runConditionalTips("custom");

      previousCount.current = running.length;
    };

    const unsub = useWindowManager.subscribe(handleStateChange);

    handleStateChange(useWindowManager.getState());

    return () => {
      stopIdleTracking();
      unsub();
    };

  }, []);

  return null;
}
