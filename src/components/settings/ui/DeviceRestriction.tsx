"use client";

import { ReactNode } from "react";
import { useDeviceType } from "@/hooks/useDeviceType";
import Image from "next/image";
import { resolveAssetUrl } from "@/lib/publicUrls";

type Props = {
    children: ReactNode;
    hideOn?: "mobile" | "desktop";
    icon?: ReactNode;
    iconPosition?: "left" | "right";
    className?: string;
};

export default function DeviceRestriction({
    children,
    hideOn,
    icon,
    iconPosition = "right",
    className = "",
}: Props) {
    const { isMobile } = useDeviceType();

    const shouldShowIcon =
        (hideOn === "mobile" && isMobile) ||
        (hideOn === "desktop" && !isMobile);

    if (!shouldShowIcon) {
        return <>{children}</>;
    }

    const Indicator = icon ?? (
        <Image
            src={resolveAssetUrl("/icons/not_mobile_icon.png")}
            alt=""
            title="Not available on mobile"
            width={16}
            height={14}
            className="
                shrink-0
                p-0.5
            "
        />
    );

    return (
        <span className={`relative inline-flex ${className}`}>
            {children}

            <span className="
                absolute 
                -top-1 
                -right-3
                translate-x-1/2
                opacity-90
                bg-white
                rounded-full
                flex items-center justify-center
            ">
                {Indicator}
            </span>
        </span>

        // <span
        //   className={`inline-flex items-center gap-2 ${className}`}
        // >
        //   {iconPosition === "left" && Indicator}
        //   {children}
        //   {iconPosition === "right" && Indicator}
        // </span>
    );

}
