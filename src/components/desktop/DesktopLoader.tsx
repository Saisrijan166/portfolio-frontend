// src/components/desktop/DesktopLoader.tsx

"use client";

import { useEffect, useState } from "react";
import { BOOT_LOG_LINES } from "@/data/bootLogs";
import { useDeviceType } from "@/hooks";
import { isAdminUsername } from "@/lib/osName";
import { usePortfolio } from "@/context/PortfolioContext";

export default function DesktopLoader() {
    const [index, setIndex] = useState(0);
    const [typingText, setTypingText] = useState("");
    const [showTyping, setShowTyping] = useState(false);
    const [visible, setVisible] = useState(true);
    const { isMobile } = useDeviceType();
    
    const { username } = usePortfolio();
    
    const adminOsName = process.env.NEXT_PUBLIC_APP_ADMIN_OS_NAME || "Srijan OS";
    const publicOsName = process.env.NEXT_PUBLIC_APP_PUBLIC_OS_NAME || "S.OS";
    
    const isUserAdmin = isAdminUsername(username);
    const osName = isUserAdmin 
        ? adminOsName 
        : (username || publicOsName);

    const typeWriter = (text: string, i = 0) => {
        if (i <= text.length) {
            setTypingText(text.substring(0, i));
            setTimeout(() => typeWriter(text, i + 1), 20);
        } else {
            setTimeout(() => {
                setVisible(false);
            }, 1000);
        }
    };

    useEffect(() => {
        if (isMobile) return;

        const interval = setInterval(() => {
            setIndex(prev => {
                if (prev >= BOOT_LOG_LINES.length) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        }, 70);

        return () => clearInterval(interval);
    }, [isMobile]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowTyping(true);
            typeWriter(
                "Loading the universe\n" +
                `Launching ${osName} v1.0\n` +
                "Compiling creativity engines\n" +
                "Synchronizing projects, skills, and experience\n" +
                "Preparing the desktop environment\n" +
                "Almost ready\n" +
                "Ready to begin"
            );
        }, 70);

        return () => clearTimeout(timer);
    }, [osName]);

    if (!visible) return null;

    return (
        <div
            className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-black text-white"
        >
            {/* TITLE */}
            <div className={`flex items-center gap-5 font-semibold tracking-widest animate-[slideIn_1s_ease-out_forwards] ${isMobile ? "flex-wrap justify-center max-w-[90vw] gap-y-2 text-center" : ""}`}>
                <span className={`text-4xl animate-pulse [animation-delay:0ms] uppercase ${isMobile ? "break-words overflow-wrap-anywhere" : ""}`} style={isMobile ? { overflowWrap: "anywhere", wordBreak: "break-word" } : undefined}>{osName}</span>

                <div className="flex gap-1 text-xl translate-y-[5px]">
                    <span className="animate-pulse [animation-delay:600ms]">●</span>
                    <span className="animate-pulse [animation-delay:900ms]">●</span>
                    <span className="animate-pulse [animation-delay:1200ms]">●</span>
                    <span className="animate-pulse [animation-delay:1500ms]">●</span>
                </div>
            </div>

            {/* BOOT LOGS */}
            {!isMobile && (
                <div className="absolute left-3 bottom-6 flex flex-col-reverse h-full w-auto overflow-hidden">
                    {BOOT_LOG_LINES.slice(0, index).map((line, i) => {
                        const parsedLine = line.replace(adminOsName, osName).replace(publicOsName, osName);
                        const opacity = 0.1 + (i + 1.8) * 0.02;
                        return (
                            <div
                                key={line + i}
                                className="text-xs transition-all duration-500"
                                style={{ opacity }}
                            >
                                {parsedLine}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* TYPING */}
            {showTyping && (
                <pre
                    className="fixed bottom-6 right-3 text-sm whitespace-pre-wrap opacity-60 text-right"
                >
                    {typingText}
                </pre>
            )}

        </div>
    );
}
