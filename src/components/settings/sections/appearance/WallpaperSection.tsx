// src/components/settings/sections/appearance/WallpaperSection.tsx
"use client";

import Image from "next/image";
import { useSettingsStore } from "@/store/useSettingsStore";
import { D_IMAGE_WALLPAPERS, M_IMAGE_WALLPAPERS, getThreeDWallpapers } from "@/lib/wallpapers";
import { useDeviceType } from "@/hooks";

export default function WallpaperSection() {
    const { wallpaper, setWallpaper } = useSettingsStore();
    const { isMobile } = useDeviceType();
    const IMAGE_WALLPAPERS = isMobile ? M_IMAGE_WALLPAPERS : D_IMAGE_WALLPAPERS;

    return (
        <section className="space-y-3 text-[var(--os-text)]">
            <h3 className="text-[13px] font-semibold uppercase tracking-wide text-[var(--os-text)]/80">
                Background
            </h3>

            <section className="space-y-3">
                <h3 className="text-xs text-[var(--os-text)]/70">Live Wallpapers</h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {getThreeDWallpapers().map((wp) => {
                        const active = wallpaper.kind === "3d" && wallpaper.id === wp.id;

                        return (
                            <button
                                key={wp.id}
                                data-tooltip={active ? "CUR_BG" : "NOT_CUR_BG"}
                                onClick={() =>
                                    setWallpaper({ kind: "3d", id: wp.id as any })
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
                            wallpaper.kind === "image" && wallpaper.src === src;

                        return (
                            <button
                                key={src}
                                data-tooltip={active ? "CUR_BG" : "NOT_CUR_BG"}
                                onClick={() =>
                                    setWallpaper({ kind: "image", src })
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
            </section>

        </section>
    );
}
