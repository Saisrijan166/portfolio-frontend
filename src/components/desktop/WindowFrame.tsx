"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/windowManager";
import { windowRegistry } from "@/lib/windowRegistry";
import { WindowInstance } from "@/lib/types";
import { Minus, X, Maximize2, Copy } from "lucide-react";
import { useDeviceType } from "@/hooks/useDeviceType";
import { TOPBAR_HEIGHT, DOCK_WIDTH, M_TOPBAR_HEIGHT, M_DOCK_HEIGHT } from '@/lib/constants';

interface Props {
    win: WindowInstance;
}

export default function WindowFrame({ win }: Props) {
    const { close, focus, minimize, maximize, restoreDown } = useWindowManager();
    const { isMobile } = useDeviceType();
    const app = windowRegistry[win.appId];

    if (!app || win.minimized) return null;

    const AppComponent = app.component;

    const isForcedMax = isMobile;
    const maximized = win.maximized || isForcedMax;

    const leftOffset = isMobile ? 0 : DOCK_WIDTH;
    const topOffset = isMobile ? M_TOPBAR_HEIGHT : TOPBAR_HEIGHT;
    const botOffsetM = isMobile ? M_DOCK_HEIGHT : "";
    const hgtOffsetM = isMobile ? "" : `calc(100vh - ${topOffset}px)`;

    const style = maximized
        ? {
            left: leftOffset,
            top: topOffset,
            bottom: botOffsetM,
            width: `calc(100vw - ${leftOffset}px)`,
            height: hgtOffsetM
        }
        : {
            left: win.x,
            top: win.y,
            width: win.width,
            height: win.height
        };

    return (
        <motion.div
            drag={!maximized && !isMobile}
            dragMomentum={false}
            dragElastic={0.05}
            animate={!maximized ? undefined : { x: 0, y: 0 }}
            transition={{ duration: maximized ? 0 : 0.9, ease: [0.5, 0, 0, 1] }}
            onDragEnd={(_, info) => {
                if (maximized) return;
                useWindowManager.getState().move(
                    win.id,
                    win.x + info.offset.x,
                    win.y + info.offset.y
                );
            }}
            onMouseDown={() => focus(win.id)}
            className={`
                absolute
                pointer-events-auto
                overflow-hidden
                shadow-2xl
                bg-[var(--os-bg)]
                flex flex-col
                ${maximized
                    ? "border-l border-[var(--os-border)]"
                    : "border border-[var(--os-border)]"
                }
            `}
            style={{
                ...style,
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
                <div data-tooltip="WINDOW_TITLE" className="flex-1 text-sm font-medium truncate">
                    {app.title}
                </div>

                {/* Controls (RIGHT) */}
                <div className="flex items-center gap-2">
                    {!isMobile && (
                        <motion.button
                            onClick={() => minimize(win.id)}
                            className="p-1.5 hover:rounded-full hover:bg-[var(--os-hover)]"
                            data-tooltip="MINIMIZE"
                            whileTap={{ scale: 0.7 }}
                            aria-label="Minimize"
                        >
                            <Minus size={16} />
                        </motion.button>
                    )}
                    {!isMobile && (
                        !maximized ? (
                            <motion.button
                                onClick={() => maximize(win.id)}
                                className="p-2 hover:rounded-full hover:bg-[var(--os-hover)]"
                                whileTap={{ scale: 0.7 }}
                                data-tooltip="MAXIMIZE"
                                aria-label="Maximize"
                            >
                                <Maximize2 size={10} />
                            </motion.button>
                        ) : (
                            <motion.button
                                onClick={() => restoreDown(win.id)}
                                className="p-2 hover:rounded-full hover:bg-[var(--os-hover)]"
                                whileTap={{ scale: 0.7 }}
                                data-tooltip="RESTORE_DOWN"
                                aria-label="Restore"
                            >
                                <Copy size={11} />

                            </motion.button>
                        )
                    )}

                    <motion.button
                        onClick={() => close(win.id)}
                        className="p-1.5 hover:rounded-full hover:bg-red-500/70"
                        whileTap={{ scale: 0.6 }}
                        data-tooltip="CLOSE"
                        aria-label="Close"
                    >
                        <X size={14} />
                    </motion.button>
                </div>

            </div>

            <div className="flex-1 overflow-auto bg-[var(--os-bg)] text-[var(--os-text)]/50">
                <AppComponent />
            </div>
        </motion.div>
    );
}
