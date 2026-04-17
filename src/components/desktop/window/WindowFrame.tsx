// src/components/desktop/window/WindowFrame.tsx

"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/windowManager";
import { WindowInstance } from "@/lib/types";
import { Minus, X, Maximize2, Copy } from "lucide-react";
import { useDeviceType } from "@/hooks/useDeviceType";
import { resolveWindowLayout } from "@/lib/WindowLayoutMetrics";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useAppRegistry } from "@/context/AppRegistryContext";
import React from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import LivePortfolioFloatingButton from "@/components/mobile/LivePortfolioFloatingButton";
import WindowBackgroundAnimation from "./WindowBackgroundAnimation";

interface Props {
    win: WindowInstance;
}

const WindowFrame = React.memo(function WindowFrame({ win }: Props) {
    const { registry } = useAppRegistry();
    const { close, focus, minimize, maximize, restoreDown } = useWindowManager.getState();
    const { isMobile } = useDeviceType();
    const draggable = useSettingsStore((s) => s.draggableWindows);
    const pathname = usePathname();
    const authUser = useAuthStore((state) => state.user);
    const isForcedMax = isMobile;
    const isAdminMobile = isMobile && pathname.startsWith("/dashboard/") && !!authUser;

    const appMeta = registry[win.appId];
    if (!appMeta) return null;

    const maximized = win.maximized || isForcedMax;

    const { style } = resolveWindowLayout({
        win,
        isMobile,
        maximized,
    });

    const AppComponent = appMeta.component;

    return (
        <motion.div
            drag={draggable && !maximized && !isMobile}
            dragMomentum={false}
            dragElastic={0.05}
            whileDrag={{ cursor: "grabbing" }}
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
                ${isMobile ? "pb-4" : ""}
                ${maximized
                    ? "border-l border-[var(--os-border)]"
                    : "border border-[var(--os-border)]"
                }
            `}
            style={{
                ...style,
                display: win.minimized ? "none" : "flex",
                zIndex: win.zIndex,
                borderRadius: maximized ? 0 : 10,
            }}
        >
            <WindowBackgroundAnimation />
            <style>{`
                #window-preview-${win.appId} > div:first-child {
                    background-color: transparent !important;
                }
            `}</style>

            {isAdminMobile && authUser && (
                <LivePortfolioFloatingButton username={authUser.username} />
            )}

            <div
                className="
                h-10
                flex items-center
                px-4
                text-[var(--os-text)]
                bg-[var(--os-hover)]/25
                select-none
                border-b border-[var(--os-border)]
                relative z-10
              "
            >
                {/* Title (LEFT) */}
                <div data-tooltip="WINDOW_TITLE" className="flex-1 text-sm font-medium truncate">
                    {appMeta.title}
                </div>

                {/* Controls (RIGHT) */}
                <div className="flex items-center gap-2">
                    <motion.button
                        onClick={() => minimize(win.id)}
                        className="p-0.5 hover:rounded-full hover:bg-[var(--os-hover)] cursor-pointer"
                        data-tooltip="MINIMIZE"
                        whileTap={{ scale: 0.7 }}
                        aria-label="Minimize"
                    >
                        <Minus size={22} />
                    </motion.button>

                    {!isMobile && (
                        !maximized ? (
                            <motion.button
                                onClick={() => maximize(win.id)}
                                className="p-1.5 hover:rounded-full hover:bg-[var(--os-hover)] cursor-pointer"
                                whileTap={{ scale: 0.7 }}
                                data-tooltip="MAXIMIZE"
                                aria-label="Maximize"
                            >
                                <Maximize2 size={13} />
                            </motion.button>
                        ) : (
                            <motion.button
                                onClick={() => restoreDown(win.id)}
                                className="p-1.5 hover:rounded-full hover:bg-[var(--os-hover)] cursor-pointer"
                                whileTap={{ scale: 0.7 }}
                                data-tooltip="RESTORE_DOWN"
                                aria-label="Restore"
                            >
                                <Copy size={14} />

                            </motion.button>
                        )
                    )}

                    <motion.button
                        onClick={() => close(win.id)}
                        className="p-0.5 hover:rounded-full hover:bg-red-500/70 cursor-pointer"
                        whileTap={{ scale: 0.6 }}
                        data-tooltip="CLOSE"
                        aria-label="Close"
                    >
                        <X size={20} />
                    </motion.button>
                </div>

            </div>

            <div
                id={`window-preview-${win.appId}`}
                className="flex-1 overflow-auto no-scrollbar relative z-10"
            >
                {AppComponent && <AppComponent appId={win.appId} />}
            </div>
        </motion.div>
    );
});

export default WindowFrame;
