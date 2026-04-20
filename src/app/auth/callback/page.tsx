"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import GlobalLoader from "@/components/system/GlobalLoader";
import { authApi } from "@/lib/api";

function AuthCallback() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const success = searchParams.get("success") === "true";

    if (success) {
      void (async () => {
        try {
          const refreshed = await authApi.refresh();
          setAuth(
            {
              id: refreshed.userId,
              username: refreshed.username,
              email: refreshed.email,
              emailVerified: refreshed.emailVerified,
              tenantKey: refreshed.tenantKey,
            },
            refreshed.accessToken
          );
          router.replace(`/dashboard/${refreshed.username}`);
        } catch (error) {
          console.error("OAuth session recovery failed:", error);
          router.replace("/login?authError=OAuth%20session%20recovery%20failed");
        }
      })();
      return;
    }

    router.replace("/login?authError=OAuth%20login%20failed");
  }, [router, searchParams, setAuth]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <GlobalLoader label="Completing sign-in . . ." />
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center bg-black">
          <GlobalLoader label="Completing sign-in . . ." />
        </div>
      }
    >
      <AuthCallback />
    </Suspense>
  );
}
