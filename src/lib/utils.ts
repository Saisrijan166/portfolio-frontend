// src/lib/utils.ts

export interface VideoSource {
    url: string;
    type: "video" | "iframe" | "unknown";
}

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

        // 4. Cloudinary
        if (host.includes("cloudinary.com")) {
            return qualifiedUrl;
        }

        // 5. Google Photos
        if (host.includes("photos.app.goo")) {
            const match = urlObj.pathname.match(/\/photos\/([^/]+)/);
            if (match) {
                const [, photoId] = match;
                return `https://lh3.googleusercontent.com/d/${photoId}`;
            }
        }

        return qualifiedUrl;
    } catch (e) {
        // Fallback to original if URL parsing fails
        return trimmed;
    }
}

/**
 * Transforms various video hosting links into direct streams or embeddable players.
 */
export function getDirectVideoUrl(url: string | null | undefined): VideoSource {
    if (!url || typeof url !== "string") return { url: "", type: "unknown" };

    const trimmed = url.trim();
    if (!trimmed) return { url: "", type: "unknown" };

    // Handle local paths or data URLs
    if (
        trimmed.startsWith("/") ||
        trimmed.startsWith(".") ||
        trimmed.startsWith("data:") ||
        trimmed.startsWith("blob:")
    ) {
        return { url: trimmed, type: "video" };
    }

    try {
        let qualifiedUrl = trimmed;
        if (!/^https?:\/\//i.test(trimmed)) {
            qualifiedUrl = "https://" + trimmed;
        }

        const urlObj = new URL(qualifiedUrl);
        const host = urlObj.hostname.toLowerCase();

        // 1. YouTube
        if (host.includes("youtube.com") || host.includes("youtu.be")) {
            let videoId = "";
            if (host.includes("youtu.be")) {
                videoId = urlObj.pathname.slice(1);
            } else {
                videoId = (urlObj.searchParams.get("v") ||
                    urlObj.pathname.match(/\/embed\/([^/]+)/)?.[1] ||
                    urlObj.pathname.match(/\/v\/([^/]+)/)?.[1]) || "";
            }
            if (videoId) {
                return { url: `https://www.youtube.com/embed/${videoId}`, type: "iframe" };
            }
        }

        // 2. Vimeo
        if (host.includes("vimeo.com")) {
            const match = urlObj.pathname.match(/\/(\d+)/);
            if (match) {
                return { url: `https://player.vimeo.com/video/${match[1]}`, type: "iframe" };
            }
        }

        // 3. Google Drive
        if (host.includes("drive.google.com")) {
            const fileId = urlObj.searchParams.get("id") ||
                urlObj.pathname.match(/\/file\/d\/([^/]+)/)?.[1] || "";
            if (fileId) {
                // Return the preview/player link for embedding
                return { url: `https://drive.google.com/file/d/${fileId}/preview`, type: "iframe" };
            }
        }

        // 4. Dropbox
        if (host.includes("dropbox.com") || host.includes("dropboxusercontent.com")) {
            // Transform to direct raw link
            urlObj.searchParams.set("raw", "1");
            urlObj.searchParams.delete("dl");
            return { url: urlObj.toString(), type: "video" };
        }

        // 5. GitHub
        if (host === "github.com") {
            const match = urlObj.pathname.match(/\/([^/]+)\/([^/]+)\/blob\/(.+)/);
            if (match) {
                const [, owner, repo, path] = match;
                return { url: `https://raw.githubusercontent.com/${owner}/${repo}/${path}`, type: "video" };
            }
        }

        // 6. Direct Video Extensions
        const ext = urlObj.pathname.split(".").pop()?.toLowerCase();
        if (["mp4", "webm", "ogg", "mov"].includes(ext || "")) {
            return { url: qualifiedUrl, type: "video" };
        }

        return { url: qualifiedUrl, type: "unknown" };
    } catch (e) {
        return { url: trimmed, type: "unknown" };
    }
}
