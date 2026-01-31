export type SystemTheme =
    | "light"
    | "dark"
    | "blue"
    | "purple"
    | "emerald"
    | "rose"
    | "amber"
    | "cyber"
    | "sunset"
    | "matrix"
    | "softBlue"
    | "Mint"
    | "Lavender"
    | "Peach";

export const THEMES: Record<SystemTheme, Record<string, string>> = {

    light: {
        "--os-bg": "#ffffff",
        "--os-text": "#111827",
        "--os-hover": "rgba(17,24,39,0.18)",
        "--os-border": "rgba(17,24,39,0.20)",
        "--os-whiteText": "#ffffff",
    },

    dark: {
        "--os-bg": "#0b0e14",
        "--os-text": "#e5e7eb",
        "--os-hover": "rgba(229,231,235,0.12)",
        "--os-border": "rgba(229,231,235,0.18)"
    },

    blue: {
        "--os-bg": "#071a2e",
        "--os-text": "#dbeafe",
        "--os-hover": "rgba(59,130,246,0.22)",
        "--os-border": "rgba(59,130,246,0.35)"
    },

    purple: {
        "--os-bg": "#190b28",
        "--os-text": "#ede9fe",
        "--os-hover": "rgba(168,85,247,0.22)",
        "--os-border": "rgba(168,85,247,0.35)"
    },

    emerald: {
        "--os-bg": "#06201a",
        "--os-text": "#d1fae5",
        "--os-hover": "rgba(16,185,129,0.22)",
        "--os-border": "rgba(16,185,129,0.35)"
    },

    rose: {
        "--os-bg": "#2a0a13",
        "--os-text": "#ffe4e6",
        "--os-hover": "rgba(244,63,94,0.22)",
        "--os-border": "rgba(244,63,94,0.35)"
    },

    amber: {
        "--os-bg": "#2a1a04",
        "--os-text": "#fef3c7",
        "--os-hover": "rgba(245,158,11,0.22)",
        "--os-border": "rgba(245,158,11,0.35)"
    },

    sunset: {
        "--os-bg": "#2b0903",
        "--os-text": "#ffedd5",
        "--os-hover": "rgba(251,146,60,0.25)",
        "--os-border": "rgba(251,146,60,0.4)"
    },

    cyber: {
        "--os-bg": "#040014",
        "--os-text": "#22d3ee",
        "--os-hover": "rgba(34,211,238,0.28)",
        "--os-border": "rgba(34,211,238,0.45)"
    },

    matrix: {
        "--os-bg": "#020a05",
        "--os-text": "#22c55e",
        "--os-hover": "rgba(34,197,94,0.28)",
        "--os-border": "rgba(34,197,94,0.45)"
    },


    softBlue: {
        "--os-bg": "#e6efff",
        "--os-text": "#0b3c9d",
        "--os-hover": "rgba(11,60,157,0.18)",
        "--os-border": "rgba(11,60,157,0.32)"
    },

    Mint: {
        "--os-bg": "#e4fff4",
        "--os-text": "#047857",
        "--os-hover": "rgba(4,120,87,0.18)",
        "--os-border": "rgba(4,120,87,0.32)"
    },

    Lavender: {
        "--os-bg": "#efe7ff",
        "--os-text": "#6d28d9",
        "--os-hover": "rgba(109,40,217,0.18)",
        "--os-border": "rgba(109,40,217,0.32)"
    },

    Peach: {
        "--os-bg": "#ffe8d6",
        "--os-text": "#c2410c",
        "--os-hover": "rgba(194,65,12,0.18)",
        "--os-border": "rgba(194,65,12,0.32)"
    },
};
