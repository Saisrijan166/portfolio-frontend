// src/data/lockScreenContent.ts

import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const getLockScreenContent = (isAdmin: boolean = false) => ({
  user: {
    name: "User",
    avatarLetter: "U",
  },

  wallpaper: {
    desktop: resolveAssetUrl(isAdmin ? "/wallpapers/lockscreen_wallpaper.jpg" : "/wallpapers/desktop/wallpaper_4.png"),
    mobile: resolveAssetUrl("/wallpapers/mobile/wallpaper_1.jpg"),
  },

  system: {
    footer: `${getOsName()} • Linux Simulation`,
    fakePasswordLength: 7,
  },
});
