// src/components/system/GlobalActivityNotifier.tsx

"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, M_TOPBAR_HEIGHT } from "@/lib/constants";
import { resolveAssetUrl } from "@/lib/publicUrls";

const variantStyles = {
    success: "border-green-500/40 bg-green-500/25 text-green-700",
    error: "border-red-500/40 bg-red-500/25 text-red-700",
    warning: "border-yellow-500/40 bg-yellow-500/25 text-yellow-700",
    info: "",
};

const typeStyles = {
    system: `
    bg-[var(--os-bg)]/95
    border-[var(--os-border)]
    text-[var(--os-text)]/80
  `,

    general: `
    bg-[var(--os-bg)]/85
    border-[var(--os-border)]
    text-[var(--os-text)]/80
  `,

    tip: `
    bg-[var(--os-bg)]
    border-orange-500
    text-[var(--os-text)]/90
  `,

    show: `
    bg-[var(--os-bg)]/95
    border-[var(--os-border)]
    text-[var(--os-text)]/80
  `,
};

export default function GlobalActivityNotifier() {
    const { current, dismiss } = useGlobalNotifyStore();
    const { isMobile } = useDeviceType();

    const topbarHeight = isMobile
        ? M_TOPBAR_HEIGHT + 8
        : TOPBAR_HEIGHT + 7;

    if (!current) return null;

    const type = current.type || "general";
    const variant = current.variant || "info";

    return (
        <div className="absolute inset-0 pointer-events-none z-[200]">
            <AnimatePresence>
                <motion.div
                    key={current.id}
                    initial={
                        current.type === "tip"
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                y: isMobile ? "16vh" : "20vh",
                                scale: 0.3,
                            }
                    }
                    animate={
                        current.type === "tip"
                            ? { opacity: 1 }
                            : {
                                opacity: 1,
                                y: topbarHeight,
                                scale: 1,
                            }
                    }
                    exit={
                        current.type === "tip"
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                y: isMobile ? 36 : 35,
                                scale: 0.5,
                            }
                    }
                    transition={{
                        duration: current.type === "tip" ? 0.25 : 0.4,
                        ease: [0.2, 0, 0.2, 1],
                    }}
                    style={
                        current.type === "tip"
                            ? { top: topbarHeight }
                            : {}
                    }

                    data-tooltip="NOTIFY_DISMISS"
                    className={`
                            absolute
                            left-[50%] lg:left-[49%]
                            -translate-x-1/2
                            px-2 lg:px-5 py-0.5
                            rounded-xl
                            backdrop-blur-3xl
                            border
                            text-[11px] lg:text-[12px] text-center
                            font-medium
                            shadow-[0_0_20px_rgba(59,130,246,0.08)]
                            pointer-events-auto
                            ${typeStyles[type]}
                            ${variant !== "info" ? variantStyles[variant] : ""}
                            cursor-pointer
                        `}
                    onClick={dismiss}
                >
                    <div
                        className={`
                                relative
                                ${current.type === "tip" ? "pl-2 lg:pl-2" : ""}
                            `}
                    >
                        {current.type === "tip" && (
                            <span className="absolute -left-1 lg:-left-3 top-[3px] lg:top-[3.5px]">
                                <Image
                                    src={resolveAssetUrl("/icons/tips_icon.png")}
                                    alt=""
                                    width={11}
                                    height={10.5}
                                />
                            </span>
                        )}

                        <span className="leading-snug">
                            {current.message}
                        </span>
                    </div>

                </motion.div>
            </AnimatePresence>
        </div>
    );
}
