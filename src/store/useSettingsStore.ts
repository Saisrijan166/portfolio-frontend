import { create } from "zustand";
import { KeyboardShortcut } from "@/lib/types";
import { DEFAULT_SHORTCUTS } from "@/lib/shortcutRegistry";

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
        set((s) => ({ dockWindowPreviews: !s.dockWindowPreviews })),


    setProfile: (p) =>
        set((s) => ({ profile: { ...s.profile, ...p } })),

    setTheme: (theme) => set({ theme }),

    toggleDraggable: () =>
        set((s) => ({ draggableWindows: !s.draggableWindows })),

    toggleNotifications: () =>
        set((s) => {
            const nextNotifications = !s.notificationsEnabled;

            return {
                notificationsEnabled: nextNotifications,
                doNotDisturb: nextNotifications ? false : s.doNotDisturb,
            };
        }),

    wallpaper: {
        kind: "3d",
        id: "default",
        isLight: false,
    },

    setWallpaper: (wp: WallpaperType) =>
        set({
            wallpaper: {
                ...wp,
                isLight:
                    (wp.kind === "3d" && wp.id === "cosmic-mist") ||
                    false,
            },
        }),

    doNotDisturb: false,
    toggleDoNotDisturb: () =>
        set((s) => {
            const nextDnd = !s.doNotDisturb;

            return {
                doNotDisturb: nextDnd,
                notificationsEnabled: !nextDnd,
            };
        }),

    keyboardShortcuts: DEFAULT_SHORTCUTS,

    rotatingValuesWidget: true,
    personalStatusWidget: true,
    lastUpdateWidget: true,
    activitieseWidget: true,

    toggleRotatingValuesWidget: () =>
        set((s) => ({
            rotatingValuesWidget: !s.rotatingValuesWidget,
        })),

    togglePersonalStatusWidget: () =>
        set((s) => ({
            personalStatusWidget: !s.personalStatusWidget,
        })),

    togglelastUpdateWidget: () =>
        set((s) => ({
            lastUpdateWidget: !s.lastUpdateWidget,
        })),

    toggleActivitieseWidget: () => set(
        (s) => ({
            activitieseWidget: !s.activitieseWidget,
        })),

    systemActivityNotifier: true,
    tipsEnabled: true,

    toggleSystemActivityNotifier: () =>
        set((s) => ({
            systemActivityNotifier: !s.systemActivityNotifier,
        })),

    toggleTipsEnabled: () =>
        set((s) => ({
            tipsEnabled: !s.tipsEnabled,
        })),

}));

type WallpaperType =
    | { kind: "image"; src: string; isLight?: boolean }
    | { kind: "3d"; id: "default" | "blocks" | "cosmic-mist" | "nebulon"; isLight?: boolean };
