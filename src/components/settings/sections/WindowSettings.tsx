"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { ChevronRight } from "lucide-react";
import SettingRow from "@/components/settings/ui/SettingRow";
import Toggle from "@/components/settings/ui/Toggle";
import DeviceRestriction from "@/components/settings/ui/DeviceRestriction"
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import StandardSettingsSkeleton from "./StandardSettingsSkeleton";

export default function WindowSettings() {
    const {
        draggableWindows,
        toggleDraggable,
        dockWindowPreviews,
        toggleDockPreviews
    } = useSettingsStore();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<StandardSettingsSkeleton />}>
            <div
                className="
                    max-w-3xl
                    mx-auto
                    space-y-8
                    mt-4
                "
            >
                {/* HEADER */}
                <header className="space-y-1">
                    <DeviceRestriction hideOn={"mobile"}>
                        <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Window Management</h2>
                    </DeviceRestriction>

                    <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                        Control how application windows behave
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
                    {/* DRAGGABLE WINDOWS */}
                    <SettingRow
                        title="Draggable Windows"
                        description="Allow windows to be moved by dragging their title bar"
                        control={
                            <Toggle
                                checked={draggableWindows}
                                onChange={toggleDraggable}
                            />
                        }
                    />

                    {/* RESET WINDOW LAYOUT */}
                    <SettingRow
                        title="Reset Window Layout"
                        description="Restore all windows to their default positions"
                        control={<ChevronRight size={24} />}
                        clickable
                        disabled
                    />

                    <SettingRow
                        title="Show Window Previews"
                        description="Display previews of open applications when hovering over dashboard"
                        control={
                            <Toggle
                                checked={dockWindowPreviews}
                                onChange={toggleDockPreviews}
                            />
                        }
                    />

                </section>
            </div>
        </SkeletonWrapper>
    );
}
