"use client";

import { useEffect } from "react";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthBootstrap() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const setLoggedOut = useAuthStore((state) => state.setLoggedOut);
  const setHasHydrated = useAuthStore((state) => state.setHasHydrated);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const refreshed = await authApi.refresh();
        if (!active) {
          return;
        }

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
      } catch {
        if (!active) {
          return;
        }
        setLoggedOut();
      } finally {
        if (active) {
          setHasHydrated(true);
        }
      }
    }

    void bootstrap();

    return () => {
      active = false;
    };
  }, [setAuth, setHasHydrated, setLoggedOut]);

  return null;
}
