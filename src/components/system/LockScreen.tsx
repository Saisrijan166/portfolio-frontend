// src/components/system/LockScreen.tsx

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSystemTime, useDeviceType } from "@/hooks";
import { getLockScreenContent } from "@/data/lockScreenContent";
import { usePortfolio } from "@/context/PortfolioContext";
import { isAdminUsername } from "@/lib/osName";
import SignIn from "./SignIn";
import GlobalLoader from "./GlobalLoader";
import MobileDesktopNotice from "./../mobile/popups/MobileDesktopNotice";

export default function LockScreen({ onUnlock }: { onUnlock?: () => void }) {
    const router = useRouter();
    const { time, dayDate, ready } = useSystemTime();
    const { isMobile } = useDeviceType();

    const { username } = usePortfolio();
    const isUserAdmin = isAdminUsername(username);

    const [revealed, setRevealed] = useState(false);
    const [unlocking, setUnlocking] = useState(false);
    const [typedDots, setTypedDots] = useState("");

    const lc = getLockScreenContent(isUserAdmin);
    const fakeLength = lc.system.fakePasswordLength;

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
            if (onUnlock) {
                onUnlock();
            } else {
                router.push("/home");
            }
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
            className="w-screen h-dvh relative overflow-hidden text-white select-none"
            onClick={() => !revealed && setRevealed(true)}
        >
            <MobileDesktopNotice isMobile={isMobile} />

            {/* Wallpaper */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${isMobile
                        ? lc.wallpaper.mobile
                        : lc.wallpaper.desktop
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
                        {!ready ? (
                            <GlobalLoader size="lg" label="Initializing system..." />
                        ) : (
                            <>
                                <h1 className={`${isMobile ? "text-5xl" : "text-[84px]"} font-medium`}>
                                    {time}
                                </h1>

                                <p className="mt-2 text-xl lg:text-2xl opacity-80">
                                    {dayDate}
                                </p>

                                <p className="absolute bottom-12 text-base opacity-70">
                                    {isMobile
                                        ? "Tap anywhere to unlock"
                                        : "Click anywhere or Press any key to unlock"}
                                </p>
                            </>
                        )}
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
                        <SignIn
                            typedDots={typedDots}
                            isMobile={isMobile}
                            onUnlock={handleUnlock}
                        />

                        <div className="absolute bottom-8 text-[15px] opacity-60">
                            {lc.system.footer}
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
                        transition={{ duration: 0.7 }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
