"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { appRegistry } from "@/lib/appRegistry";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import ActivityWindowPreview from "@/components/desktop/window/ActivityWindowPreview";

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
    const runningCount = useWindowManager(
        s => Object.values(s.windows).length
    );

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
        <div className="w-full h-[90%] flex flex-col items-center justify-center">
            {/* HEADING */}
            <div className="pb-4 lg:pt-4 lg:pb-8 text-center">
                <h2 className="text-base lg:text-xl font-semi-bold tracking-wide text-[var(--os-bg)]/80">
                    {mode === "active"
                        ? runningCount === 0
                            ? "No Active Windows"
                            : `${runningCount} Active Window${runningCount > 1 ? "s" : ""}`
                        : "All Apps"}
                </h2>
            </div>

            {/* CONTENT */}
            <motion.div
                initial={{ opacity: 0, scale: 2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 3 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="
                    bg-[var(--os-bg)]/80
                    w-[70%]
                    h-[70vh]
                    rounded-2xl
                    flex
                    flex-col
                    overflow-hidden
                "
            >
                {hasApps ? (
                    <div className="flex-1 overflow-y-auto px-3">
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
                                        whileHover={{
                                            scale: 1.06,
                                            y: -2,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 260,
                                            damping: 10,
                                        }}

                                        whileTap={{ scale: 0.97 }}
                                        className={`
                                            relative group
                                            ${mode === "active" ? "rounded-lg" : "rounded-full p-4"}
                                            bg-[var(--os-bg)]/80
                                            backdrop-blur-md
                                            border border-[var(--os-border)]
                                            text-[var(--os-text)]
                                            hover:bg-[var(--os-hover)]/50
                                            hover:border-[var(--os-hover)]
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
                                        )}

                                        <div className=" flex justify-center">
                                            {mode === "active" ? (
                                                <ActivityWindowPreview appId={appId} />
                                            ) : (
                                                <div className="w-10 h-10 relative">
                                                    <Image
                                                        src={app.icon}
                                                        alt={app.title}
                                                        fill
                                                        className="object-contain"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* <div className="mt-3 text-center text-sm font-medium truncate">
                                            {app.title}
                                        </div> */}
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                ) : (
                    /* EMPTY STATE */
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
                                src="/icons/empty_icon.png"
                                alt="No apps"
                                width={56}
                                height={56}
                            />
                        </div>

                        {/* <div className="text-sm lg:text-lg font-medium tracking-wide">
                            {mode === "active" ? "Nothing Running" : "No Apps Available"}
                        </div> */}

                        <div className="text-xs lg:text-sm opacity-70 font-medium tracking-wide">
                            {mode === "active"
                                ? "Open an app to see it here"
                                : "There are no apps to display"}
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
