"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { appRegistry } from "@/lib/appRegistry";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";

type Mode = "active" | "all";

export default function AppGrid({
    mode,
    onAppOpen,
}: {
    mode: Mode;
    onAppOpen?: () => void;
}) {
    const windows = useWindowManager((s) => s.windows);

    const openApp = useActivitiesStore((s) => s.openApp);
    const closeApp = useActivitiesStore((s) => s.closeApp);
    const minimizeAll = useWindowManager((s) => s.minimizeAll);

    const apps =
        mode === "active"
            ? Object.values(windows)
                .map((w) => ({
                    appId: w.appId,
                    winId: w.id,
                }))
            : Object.values(appRegistry)
                .filter((app) => app.showInAppSwitcher !== false)
                .map((app) => ({
                    appId: app.id,
                }));

    const hasApps = apps.length > 0;

    return (
        <div className="w-full h-full flex flex-col">
            {/* HEADING */}
            <div className="pt-2 pb-2 lg:pt-6 lg:pb-4 text-center">
                <h2 className="text-2xl font-semi-bold tracking-wide text-[var(--os-bg)]/80 underline">
                    {mode === "active" ? "Active Apps" : "All Apps"}
                </h2>
            </div>

            {/* CONTENT */}
            <div className="flex-1 flex items-center justify-center">
                {hasApps ? (
                    <motion.div
                        initial="hidden"
                        animate="show"
                        exit="hidden"
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: { staggerChildren: 0.15 },
                            },
                        }}
                        className={`
                            grid
                            grid-cols-2
                            md:grid-cols-3
                            lg:grid-cols-4
                            gap-6
                            px-5
                            lg:px-10
                            ${mode === "active" ? "w-full" : ""}
                        `}
                    >
                        {apps.map(({ appId }) => {
                            const app = appRegistry[appId];
                            if (!app) return null;

                            return (
                                <motion.div
                                    key={appId}
                                    data-tooltip="DOCK_ITEM"
                                    data-tooltip-title={app.title}
                                    data-tooltip-mode="mouse"
                                    variants={{
                                        hidden: { y: 20, opacity: 0 },
                                        show: { y: 0, opacity: 1 },
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.97 }}
                                    className={`
                                        relative
                                        ${mode === "active" ? "rounded-xl" : "rounded-full"}
                                        bg-[var(--os-bg)]/70
                                        backdrop-blur-md
                                        border border-[var(--os-border)]
                                        text-[var(--os-text)]
                                        hover:bg-[var(--os-hover)]/10
                                        hover:border-[var(--os-hover)]
                                        p-4
                                        cursor-pointer
                                        shadow-xl
                                    `}
                                    onClick={() => {
                                        if (appId === "home") {
                                            minimizeAll();
                                            return;
                                        }
                                        
                                        openApp(appId);
                                        onAppOpen?.();
                                    }}
                                >
                                    {mode === "active" && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                closeApp(appId);
                                            }}
                                            className="
                                                absolute -top-4 -right-3
                                                p-1 rounded-full
                                                bg-[var(--os-text)]/50
                                                text-[var(--os-bg)]
                                                hover:bg-red-500
                                                cursor-pointer
                                            "
                                        >
                                            <X size={24} />
                                        </button>
                                    )}

                                    <div className={`w-full ${mode === "active" ? "h-24" : "h-10"} relative`}>
                                        <Image
                                            src={app.icon}
                                            alt={app.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>

                                    <div className="mt-3 text-center text-sm font-medium truncate">
                                        {app.title}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ) : (
                    /* EMPTY STATE */
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="
                            text-center
                            text-xl
                            tracking-wide
                            text-[var(--os-bg)]/70
                        "
                    >
                        No active apps
                    </motion.div>
                )}
            </div>
        </div>
    );
}
