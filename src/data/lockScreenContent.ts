// src/data/lockScreenContent.ts

import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const getLockScreenContent = () => ({
  user: {
    name: "User",
    avatarLetter: "U",
  },

  wallpaper: {
    desktop: resolveAssetUrl("/wallpapers/lockscreen_wallpaper.jpg"),
    mobile: resolveAssetUrl("/wallpapers/lockscreen_wallpaper.jpg"),
  },

  system: {
    footer: `${getOsName()} • Linux Simulation`,
    fakePasswordLength: 7,
  },
});
