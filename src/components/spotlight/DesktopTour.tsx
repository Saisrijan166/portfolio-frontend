'use client';

import { useEffect } from 'react';
import { useSpotlight } from '@/hooks/useSpotlight';
import { usePortfolio } from '@/context/PortfolioContext';
import { PUBLIC_TOUR_STEPS, ADMIN_TOUR_STEPS } from '@/data/spotlightTours';

export function DesktopTour() {
    const { showSpotlight, isActive } = useSpotlight();
    const { mode } = usePortfolio();

    useEffect(() => {
        // Auto-trigger tour if it's the first time
        const tourKey = `has_seen_tour_${mode}`;
        const hasSeenTour = localStorage.getItem(tourKey);

        if (!hasSeenTour && !isActive) {
            const steps = mode === 'admin' ? ADMIN_TOUR_STEPS : PUBLIC_TOUR_STEPS;

            // Short delay to ensure desktop is fully loaded
            const timer = setTimeout(() => {
                showSpotlight({ steps });
                localStorage.setItem(tourKey, 'true');
            }, 10000);

            return () => clearTimeout(timer);
        }
    }, [mode, showSpotlight, isActive]);

    return null;
}
