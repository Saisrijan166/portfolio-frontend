"use client";

import DesktopShell from "@/components/desktop/DesktopShell";
import PortfolioNotFoundScreen from "@/components/system/PortfolioNotFoundScreen";
import GlobalLoader from "@/components/system/GlobalLoader";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { publicAppRegistry } from "@/lib/appRegistry";
import { usePortfolio } from "@/context/PortfolioContext";

interface Props {
  tenant: string;
}

export default function TenantShell({ tenant }: Props) {
  return (
    <PortfolioProvider username={tenant}>
      <TenantShellContent tenant={tenant} />
    </PortfolioProvider>
  );
}

function TenantShellContent({ tenant }: { tenant: string }) {
  const { loading, loaded, exists, error } = usePortfolio();

  if (loading && !loaded) {
    return (
      <div className="flex min-h-screen w-screen items-center justify-center bg-black">
        <GlobalLoader label="Loading portfolio workspace . . ." />
      </div>
    );
  }

  if (!exists) {
    return <PortfolioNotFoundScreen username={tenant} detail={error} />;
  }

  return <DesktopShell registry={publicAppRegistry} />;
}
