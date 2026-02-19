import ExperienceApp from "@/components/apps/ExperienceApp";
import { SystemTheme } from "@/lib/themes";

export const TOOLTIP = {
    // Mouse tooltips

    ACTIVITIES: "Activities",
    ACTS_CLOSE_ALL_WINS: "Close All Windows",
    CLOSE_ACT_WIN: "Close Window",

    DATE_TIME: "Date & Time",
    NOTIFICATIONS: "Notifications",

    SOUND_MUTE: "Mute",
    SOUND_UNMUTE: "Sound On",

    BATTERY_STATUS: "Battery Status",
    BATTERY_CHARGING: "Battery (Charging)",
    LOW_BATTERY: "Low Battery",
    CHARGE_BATTERY: "Plug In",

    THEMES: "Themes",
    WALLPAPER: "Wallpapers",
    THEME_ITEM: (title: string) => title,

    CHAT: "Chat Support",

    CLOSE_POP_UP: "Close window",

    TODAY: "Today",
    NOTIF_OPEN: "Read",
    NOTIF_DISMISS: "Later",

    WINDOW_TITLE: "Title",
    MINIMIZE: "Minimize ( Shift + M )",
    MAXIMIZE: "Maximize ( Shift + ↑ )",
    RESTORE_DOWN: "Restore down ( Shift + ↓ )",
    CLOSE: "Close window ( Shift + W )",

    SYSTEM_CONTROLS: "System Controls",
    SETTINGS: "Open settings",
    POWER: "Power off",

    WIFI_ON: "Wi-Fi on",
    WIFI_OFF: "Wi-Fi off",

    BLUETOOTH_ON: "Bluetooth on",
    BLUETOOTH_OFF: "Bluetooth off",

    AIRPLANE_MODE_ON: "Airplane mode",

    CUR_BG: "In use",
    NOT_CUR_BG: "Click to apply",

    TEMP_DIS: "Currently not available",


    MY_PROFILE: "It's me",

    CURR_POS : "Current Position ( click for more details )",
    MORE_DETAILS: "Click for more details",

    BACK: "Go back",
    OPEN_DOCUMENT: "Select a PDF file to view it here",

    LIVE_PROJECT: "View live project",
    SOURCE_CODE: "View project source code",
    VIEW_DOCUMENT: "View project document",

    NEXT_IMAGE: "Next image ( Right Arrow )",
    PREV_IMAGE: "Previous image ( Left Arrow )",
    CLOSE_IMAGE: "Close image viewer ( Esc )",
    CLICK_IMAGE: "Click to view image",

    NOTIFY_DISMISS: "Click to dismiss",
    CLEAR_NOTIFY: "Clear notifications",
    OPEN_QUOTE: "Open Quote",

    // Dock / element tooltips

    DOCK_ITEM: (title: string) => title,
    EXPERIENCE_TIMELINE: (title: string) => title,
    PROJECT_NAME: (title: string) => title,

} as const;

export const THEME_TOOLTIP: Record<SystemTheme, string> = {
    light: "Day mode",
    dark: "Night mode",

    Peach: "Soft and warm",
    Mint: "Cooling green",
    Lavender: "Soft purple calm",
    softBlue: "Silent sky",

    blue: "Deep focus",
    rose: "Elegant tones",
    sunset: "Warm gradients",
    emerald: "Rich greens",
    amber: "Golden highlights",
    purple: "Creative mood",

    cyber: "Neon terminal",
    matrix: "Hacker style",
};

export type TooltipPayload = {
    title?: string;
    previewWindowId?: string;
};


export type TooltipKey = keyof typeof TOOLTIP;
