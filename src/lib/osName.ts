function resolvePathUsername(): string | null {
    if (typeof window === "undefined") {
        return null;
    }

    const pathSegments = window.location.pathname.split("/").filter(Boolean);
    if (pathSegments.length < 2) {
        return null;
    }

    const [root, user] = pathSegments;
    if ((root === "portfolio" || root === "dashboard" || root === "sites") && user) {
        return user;
    }

    return null;
}

export function isAdminUsername(username?: string | null): boolean {
    const resolvedUsername = username ?? resolvePathUsername();

    if (!resolvedUsername) {
        return false;
    }

    const admins = (process.env.NEXT_PUBLIC_ADMIN_USERNAMES || "")
        .split(",")
        .map((user) => user.trim().toLowerCase())
        .filter(Boolean);

    return admins.includes(resolvedUsername.toLowerCase());
}

export function getOsName(username?: string | null): string {
    const publicName = process.env.NEXT_PUBLIC_APP_PUBLIC_OS_NAME || "S.OS";
    const adminName = process.env.NEXT_PUBLIC_APP_ADMIN_OS_NAME || "Srijan OS";

    if (isAdminUsername(username)) {
        return adminName;
    }

    return publicName;
}
