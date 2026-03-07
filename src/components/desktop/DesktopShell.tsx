"use client";

// src/components/desktop/DesktopShell.tsx

import DesktopShellClient from "./DesktopShellClient";
import { AppRegistryProvider, AppRegistry } from "@/context/AppRegistryContext";

interface Props {
  registry: AppRegistry;
}

export default function DesktopShell({ registry }: Props) {
  return (
    <AppRegistryProvider registry={registry}>
      <DesktopShellClient />
    </AppRegistryProvider>
  );
}
