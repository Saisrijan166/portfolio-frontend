"use client";

import { useWindowManager } from "@/lib/windowManager";
import PeelButton from "./PeelButton";

export type AppAction = {
    label: string;
    appId: string;
};

export function AppActions({
    actions,
    parentAppId,
}: {
    actions: AppAction[];
    parentAppId: string;
}) {
    const { open, windows } = useWindowManager.getState();
    const WINDOW_ID = `win-${parentAppId}`;
    const isMaximized = windows[WINDOW_ID]?.maximized;

    if (!actions?.length) return null;

    return (
        <section
            className={`
                pt-6 pb-2
                flex flex-wrap gap-3
                border-t border-orange-500
                transition-all gap-3 opacity-80
                ${isMaximized ? "lg:gap-7 lg:pb-4 " : "lg:gap-4"}
            `}
        >
            {actions.map((action) => (
                <PeelButton
                    key={action.appId}
                    data-tooltip={`APP_ACTION_${action.appId.toUpperCase()}`}
                    onClick={() => open(action.appId)}
                    className="text-xs lg:text-sm"
                >
                    {action.label}
                </PeelButton>
            ))}
        </section>
    );
}