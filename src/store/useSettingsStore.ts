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
    dockWindowPreviews: boolean,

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
        set((s) => ({ notificationsEnabled: !s.notificationsEnabled })),

    wallpaper: {
        kind: "3d",
        id: "default",
    },
    setWallpaper: (wp) => set({ wallpaper: wp }),

    doNotDisturb: false,
    toggleDoNotDisturb: () => {
        set((s) => ({doNotDisturb: !s.doNotDisturb}))
    },

    keyboardShortcuts: DEFAULT_SHORTCUTS,
    
}));

type WallpaperType = 
  | { kind: "image"; src: string }
  | { kind: "3d"; id: "default" | "voxel" | "nebula" };
