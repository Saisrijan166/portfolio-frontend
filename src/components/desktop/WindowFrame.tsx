"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/windowManager";
import { windowRegistry } from "@/lib/windowRegistry";
import { WindowInstance } from "@/lib/types";
import { Minus, Square, X } from "lucide-react";
import { useDeviceType } from "@/hooks/useDeviceType";

interface Props {
    win: WindowInstance;
}

export default function WindowFrame({ win }: Props) {
    const { close, focus, minimize, maximize } = useWindowManager();
    const { isMobile, isTablet } = useDeviceType();
    const app = windowRegistry[win.appId];

    if (!app || win.minimized) return null;

    const AppComponent = app.component;

    // Mobile: always maximized
    const isForcedMax = isMobile;
    const maximized = win.maximized || isForcedMax;

    return (
        <motion.div
            drag={!maximized && !isMobile}
            dragMomentum={false}
            onMouseDown={() => focus(win.id)}
            className="
            absolute
            pointer-events-auto
            overflow-hidden
            shadow-2xl
            bg-[var(--os-bg)]
            border border-[var(--os-border)]
            flex flex-col
          "
            style={{
                left: maximized ? 0 : win.x,
                top: maximized ? 0 : win.y,
                width: maximized ? "100vw" : win.width,
                height: maximized ? "100vh" : win.height,
                zIndex: win.zIndex,
                borderRadius: maximized ? 0 : 12
            }}
        >
            <div
                className="
                h-10
                flex items-center
                px-4
                text-[var(--os-text)]
                bg-[var(--os-hover)]/25
                select-none
                border-b border-[var(--os-border)]
              "
            >
                {/* Title (LEFT) */}
                <div className="flex-1 text-sm font-medium truncate">
                    {app.title}
                </div>

                {/* Controls (RIGHT) */}
                {!isMobile && (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => minimize(win.id)}
                            className="p-1 rounded hover:bg-[var(--os-hover)]"
                            aria-label="Minimize"
                        >
                            <Minus size={17} />
                        </button>

                        <button
                            onClick={() => maximize(win.id)}
                            className="p-1.5 rounded hover:bg-[var(--os-hover)]"
                            aria-label="Maximize"
                        >
                            <Square size={13} />
                        </button>

                        <button
                            onClick={() => close(win.id)}
                            className="p-1 rounded hover:bg-red-500/80"
                            aria-label="Close"
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-1 overflow-auto bg-[var(--os-bg)] text-[var(--os-text)]/50">
                <AppComponent />
            </div>
        </motion.div>
    );
}
