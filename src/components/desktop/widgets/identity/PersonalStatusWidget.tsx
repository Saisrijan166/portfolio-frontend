// src/components/desktop/widgets/identity/PersonalStatusWidget.tsx

"use client";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";

export default function PersonalStatusWidget() {
    const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);

    if (pcZoomed) return null;

    return (
        <div
            className="
                pointer-events-none
                select-none
                relative
            "
        >
            {/* Glow pulse */}
            <span
                className="
                    absolute inset-0
                    rounded-full
                    bg-emerald-400/30
                    blur-xl
                    animate-pulse
                "
            />

            {/* Main pill */}
            <div
                className="
                    relative
                    flex items-center gap-2
                    px-2 lg:px-4 py-1 lg:py-1.5
                    rounded-full
                    backdrop-blur-lg
                    bg-black/30
                    border border-emerald-400/40
                    shadow-[0_0_20px_rgba(52,211,153,0.25)]
                "
            >
                {/* Live dot */}
                <span className="relative flex h-1.5 w-1.5 lg:h-2.5 lg:w-2.5 items-center">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-90 animate-ping" />
                    <span className="relative inline-flex h-1.5 w-1.5 lg:h-2 lg:w-2 rounded-full bg-emerald-400" />
                </span>

                {/* Text */}
                <span
                    className="
                    text-[10px] lg:text-[12px]
                    font-semibold
                    tracking-wide
                    text-emerald-300
                "
                >
                    Focused
                </span>
            </div>
        </div>
    );
}
