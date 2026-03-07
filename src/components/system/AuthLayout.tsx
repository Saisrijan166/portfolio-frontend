"use client";

import { motion } from "framer-motion";
import { useDeviceType } from "@/hooks";
import { lockScreenContent } from "@/data/lockScreenContent";
import React from "react";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    const { isMobile } = useDeviceType();

    return (
        <div className="w-screen h-dvh relative overflow-hidden text-white select-none">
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

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {children}
                </motion.div>

                <div className="absolute bottom-8 text-[15px] opacity-60">
                    {lockScreenContent.system.footer}
                </div>
            </div>
        </div>
    );
}
