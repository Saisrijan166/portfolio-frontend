// src/components/desktop/topbar/TopBarLeft.tsx

"use client";

import { memo } from "react";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useDeviceType } from "@/hooks";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProfileDisplayName } from "@/lib/portfolioIdentity";

const TopBarLeft = () => {
    const { isMobile } = useDeviceType();
    const runningCount = useWindowManager(
        s => Object.values(s.windows).length
    );
    const toggleActivities = useActivitiesStore(s => s.toggleActivities);
    const openApp = useActivitiesStore(s => s.openApp);
    const closeActivities = useActivitiesStore(s => s.closeActivities);
    const { data, mode } = usePortfolio();
    const displayName = (getProfileDisplayName(data) || "Portfolio").toUpperCase();
    const suffix = mode === "admin" ? "DASHBOARD OS" : "OS";
    const isLongName = displayName.length > 7;

    return (
        <div
            className={`
        flex items-center 
        ${isMobile ? "text-[13px] gap-0" : "gap-4 text-[16px] w-1/3"}
      `}
        >
            <button
                onClick={toggleActivities}
                data-tooltip="ACTIVITIES"
                data-spotlight-id="activities-btn"
                className="
                    flex items-center gap-1
                    px-0.5
                    hover:bg-[var(--os-text)]/35
                    -ml-3.5
                    rounded-full
                    bg-[var(--os-text)]/50
                    text-[var(--os-bg)]
                    border border-[var(--os-border)]
                    text-xs tracking-wide 
                    opacity-95
                    transition
                    cursor-pointer
                "
            >
                {!isMobile && (
                    <span className="font-medium text-[12px]">
                        Activities
                    </span>
                )}
                <span className={`${isMobile ? "text-[10px] px-0.5" : "text-[12px]"} font-semibold opacity-80`}>
                    {runningCount || "0"}
                </span>
            </button>

            <button
                data-tooltip="MY_PROFILE"
                onClick={() => {
                    openApp("profile");
                    closeActivities();
                }}
                className="flex items-center gap-2 px-2 py-0 hover:opacity-200 opacity-85 tracking-wide cursor-pointer"
            >
                <div className={`
                    font-semibold text-[var(--os-text)]
                    ${isLongName ? "marquee-container max-w-[120px] lg:max-w-[180px]" : ""}
                `}>
                    <span className={isLongName ? "marquee-content" : ""}>
                        {displayName}
                    </span>
                    {isLongName && (
                        <span className="marquee-content">
                            {displayName}
                        </span>
                    )}
                </div>
                <span className="font-semibold text-orange-500/90 whitespace-nowrap">
                    {suffix}
                </span>
            </button>
        </div>
    );
};

export default memo(TopBarLeft);
