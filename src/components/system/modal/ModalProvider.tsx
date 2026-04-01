"use client";

import { createContext, useContext, useEffect, useMemo } from "react";

const MODAL_ROOT_ID = "global-modal-root";

type ModalProviderValue = {
  rootId: string;
};

const ModalProviderContext = createContext<ModalProviderValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<ModalProviderValue>(() => ({ rootId: MODAL_ROOT_ID }), []);

  useEffect(() => {
    let node = document.getElementById(MODAL_ROOT_ID);

    if (!node) {
      node = document.createElement("div");
      node.id = MODAL_ROOT_ID;
      document.body.appendChild(node);
    }
  }, []);

  return (
    <ModalProviderContext.Provider value={value}>
      {children}
    </ModalProviderContext.Provider>
  );
}

export function useModalProvider() {
  const context = useContext(ModalProviderContext);

  if (!context) {
    throw new Error("useModalProvider must be used inside ModalProvider");
  }

  return context;
}
