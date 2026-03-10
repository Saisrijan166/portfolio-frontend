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
  return (
    <PortfolioProvider username={tenant}>
      <DesktopShell registry={publicAppRegistry} />
    </PortfolioProvider>
  );
}
