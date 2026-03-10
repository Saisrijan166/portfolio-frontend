"use client";

import { useState } from "react";
import LockScreen from "@/components/system/LockScreen";
import DesktopShell from "@/components/desktop/DesktopShell";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { publicAppRegistry } from "@/lib/appRegistry";

interface Props {
  tenant: string;
}

export default function TenantShell({ tenant }: Props) {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <PortfolioProvider username={tenant}>
      {!unlocked ? (
        <LockScreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <DesktopShell registry={publicAppRegistry} />
      )}
    </PortfolioProvider>
  );
}
