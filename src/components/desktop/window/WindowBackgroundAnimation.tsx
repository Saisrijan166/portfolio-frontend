import { motion, useReducedMotion } from "framer-motion";
import React from "react";

export default function WindowBackgroundAnimation() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">

            {/* Abstract Organic Morphing Shape 1 */}
            <motion.div
                animate={{
                    rotate: shouldReduceMotion ? 0 : [0, 360],
                    scale: shouldReduceMotion ? 0.6 : [0.5, 0.7, 0.5],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-[20%] lg:top-[-10%] right-[-15%] w-[60%] sm:w-[50%] aspect-square border-2 border-[var(--os-border)] opacity-75 backdrop-blur-sm"
                style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
            />

            {/* Abstract Organic Morphing Shape 2 */}
            <motion.div
                animate={{
                    rotate: shouldReduceMotion ? 0 : [360, 0],
                    scale: shouldReduceMotion ? 0.9 : [0.8, 1, 0.8],
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[25%] lg:bottom-[-15%] left-[-15%] w-[50%] sm:w-[45%] aspect-square border border-[var(--os-text)] bg-[var(--os-hover)]/70 opacity-[0.5]"
                style={{ borderWidth: "1px", borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
            />

            {/* Gradient Mask to ensure the center content is seamlessly readable while the edges flourish */}
            <div
                className="absolute inset-0 opacity-80"
                style={{ background: 'radial-gradient(ellipse at center, var(--os-bg) 20%, transparent 100%)' }}
            />

            {/* Final flat overlay for consistent contrast */}
            <div className="absolute inset-0 bg-[var(--os-bg)] opacity-[0.35]" />
        </div>
    );
}
