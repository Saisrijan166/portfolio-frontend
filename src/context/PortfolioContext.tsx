"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { usePortfolioBootstrapStore, type PortfolioMode } from "@/store/usePortfolioBootstrapStore";

export const PortfolioProvider = ({
  username,
  mode = "public",
  children,
}: {
  username?: string;
  mode?: PortfolioMode;
  children: React.ReactNode;
}) => {
  const initialize = usePortfolioBootstrapStore((state) => state.initialize);

  useEffect(() => {
    void initialize(username, mode);
  }, [initialize, mode, username]);

  return children;
};

export const usePortfolio = () =>
  usePortfolioBootstrapStore(
    useShallow((state) => ({
      data: state.data,
      loading: state.loading,
      loaded: state.loaded,
      error: state.error,
      exists: !!state.data,
      mode: state.mode,
      username: state.username,
      refresh: state.refresh,
      patchAbout: state.patchAbout,
      patchProfile: state.patchProfile,
      patchWidgets: state.patchWidgets,
      patchAppearance: state.patchAppearance,
    }))
  );
