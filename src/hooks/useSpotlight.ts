import { useSpotlightStore, SpotlightOptions, SpotlightStep } from '@/store/useSpotlightStore';

export const useSpotlight = () => {
    const {
        isActive,
        startSpotlight,
        stopSpotlight,
        nextStep,
        previousStep,
        currentStepIndex,
        steps
    } = useSpotlightStore();

    const showSpotlight = (options: SpotlightOptions | SpotlightStep) => {
        if ('steps' in options) {
            startSpotlight(options);
        } else {
            startSpotlight({ steps: [options] });
        }
    };

    const hideSpotlight = () => {
        stopSpotlight();
    };

    return {
        isActive,
        showSpotlight,
        hideSpotlight,
        nextStep,
        previousStep,
        currentStepIndex,
        totalSteps: steps.length,
        currentStep: steps[currentStepIndex],
    };
};
