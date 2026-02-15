// src/components/desktop/widgets/identity/NameDesignationWidget.tsx

"use client";

import { motion } from "framer-motion";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function NameDesignationWidget() {
    const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);
    const { wallpaper } = useSettingsStore();
    const isLightWP = wallpaper.isLight ?? false;

    if (pcZoomed) return null;

    return (
        <motion.div
            className={`
                pointer-events-none
                select-none
                text-center
                relative
                ${isLightWP ? "text-[var(--os-text)]/80" : "text-white"}
            `}
            animate={{
                y: [-20, 1, -20],
                rotateX: [0.8, -0.8, 0.8],
                rotateY: [-0.6, 0.6, -0.6],
            }}
            transition={{
                duration: 10,
                ease: "easeInOut",
                repeat: Infinity,
            }}
        >
            <div
                className="
                    absolute inset-0
                    blur-xl
                    opacity-30
                    bg-transparent
                "
            />

            {/* Name */}
            <motion.div
                initial={{ opacity: 0, y: 10, rotateX: -15 }}
                animate={{ opacity: 1, y: 2, rotateX: 0 }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    font-bold
                    tracking-tight
                    text-base lg:text-3xl
                "
                style={{
                    transformStyle: "preserve-3d",
                }}
            >
                <motion.span
                    animate={{
                        letterSpacing: ["0em", "0.03em", "0em"],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    style={{
                        display: "inline-block",
                        transform: "translateZ(20px)",
                        WebkitTextStroke: "0.5px black",
                    }}
                >
                    Gangula Saisrijan Reddy
                </motion.span>
            </motion.div>

            {/* Designation */}
            <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 0.75, y: 0 }}
                transition={{
                    delay: 0.25,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    mt-0
                    font-bold
                    tracking-wide
                    text-[clamp(0.9rem,1.1vw,0.9rem)]
                "
                style={{
                    transform: "translateZ(10px)",
                    WebkitTextStroke: "0.5px black",
                }}
            >
                Software Engineer
            </motion.div>
        </motion.div>
    );
}
