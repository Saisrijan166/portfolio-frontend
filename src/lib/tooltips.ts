import { SystemTheme } from "@/lib/themes";

export const TOOLTIP = {
    // Mouse tooltips

    ACTIVITIES: "Activities",

    DATE_TIME: "Date & Time",
    NOTIFICATIONS: "Notifications",

    SOUND_MUTE: "Mute",
    SOUND_UNMUTE: "Sound",

    BATTERY_STATUS: "Battery Status",
    BATTERY_CHARGING: "Battery (Charging)",
    LOW_BATTERY: "Low battery",
    CHARGE_BATTERY: "Charge battery",

    THEMES: "Themes",
    THEME_ITEM: (title: string) => title,

    CHAT: "Chat Support",

    TODAY: "Today",
    NOTIF_OPEN: "Read",
    NOTIF_DISMISS: "Later",

    CLOSE: "Close",

    WINDOW_TITLE: "Title",
    MINIMIZE: "Minimize",
    MAXIMIZE: "Miximize",
    RESTORE_DOWN: "Restore Down",

    SYSTEM_CONTROLS: "System Controls",
    SETTINGS: "Open settings",
    POWER: "Power Off",

    WIFI_ON: "Wi-Fi on",
    WIFI_OFF: "Wi-Fi off",

    BLUETOOTH_ON: "Bluetooth on",
    BLUETOOTH_OFF: "Bluetooth off",

    NIGHT_LIGHT_ON: "Night light on",
    NIGHT_LIGHT_OFF: "Night light off",

    DARK_MODE_ON: "Dark mode on",
    DARK_MODE_OFF: "Dark mode off",

    AIRPLANE_MODE: "Disable wireless connections",

    POWER_MODE_ON: "Power mode on",
    POWER_MODE_OFF: "Power mode off",



    // Dock / element tooltips

    DOCK_ITEM: (title: string) => title,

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
