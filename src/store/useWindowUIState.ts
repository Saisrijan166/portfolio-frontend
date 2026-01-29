// src/store/useWindowUIState.ts

import { create } from "zustand";

type UIState = {
    [key: string]: any;
};

type WindowUIStore = {
    ui: UIState;

    getUI: <T>(key: string, defaults: T) => T;
    setUI: <T>(key: string, value: Partial<T>) => void;
    resetUI: (key: string) => void;
};

export const useWindowUIState = create<WindowUIStore>((set, get) => ({
    ui: {},

    getUI: (key, defaults) => {
        const current = get().ui[key];

        if (!current) {
            set(state => ({
                ui: {
                    ...state.ui,
                    [key]: defaults,
                },
            }));
            return defaults;
        }

        return current;
    },

    setUI: (key, value) =>
        set(state => ({
            ui: {
                ...state.ui,
                [key]: {
                    ...state.ui[key],
                    ...value,
                },
            },
        })),

    resetUI: (key) =>
        set(state => {
            const next = { ...state.ui };
            delete next[key];
            return { ui: next };
        }),
}));
