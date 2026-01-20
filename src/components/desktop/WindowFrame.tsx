"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/windowManager";
import { windowRegistry } from "@/lib/windowRegistry";
import { WindowInstance } from "@/lib/types";
import { Minus, Square, X } from "lucide-react";
import { useDeviceType } from "@/hooks/useDeviceType";
import { TOPBAR_HEIGHT, DOCK_WIDTH, M_TOPBAR_HEIGHT, M_DOCK_HEIGHT } from '@/lib/constants';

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

    const leftOffset = isMobile ? 0 : DOCK_WIDTH;
    const topOffset = isMobile ? M_TOPBAR_HEIGHT : TOPBAR_HEIGHT;

    const availableWidth =
        typeof window !== "undefined"
            ? window.innerWidth - leftOffset
            : "100%";

    const availableHeight =
        typeof window !== "undefined"
            ? window.innerHeight - topOffset
            : "100%";


    return (
        <motion.div
            drag={!maximized && !isMobile}
            dragMomentum={false}
            onMouseDown={() => focus(win.id)}
            className={`absolute
            pointer-events-auto
            overflow-hidden
            shadow-2xl
            bg-[var(--os-bg)]
            flex flex-col
            ${  
                maximized
                    ? "border-l border-[var(--os-border)]"
                    : "border border-[var(--os-border)]"
                }
            `}
            style={{
                left: maximized ? leftOffset : win.x,
                top: maximized ? topOffset : win.y,
                width: maximized ? availableWidth : win.width,
                height: maximized ? availableHeight : win.height,
                zIndex: win.zIndex,
                borderRadius: maximized ? 0 : 10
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
                            className="p-1.5 hover:rounded-full hover:bg-[var(--os-hover)]"
                            aria-label="Minimize"
                        >
                            <Minus size={16} />
                        </button>

                        <button
                            onClick={() => maximize(win.id)}
                            className="p-2 hover:rounded-full hover:bg-[var(--os-hover)]"
                            aria-label="Maximize"
                        >
                            <Square size={11} />
                        </button>

                        <button
                            onClick={() => close(win.id)}
                            className="p-1.5 hover:rounded-full hover:bg-red-500/70"
                            aria-label="Close"
                        >
                            <X size={14} />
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
