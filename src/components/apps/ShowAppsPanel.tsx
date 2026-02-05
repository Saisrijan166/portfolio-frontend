// src/components/apps/ShowAppsPanel.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { appRegistry } from "@/lib/appRegistry";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useWindowManager } from "@/lib/windowManager";

export default function ShowAppsPanel({
    onAppOpen,
}: {
    onAppOpen?: () => void;
}) {
    const openApp = useActivitiesStore((s) => s.openApp);
    const minimizeAll = useWindowManager((s) => s.minimizeAll);

    const apps = Object.values(appRegistry).filter(
        (app) => app.showInAppSwitcher !== false
    );

    const hasApps = apps.length > 0;

    return hasApps ? (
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
                {apps.map((app) => (
                    <motion.div
                        key={app.id}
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
                        whileTap={{ scale: 0.97 }}
                        className="
              relative group rounded-full p-4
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
                            if (app.id === "home") {
                                minimizeAll();
                                return;
                            }
                            openApp(app.id);
                            onAppOpen?.();
                        }}
                    >
                        <div className="w-10 h-10 relative mx-auto">
                            <Image
                                src={app.icon}
                                alt={app.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </motion.div>
                ))}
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
                    src="/icons/empty_icon.png"
                    alt="No apps"
                    width={56}
                    height={56}
                />
            </div>

            <div className="text-xs lg:text-sm opacity-70 font-medium tracking-wide">
                There are no apps to display
            </div>
        </motion.div>
    );
}
