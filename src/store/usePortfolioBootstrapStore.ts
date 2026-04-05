"use client";

import { create } from "zustand";
import type { AboutDto, AppearanceSettingsDto, DesktopWidgetsDto, PortfolioResponse, ProfileDto } from "@/lib/portfolio.types";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";

export type PortfolioMode = "public" | "admin";

type PortfolioBootstrapState = {
  username: string | null;
  mode: PortfolioMode;
  data: PortfolioResponse | null;
  loading: boolean;
  loaded: boolean;
  error: string | null;
  requestKey: number;
  initialize: (username?: string, mode?: PortfolioMode) => Promise<void>;
  refresh: () => Promise<void>;
  patchAbout: (about: AboutDto | null) => void;
  patchProfile: (profile: ProfileDto | null) => void;
  patchWidgets: (widgets: DesktopWidgetsDto | null) => void;
  patchAppearance: (appearance: AppearanceSettingsDto | null) => void;
};

function nextPortfolioIdentity(
  current: PortfolioResponse,
  profile?: ProfileDto | null,
  about?: AboutDto | null
) {
  const nextProfileName = profile?.name ?? about?.name ?? current.profile?.name ?? current.about?.name ?? null;
  const nextRoleTitle = profile?.roleTitle ?? about?.roleTitle ?? current.profile?.roleTitle ?? current.about?.roleTitle ?? null;

  return {
    profile: (current.profile || nextProfileName || nextRoleTitle)
      ? {
          name: nextProfileName,
          image: current.profile?.image ?? null,
          roleTitle: nextRoleTitle,
        }
      : null,
    about: about
      ? {
          name: about.name,
          roleTitle: about.roleTitle,
        }
      : current.about
        ? {
            name: profile?.name ?? current.about.name,
            roleTitle: profile?.roleTitle ?? current.about.roleTitle,
          }
        : profile
          ? {
              name: profile.name,
              roleTitle: profile.roleTitle,
            }
          : null,
  };
}

async function fetchBootstrap(
  username: string,
  mode: PortfolioMode,
  requestKey: number,
  set: (fn: (state: PortfolioBootstrapState) => Partial<PortfolioBootstrapState>) => void
) {
  try {
    const portfolio = await publicPortfolioApi.getBootstrap(username);
    set((state) => {
      if (state.requestKey !== requestKey || state.username !== username) {
        return {};
      }

      return {
        data: portfolio,
        loading: false,
        loaded: true,
        error: portfolio ? null : mode === "public" ? "User not found" : null,
      };
    });
  } catch (error: unknown) {
    set((state) => {
      if (state.requestKey !== requestKey || state.username !== username) {
        return {};
      }

      return {
        data: null,
        loading: false,
        loaded: true,
        error: getApiErrorMessage(error, "Failed to load portfolio"),
      };
    });
  }
}

export const usePortfolioBootstrapStore = create<PortfolioBootstrapState>((set, get) => ({
  username: null,
  mode: "public",
  data: null,
  loading: true,
  loaded: false,
  error: null,
  requestKey: 0,

  initialize: async (username, mode = "public") => {
    if (!username) {
      set(() => ({
        username: null,
        mode,
        data: null,
        loading: false,
        loaded: true,
        error: mode === "public" ? "User not found" : null,
      }));
      return;
    }

    const state = get();
    if (username === state.username && state.mode === mode && (state.loading || state.loaded)) {
      return;
    }

    const requestKey = state.requestKey + 1;
    set(() => ({
      username,
      mode,
      loading: true,
      loaded: false,
      error: null,
      requestKey,
    }));

    await fetchBootstrap(username, mode, requestKey, set);
  },

  refresh: async () => {
    const { username, mode } = get();
    if (!username) {
      return;
    }

    const requestKey = get().requestKey + 1;
    set(() => ({
      loading: true,
      requestKey,
    }));

    await fetchBootstrap(username, mode, requestKey, set);
  },

  patchAbout: (about) =>
    set((state) => {
      if (!state.data) {
        return {};
      }

      const identity = nextPortfolioIdentity(state.data, null, about);

      return {
        data: {
          ...state.data,
          profile: identity.profile,
          about: identity.about,
        },
      };
    }),

  patchProfile: (profile) =>
    set((state) => {
      if (!state.data) {
        return {};
      }

      const identity = nextPortfolioIdentity(state.data, profile, null);

      return {
        data: {
          ...state.data,
          profile: identity.profile,
          about: identity.about,
        },
      };
    }),

  patchWidgets: (widgets) =>
    set((state) => {
      if (!state.data) {
        return {};
      }

      return {
        data: {
          ...state.data,
          widgets: widgets ?? {
            bottomLeftPrimary: [],
            bottomLeftSecondary: [],
            topRight: [],
          },
        },
      };
    }),

  patchAppearance: (appearance) =>
    set((state) => {
      if (!state.data) {
        return {};
      }

      return {
        data: {
          ...state.data,
          appearance,
        },
      };
    }),
}));
