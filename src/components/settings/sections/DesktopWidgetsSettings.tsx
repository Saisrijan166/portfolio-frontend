// src/components/settings/sections/DesktopWidgetsSettings.tsx

"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import SettingRow from "@/components/settings/ui/SettingRow";
import Toggle from "@/components/settings/ui/Toggle";
import DeviceRestriction from "@/components/settings/ui/DeviceRestriction";

export default function DesktopWidgetsSettings() {
    const {
        rotatingValuesWidget,
        personalStatusWidget,
        lastUpdateWidget,
        toggleRotatingValuesWidget,
        togglePersonalStatusWidget,
        togglelastUpdateWidget,
    } = useSettingsStore();

    return (
        <div className="max-w-3xl mx-auto space-y-8 mt-4">
            {/* HEADER */}
            <header className="space-y-1">
                <DeviceRestriction hideOn="mobile">
                    <h2 className="text-[18px] font-semibold tracking-wide opacity-80">
                        Desktop Widgets
                    </h2>
                </DeviceRestriction>
                <p className="text-sm text-[var(--os-text)]/60">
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
    );
}
