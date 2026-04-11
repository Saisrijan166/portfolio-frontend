// src/components/system/SignIn.tsx

"use client";

import { motion } from "framer-motion";
import { EyeOff } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getLockScreenContent } from "@/data/lockScreenContent";
import PortfolioOSBranding from "./PortfolioOSBranding";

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
    const name = profile?.name || lc.user.name;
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
                            <img src={profile.image} alt={name} className="w-full h-full object-cover" />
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

                    {/* Sign In */}
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={onUnlock}
                        className="
                            mt-4 w-full py-2 rounded-lg
                            bg-white/90 text-black font-medium border border-white/20
                            hover:bg-gray-300 transition cursor-pointer
                        "
                    >
                        Sign In
                    </motion.button>

                    <p className="text-sm opacity-60 mt-2">
                        {isMobile ? "Click Sign In to continue" : "Press Enter or click Sign In to continue"}
                    </p>
        </div>
    );
}
