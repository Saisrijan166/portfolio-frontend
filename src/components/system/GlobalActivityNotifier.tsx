// src/components/system/GlobalActivityNotifier.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, M_TOPBAR_HEIGHT } from "@/lib/constants";

const variantStyles = {
    success: "border-green-500/40 bg-green-500/10 text-green-700",
    error: "border-red-500/40 bg-red-500/10 text-red-700",
    warning: "border-yellow-500/40 bg-yellow-500/10 text-yellow-700",
    info: "bg-[var(--os-bg)] border-[var(--os-border)] text-[var(--os-text)]",
};

export default function GlobalActivityNotifier() {
    const { current, dismiss } = useGlobalNotifyStore();
    const { isMobile } = useDeviceType();

    const topbarHeight = isMobile ? M_TOPBAR_HEIGHT + 7 : TOPBAR_HEIGHT + 7;

    return (
        <div
            className="absolute inset-0 pointer-events-none z-[200]"
            style={{
                marginLeft: isMobile ? 0 : 0,
            }}
        >
            <AnimatePresence>
                {current && (
                    <motion.div
                        key={current.id}
                        initial={{
                            opacity: 0,
                            y: isMobile ? "16vh" : "20vh",
                            scale: 0.3,
                        }}
                        animate={{
                            opacity: 1,
                            y: topbarHeight,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: isMobile ? 22 : 14,
                            scale: 0.5,
                        }}
                        transition={{
                            duration: 0.4,
                            ease: [0.2, 0, 0.2, 1],
                        }}
                        className={`
                                absolute
                                left-[50%] lg:left-[49%]
                                -translate-x-1/2
                                px-4 lg:px-5 py-0.5 lg:py-0.5
                                rounded-xl
                                backdrop-blur-xl
                                border
                                text-[11px] lg:text-[12px]
                                font-medium
                                shadow-xl
                                pointer-events-auto
                                ${variantStyles[current.variant || "info"]}
                            `}
                        onClick={dismiss}
                    >
                        {current.message}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
