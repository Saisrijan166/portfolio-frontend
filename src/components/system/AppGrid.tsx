// src/components/system/AppGrid.tsx

"use client";

import { motion } from "framer-motion";
import { useWindowManager } from "@/lib/windowManager";
import ActivitiesGrid from "@/components/desktop/activities/ActivitiesGrid";
import ShowAppsPanel from "@/components/apps/ShowAppsPanel";

type Mode = "active" | "all";

export default function AppGrid({
    mode,
    onAppOpen,
}: {
    mode: Mode;
    onAppOpen?: () => void;
}) {
    const runningCount = useWindowManager(
        (s) => Object.values(s.windows).length
    );

    if (mode === "active") {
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

                {/* CONTENT SHELL*/}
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
                    <ActivitiesGrid onAppOpen={onAppOpen} />
                </motion.div>
            </div>
        );
    }
    return (
        <div className="w-full h-[90%] flex flex-col items-center justify-center ">
            <ShowAppsPanel onAppOpen={onAppOpen} />
        </div>
    );
}
