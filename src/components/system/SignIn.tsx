// src/components/system/SignIn.tsx

"use client";

import { motion } from "framer-motion";
import { EyeOff, MousePointer2 } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getLockScreenContent } from "@/data/lockScreenContent";
import PortfolioOSBranding from "./PortfolioOSBranding";
import { getDirectImageUrl } from "@/lib/utils";

type Props = {
    typedDots: string;
    isMobile: boolean;
    onUnlock: () => void;
};

export default function SignIn({
    typedDots,
    isMobile,
    onUnlock,
}: Props) {
    const { data } = usePortfolio();
    const profile = data?.profile;

    const lc = getLockScreenContent();
    const name = profile?.name?.trim() || lc.user.name;
    const avatarLetter = name ? name.charAt(0).toUpperCase() : lc.user.avatarLetter;

    return (
        <div
            className={`
            relative
            flex flex-col items-center gap-4
            bg-white/5 backdrop-blur-xl
            border border-white/10
            ${isMobile ? "px-8 py-6 w-[90%]" : "px-12 py-8"}
            rounded-2xl shadow-2xl
          `}
        >
            <PortfolioOSBranding />
            {/* Avatar */}
            {profile?.image ? (
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/20">
                    <img src={getDirectImageUrl(profile.image)} alt={name} className="w-full h-full object-cover" />
                </div>
            ) : (
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl font-semibold">
                    {avatarLetter}
                </div>
            )}

            <div className="text-xl font-medium">
                {name}
            </div>

            {/* Password Field */}
            <div className="relative w-full">
                <input
                    type="text"
                    value={typedDots}
                    readOnly
                    className="
                                w-full tracking-[0.4em] px-3
                                bg-white/10 border border-white/20
                                py-2 rounded-lg outline-none
                            "
                />

                {/* Eye Icon */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 cursor-not-allowed">
                    <EyeOff size={18} />
                </div>
            </div>

            {/* Sign In with Cursor Animation */}
            <div className="relative w-full mt-4">
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={onUnlock}
                    className="
                                w-full py-2 rounded-lg relative overflow-hidden group
                                bg-white/90 text-black font-medium border border-white/20
                                hover:bg-gray-300 transition cursor-pointer
                            "
                >
                    <span className="relative z-10">Continue</span>
                    {/* Subtle button sweep animation */}
                    <motion.div
                        className="absolute inset-0 bg-white/50 -skew-x-12"
                        initial={{ x: '-150%' }}
                        animate={{ x: '150%' }}
                        transition={{
                            repeat: Infinity,
                            duration: 2.5,
                            ease: "easeInOut",
                            repeatDelay: 1
                        }}
                    />
                </motion.button>

                {/* Animated Cursor showing to click */}
                <motion.div
                    className="absolute pointer-events-none z-50 flex items-center justify-center right-4 top-1/2 -translate-y-1/2"
                    initial={{ x: 80, y: 60, opacity: 0 }}
                    animate={{
                        x: [80, 0, 0, 80],
                        y: [60, 0, 0, 60],
                        opacity: [0, 1, 1, 0],
                        scale: [1, 1, 0.85, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times: [0, 0.4, 0.6, 1]
                    }}
                >
                    <div className="relative left-[10px] top-[15px]">
                        {/* Ripple effect on click */}
                        <motion.div
                            className="absolute top-1 left-2 w-12 h-12 -ml-6 -mt-6 rounded-full border-[3px] border-black/30 bg-black/10 z-0"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                                opacity: [0, 0, 1, 0],
                                scale: [0, 0, 0.5, 1.5]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                times: [0, 0.4, 0.5, 1],
                                ease: "easeOut"
                            }}
                        />
                        <MousePointer2 
                            size={38} 
                            strokeWidth={1.5}
                            className="relative z-10 text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] fill-black -rotate-12" 
                        />
                    </div>
                </motion.div>
            </div>

            <p className="text-sm opacity-60 mt-2">
                {isMobile ? "Click Continue to start" : "Press Enter or click Continue to start"}
            </p>
        </div>
    );
}
