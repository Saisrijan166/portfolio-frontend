// src/data/lockScreenContent.ts

import { getOsName } from "@/lib/osName";

export const getLockScreenContent = () => ({
  user: {
    name: "Srijan",
    avatarLetter: "S",
  },

  wallpaper: {
    desktop: "/wallpapers/desktop/wallpaper1.jpg",
    mobile: "/wallpapers/desktop/wallpaper1.jpg",
  },

  system: {
    footer: `${getOsName()} • Linux Simulation`,
    fakePasswordLength: 7,
  },
});
