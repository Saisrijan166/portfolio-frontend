// DesktopWidgetLayer.tsx
"use client";

import { TOPBAR_HEIGHT } from "@/lib/constants";
import NameDesignation3DWidget from "./identity/NameDesignationWidget";
import PersonalStatusWidget from "./identity/PersonalStatusWidget";
import SystemUpdateWidget from "./SystemUpdateWidget";
import RotatingValuesWidget from "./RotatingValuesWidget";
import { useDeviceType } from "@/hooks";

export default function DesktopWidgetLayer() {
    const { isMobile } = useDeviceType();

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
            <div className={`absolute ${isMobile ? "top-10" : "top-15"} right-2`}>
                <PersonalStatusWidget />
            </div>

            {/* Above PC / center area */}
            <div className="absolute top-[30%] left-1/2 -translate-x-1/2">
                {/* Why This OS */}
            </div>

            {/* Left side down rotating */}
            <div className="absolute left-2 bottom-15 mb-4 lg:mb-0 lg:left-5 lg:-bottom-2">
                <RotatingValuesWidget />
            </div>

            {/* Bottom right */}
            <div className="absolute bottom-4 right-1">
                <SystemUpdateWidget />
            </div>
        </div>
    );
}
