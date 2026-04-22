// src/lib/utils.ts

/**
 * Transforms common external share links (Google Drive, Dropbox, GitHub)
 * into direct image source URLs.
 */
export function getDirectImageUrl(url: string | null | undefined): string {
    if (!url || typeof url !== "string") return "";

    const trimmed = url.trim();
    if (!trimmed) return "";

    // Handle data URLs, local paths, or blob URLs directly
    if (
        trimmed.startsWith("data:") ||
        trimmed.startsWith("/") ||
        trimmed.startsWith(".") ||
        trimmed.startsWith("blob:")
    ) {
        return trimmed;
    }

    try {
        // Enforce protocol if missing
        let qualifiedUrl = trimmed;
        if (!/^https?:\/\//i.test(trimmed)) {
            qualifiedUrl = "https://" + trimmed;
        }

        const urlObj = new URL(qualifiedUrl);
        const host = urlObj.hostname.toLowerCase();

        // 1. Google Drive
        if (host.includes("drive.google.com")) {
            const fileId = urlObj.searchParams.get("id") ||
                urlObj.pathname.match(/\/file\/d\/([^/]+)/)?.[1];

            if (fileId) {
                // Production-grade direct link using Google's usercontent domain
                return `https://lh3.googleusercontent.com/d/${fileId}`;
            }
        }

        // 2. Dropbox
        if (host.includes("dropbox.com") || host.includes("dropboxusercontent.com")) {
            if (host === "dl.dropboxusercontent.com") return qualifiedUrl;

            // Transform to direct raw link
            urlObj.searchParams.set("raw", "1");
            urlObj.searchParams.delete("dl");
            return urlObj.toString();
        }

        // 3. GitHub
        if (host === "github.com") {
            const match = urlObj.pathname.match(/\/([^/]+)\/([^/]+)\/blob\/(.+)/);
            if (match) {
                const [, owner, repo, path] = match;
                return `https://raw.githubusercontent.com/${owner}/${repo}/${path}`;
            }
        }

        return qualifiedUrl;
    } catch (e) {
        // Fallback to original if URL parsing fails
        return trimmed;
    }
}
