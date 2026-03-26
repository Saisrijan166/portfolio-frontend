"use client";

import { motion } from "framer-motion";
import { useDeviceType } from "@/hooks";
import { getLockScreenContent } from "@/data/lockScreenContent";
import React from "react";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    const { isMobile } = useDeviceType();
    const lc = getLockScreenContent();

    return (
        <div className="relative h-dvh w-screen overflow-hidden text-white select-none">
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

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex w-full max-w-full items-center justify-center"
                >
                    {children}
                </motion.div>

                <div className="absolute bottom-4 px-6 text-center text-xs opacity-60 sm:bottom-6 sm:text-sm md:text-[15px]">
                    {lc.system.footer}
                </div>
            </div>
        </div>
    );
}
