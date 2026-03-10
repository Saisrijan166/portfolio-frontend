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

    if (!isAuthenticated || !user) {
      router.push("/login");
      return;
    }
    
    router.push(`/dashboard/${user.username}`);
  }, [hasHydrated, isAuthenticated, user, router]);

  if (!hasHydrated) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center">
        <GlobalLoader label="Initializing Admin Environment . . ." />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center">
      <GlobalLoader label="Redirecting to your dashboard . . ." />
    </div>
  );
}
