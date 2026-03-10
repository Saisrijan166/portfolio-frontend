"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect, use } from "react";
import DesktopShell from "@/components/desktop/DesktopShell";
import { adminAppRegistry } from "@/lib/appRegistry";
import GlobalLoader from "@/components/system/GlobalLoader";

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
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <GlobalLoader label="Initializing Admin Environment . . ." />
      </div>
    );
  }

  if (!isAuthenticated || !user || username !== user.username) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <GlobalLoader label="Securing Workspace . . ." />
      </div>
    );
  }

  return <DesktopShell registry={adminAppRegistry} />;
}
