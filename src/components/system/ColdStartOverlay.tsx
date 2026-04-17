"use client";

import { useColdStartStore } from "@/store/useColdStartStore";
import { AnimatePresence, motion } from "framer-motion";
import { Server, Activity } from "lucide-react";

export default function ColdStartOverlay() {
    const { isActive, message } = useColdStartStore();

    return (
        <AnimatePresence>
            {isActive && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="relative flex flex-col items-center justify-center p-8 md:p-12 max-w-sm w-full rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_0_40px_rgba(255,165,0,0.15)] overflow-hidden"
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                        {/* Background glowing orb */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl animate-pulse" />

                        {/* Animated rotating dashed border */}
                        <motion.div
                            className="absolute w-40 h-40 rounded-full border border-dashed border-orange-500/30"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute w-32 h-32 rounded-full border border-dashed border-white/20"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Central Icon */}
                        <div className="relative z-10 w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-tr from-orange-500/20 to-orange-400/10 border border-orange-500/30 shadow-[0_0_20px_rgba(255,165,0,0.3)]">
                            <Server className="w-10 h-10 text-orange-400 mb-1" />
                            <motion.div
                                className="absolute bottom-4"
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <Activity className="w-4 h-4 text-orange-300" />
                            </motion.div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 mt-8 flex flex-col items-center space-y-2 text-center">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent">
                                Waking Up Server
                            </h3>
                            <motion.p
                                className="text-sm text-gray-300 font-medium tracking-wide flex items-center justify-center gap-1 min-h-[1.5rem]"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            >
                                {message || "Initializing core systems..."}
                            </motion.p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
