"use client";

import React, { createContext, useContext } from "react";
import { AppDefinition } from "@/lib/appRegistry";

export type AppRegistry = Record<string, AppDefinition>;

interface AppRegistryContextType {
    registry: AppRegistry;
}

const AppRegistryContext = createContext<AppRegistryContextType | undefined>(undefined);

export const AppRegistryProvider = ({
    children,
    registry
}: {
    children: React.ReactNode;
    registry: AppRegistry;
}) => {
    return (
        <AppRegistryContext.Provider value={{ registry }}>
            {children}
        </AppRegistryContext.Provider>
    );
};

export const useAppRegistry = () => {
    const context = useContext(AppRegistryContext);
    if (context === undefined) {
        throw new Error("useAppRegistry must be used within an AppRegistryProvider");
    }
    return context;
};
