"use client";

import { useEffect, useState } from "react";

export type DeviceType = "mobile" | "tablet" | "desktop";

interface DeviceInfo {
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
    deviceType: DeviceType;
}

export function useDeviceType(): DeviceInfo {
    const [device, setDevice] = useState<DeviceInfo>({
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        deviceType: "desktop",
    });

    const getType = (): DeviceInfo => {
        if (typeof window === "undefined") {
            return {
                isMobile: false,
                isTablet: false,
                isDesktop: true,
                deviceType: "desktop",
            };
        }

        const width = window.innerWidth;

        if (width <= 640) {
            return {
                isMobile: true,
                isTablet: false,
                isDesktop: false,
                deviceType: "mobile",
            };
        }

        if (width > 640 && width <= 1024) {
            return {
                isMobile: false,
                isTablet: true,
                isDesktop: false,
                deviceType: "tablet",
            };
        }

        return {
            isMobile: false,
            isTablet: false,
            isDesktop: true,
            deviceType: "desktop",
        };
    };

    useEffect(() => {
        const update = () => setDevice(getType());
        update();

        window.addEventListener("resize", update, { passive: true });
        return () => window.removeEventListener("resize", update);
    }, []); 
    
    useEffect(() => {
        const update = () => setDevice(getType());
        update();

        window.addEventListener("resize", update, { passive: true });
        return () => window.removeEventListener("resize", update);
    }, []);

    return device;
}
