// src/lib/useKeyboardShortcuts.ts

"use client";

import { useEffect, useRef } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useWindowManager } from "@/lib/windowManager";

export function useKeyboardShortcuts() {
    const shortcuts = useSettingsStore(s => s.keyboardShortcuts);

    const cycleIndexRef = useRef<number | null>(null);

    useEffect(() => {
        function handler(e: KeyboardEvent) {
            if (
                e.target instanceof HTMLInputElement ||
                e.target instanceof HTMLTextAreaElement ||
                (e.target instanceof HTMLElement && e.target.isContentEditable)
            ) {
                return;
            }

            if (e.ctrlKey || e.metaKey || e.altKey) return;
            
            if (!e.shiftKey) {
                cycleIndexRef.current = null;
                return;
            }

            const key = e.key.toLowerCase();

            const shortcut = shortcuts.find(
                s => s.combo.shift && s.combo.key === key
            );

            if (!shortcut) return;

            const wm = useWindowManager.getState();
            const windows = wm.getRunningApps();
            if (windows.length < 1) return;

            const sorted = [...windows].sort(
                (a, b) => b.zIndex - a.zIndex
            );

            let handled = false;
            switch (shortcut.action) {
                case "WINDOW_MINIMIZE": {
                    wm.minimize(sorted[0].id);
                    handled = true;
                    cycleIndexRef.current = null;
                    break;
                }

                case "WINDOW_MAXIMIZE": {
                    wm.maximize(sorted[0].id);
                    handled = true;
                    cycleIndexRef.current = null;
                    break;
                }

                case "WINDOW_RESTORE": {
                    wm.restoreDown(sorted[0].id);
                    handled = true;
                    cycleIndexRef.current = null;
                    break;
                }

                case "WINDOW_CLOSE": {
                    wm.close(sorted[0].id);
                    handled = true;
                    cycleIndexRef.current = null;
                    break;
                }

                case "WINDOW_RECENT": {
                    if (cycleIndexRef.current === null) {
                        cycleIndexRef.current = 0;
                    }

                    cycleIndexRef.current =
                        (cycleIndexRef.current + 1) % sorted.length;

                    wm.focus(sorted[cycleIndexRef.current].id);
                    handled = true;
                    break;
                }

                case "MOVE_BTW_WINDOWS": {
                    if (cycleIndexRef.current === null) {
                        cycleIndexRef.current = 0;
                    }

                    cycleIndexRef.current =
                        (cycleIndexRef.current - 1 + sorted.length) % sorted.length;

                    wm.focus(sorted[cycleIndexRef.current].id);
                    handled = true;
                    break;
                }
            }

            if (handled) {
                e.preventDefault();
            }
        }

        function resetCycle() {
            cycleIndexRef.current = null;
        }

        window.addEventListener("keydown", handler);
        window.addEventListener("keyup", resetCycle);

        return () => {
            window.removeEventListener("keydown", handler);
            window.removeEventListener("keyup", resetCycle);
        };
    }, [shortcuts]);
}
