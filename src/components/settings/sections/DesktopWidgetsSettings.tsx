// src/components/settings/sections/DesktopWidgetsSettings.tsx

"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import SettingRow from "@/components/settings/ui/SettingRow";
import Toggle from "@/components/settings/ui/Toggle";
import DeviceRestriction from "@/components/settings/ui/DeviceRestriction";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import StandardSettingsSkeleton from "./StandardSettingsSkeleton";

export default function DesktopWidgetsSettings() {
    const {
        rotatingValuesWidget,
        personalStatusWidget,
        lastUpdateWidget,
        activitieseWidget,
        toggleRotatingValuesWidget,
        togglePersonalStatusWidget,
        togglelastUpdateWidget,
        toggleActivitieseWidget,
    } = useSettingsStore();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<StandardSettingsSkeleton />}>
            <div className="max-w-3xl mx-auto space-y-8 mt-4">
                {/* HEADER */}

                <header className="space-y-1">
                    <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Desktop Widgets</h2>
                    <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                        Control which widgets appear on the desktop
                    </p>
                </header>

                {/* SETTINGS GROUP */}
                <section
                    className="
                    rounded-xl
                    border
                    border-[var(--os-border)]
                    bg-[var(--os-bg)]/60
                    backdrop-blur-md
                    divide-y
                    divide-[var(--os-border)]
                "
                >
                    {/* PERSONAL STATUS */}
                    <SettingRow
                        title="Personal Status Widget"
                        description="Show availability status on the desktop ( TOP - RIGHT )"
                        control={
                            <Toggle
                                checked={personalStatusWidget}
                                onChange={togglePersonalStatusWidget}
                            />
                        }
                    />

                    {/* Principles */}
                    <SettingRow
                        title="Principles Widget"
                        description="Display rotating cards showing values and thinking patterns ( BOTTOM - LEFT )"
                        control={
                            <Toggle
                                checked={rotatingValuesWidget}
                                onChange={toggleRotatingValuesWidget}
                            />
                        }
                    />

                    {/* Activities */}
                    <SettingRow
                        title="Activities Widget"
                        description="Shows quick access to currently open applications ( MID - LEFT )"
                        control={
                            <Toggle
                                checked={activitieseWidget}
                                onChange={toggleActivitieseWidget}
                            />
                        }
                    />

                    {/* LAST UPDATED */}
                    <SettingRow
                        title="Portfolio Activity Widget"
                        description="Show when the portfolio was last updated ( BOTTOM - RIGHT )"
                        control={
                            <Toggle
                                checked={lastUpdateWidget}
                                onChange={togglelastUpdateWidget}
                            />
                        }
                    />

                </section>
            </div>
        </SkeletonWrapper>
    );
}
