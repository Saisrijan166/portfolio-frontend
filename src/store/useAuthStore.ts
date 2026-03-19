import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: { id: number; username: string } | null;
  accessToken: string | null;
  refreshToken: string | null;

  isAuthenticated: boolean;
  hasHydrated: boolean;

  setAuth: (
    user: { id: number; username: string },
    accessToken: string,
    refreshToken: string
  ) => void;

  setAccessToken: (token: string) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  setHasHydrated: (state: boolean) => void;

  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      isAuthenticated: false,
      hasHydrated: false,

      setAuth: (user, accessToken, refreshToken) =>
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
        }),

      setHasHydrated: (state) => set({ hasHydrated: state }),

      setAccessToken: (token) => set({ accessToken: token }),

      setTokens: (accessToken, refreshToken) =>
        set({
          accessToken,
          refreshToken,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "auth-storage",

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
