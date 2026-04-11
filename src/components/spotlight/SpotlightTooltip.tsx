'use client';

import React, { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SpotlightStep, SpotlightPlacement } from '@/store/useSpotlightStore';
import { useSpotlightStore } from '@/store/useSpotlightStore';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface SpotlightTooltipProps {
    targetRect: DOMRect;
    step: SpotlightStep;
}

const VIEWPORT_MARGIN = 12; // px safe margin from viewport edges
const GAP = 14; // px gap between target and tooltip
const TOOLTIP_MAX_W = 400;
const TOOLTIP_MIN_W = 320;
const MOBILE_BREAKPOINT = 640;

const SpotlightTooltip: React.FC<SpotlightTooltipProps> = ({ targetRect, step }) => {
    const { currentStepIndex, steps, nextStep, previousStep, stopSpotlight } = useSpotlightStore();

    const tooltipRef = useRef<HTMLDivElement>(null);
    const [tooltipSize, setTooltipSize] = useState<{ w: number; h: number } | null>(null);

    // Measure tooltip size after render
    useEffect(() => {
        const el = tooltipRef.current;
        if (!el) return;
        const measure = () => {
            setTooltipSize({ w: el.offsetWidth, h: el.offsetHeight });
        };
        // Initial measure
        measure();
        // Re-measure on resize
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, [currentStepIndex]);

    const isMobileViewport = typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;

    // Compute the tooltip width class based on viewport
    const tooltipWidthStyle = useMemo(() => {
        if (isMobileViewport) {
            return { width: `calc(100vw - ${VIEWPORT_MARGIN * 2}px)`, minWidth: 0, maxWidth: 'none' };
        }
        return { minWidth: TOOLTIP_MIN_W, maxWidth: TOOLTIP_MAX_W };
    }, [isMobileViewport]);

    /**
     * Clamp a value so the tooltip (of given dimension) stays within [marginMin, marginMax].
     */
    const clamp = useCallback((value: number, size: number, viewportSize: number) => {
        const min = VIEWPORT_MARGIN;
        const max = viewportSize - size - VIEWPORT_MARGIN;
        return Math.max(min, Math.min(value, max));
    }, []);

    const tooltipPosition = useMemo(() => {
        const { top, left, width, height } = targetRect;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const tw = tooltipSize?.w ?? (isMobileViewport ? vw - VIEWPORT_MARGIN * 2 : TOOLTIP_MIN_W);
        const th = tooltipSize?.h ?? 160; // fallback estimate

        const placement = step.placement || 'bottom';

        // Candidate positions for each placement
        const candidates: Record<string, { top?: number; left?: number; bottom?: number }> = {
            bottom: {
                top: top + height + GAP,
                left: clamp(left + width / 2 - tw / 2, tw, vw),
            },
            top: {
                top: top - th - GAP,
                left: clamp(left + width / 2 - tw / 2, tw, vw),
            },
            right: {
                top: clamp(top + height / 2 - th / 2, th, vh),
                left: clamp(left + width + GAP, tw, vw),
            },
            left: {
                top: clamp(top + height / 2 - th / 2, th, vh),
                left: clamp(left - tw - GAP, tw, vw),
            },
        };

        // Check if a placement fits vertically/horizontally
        const fits = (pl: string) => {
            const c = candidates[pl]!;
            const t = c.top ?? 0;
            const l = c.left ?? 0;
            return t >= VIEWPORT_MARGIN && t + th <= vh - VIEWPORT_MARGIN && l >= VIEWPORT_MARGIN && l + tw <= vw - VIEWPORT_MARGIN;
        };

        // On mobile, strongly prefer bottom or top to avoid left/right overflow
        const mobileFallbackOrder: SpotlightPlacement[] = ['bottom', 'top'];
        const desktopFallbackOrder: SpotlightPlacement[] = ['bottom', 'top', 'right', 'left'];

        let chosen: SpotlightPlacement = placement;
        if (!fits(placement)) {
            const order = isMobileViewport ? mobileFallbackOrder : desktopFallbackOrder;
            const alt = order.find(fits);
            chosen = alt ?? (isMobileViewport ? 'bottom' : placement);
        }

        const pos = candidates[chosen]!;

        // Final safety clamp
        return {
            top: pos.top != null ? clamp(pos.top, th, vh) : undefined,
            left: pos.left != null ? clamp(pos.left, tw, vw) : undefined,
        };
    }, [targetRect, step.placement, tooltipSize, isMobileViewport, clamp]);

    return (
        <motion.div
            ref={tooltipRef}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute z-[1001] pointer-events-auto"
            style={{ ...tooltipWidthStyle, ...tooltipPosition }}
        >
            <div className="bg-[var(--os-bg)] border border-[var(--os-border)] shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl rounded-xl p-4 overflow-hidden relative text-[var(--os-text)]">
                {/* Progress indicator */}
                <div className="absolute top-0 left-0 h-1.5 bg-[var(--os-text)]/10 w-full">
                    <motion.div
                        className="h-full bg-[var(--os-text)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${steps.length > 0 ? ((currentStepIndex + 1) / steps.length) * 100 : 0}%` }}
                    />
                </div>

                <button
                    onClick={stopSpotlight}
                    className="cursor-pointer absolute top-4 right-4 px-1 rounded-full hover:bg-[var(--os-hover)] text-[var(--os-text)]/60 transition-colors tracking-wider text-[14.5px]"
                >
                    SKIP
                </button>

                <div className="space-y-4">
                    <div className="space-y-1.5">
                        {step.title && (
                            <h3 className="text-lg font-bold tracking-tight">
                                {step.title}
                            </h3>
                        )}
                        <p className="text-[14px] opacity-70 leading-relaxed">
                            {step.message}
                        </p>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-[12px] font-medium opacity-40 uppercase italic tracking-wider">
                            Step {currentStepIndex + 1} of {steps.length}
                        </span>

                        <div className="flex items-center gap-2">
                            {currentStepIndex > 0 && (
                                <button
                                    onClick={previousStep}
                                    className="cursor-pointer p-2 rounded-full border border-[var(--os-border)] hover:bg-[var(--os-hover)] transition-all"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                            )}

                            <button
                                onClick={nextStep}
                                className="cursor-pointer flex items-center gap-2 px-6 py-2 rounded-full bg-[var(--os-text)] text-[var(--os-bg)] font-bold text-sm hover:opacity-90 active:scale-95 transition-all shadow-lg"
                            >
                                {currentStepIndex === steps.length - 1 ? 'Finish' : 'Continue'}
                                {currentStepIndex < steps.length - 1 && <ChevronRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SpotlightTooltip;
