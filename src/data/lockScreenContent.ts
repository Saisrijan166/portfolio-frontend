// src/data/lockScreenContent.ts

import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const getLockScreenContent = () => ({
  user: {
    name: "Srijan",
    avatarLetter: "S",
  },

  wallpaper: {
    desktop: resolveAssetUrl("/wallpapers/desktop/lockscreen_wallpaper.jpg"),
    mobile: resolveAssetUrl("/wallpapers/desktop/lockscreen_wallpaper.jpg"),
  },

  system: {
    footer: `${getOsName()} • Linux Simulation`,
    fakePasswordLength: 7,
  },
});
