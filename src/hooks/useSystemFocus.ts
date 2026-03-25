// src/hooks/useSystemFocus.ts

import { useMemo } from "react";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";

export type SystemFocus =
    | "home"
    | "menu"
    | "activities"
    | "account"
    | string;

export function useSystemFocus(menuOpen: boolean): SystemFocus {
    const windows = useWindowManager(s => s.windows);
    const activitiesOpen = useActivitiesStore(s => s.open);

    return useMemo(() => {
        if (menuOpen) return "menu";

        if (activitiesOpen) return "activities";

        const visible = Object.values(windows).filter(w => !w.minimized);

        if (visible.length) {
            return "menu";
        }

        return "home";
    }, [menuOpen, activitiesOpen, windows]);
}
