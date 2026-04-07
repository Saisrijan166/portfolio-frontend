import { create } from 'zustand';

export type SpotlightPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface SpotlightStep {
    target: string | HTMLElement; // data-spotlight-id or actual element
    title?: string;
    message: string;
    placement?: SpotlightPlacement;
    showArrow?: boolean;
    onNext?: () => void;
    onPrev?: () => void;
    onFinish?: () => void;
}

export interface SpotlightOptions {
    steps: SpotlightStep[];
    onComplete?: () => void;
}

interface SpotlightState {
    isActive: boolean;
    steps: SpotlightStep[];
    currentStepIndex: number;
    isTransitioning: boolean;

    // Actions
    startSpotlight: (options: SpotlightOptions) => void;
    stopSpotlight: () => void;
    nextStep: () => void;
    previousStep: () => void;
    setTransitioning: (isTransitioning: boolean) => void;
}

export const useSpotlightStore = create<SpotlightState>((set, get) => ({
    isActive: false,
    steps: [],
    currentStepIndex: 0,
    isTransitioning: false,

    startSpotlight: (options) => {
        set({
            isActive: true,
            steps: options.steps,
            currentStepIndex: 0,
            isTransitioning: false,
        });
    },

    stopSpotlight: () => {
        const { steps, currentStepIndex } = get();
        const currentStep = steps[currentStepIndex];

        if (currentStep?.onFinish) {
            currentStep.onFinish();
        }

        set({ isActive: false, steps: [], currentStepIndex: 0 });
    },

    nextStep: () => {
        const { currentStepIndex, steps, stopSpotlight } = get();
        const currentStep = steps[currentStepIndex];

        if (currentStep?.onNext) {
            currentStep.onNext();
        }

        if (currentStepIndex < steps.length - 1) {
            set({ currentStepIndex: currentStepIndex + 1, isTransitioning: true });
        } else {
            stopSpotlight();
        }
    },

    previousStep: () => {
        const { currentStepIndex, steps } = get();
        const currentStep = steps[currentStepIndex];

        if (currentStep?.onPrev) {
            currentStep.onPrev();
        }

        if (currentStepIndex > 0) {
            set({ currentStepIndex: currentStepIndex - 1, isTransitioning: true });
        }
    },

    setTransitioning: (isTransitioning) => set({ isTransitioning }),
}));
