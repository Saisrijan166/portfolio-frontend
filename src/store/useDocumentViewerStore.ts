// src/store/useDocumentViewerStore.ts

import { create } from "zustand";

type DocumentState = {
  file: string | null;
  title: string | null;

  openDocument: (file: string, title?: string) => void;
  clearDocument: () => void;
};

export const useDocumentViewerStore = create<DocumentState>((set) => ({
  file: null,
  title: null,

  openDocument: (file, title) =>
    set({
      file,
      title: title ?? "Document Viewer",
    }),

  clearDocument: () =>
    set({
      file: null,
      title: null,
    }),
}));
