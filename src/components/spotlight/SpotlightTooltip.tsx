'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SpotlightStep } from '@/store/useSpotlightStore';
import { useSpotlightStore } from '@/store/useSpotlightStore';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

interface SpotlightTooltipProps {
    targetRect: DOMRect;
    step: SpotlightStep;
}

const SpotlightTooltip: React.FC<SpotlightTooltipProps> = ({ targetRect, step }) => {
    const { currentStepIndex, steps, nextStep, previousStep, stopSpotlight } = useSpotlightStore();

    const tooltipPosition = useMemo(() => {
        const { top, left, width, height } = targetRect;
        const padding = 20;
        const placement = step.placement || 'bottom';

        switch (placement) {
            case 'top':
                return {
                    bottom: window.innerHeight - top + padding,
                    left: left + width / 2,
                    transform: 'translateX(-50%)'
                };
            case 'bottom':
                return {
                    top: top + height + padding,
                    left: left + width / 2,
                    transform: 'translateX(-50%)'
                };
            case 'left':
                return {
                    top: top + height / 4,
                    right: window.innerWidth - left + padding,
                    transform: 'translateY(-50%)'
                };
            case 'right':
                return {
                    top: top + height / 4,
                    left: left + width + padding,
                    transform: 'translateY(-50%)'
                };
            default:
                return { top: top + height + padding, left: left + width / 2, transform: 'translateX(-50%)' };
        }
    }, [targetRect, step.placement]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute z-[1001] min-w-[320px] max-w-[400px] pointer-events-auto"
            style={tooltipPosition}
        >
            <div className="bg-[var(--os-bg)] border border-[var(--os-border)] shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl rounded-xl p-4 overflow-hidden relative text-[var(--os-text)]">
                {/* Progress indicator */}
                <div className="absolute top-0 left-0 h-1.5 bg-[var(--os-text)]/10 w-full">
                    <motion.div
                        className="h-full bg-[var(--os-text)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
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
