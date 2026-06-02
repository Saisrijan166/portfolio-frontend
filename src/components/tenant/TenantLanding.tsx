"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import LockScreen from "@/components/system/LockScreen";
import PortfolioNotFoundScreen from "@/components/system/PortfolioNotFoundScreen";
import GlobalLoader from "@/components/system/GlobalLoader";
import { PortfolioProvider, usePortfolio } from "@/context/PortfolioContext";

interface Props {
  tenant: string;
}

export default function TenantLanding({ tenant }: Props) {
  return (
    <PortfolioProvider username={tenant}>
      <TenantLandingContent tenant={tenant} />
    </PortfolioProvider>
  );
}

function TenantLandingContent({ tenant }: Props) {
  const router = useRouter();
  const { loading, loaded, exists, error } = usePortfolio();

  const handleUnlock = useCallback(() => {
    if (!tenant) return;
    const search = window.location.search;
    router.push(`/portfolio/${encodeURIComponent(tenant)}${search}`);
  }, [router, tenant]);

  if (!tenant) return null;

  if (loading && !loaded) {
    return (
      <div className="flex min-h-screen w-screen items-center justify-center bg-black">
        <GlobalLoader label="Validating portfolio . . ." />
      </div>
    );
  }

  if (!exists) {
    return <PortfolioNotFoundScreen username={tenant} detail={error} />;
  }

  return <LockScreen onUnlock={handleUnlock} />;
}
