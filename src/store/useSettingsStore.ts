import { create } from "zustand";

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

    // INPUT
    keyboardShortcuts: boolean;
    spotlightShortcut: string;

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
};

export const useSettingsStore = create<SettingsState>((set) => ({
    profile: {
        name: "User",
    },

    draggableWindows: true,

    theme: "light",

    keyboardShortcuts: true,
    spotlightShortcut: "Cmd + K",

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
    }
}));

type WallpaperType = 
  | { kind: "image"; src: string }
  | { kind: "3d"; id: "default" | "voxel" | "nebula" };
