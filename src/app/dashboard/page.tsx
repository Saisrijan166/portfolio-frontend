"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import GlobalLoader from "@/components/system/GlobalLoader";

export default function DashboardPage() {
  const { isAuthenticated, hasHydrated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;

    // Safety check: Ensure user and username exist before trying to route to their workspace
    if (!isAuthenticated || !user?.username) {
      router.replace("/login");
      return;
    }
    
    router.replace(`/dashboard/${user.username}`);
  }, [hasHydrated, isAuthenticated, user, router]);

  if (!hasHydrated) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
        <GlobalLoader label="Initializing Admin Environment . . ." />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
      <GlobalLoader label="Redirecting to your dashboard . . ." />
    </div>
  );
}
