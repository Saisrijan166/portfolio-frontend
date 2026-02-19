// src/components/system/AppActions.tsx

"use client";

import { useWindowManager } from "@/lib/windowManager";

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
                <button
                    key={action.appId}
                    onClick={() => open(action.appId)}
                    className="
                        rounded-full
                        border border-[var(--os-border)]
                        bg-[var(--os-surface)]
                        px-3 py-2
                        text-xs lg:text-sm
                        text-[var(--os-text)]
                        hover:bg-[var(--os-hover)]/70
                        transition
                        cursor-pointer
                    "
                >
                    {action.label}
                </button>
            ))}
        </section>
    );
}
