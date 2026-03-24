// src/data/lockScreenContent.ts

import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const getLockScreenContent = () => ({
  user: {
    name: "Srijan",
    avatarLetter: "S",
  },

  wallpaper: {
    desktop: resolveAssetUrl("/wallpapers/desktop/wallpaper1.jpg"),
    mobile: resolveAssetUrl("/wallpapers/desktop/wallpaper1.jpg"),
  },

  system: {
    footer: `${getOsName()} • Linux Simulation`,
    fakePasswordLength: 7,
  },
});
