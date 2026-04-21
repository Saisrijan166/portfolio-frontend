// src/components/settings/sections/AppearanceSettings.tsx

"use client";

import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { motion } from "framer-motion";
import ThemeSection from "./appearance/ThemeSection";
import WallpaperSection from "./appearance/WallpaperSection";
import { usePortfolio } from "@/context/PortfolioContext";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useSettingsStore } from "@/store/useSettingsStore";
import { adminAppearanceApi, getApiErrorMessage } from "@/lib/api";
import { buildAppearancePayload } from "@/lib/appearanceSettings";
import { notify } from "@/store/useGlobalNotifyStore";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import AppearanceSkeleton from "./AppearanceSkeleton";

export default function AppearanceSettings() {
    const { mode, patchAppearance, refresh } = usePortfolio();
    const { theme } = useSystemTheme();
    const desktopWallpaper = useSettingsStore((state) => state.desktopWallpaper);
    const mobileWallpaper = useSettingsStore((state) => state.mobileWallpaper);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    async function handleSave() {
        try {
            setSaving(true);
            const saved = await adminAppearanceApi.updateAppearance(
                buildAppearancePayload(theme, desktopWallpaper, mobileWallpaper)
            );
            patchAppearance(saved);
            await refresh();
            notify.success("Appearance updated");
        } catch (error: unknown) {
            notify.error(getApiErrorMessage(error, "Failed to save appearance"));
        } finally {
            setSaving(false);
        }
    }

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<AppearanceSkeleton />}>
            <div className="mx-auto max-w-5xl space-y-9 p-2 text-[var(--os-text)]">
                {/* HEADER */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <header className="space-y-1.5">
                        <h2 className="text-base font-semibold tracking-wide text-[var(--os-text)]/80 lg:text-[18px]">Appearance</h2>
                        <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                            Customize the look and feel of your system
                        </p>
                    </header>

                    {mode === "admin" ? (
                        <div className="space-y-2 sm:max-w-[260px]">
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                type="button"
                                onClick={handleSave}
                                disabled={saving}
                                data-tooltip="SAVE_APPEARANCE"
                                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--os-text)] px-5 py-2.5 font-medium text-[var(--os-bg)] transition hover:opacity-85 disabled:opacity-50"
                            >
                                <Save size={16} />
                                {saving ? "Saving..." : "Save Appearance"}
                            </motion.button>
                            <p className="text-sm leading-relaxed text-[var(--os-text)]/75 sm:text-right">
                                Saved theme and wallpaper will appear on your Dashboard & Public Portfolio.
                            </p>
                        </div>
                    ) : null}
                </div>

                <WallpaperSection showInfo={true} />
                <ThemeSection />
            </div>
        </SkeletonWrapper>
    );
}
