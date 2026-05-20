// src/lib/wallpapers.ts

import { getOsName } from "./osName";
import { resolveAssetUrl } from "./publicUrls";

export const D_IMAGE_WALLPAPERS = [
    resolveAssetUrl("/wallpapers/desktop/wallpaper2.png"),
    resolveAssetUrl("/wallpapers/desktop/wallpaper_3.png"),
    resolveAssetUrl("/wallpapers/desktop/wallpaper_4.png"),
    resolveAssetUrl("/wallpapers/desktop/wallpaper_5.png"),
    resolveAssetUrl("/wallpapers/desktop/wallpaper_6.png"),
    resolveAssetUrl("/wallpapers/desktop/wallpaper_8.png"),
];

export const M_IMAGE_WALLPAPERS = [
    resolveAssetUrl("/wallpapers/mobile/wallpaper_1.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_2.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_3.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_4.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_5.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_6.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_7.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_8.jpg"),
    resolveAssetUrl("/wallpapers/mobile/wallpaper_9.jpg"),
];

export const getThreeDWallpapers = () => [
    { id: "default", label: getOsName() },
    { id: "nebulon", label: "Nebulon" },
    { id: "blocks", label: "Block Grid" },
    { id: "cosmic-mist", label: "Cosmic Mist (Themed)" },
];
