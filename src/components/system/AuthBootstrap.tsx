"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

const PUBLIC_SINGLE_SEGMENT_ROUTES = new Set([
  "privacy-policy",
  "terms-of-service",
]);

const RESERVED_SINGLE_SEGMENT_ROUTES = new Set([
  "login",
  "register",
  "dashboard",
  "home",
  "auth",
]);

function isPublicPath(pathname: string | null): boolean {
  if (!pathname || pathname === "/") {
    return true;
  }

  if (pathname.startsWith("/sites/") || pathname.startsWith("/portfolio/")) {
    return true;
  }

  const singleSegmentMatch = pathname.match(/^\/([a-z0-9][a-z0-9-]{2,30})$/i);
  if (!singleSegmentMatch) {
    return false;
  }

  const segment = singleSegmentMatch[1].toLowerCase();

  if (PUBLIC_SINGLE_SEGMENT_ROUTES.has(segment)) {
    return true;
  }

  return !RESERVED_SINGLE_SEGMENT_ROUTES.has(segment);
}

export default function AuthBootstrap() {
  const pathname = usePathname();
  const setAuth = useAuthStore((state) => state.setAuth);
  const setLoggedOut = useAuthStore((state) => state.setLoggedOut);
  const setHasHydrated = useAuthStore((state) => state.setHasHydrated);

  useEffect(() => {
    let active = true;

    if (isPublicPath(pathname)) {
      setHasHydrated(true);
      return () => {
        active = false;
      };
    }

    setHasHydrated(false);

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
