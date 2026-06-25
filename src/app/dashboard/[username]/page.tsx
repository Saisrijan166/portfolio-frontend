"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, use } from "react";
import DesktopShell from "@/components/desktop/DesktopShell";
import { adminAppRegistry } from "@/lib/appRegistry";
import GlobalLoader from "@/components/system/GlobalLoader";
import { PortfolioProvider, usePortfolio } from "@/context/PortfolioContext";
import { isAdminUsername } from "@/lib/osName";

export default function DashboardUserPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const { isAuthenticated, hasHydrated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated || !user) {
      router.push("/login");
      return;
    }

    if (username !== user.username) {
      router.push(`/dashboard/${user.username}`);
    }
  }, [hasHydrated, isAuthenticated, user, username, router]);

  if (!hasHydrated) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
        <GlobalLoader label="Initializing Admin Environment . . ." />
      </div>
    );
  }

  if (!isAuthenticated || !user || username !== user.username) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
        <GlobalLoader label="Securing Workspace . . ." />
      </div>
    );
  }

  return (
    <PortfolioProvider username={user.username} mode="admin">
      <DashboardShell />
    </PortfolioProvider>
  );
}

function DashboardShell() {
  const { loading, loaded } = usePortfolio();
  const { user } = useAuthStore();

  if (loading && !loaded) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
        <GlobalLoader label="Hydrating Dashboard . . ." />
      </div>
    );
  }

  const isSuperAdmin = user?.username ? isAdminUsername(user.username) : false;
  const registry = { ...adminAppRegistry };
  
  if (!isSuperAdmin) {
    delete registry.superadmin_users;
  }

  return <DesktopShell registry={registry} />;
}
