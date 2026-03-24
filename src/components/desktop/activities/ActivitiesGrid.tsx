// src/components/desktop/activities/ActivitiesGrid.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import ActivityWindowPreview from "@/components/desktop/window/ActivityWindowPreview";
import { useAppRegistry } from "@/context/AppRegistryContext";
import { resolveAssetUrl } from "@/lib/publicUrls";

export default function ActivitiesGrid({
    onAppOpen,
}: {
    onAppOpen?: () => void;
}) {
    const windows = useWindowManager((s) => s.windows);
    const openApp = useActivitiesStore((s) => s.openApp);
    const closeApp = useActivitiesStore((s) => s.closeApp);
    const minimizeAll = useWindowManager((s) => s.minimizeAll);
    const { registry } = useAppRegistry();

    const apps = Object.values(windows).map((w) => ({
        appId: w.appId,
        winId: w.id,
    }));

    const hasApps = apps.length > 0;

    return hasApps ? (
        <div className="flex-1 overflow-y-auto no-scrollbar px-3">
            <motion.div
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.15 },
                    },
                }}
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-3
                    lg:grid-cols-3
                    gap-3
                    lg:gap-5
                    px-4
                    py-6
                "
            >
                {apps.map(({ appId }) => {
                    const app = registry[appId];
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
                            whileHover={{ scale: 1.06, y: -2 }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 10,
                            }}
                            className="
                                relative group rounded-lg
                                bg-[var(--os-bg)]/80
                                backdrop-blur-md
                                border border-[var(--os-border)]
                                text-[var(--os-text)]
                                hover:bg-[var(--os-hover)]/50
                                hover:border-[var(--os-hover)]
                                cursor-pointer
                                shadow-xl
                            "
                            onClick={() => {
                                if (appId === "home") {
                                    minimizeAll();
                                    return;
                                }
                                openApp(appId);
                                onAppOpen?.();
                            }}
                        >
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    closeApp(appId);
                                }}
                                data-tooltip="CLOSE_ACT_WIN"
                                className="
                                    absolute -top-4 -right-3
                                    p-1 rounded-full
                                    bg-[var(--os-text)]/60
                                    text-[var(--os-bg)]
                                    hover:bg-red-500
                                    cursor-pointer
                                    transition-all duration-150
                                    opacity-100 scale-90
                                    lg:opacity-0 lg:scale-90
                                    lg:group-hover:opacity-100
                                    lg:group-hover:scale-100
                                "
                            >
                                <X size={24} />
                            </button>

                            <div className="flex justify-center">
                                <ActivityWindowPreview appId={appId} />
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    ) : (
        <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="
                flex-1
                flex
                flex-col
                items-center
                justify-center
                text-center
                gap-4
                text-[var(--os-text)]/70
            "
        >
            <div className="w-14 h-14 opacity-60">
                <Image
                    src={resolveAssetUrl("/icons/empty_icon.png")}
                    alt="No apps"
                    width={56}
                    height={56}
                />
            </div>

            <div className="text-xs lg:text-sm opacity-70 font-medium tracking-wide">
                Open an app to see it here
            </div>
        </motion.div>
    );
}
