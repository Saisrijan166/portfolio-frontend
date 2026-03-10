"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import LockScreen from "@/components/system/LockScreen";

interface Props {
  tenant: string;
}

export default function TenantLanding({ tenant }: Props) {
  const router = useRouter();

  const handleUnlock = useCallback(() => {
    if (!tenant) return;
    router.push(`/portfolio/${encodeURIComponent(tenant)}`);
  }, [router, tenant]);

  if (!tenant) return null;

  return <LockScreen onUnlock={handleUnlock} />;
}
