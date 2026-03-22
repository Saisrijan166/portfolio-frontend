// DesktopWidgetLayer.tsx
"use client";

import { TOPBAR_HEIGHT } from "@/lib/constants";
import NameDesignation3DWidget from "./identity/NameDesignationWidget";
import PersonalStatusWidget from "./identity/PersonalStatusWidget";
import SystemUpdateWidget from "./SystemUpdateWidget";
import RotatingValuesWidget from "./RotatingValuesWidget";
import ActivitiesWidget from "./ActivitiesWidget";
import { useDeviceType } from "@/hooks";
import { useSettingsStore } from "@/store/useSettingsStore";
import { usePortfolio } from "@/context/PortfolioContext";

export default function DesktopWidgetLayer() {
    const { isMobile } = useDeviceType();
    const { data, mode } = usePortfolio();
    const rotatingValuesWidget = useSettingsStore(
        (s) => s.rotatingValuesWidget
    );
    const personalStatusWidget = useSettingsStore(
        (s) => s.personalStatusWidget
    );
    const lastUpdateWidget = useSettingsStore(
        (s) => s.lastUpdateWidget
    );
    const activitieseWidget = useSettingsStore(
        (s) => s.activitieseWidget
    );
    const hasBottomWidgetContent =
        mode === "admin" ||
        !!data?.widgets?.bottomLeftPrimary?.length ||
        !!data?.widgets?.bottomLeftSecondary?.length;
    const shouldAnchorActivitiesHigher = rotatingValuesWidget && hasBottomWidgetContent;

    return (
        <div
            className="absolute inset-0 pointer-events-none"
            style={{ paddingTop: TOPBAR_HEIGHT }}
        >
            {/* Top middle */}
            <div className="absolute top-22 left-1/2 -translate-x-1/2">
                <NameDesignation3DWidget />
            </div>

            {/* Top right status */}
            {personalStatusWidget && <div className={`absolute ${isMobile ? "top-10" : "top-15"} right-2`}>
                <PersonalStatusWidget />
            </div>}

            {/* Above PC / center area */}
            <div className="absolute top-[30%] left-1/2 -translate-x-1/2">
                {/* Why This OS */}
            </div>

            {activitieseWidget && <div className={`absolute left-2 bottom-15 ${shouldAnchorActivitiesHigher ? "mb-4 lg:mb-16 lg:left-5 lg:bottom-26" : "mb-4 lg:mb-6 lg:left-5 lg:-bottom-2"}`}>
                <ActivitiesWidget />
            </div>}

            {/* Left side down rotating */}
            {rotatingValuesWidget && <div className="absolute left-2 bottom-15 mb-4 lg:mb-0 lg:left-5 lg:-bottom-2">
                <RotatingValuesWidget />
            </div>}

            {/* Bottom right */}
            {lastUpdateWidget &&<div className="absolute bottom-15 lg:bottom-4 mb-2 lg:mb-0 right-1">
                <SystemUpdateWidget />
            </div>}
        </div>
    );
}
