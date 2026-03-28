import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthUser {
  id: number;
  username: string;
  email?: string | null;
  emailVerified?: boolean;
  tenantKey?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;

  isAuthenticated: boolean;
  hasHydrated: boolean;

  setAuth: (user: AuthUser, accessToken: string) => void;

  setAccessToken: (token: string) => void;
  setTokens: (accessToken: string, user?: AuthUser | null) => void;
  setHasHydrated: (state: boolean) => void;
  setLoggedOut: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,

      isAuthenticated: false,
      hasHydrated: false,

      setAuth: (user, accessToken) =>
        set({
          user,
          accessToken,
          isAuthenticated: true,
        }),

      setHasHydrated: (state) => set({ hasHydrated: state }),

      setAccessToken: (token) => set({ accessToken: token }),

      setTokens: (accessToken, user) =>
        set((state) => ({
          user: user ?? state.user,
          accessToken,
          isAuthenticated: true,
        })),

      setLoggedOut: () =>
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          hasHydrated: true,
        }),

      logout: () =>
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
