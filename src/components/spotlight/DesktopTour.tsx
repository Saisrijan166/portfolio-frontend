'use client';

import { useEffect } from 'react';
import { useSpotlight } from '@/hooks/useSpotlight';
import { usePortfolio } from '@/context/PortfolioContext';
import { PUBLIC_TOUR_STEPS, ADMIN_TOUR_STEPS } from '@/data/spotlightTours';

export function DesktopTour() {
    const { showSpotlight, isActive } = useSpotlight();
    const { mode } = usePortfolio();

    useEffect(() => {
        const tourKey = `has_seen_tour_${mode}`;
        let hasSeenTour = false;
        try {
            hasSeenTour = localStorage.getItem(tourKey) === 'true';
        } catch (e) {
            console.error('Failed to access localStorage:', e);
        }

        if (!hasSeenTour && !isActive) {
            const steps = mode === 'admin' ? ADMIN_TOUR_STEPS : PUBLIC_TOUR_STEPS;

            const timer = setTimeout(() => {
                showSpotlight({ steps });
                try {
                    localStorage.setItem(tourKey, 'true');
                } catch (e) {
                    console.error('Failed to set localStorage:', e);
                }
            }, 10000);

            return () => clearTimeout(timer);
        }
    }, [mode, showSpotlight, isActive]);

    return null;
}
