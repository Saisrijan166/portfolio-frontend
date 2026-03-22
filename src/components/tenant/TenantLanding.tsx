"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LockScreen from "@/components/system/LockScreen";
import PortfolioNotFoundScreen from "@/components/system/PortfolioNotFoundScreen";
import GlobalLoader from "@/components/system/GlobalLoader";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";

interface Props {
  tenant: string;
}

export default function TenantLanding({ tenant }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function validateTenant() {
      try {
        setLoading(true);
        const portfolio = await publicPortfolioApi.getBootstrap(tenant);
        if (!active) {
          return;
        }
        setExists(!!portfolio);
        setError(portfolio ? null : "User not found");
      } catch (err: unknown) {
        if (!active) {
          return;
        }
        setExists(false);
        setError(getApiErrorMessage(err, "Failed to load portfolio"));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void validateTenant();

    return () => {
      active = false;
    };
  }, [tenant]);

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
