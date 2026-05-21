import { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { useColdStartStore } from "@/store/useColdStartStore";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { pollHealthCheck } from "@/services/healthCheckService";

let wakeUpPromise: Promise<boolean> | null = null;

async function checkBackendActive(): Promise<boolean> {
    if (typeof window === "undefined") {
        return false;
    }
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/count`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
        });
        clearTimeout(timeoutId);
        return response.ok;
    } catch (e) {
        return false;
    }
}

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
                message: "⚠️ Server wake-up cancelled. Please try again later.",
                duration: 5000,
            });
            return false;
        }
        // loop continues
    }
}

async function getWakeUpPromise(): Promise<boolean> {
    if (wakeUpPromise) {
        return wakeUpPromise;
    }

    wakeUpPromise = (async () => {
        try {
            // First do a quick check to see if the backend is already active
            const isActive = await checkBackendActive();
            if (isActive) {
                return true;
            }
            return await performColdStartWakeUp();
        } catch (e) {
            return false;
        } finally {
            wakeUpPromise = null;
        }
    })();

    return wakeUpPromise;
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
        originalRequest._retryColdStart = true;

        const promise = getWakeUpPromise().then(async (success) => {
            if (success) {
                return await clientInstance(originalRequest);
            } else {
                return Promise.reject(error);
            }
        });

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
        isTimeout = responseOrError.status === 503 || responseOrError.status === 504;
    } else {
        const error = responseOrError as any;
        const message = (error.message || "").toLowerCase();
        isTimeout =
            error.name === "AbortError" ||
            message.includes("timeout") ||
            message.includes("failed to fetch") ||
            message.includes("networkerror");
    }

    const coldStartEnabled = process.env.NEXT_PUBLIC_HAS_COLD_START_ISSUE === "true";

    if (coldStartEnabled && isTimeout) {
        const promise = getWakeUpPromise().then(async (success) => {
            if (success) {
                return fetch(url, init);
            } else {
                throw new Error("Cold start wake-up failed");
            }
        });
        return { handled: true, response: promise };
    }

    return { handled: false };
}
