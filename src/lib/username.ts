/**
 * Utility to extract the username from the URL path or hostname.
 * 
 * Precedence:
 * 1. URL Path: /portfolio/[username] or /dashboard/[username]
 * 2. Hostname Subdomain: [username].domain.com
 * 3. Default: 'default' or null
 */
export function getUsername(): string {
    if (typeof window === "undefined") return "default";

    const { hostname, pathname } = window.location;

    // 1. Check Path for /portfolio/xxx or /dashboard/xxx
    const pathSegments = pathname.split("/").filter(Boolean);
    if (pathSegments.length >= 2) {
        const [root, user] = pathSegments;
        if (root === "portfolio" || root === "dashboard" || root === "sites") {
            // Basic validation to avoid getting 'assets' or similar if they were there
            if (user && user !== "settings" && user !== "login") {
                return user;
            }
        }
    }

    // 2. Check Hostname Subdomain
    const hostParts = hostname.split(".");

    // Localhost case: return 'default' or a specific dev user if on localhost
    if (hostname === "localhost" || hostname === "127.0.0.1") {
        // On localhost, we rely on the URL path. 
        // If no path, we can't really guess the user unless we use a query param or similar.
        return "default";
    }

    // Production subdomain case: [username].domain.com
    if (hostParts.length >= 2) {
        const subdomain = hostParts[0];
        if (subdomain !== "www" && subdomain !== "portfoliooss" && subdomain !== "portfolioos-preprod") {
            return subdomain;
        }
    }

    return "default";
}

const USERNAME_PATTERN = /^[a-z0-9][a-z0-9-]{2,30}$/;

export function normalizeUsernameInput(value: string): string {
    return value.trim().toLowerCase();
}

export function isValidUsername(value: string): boolean {
    return USERNAME_PATTERN.test(normalizeUsernameInput(value));
}

export function getUsernameValidationMessage(value: string): string | null {
    const normalized = normalizeUsernameInput(value);

    if (!normalized) {
        return "Username is required.";
    }

    if (!USERNAME_PATTERN.test(normalized)) {
        return "Username: Use 3-31 lowercase letters, numbers, or hyphens.";
    }

    return null;
}
