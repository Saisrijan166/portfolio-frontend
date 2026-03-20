"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";

import { PortfolioResponse } from "@/lib/portfolio.types";

interface PortfolioContextType {
    data: PortfolioResponse | null;
    loading: boolean;
    error: string | null;
}

const PortfolioContext = createContext<PortfolioContextType>({
    data: null,
    loading: true,
    error: null,
});

export const PortfolioProvider = ({
    username,
    children,
}: {
    username?: string;
    children: React.ReactNode;
}) => {
    const [data, setData] = useState<PortfolioResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const fetchedRef = useRef<string | null>(null);

    useEffect(() => {
        if (!username) {
            setLoading(false);
            return;
        }

        if (fetchedRef.current === username) {
            return;
        }
        fetchedRef.current = username;

        const fetchPortfolio = async () => {
            try {
                const portfolio = await publicPortfolioApi.getBootstrap(username);
                setData(portfolio);
                setError(portfolio ? null : "User not found");
            } catch (err: unknown) {
                setError(getApiErrorMessage(err, "Failed to load portfolio"));
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, [username]);

    return (
        <PortfolioContext.Provider value={{ data, loading, error }}>
            {children}
        </PortfolioContext.Provider>
    );
};

export const usePortfolio = () => useContext(PortfolioContext);
