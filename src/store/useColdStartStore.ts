import { create } from "zustand";

interface ColdStartState {
    isActive: boolean;
    message: string;
    setIsActive: (active: boolean, message?: string) => void;
    setMessage: (message: string) => void;
}

export const useColdStartStore = create<ColdStartState>((set) => ({
    isActive: false,
    message: "Waking up server...",
    setIsActive: (isActive, message) => set((state) => ({ isActive, message: message ?? state.message })),
    setMessage: (message) => set({ message }),
}));
