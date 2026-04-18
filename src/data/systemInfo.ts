// src/data/systemInfo.ts

import { SystemInfoSection } from "@/lib/types";
import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const getSystemMeta = () => ({
  name: getOsName(),
  subtitle: "Portfolio System Environment",
  logo: {
    src: resolveAssetUrl("/logos/logo_portfolioos.png"),
    width: 120,
    height: 100,
  },
});

export const getSystemInfoSections = (): SystemInfoSection[] => [
  {
    id: "software",
    title: "Software",
    rows: [
      { label: "OS Name", value: `${getOsName()} 0.1.0` },
      { label: "OS Type", value: "64-bit Creative System" },
      { label: "Execution Layer", value: "React 19" },
      { label: "Interface Shell", value: "Next.js 16" },
      { label: "State Management", value: "Zustand" },
      { label: "UI Framework", value: "Tailwind CSS" },
      { label: "3D Engine", value: "Three.js" },
      { label: "System Architecture", value: "Client–Server" },
    ],
  },
];
