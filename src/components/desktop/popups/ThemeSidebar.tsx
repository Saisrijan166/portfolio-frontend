"use client";

import { memo, useEffect } from "react";
import ThemePopup from "./ThemePopup";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, M_DOCK_HEIGHT } from "@/lib/constants";
import Image from "next/image";
import { resolveAssetUrl } from "@/lib/publicUrls";
import { usePortfolio } from "@/context/PortfolioContext";
import { useWindowManager } from "@/lib/windowManager";
import { Sparkles, Palette } from "lucide-react";

function ThemeSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { isMobile } = useDeviceType();
    const { mode } = usePortfolio();
    const openWindow = useWindowManager((s) => s.open);

    useEffect(() => {
        Promise.all([
            import("./ThemePopup"),
        ]);
    }, []);

    return (
        <>
            {open && (
                <div
                    onClick={onClose}
                    className="
            fixed inset-0
            bg-transparent
            pointer-events-auto
          "
                />
            )}

            <div
                className={`
            fixed z-90
            transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)]
            bg-[var(--os-bg)]
            shadow-2xl
            backdrop-blur-xl
            flex flex-col
            
            ${isMobile
                        ? "left-0 right-0 bottom-0 border-t border-[var(--os-border)]"
                        : "right-0 border-l border-[var(--os-border)]"
                    }

                ${open
                        ? "translate-x-0 translate-y-0"
                        : "translate-x-full"
                    }
                    `}
                style={{
                    top: isMobile ? undefined : TOPBAR_HEIGHT,
                    paddingBottom: isMobile ? M_DOCK_HEIGHT + 18 : undefined,
                    height: isMobile
                        ? "72vh"
                        : `calc(100vh - ${TOPBAR_HEIGHT}px)`,
                    width: isMobile ? "100%" : "320px",
                }}
            >
                <div className="flex-1 min-h-0 relative overflow-hidden">
                    <ThemePopup onClose={onClose} />
                </div>

                {/* Note & Action Footer */}
                {mode === "admin" && (
                    <div className="p-2.5 border-t border-[var(--os-border)] bg-[var(--os-border)]/15 backdrop-blur-md flex flex-col gap-2 z-10 relative">
                        <div className="flex items-start gap-2 text-[11.5px] text-[var(--os-text)] leading-normal">
                            <div className="mt-0.5 text-yellow-500 shrink-0">
                                <Sparkles size={12} />
                            </div>
                            <span className="opacity-80">
                                <strong>Preview:</strong> You are currently just previewing themes. To set and save your liked theme permanently for your portfolio, use the <strong>Appearance app</strong>.
                            </span>
                        </div>
                        <button
                            onClick={() => {
                                openWindow("appearance");
                                onClose();
                            }}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-[12.5px] font-medium text-[var(--os-bg)] bg-[var(--os-text)] hover:bg-[var(--os-text)]/80 active:scale-98 transition duration-150 cursor-pointer shadow-sm"
                        >
                            <Palette size={12} />
                            <span>Open Appearance App</span>
                        </button>
                    </div>
                )}

                {!isMobile && (
                    <div
                        className="
                        pointer-events-none
                        absolute
                        bottom-0
                        left-0
                        w-full
                        hidden md:block
                        h-[26vh]
                        max-h-[200px]
                        min-h-[100px]
                        opacity-30
                    "
                    >
                        <Image
                            src={resolveAssetUrl("/gif/themes_popup.gif")}
                            alt=""
                            fill
                            className="object-cover"
                            priority={false}
                            unoptimized
                        />
                    </div>
                )}

            </div>
        </>
    );
}

export default memo(ThemeSidebar);
