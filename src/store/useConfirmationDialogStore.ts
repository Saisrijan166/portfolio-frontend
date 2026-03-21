"use client";

import { create } from "zustand";

type ConfirmationVariant = "default" | "danger";

export interface ConfirmationDialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmationVariant;
  showCancel?: boolean;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
}

type ConfirmationDialogRequest = ConfirmationDialogOptions & {
  resolve: (value: boolean) => void;
};

interface ConfirmationDialogState {
  current: ConfirmationDialogRequest | null;
  confirm: (options: ConfirmationDialogOptions) => Promise<boolean>;
  alert: (options: Omit<ConfirmationDialogOptions, "showCancel">) => Promise<void>;
  resolveCurrent: (confirmed: boolean) => Promise<void>;
}

export const useConfirmationDialogStore = create<ConfirmationDialogState>((set, get) => ({
  current: null,

  confirm: (options) =>
    new Promise<boolean>((resolve) => {
      set({
        current: {
          ...options,
          confirmText: options.confirmText ?? "Confirm",
          cancelText: options.cancelText ?? "Cancel",
          variant: options.variant ?? "default",
          showCancel: options.showCancel ?? true,
          resolve,
        },
      });
    }),

  alert: async (options) => {
    await get().confirm({
      ...options,
      confirmText: options.confirmText ?? "OK",
      showCancel: false,
    });
  },

  resolveCurrent: async (confirmed) => {
    const current = get().current;
    if (!current) {
      return;
    }

    set({ current: null });
    current.resolve(confirmed);

    if (confirmed) {
      await current.onConfirm?.();
      return;
    }

    await current.onCancel?.();
  },
}));
