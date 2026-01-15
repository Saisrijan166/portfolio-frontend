"use client";

import { memo, useEffect, lazy } from "react";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, M_DOCK_HEIGHT, M_TOPBAR_HEIGHT } from "@/lib/constants";

const ChatPopup = lazy(() => import("./ChatPopup"));
const MemoChatPopup = memo(ChatPopup);

function ChatSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { isMobile } = useDeviceType();

    useEffect(() => {
        import("./ChatPopup");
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
                        ? `calc(100vh - ${M_TOPBAR_HEIGHT}px)`
                        : `calc(100vh - ${TOPBAR_HEIGHT}px)`,
                    width: isMobile ? "100%" : "400px",
                }}
            >
                <MemoChatPopup onClose={onClose} />
            </div>
        </>
    );
}

export default memo(ChatSidebar);
