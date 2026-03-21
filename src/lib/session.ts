"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useWindowManager } from "@/lib/windowManager";

type LogoutOptions = {
  redirectTo?: string;
};

const AUTH_INITIAL_STATE = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  hasHydrated: true,
};

export function clearSessionState() {
  useAuthStore.getState().logout();
  useAuthStore.setState(AUTH_INITIAL_STATE);
  useAuthStore.persist.clearStorage();
  useWindowManager.setState({ windows: {}, topZ: 10 });
}

export function logoutAndRedirect(options?: LogoutOptions) {
  clearSessionState();

  if (typeof window !== "undefined") {
    window.location.assign(options?.redirectTo ?? "/login");
  }
}
