"use client";

import { useEffect, useState } from "react";

const LOG_LINES = [
    "✔ Loading UI Kernel",
    "✔ Mounting Windows Layer",
    "✔ Preparing 3D Renderer",
    "✔ Starting Dock Services",
    "✔ Welcome Srijan",
];

export default function DesktopLoader() {
    const [index, setIndex] = useState(0);
    const [typingText, setTypingText] = useState("");
    const [showTyping, setShowTyping] = useState(false);
    const [visible, setVisible] = useState(true); // ← Self visibility

    const typeWriter = (text: string, i = 0) => {
        if (i <= text.length) {
            setTypingText(text.substring(0, i));
            setTimeout(() => typeWriter(text, i + 1), 35);
        } else {
            // STEP 3 — AUTO HIDE LOADER AFTER X TIME
            setTimeout(() => {
                setVisible(false);
            }, 1000);
        }
    };

    // STEP 1 — Boot lines appear
    useEffect(() => {
        if (index < LOG_LINES.length) {
            const timer = setTimeout(() => setIndex(index + 1), 100);
            return () => clearTimeout(timer);
        }

        // After boot logs → typing
        const timer = setTimeout(() => {
            setShowTyping(true);
            typeWriter("Hello Srijan...\nPreparing your environment...\nOptimizing layout...");
        }, 300);

        return () => clearTimeout(timer);
    }, [index]);

    // STEP 2 — typing effect

    // Only last 3 logs visible
    const visibleLogs = LOG_LINES.slice(Math.max(0, index - 3), index);

    if (!visible) return null;

    return (
        <div
            className="
        fixed inset-0 z-[100]
        flex flex-col items-center justify-center
        bg-black text-white
      "
        >
            {/* TITLE */}
            <div className="flex items-center gap-5 font-semibold tracking-widest animate-[slideIn_1s_ease-out_forwards]">
                <span className="text-4xl animate-pulse [animation-delay:0ms]">SRIJAN</span>
                <span className="text-4xl animate-pulse [animation-delay:300ms]">OS</span>

                <div className="flex gap-1 text-xl translate-y-[5px]">
                    <span className="animate-pulse [animation-delay:600ms]">●</span>
                    <span className="animate-pulse [animation-delay:900ms]">●</span>
                    <span className="animate-pulse [animation-delay:1200ms]">●</span>
                    <span className="animate-pulse [animation-delay:1500ms]">●</span>
                </div>
            </div>



            {/* BOOT LOGS */}
            <div className="mt-8 h-28 flex flex-col items-center justify-end">
                {visibleLogs.map((line, i) => {
                    const opacity = 0.3 + (i + 1) * 0.25;
                    return (
                        <div
                            key={line}
                            className="text-lg transition-all duration-500"
                            style={{ opacity }}
                        >
                            {line}
                        </div>
                    );
                })}
            </div>

            {/* TYPING */}
            {showTyping && (
                <pre className="mt-6 text-center text-sm whitespace-pre-wrap opacity-90">
                    {typingText}
                </pre>
            )}
        </div>
    );
}
