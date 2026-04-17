import { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { useColdStartStore } from "@/store/useColdStartStore";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { pollHealthCheck } from "@/services/healthCheckService";

let isWakingUp = false;
let coldStartQueue: Array<{
    resolve: (value?: any) => void;
    reject: (error: unknown) => void;
    config: InternalAxiosRequestConfig;
}> = [];

const processColdStartQueue = (error: unknown, clientInstance?: any) => {
    coldStartQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else if (clientInstance) {
            clientInstance(prom.config).then(prom.resolve).catch(prom.reject);
        } else {
            // Fetch fallback
            fetch(prom.config.url!, prom.config as RequestInit)
                .then(prom.resolve)
                .catch(prom.reject);
        }
    });
    coldStartQueue = [];
};

async function performColdStartWakeUp(): Promise<boolean> {
    const confirmed = await useConfirmationDialogStore.getState().confirm({
        title: "Server Wake-Up Notice",
        message:
            "Our backend is currently sleeping (running on free tier eco-mode 🌱). Wake-up time: 30-60 seconds typically. You'll be automatically connected when ready so just wait for it while loading and waking it up... Thank you for your patience! 🙏",
        confirmText: "OK, Wake It Up",
        showCancel: false,
    });

    if (!confirmed) return false;

    const coldStore = useColdStartStore.getState();

    while (true) {
        coldStore.setIsActive(true, "Waking up server...");
        const success = await pollHealthCheck();
        coldStore.setIsActive(false);

        if (success) {
            useGlobalNotifyStore.getState().show({
                variant: "success",
                message: "✅ Server is ready!",
                duration: 5000,
            });
            return true;
        }

        // Failure case - ask for manual retry
        const retry = await useConfirmationDialogStore.getState().confirm({
            title: "Wake-Up Timeout",
            message: "The server is taking longer than expected to wake up. Would you like to keep trying?",
            confirmText: "Keep Trying",
            cancelText: "Cancel",
            showCancel: true,
        });

        if (!retry) {
            useGlobalNotifyStore.getState().show({
                variant: "error",
                message: "⚠️ Server wake-up cancelled. Please try again later.",
                duration: 5000,
            });
            return false;
        }
        // loop continues
    }
}

export function handleColdStartIfTimeout(
    originalRequest: InternalAxiosRequestConfig & { _retryColdStart?: boolean },
    error: AxiosError,
    clientInstance: any
): { handled: boolean; promise?: Promise<any> } {
    const isTimeout =
        error.code === "ECONNABORTED" ||
        (error.message && error.message.toLowerCase().includes("timeout")) ||
        (error.code === "ERR_NETWORK" && !error.response) ||
        (error.response && error.response.status === 503);

    const coldStartEnabled = process.env.NEXT_PUBLIC_HAS_COLD_START_ISSUE === "true";

    if (coldStartEnabled && !originalRequest._retryColdStart && isTimeout) {
        if (isWakingUp) {
            return {
                handled: true,
                promise: new Promise((resolve, reject) => {
                    coldStartQueue.push({ resolve, reject, config: originalRequest });
                }),
            };
        }

        originalRequest._retryColdStart = true;
        isWakingUp = true;

        const promise = (async () => {
            try {
                const success = await performColdStartWakeUp();

                if (success) {
                    processColdStartQueue(null, clientInstance);
                    const result = await clientInstance(originalRequest);
                    isWakingUp = false;
                    return result;
                } else {
                    processColdStartQueue(error, clientInstance);
                    isWakingUp = false;
                    return Promise.reject(error);
                }
            } catch (err) {
                processColdStartQueue(error, clientInstance);
                isWakingUp = false;
                return Promise.reject(error);
            }
        })();

        return { handled: true, promise };
    }

    return { handled: false };
}

export async function handleColdStartIfTimeoutFetch(
    url: string,
    init: RequestInit | undefined,
    responseOrError: Response | unknown
): Promise<{ handled: boolean; response?: any }> {
    let isTimeout = false;

    if (responseOrError instanceof Response) {
        isTimeout = responseOrError.status >= 500;
    } else {
        const error = responseOrError as any;
        isTimeout = error.name === "AbortError" ||
            (error.message && error.message.toLowerCase().includes("timeout")) ||
            error.name === "TypeError"; // Fetch often throws TypeError on network failure
    }

    const coldStartEnabled = process.env.NEXT_PUBLIC_HAS_COLD_START_ISSUE === "true";

    if (coldStartEnabled && isTimeout) {
        if (isWakingUp) {
            return {
                handled: true,
                response: new Promise((resolve, reject) => {
                    coldStartQueue.push({
                        resolve,
                        reject,
                        config: { url, ...init } as any
                    });
                }),
            };
        }

        isWakingUp = true;

        try {
            const success = await performColdStartWakeUp();

            if (success) {
                processColdStartQueue(null); // Process with fetch fallback
                const response = fetch(url, init);
                isWakingUp = false;
                return { handled: true, response };
            } else {
                processColdStartQueue(new Error("Cold start wake-up failed"));
                isWakingUp = false;
                return { handled: false };
            }
        } catch (err) {
            processColdStartQueue(err);
            isWakingUp = false;
            return { handled: false };
        }
    }

    return { handled: false };
}
