// src/lib/wallpapers.ts

import { getOsName } from "./osName";

export const D_IMAGE_WALLPAPERS = [
    "/wallpapers/desktop/wallpaper1.jpg",
    "/wallpapers/desktop/wallpaper2.jpg",
    "/wallpapers/desktop/wallpaper3.jpg",
];

export const M_IMAGE_WALLPAPERS = [
    "/wallpapers/desktop/wallpaper1.jpg",
    "/wallpapers/mobile/wallpaper2.jpg",
];

export const getThreeDWallpapers = () => [
    { id: "default", label: getOsName() },
    { id: "nebulon", label: "Nebulon" },
    { id: "blocks", label: "Block Grid" },
    { id: "cosmic-mist", label: "Cosmic Mist (Themed)" },
];
