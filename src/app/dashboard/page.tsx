"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DesktopShell from "@/components/desktop/DesktopShell";
import { adminAppRegistry } from "@/lib/appRegistry";
import GlobalLoader from "@/components/system/GlobalLoader";

export default function DashboardPage() {
  const { isAuthenticated, hasHydrated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [hasHydrated, isAuthenticated, router]);

  if (!hasHydrated) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <GlobalLoader label="Initializing Admin Environment . . ." />
      </div>
    );
  }

  return <DesktopShell registry={adminAppRegistry} />;
}