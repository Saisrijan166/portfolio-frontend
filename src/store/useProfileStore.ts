// src/store/useProfileStore.ts

import { create } from "zustand";
import { getOsProfileDefaults, OS_PROFILE_DEFAULTS } from "./../lib/osProfile.defaults";

type ProfileState = {
    profile: typeof OS_PROFILE_DEFAULTS;
    hydrated: boolean;

    setProfile: (data: Partial<typeof OS_PROFILE_DEFAULTS>) => void;
    hydrateFromAPI: (data: typeof OS_PROFILE_DEFAULTS) => void;
};

export const useProfileStore = create<ProfileState>((set) => ({
    profile: getOsProfileDefaults(),
    hydrated: false,

    setProfile: (data) =>
        set((s) => ({
            profile: { ...s.profile, ...data },
        })),

    hydrateFromAPI: (data) =>
        set({
            profile: data,
            hydrated: true,
        }),
}));
