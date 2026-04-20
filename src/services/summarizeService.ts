"use client";

export interface StreamSectionSummaryPayload {
  sectionType: string;
  content: string;
  forceRefresh?: boolean;
}

interface StreamSectionSummaryOptions {
  signal?: AbortSignal;
  onChunk: (chunk: string) => void;
}

function getApiUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "";
  return `${baseUrl}${path}`;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const payload = (await response.json()) as {
        error?: { message?: string };
        message?: string;
      };
      return payload.error?.message ?? payload.message ?? "Server error occurred.";
    }

    const text = await response.text();
    if (text.includes("DEBUG_ERROR_CAPTURE")) {
      return "Technical issue during AI analysis.";
    }
    return text.slice(0, 200) || "Server returned an error.";
  } catch {
    return "Network or server communication error.";
  }
}

export async function streamSectionSummary(
  payload: StreamSectionSummaryPayload,
  options: StreamSectionSummaryOptions
): Promise<void> {
  let bodyString: string;
  try {
    // Add defensive check for potential circular structures
    bodyString = JSON.stringify(payload);
  } catch (e) {
    console.error("[streamSectionSummary] Payload serialization failed. Attempting to identify circular structure...", e);

    // Fallback safe stringify to identify the issue
    const getCircularReplacer = () => {
      const seen = new WeakSet();
      return (key: string, value: any) => {
        if (typeof value === "object" && value !== null) {
          if (seen.has(value)) {
            return "[Circular]";
          }
          seen.add(value);
        }
        return value;
      };
    };

    bodyString = JSON.stringify(payload, getCircularReplacer());
    console.warn("[streamSectionSummary] Payload stringified with [Circular] markers:", bodyString);

    // We still throw to allow the hook to handle the error state, 
    // but the console logs will now contain the valuable debugging info.
    throw new Error("Unable to prepare content for AI analysis due to a complex data structure error.");
  }

  const response = await fetch(getApiUrl("/api/ai/summarize-section"), {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
    body: bodyString,
    signal: options.signal,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  if (!response.body) {
    options.onChunk(await response.text());
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      const tail = decoder.decode();
      if (tail) {
        options.onChunk(tail);
      }
      break;
    }

    const chunk = decoder.decode(value, { stream: true });
    if (chunk) {
      options.onChunk(chunk);
    }
  }
}
