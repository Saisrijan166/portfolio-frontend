import { useColdStartStore } from "@/store/useColdStartStore";

export async function pollHealthCheck(): Promise<boolean> {
    if (typeof window === "undefined") {
        return false;
    }

    const maxAttempts = 12;
    const requestTimeoutMs = 4500;
    const retryDelayMs = 5000;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        try {
            // Use native fetch to bypass axios interceptors
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), requestTimeoutMs);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/count`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            if (response.ok) {
                return true;
            }
        } catch (e) {
            // ignored
        }

        const elapsedSeconds = attempt * (retryDelayMs / 1000);
        const store = useColdStartStore.getState();
        if (elapsedSeconds >= 45) {
            store.setMessage("Taking longer than usual");
        } else if (elapsedSeconds >= 30) {
            store.setMessage("Final stretch");
        } else if (elapsedSeconds >= 15) {
            store.setMessage("Almost there");
        } else {
            store.setMessage("Waking up server");
        }

        await new Promise((res) => setTimeout(res, retryDelayMs));
    }

    return false;
}
