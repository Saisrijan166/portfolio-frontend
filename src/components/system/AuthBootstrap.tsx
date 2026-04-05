"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthBootstrap() {
  const pathname = usePathname();
  const setAuth = useAuthStore((state) => state.setAuth);
  const setLoggedOut = useAuthStore((state) => state.setLoggedOut);
  const setHasHydrated = useAuthStore((state) => state.setHasHydrated);

  useEffect(() => {
    let active = true;
    const isPublicPortfolioPath =
      pathname
        ? /^\/([a-z0-9][a-z0-9-]{2,30})(?:\/.*)?$/i.test(pathname) ||
          pathname.startsWith("/sites/") ||
          pathname.startsWith("/portfolio/")
        : false;

    if (isPublicPortfolioPath) {
      setHasHydrated(true);
      return () => {
        active = false;
      };
    }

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
  }, [pathname, setAuth, setHasHydrated, setLoggedOut]);

  return null;
}
