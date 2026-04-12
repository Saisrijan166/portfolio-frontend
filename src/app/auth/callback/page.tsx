"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import GlobalLoader from "@/components/system/GlobalLoader";

function AuthCallback() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    const username = searchParams.get("username");
    const userId = searchParams.get("userId");
    const email = searchParams.get("email");
    const emailVerified = searchParams.get("emailVerified");
    const tenantKey = searchParams.get("tenantKey");

    if (!accessToken || !username || !userId) {
      router.replace("/login?authError=OAuth%20login%20failed");
      return;
    }

    setAuth(
      {
        id: Number(userId),
        username,
        email,
        emailVerified: emailVerified === "true",
        tenantKey,
      },
      accessToken
    );

    router.replace(`/dashboard/${username}`);
  }, [router, searchParams, setAuth]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <GlobalLoader label="Completing sign-in . . ." />
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <GlobalLoader label="Completing sign-in . . ." />
      </div>
    }>
      <AuthCallback />
    </Suspense>
  );
}
