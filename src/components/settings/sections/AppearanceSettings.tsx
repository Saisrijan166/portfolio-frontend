// src/components/settings/sections/AppearanceSettings.tsx

"use client";

import ThemeSection from "./appearance/ThemeSection";
import WallpaperSection from "./appearance/WallpaperSection";

export default function AppearanceSettings() {
    return (
        <div className="max-w-5xl mx-auto space-y-9 p-2">
            {/* HEADER */}
            <header className="space-y-1.5">
                <h2 className=" text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Appearance</h2>
                <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                    Customize the look and feel of your system
                </p>
            </header>

            <WallpaperSection />
            <ThemeSection />
        </div>
    );
}
