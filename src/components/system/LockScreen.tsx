// src/components/system/LockScreen.tsx

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSystemTime, useDeviceType } from "@/hooks";
import { lockScreenContent } from "@/data/lockScreenContent";

export default function LockScreen() {
    const router = useRouter();
    const { time, date } = useSystemTime();
    const { isMobile } = useDeviceType();

    const [revealed, setRevealed] = useState(false);
    const [unlocking, setUnlocking] = useState(false);
    const [typedDots, setTypedDots] = useState("");

    const dayWithDate = (() => {
        const now = new Date();

        const day = now.toLocaleDateString(undefined, {
            weekday: "long",
        });

        return `${day}, ${date}`;
    })();

    const fakeLength = lockScreenContent.system.fakePasswordLength;

    useEffect(() => {
        if (!revealed) return;

        let i = 0;
        const interval = setInterval(() => {
            i++;
            setTypedDots("•".repeat(i));

            if (i >= fakeLength) {
                clearInterval(interval);
            }
        }, 300);

        return () => clearInterval(interval);
    }, [revealed]);

    const handleUnlock = () => {
        if (unlocking) return;

        setUnlocking(true);

        setTimeout(() => {
            router.push("/home");
        }, 200);
    };

    // Enter key support
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (!revealed) {
                setRevealed(true);
                return;
            }

            if (e.key === "Enter") {
                handleUnlock();
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [revealed, unlocking]);

    return (
        <div
            className="w-screen h-screen relative overflow-hidden text-white select-none"
            onClick={() => !revealed && setRevealed(true)}
        >
            {/* Wallpaper */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${isMobile
                        ? lockScreenContent.wallpaper.mobile
                        : lockScreenContent.wallpaper.desktop
                        })`,
                }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

            {/* TIME SCREEN */}
            <AnimatePresence>
                {!revealed && (
                    <motion.div
                        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -40 }}
                        transition={{ duration: 0.45 }}
                    >
                        <h1 className={`${isMobile ? "text-5xl" : "text-[84px]"} font-medium`}>
                            {time}
                        </h1>
                        <p className="mt-2 text-xl lg:text-2xl opacity-80">{dayWithDate}</p>

                        <p className="absolute bottom-12 text-base opacity-70">
                            {isMobile ? "Tap anywhere to unlock" : "Click anywhere or Press any key to unlock"}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* LOGIN CARD */}
            <AnimatePresence>
                {revealed && !unlocking && (
                    <motion.div
                        className="relative z-10 flex flex-col items-center justify-center h-full px-4"
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div
                            className={`
                                    flex flex-col items-center gap-4
                                    bg-white/5 backdrop-blur-xl
                                    border border-white/10
                                    ${isMobile ? "px-8 py-6 w-[90%]" : "px-12 py-8"}
                                    rounded-2xl shadow-2xl
                                `}
                        >
                            {/* Avatar */}
                            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl font-semibold">
                                {lockScreenContent.user.avatarLetter}
                            </div>

                            <div className="text-xl font-medium">
                                {lockScreenContent.user.name}
                            </div>

                            {/* Password Field */}
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    value={typedDots}
                                    readOnly
                                    className="
                                        w-full text-center tracking-[0.4em]
                                        bg-white/10 border border-white/20
                                        py-2 rounded-lg outline-none
                                    "
                                />
                            </div>

                            {/* Sign In */}
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handleUnlock}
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

                        <div className="absolute bottom-8 text-[15px] opacity-60">
                            {lockScreenContent.system.footer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Unlock Fade */}
            <AnimatePresence>
                {unlocking && (
                    <motion.div
                        className="absolute inset-0 bg-black z-20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
