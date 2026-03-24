"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LockScreen from "@/components/system/LockScreen";
import PortfolioNotFoundScreen from "@/components/system/PortfolioNotFoundScreen";
import GlobalLoader from "@/components/system/GlobalLoader";
import { usePortfolioBootstrapStore } from "@/store/usePortfolioBootstrapStore";

interface Props {
  tenant: string;
}

export default function TenantLanding({ tenant }: Props) {
  const router = useRouter();
  const { initialize, exists, loading, error } = usePortfolioBootstrapStore();

  useEffect(() => {
    void initialize(tenant, "public");
  }, [tenant, initialize]);

  const handleUnlock = useCallback(() => {
    if (!tenant) return;
    router.push(`/portfolio/${encodeURIComponent(tenant)}`);
  }, [router, tenant]);

  if (!tenant) return null;

  if (loading) {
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
