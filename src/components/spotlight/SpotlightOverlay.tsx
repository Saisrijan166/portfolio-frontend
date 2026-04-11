'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpotlightStore } from '@/store/useSpotlightStore';
import SpotlightTooltip from './SpotlightTooltip';
import { useDeviceType } from "@/hooks";

const SpotlightOverlay: React.FC = () => {
    const { isActive, currentStepIndex, steps, stopSpotlight, isTransitioning, setTransitioning, nextStep } = useSpotlightStore();
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
    const [isNotFound, setIsNotFound] = useState(false);
    const { isMobile } = useDeviceType();

    const currentStep = steps[currentStepIndex];

    const updateTargetRect = useCallback(() => {
        if (!currentStep) return;

        let targetElement: HTMLElement | null = null;
        if (typeof currentStep.target === 'string') {
            targetElement = document.querySelector(`[data-spotlight-id="${currentStep.target}"]`);
            if (!targetElement) {
                // Fallback: search by id or class if needed, but data-attribute is preferred
                targetElement = document.getElementById(currentStep.target) as HTMLElement | null;
            }
        } else {
            targetElement = currentStep.target;
        }

        if (targetElement) {
            setIsNotFound(false);
            const rect = targetElement.getBoundingClientRect();
            // Only update if the rect has changed significantly to avoid jitter
            setTargetRect(prev => {
                if (!prev ||
                    Math.abs(prev.top - rect.top) > 0.5 ||
                    Math.abs(prev.left - rect.left) > 0.5 ||
                    prev.width !== rect.width ||
                    prev.height !== rect.height) {
                    return rect;
                }
                return prev;
            });
            setTransitioning(false);
        } else {
            setTargetRect(null);
            setIsNotFound(true);
        }
    }, [currentStep, setTransitioning]);

    useEffect(() => {
        if (isActive && isNotFound && !isTransitioning) {
            // Target not found on this device/viewport, skip it after a tiny delay
            // to avoid state updates during render issues
            const timer = setTimeout(() => {
                if (isActive && isNotFound && !isTransitioning) {
                    console.log(`Spotlight target not found: ${currentStep?.target}, skipping...`);
                    nextStep();
                }
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [isActive, isNotFound, isTransitioning, nextStep, currentStep]);

    useEffect(() => {
        if (isActive) {
            updateTargetRect();
            window.addEventListener('resize', updateTargetRect);
            window.addEventListener('scroll', updateTargetRect, true);

            const interval = setInterval(updateTargetRect, 100); // Polling for dynamic layouts

            return () => {
                window.removeEventListener('resize', updateTargetRect);
                window.removeEventListener('scroll', updateTargetRect, true);
                clearInterval(interval);
            };
        }
    }, [isActive, updateTargetRect]);

    if (!isActive || !currentStep) return null;

    const padding = 0;
    const hole = targetRect ? {
        x: targetRect.left - padding,
        y: targetRect.top - padding,
        width: targetRect.width + padding,
        height: targetRect.height + padding,
    } : null;

    return (
        <div className="fixed inset-0 z-[1000] pointer-events-none overflow-hidden">
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 pointer-events-auto"
                >
                    <svg className="w-full h-full">
                        <defs>
                            <mask id="spotlight-mask">
                                <rect x="0" y="0" width="100%" height="100%" fill="white" />
                                {hole && (
                                    <rect
                                        x={hole.x}
                                        y={hole.y}
                                        width={hole.width}
                                        height={hole.height}
                                        rx="8"
                                        fill="black"
                                    />
                                )}
                            </mask>
                        </defs>
                        <rect
                            x=""
                            y="0"
                            width="100%"
                            height="100%"
                            fill="rgba(0, 0, 0, 0.6)"
                            mask="url(#spotlight-mask)"
                            className="backdrop-blur-[2px]"
                            onClick={isMobile ? stopSpotlight : undefined}
                        />
                    </svg>
                </motion.div>
            </AnimatePresence>

            {targetRect && !isTransitioning && (
                <>
                    {/* Pulse Effect around Target */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute p-2 rounded-lg border-2 border-white/100 shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)]"
                        style={{
                            top: targetRect.top - padding,
                            left: targetRect.left - padding,
                            right: targetRect.right - padding,
                            bottom: targetRect.bottom - padding,
                            width: targetRect.width + padding * 2,
                            height: targetRect.height + padding * 2,
                        }}
                    />

                    <SpotlightTooltip
                        targetRect={targetRect}
                        step={currentStep}
                    />
                </>
            )}
        </div>
    );
};

export default SpotlightOverlay;
