import { useColdStartStore } from "@/store/useColdStartStore";

export async function pollHealthCheck(): Promise<boolean> {
    const maxAttempts = 50;
    const intervalMs = 4000;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        try {
            // Use native fetch to bypass axios interceptors
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), intervalMs - 500);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/system/health`, {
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

        const elapsedSeconds = attempt * (intervalMs / 1000);
        const store = useColdStartStore.getState();
        if (elapsedSeconds >= 60) {
            store.setMessage("Taking longer than usual");
        } else if (elapsedSeconds >= 40) {
            store.setMessage("Final stretch");
        } else if (elapsedSeconds >= 20) {
            store.setMessage("Almost there");
        } else {
            store.setMessage("Waking up server");
        }

        await new Promise((res) => setTimeout(res, intervalMs));
    }

    return false;
}
