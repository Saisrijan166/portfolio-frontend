// src/components/settings/sections/appearance/WallpaperSection.tsx
"use client";

import Image from "next/image";
import { useSettingsStore } from "@/store/useSettingsStore";
import { D_IMAGE_WALLPAPERS, M_IMAGE_WALLPAPERS, getThreeDWallpapers } from "@/lib/wallpapers";
import { useDeviceType } from "@/hooks";
import { Info } from "lucide-react";

export default function WallpaperSection({ showInfo = true }: { showInfo?: boolean }) {
    const { desktopWallpaper, mobileWallpaper, setWallpaper } = useSettingsStore();
    const { isMobile } = useDeviceType();
    const IMAGE_WALLPAPERS = isMobile ? M_IMAGE_WALLPAPERS : D_IMAGE_WALLPAPERS;
    const activeWallpaper = isMobile ? mobileWallpaper : desktopWallpaper;
    const deviceType = isMobile ? "mobile" : "desktop";

    return (
        <section className="space-y-3 text-[var(--os-text)]">
            <h3 className="text-[13px] font-semibold uppercase tracking-wide text-[var(--os-text)]/80">
                Background
            </h3>

            <section className="space-y-3">
                <h3 className="text-xs text-[var(--os-text)]/70">Live Wallpapers</h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {getThreeDWallpapers().map((wp) => {
                        const active = activeWallpaper.kind === "3d" && activeWallpaper.id === wp.id;

                        return (
                            <button
                                key={wp.id}
                                data-tooltip={active ? "CUR_BG" : "NOT_CUR_BG"}
                                onClick={() =>
                                    setWallpaper({ kind: "3d", id: wp.id as any }, deviceType)
                                }
                                className={`relative rounded-xl border p-4 text-left text-[var(--os-text)] transition cursor-pointer lg:p-5
                                    ${active
                                        ? "border-orange-500 border-2"
                                        : "border-[var(--os-border)] hover:border-[var(--os-text)]"
                                    }
                                `}
                            >
                                <div className="text-sm font-medium">
                                    {wp.label}
                                </div>
                                <div className="mt-1 text-xs text-[var(--os-text)]/60">
                                    Live 3D background
                                </div>
                                {active && (
                                    <span className="absolute top-2 right-2 text-xs bg-orange-500 text-white font-semibold px-2 py-0.5 rounded-2xl">
                                        Active
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="space-y-3 pt-2">
                <h3 className="text-xs text-[var(--os-text)]/70">Images</h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {IMAGE_WALLPAPERS.map((src) => {
                        const active =
                            activeWallpaper.kind === "image" && activeWallpaper.src === src;

                        return (
                            <button
                                key={src}
                                data-tooltip={active ? "CUR_BG" : "NOT_CUR_BG"}
                                onClick={() =>
                                    setWallpaper({ kind: "image", src }, deviceType)
                                }
                                className={`relative aspect-video rounded-xl overflow-hidden border cursor-pointer
                                    ${active ? "border-orange-500 border-3" : "border-[var(--os-border)] hover:border-[var(--os-text)] border"}
                                  `}
                            >
                                <Image
                                    src={src}
                                    alt=""
                                    fill
                                    className="object-cover"
                                />
                                {active && (
                                    <span className="absolute top-2 right-2 text-xs bg-orange-500 text-white font-semibold px-2 py-0.5 rounded-2xl">
                                        Active
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {showInfo && (
                    <div className="flex items-start gap-2 rounded-xl border border-[var(--os-border)] bg-[var(--os-text)]/5 px-3 py-2 lg:px-4 lg:py-3 mt-2">
                        <Info size={isMobile ? 16 : 20} className="mt-0.5 shrink-0 text-[var(--os-text)]/60" />
                        <p className="text-[13px] lg:text-[15px] leading-relaxed text-[var(--os-text)]/60">
                            {isMobile
                                ? "You're viewing mobile wallpapers. To set a desktop wallpaper, open Appearance Settings on a desktop device."
                                : "You're viewing desktop wallpapers. To set a mobile wallpaper, open Appearance Settings on a mobile device."}
                        </p>
                    </div>
                )}
            </section>

        </section>
    );
}
