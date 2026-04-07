'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSpotlightStore } from '@/store/useSpotlightStore';
import SpotlightOverlay from './SpotlightOverlay';

interface SpotlightProviderProps {
    children: React.ReactNode;
}

const SpotlightProvider: React.FC<SpotlightProviderProps> = ({ children }) => {
    const { isActive, stopSpotlight } = useSpotlightStore();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isActive) {
                stopSpotlight();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isActive, stopSpotlight]);

    return (
        <>
            {children}
            {typeof document !== 'undefined' &&
                createPortal(<SpotlightOverlay />, document.body)}
        </>
    );
};

export default SpotlightProvider;
