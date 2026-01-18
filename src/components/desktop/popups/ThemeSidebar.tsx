"use client";

import { memo, useEffect } from "react";
import ThemePopup from "./ThemePopup";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, M_DOCK_HEIGHT } from "@/lib/constants";
import Image from "next/image";

function ThemeSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { isMobile } = useDeviceType();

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
            z-30
            bg-transparent
            pointer-events-auto
          "
                />
            )}

            <div
                className={`
            fixed z-40
            transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)]
            bg-[var(--os-bg)]
            shadow-2xl
            backdrop-blur-xl
            
            ${isMobile
                        ? "left-0 right-0 bottom-0 border-t border-[var(--os-border)]"
                        : "right-0 border-l border-[var(--os-border)]"
                    }

                ${open
                        ? "translate-x-0 translate-y-0"
                        : isMobile
                            ? "translate-y-full"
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
                <ThemePopup onClose={onClose} />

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
                            src="/gif/themes_popup.gif"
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

