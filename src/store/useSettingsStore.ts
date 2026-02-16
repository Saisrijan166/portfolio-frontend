import { create } from "zustand";
import { KeyboardShortcut } from "@/lib/types";
import { DEFAULT_SHORTCUTS } from "@/lib/shortcutRegistry";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";

type SettingsState = {
    // PROFILE
    profile: {
        name: string;
        avatar?: string;
    };

    // WINDOW MANAGEMENT
    draggableWindows: boolean;

    // APPEARANCE
    theme: string;

    // NOTIFICATIONS
    notificationsEnabled: boolean;
    systemActivityNotifier: boolean;
    tipsEnabled: boolean;
    dockWindowPreviews: boolean;
    toggleSystemActivityNotifier: () => void;
    toggleTipsEnabled: () => void;

    // SETTERS
    setProfile: (p: Partial<SettingsState["profile"]>) => void;
    setTheme: (theme: string) => void;
    toggleDraggable: () => void;
    toggleNotifications: () => void;
    toggleDockPreviews: () => void,

    wallpaper: WallpaperType;
    setWallpaper: (wp: WallpaperType) => void;

    doNotDisturb: boolean;
    toggleDoNotDisturb: () => void;

    keyboardShortcuts: KeyboardShortcut[];

    rotatingValuesWidget: boolean;
    personalStatusWidget: boolean;
    lastUpdateWidget: boolean;
    activitieseWidget: boolean;
    toggleRotatingValuesWidget: () => void;
    togglePersonalStatusWidget: () => void;
    togglelastUpdateWidget: () => void;
    toggleActivitieseWidget: () => void;
};

export const useSettingsStore = create<SettingsState>((set) => ({
    profile: {
        name: "User",
    },

    draggableWindows: true,

    theme: "light",

    notificationsEnabled: true,

    dockWindowPreviews: true,
    toggleDockPreviews: () =>
        set((s) => {
            const next = !s.dockWindowPreviews;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "You can now preview open windows from the sidebar"
                    : "Previewing open windows from the sidebar is disabled",
                type: "system",
                duration: 3000,
            });

            return { dockWindowPreviews: next };
        }),

    setProfile: (p) =>
        set((s) => {
            const updated = { ...s.profile, ...p };

            useGlobalNotifyStore.getState().show({
                message: "Profile updated successfully",
                type: "system",
                variant: "success",
            });

            return { profile: updated };
        }),


    setTheme: (theme) => set({ theme }),

    toggleDraggable: () =>
        set((s) => {
            const next = !s.draggableWindows;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "You can drag windows freely across the desktop"
                    : "Window dragging is disabled",
                type: "system",
                duration: 2000
            });

            if (next) {
                useGlobalNotifyStore.getState().show({
                    message: "Tip: minimize and drag the window",
                    type: "tip",
                });
            }

            return { draggableWindows: next };
        }),

    toggleNotifications: () =>
        set((s) => {
            const next = !s.notificationsEnabled;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "System notifications are active"
                    : "System notifications are muted",
                type: "system",
            });

            return {
                notificationsEnabled: next,
                doNotDisturb: next ? false : s.doNotDisturb,
            };
        }),

    wallpaper: {
        kind: "3d",
        id: "default",
        isLight: false,
    },

    setWallpaper: (wp: WallpaperType) =>
        set(() => {
            useGlobalNotifyStore.getState().show({
                message: "Wallpaper updated",
                type: "system",
            });

            return {
                wallpaper: {
                    ...wp,
                    isLight:
                        (wp.kind === "3d" && wp.id === "cosmic-mist") || false,
                },
            };
        }),

    doNotDisturb: false,
    toggleDoNotDisturb: () =>
        set((s) => {
            const next = !s.doNotDisturb;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Do Not Disturb mode activated"
                    : "Do Not Disturb mode disabled",
                type: "system",
            });

            return {
                doNotDisturb: next,
                notificationsEnabled: !next,
            };
        }),

    keyboardShortcuts: DEFAULT_SHORTCUTS,

    rotatingValuesWidget: true,
    personalStatusWidget: true,
    lastUpdateWidget: true,
    activitieseWidget: true,

    toggleRotatingValuesWidget: () =>
        set((s) => {
            const next = !s.rotatingValuesWidget;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Priciples widget added to desktop (home)"
                    : "Priciples widget removed from desktop (home)",
                type: "system",
            });

            return { rotatingValuesWidget: next };
        }),

    togglePersonalStatusWidget: () =>
        set((s) => {
            const next = !s.personalStatusWidget;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Personal status widget added to desktop (home)"
                    : "Personal status widget removed from desktop (home)",
                type: "system",
            });

            if (next) {
                useGlobalNotifyStore.getState().show({
                    message: "Tip: You can find widgets on Home desktop",
                    type: "tip",
                    duration: 2000,
                });
            }

            return { personalStatusWidget: next };
        }),

    togglelastUpdateWidget: () =>
        set((s) => {
            const next = !s.lastUpdateWidget;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Last update widget added to desktop (home)"
                    : "Last update widget removed from desktop (home)",
                type: "system",
            });

            return { lastUpdateWidget: next };
        }),

    toggleActivitieseWidget: () =>
        set((s) => {
            const next = !s.activitieseWidget;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Activity widget added to desktop (home)"
                    : "Activity widget removed from desktop (home)",
                type: "system",
            });

            return { activitieseWidget: next };
        }),

    systemActivityNotifier: true,
    tipsEnabled: true,

    toggleSystemActivityNotifier: () =>
        set((s) => {
            const next = !s.systemActivityNotifier;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "System activity notifications will now appears"
                    : "System activity notifications will no longer appear",
                type: "system",
            });

            return { systemActivityNotifier: next };
        }),

    toggleTipsEnabled: () =>
        set((s) => {
            const next = !s.tipsEnabled;

            useGlobalNotifyStore.getState().show({
                message: next
                    ? "Helpful tips will appear across the system"
                    : "System tips will no longer appear",
                type: "tip",
                duration: 2000
            });

            return { tipsEnabled: next };
        }),

}));

type WallpaperType =
    | { kind: "image"; src: string; isLight?: boolean }
    | { kind: "3d"; id: "default" | "blocks" | "cosmic-mist" | "nebulon"; isLight?: boolean };
