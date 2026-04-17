// src/components/apps/ShowAppsPanel.tsx

"use client";

import { memo, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useWindowManager } from "@/lib/windowManager";
import { Search } from "lucide-react";
import { useAppRegistry } from "@/context/AppRegistryContext";
import { resolveAssetUrl } from "@/lib/publicUrls";

const ShowAppsPanel = memo(function ShowAppsPanel({
    onAppOpen,
}: {
    onAppOpen?: () => void;
}) {
    const [query, setQuery] = useState("");

    const openApp = useActivitiesStore((s) => s.openApp);
    const minimizeAll = useWindowManager((s) => s.minimizeAll);
    const { registry } = useAppRegistry();

    const apps = useMemo(() => {
        return Object.values(registry)
            .filter((app) => app.showInAppSwitcher !== false)
            .filter((app) =>
                app.title.toLowerCase().includes(query.toLowerCase())
            );
    }, [query, registry]);

    const hasApps = apps.length > 0;

    return (
        <div className="flex flex-col h-full w-[95%] lg:w-[80%] mt-0 lg:mt-6 mb-4 ">
            <div
                className="
                    sticky top-0 z-10
                    px-2 pt-3 pb-5
                    bg-[var(--os-bg)]/70
                    backdrop-blur-xl
                    border-b border-[var(--os-border)]
                "
            >
                <div
                    className="
                        flex items-center gap-3
                        px-4 py-3
                        rounded-full
                        bg-[var(--os-hover)]/40
                        border border-[var(--os-border)]
                        focus-within:border-[var(--os-accent)]
                        transition
                    "
                >
                    <Search className="w-4 h-4 opacity-70" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        maxLength={50}
                        placeholder="Search apps"
                        className="
                            w-full bg-transparent outline-none
                            text-sm sm:text-base
                            placeholder:text-[var(--os-text)]/50
                        "
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-3 pb-6 pt-2">
                {hasApps ? (
                    <motion.div
                        layout
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: { staggerChildren: 0.08 },
                            },
                        }}
                        className="
                                grid gap-3 sm:gap-4 lg:gap-5
                                grid-cols-3
                                sm:grid-cols-4
                                md:grid-cols-5
                                lg:grid-cols-6
                                xl:grid-cols-7
                                2xl:grid-cols-8
                                py-4
                            "
                    >
                        {apps.map((app) => (
                            <motion.div
                                key={app.id}
                                data-tooltip="DOCK_ITEM"
                                data-tooltip-title={app.title}
                                data-tooltip-mode="mouse"
                                layout
                                variants={{
                                    hidden: { y: 20, opacity: 0 },
                                    show: { y: 0, opacity: 1 },
                                }}
                                whileHover={{ scale: 1.06, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 15,
                                }}
                                className="
                                        group cursor-pointer
                                        rounded-2xl
                                        p-3 sm:p-4
                                        bg-[var(--os-bg)]/60
                                        backdrop-blur-md
                                        border border-[var(--os-border)]
                                        hover:bg-[var(--os-hover)]/50
                                        hover:border-[var(--os-hover)]/70
                                        shadow-lg
                                        flex flex-col items-center justify-center
                                    "
                                onClick={() => {
                                    if (app.id === "home") {
                                        minimizeAll();
                                        return;
                                    }
                                    if (app.id === "activities") {
                                        useActivitiesStore.getState().toggleActivities();
                                        return;
                                    }

                                    openApp(app.id);
                                    onAppOpen?.();
                                }}
                            >
                                <div
                                    className="
                                            relative
                                            w-10 h-10
                                            lg:w-12 lg:h-12
                                        "
                                >
                                    <Image
                                        src={app.icon}
                                        alt={app.title}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                <div
                                    className="
                                            mt-2 text-[10px] sm:text-xs
                                            text-center
                                            text-[var(--os-text)]/80
                                            line-clamp-1
                                        "
                                >
                                    {app.title}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="
                                h-full flex flex-col
                                items-center justify-center
                                gap-4
                                text-[var(--os-text)]/60
                                mt-5
                            "
                    >
                        <Image
                            src={resolveAssetUrl("/icons/empty_icon.png")}
                            alt="No results"
                            width={56}
                            height={56}
                            className="opacity-60"
                        />
                        <div className="text-xs sm:text-sm">
                            No apps found
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
});

export default ShowAppsPanel;
