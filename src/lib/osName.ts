export function getOsName(username?: string | null): string {
    const publicName = process.env.NEXT_PUBLIC_APP_PUBLIC_OS_NAME || "S-OS";
    const adminName = process.env.NEXT_PUBLIC_APP_ADMIN_OS_NAME || "SrijanOS";

    if (!username && typeof window !== "undefined") {
        const pathSegments = window.location.pathname.split("/").filter(Boolean);
        if (pathSegments.length >= 2) {
            const [root, user] = pathSegments;
            if ((root === "portfolio" || root === "dashboard" || root === "sites") && user) {
                username = user;
            }
        }
    }

    if (!username) return publicName;

    const admins = (process.env.NEXT_PUBLIC_ADMIN_USERNAMES || "")
        .split(",")
        .map(u => u.trim().toLowerCase())
        .filter(Boolean);

    if (admins.includes(username.toLowerCase())) {
        return adminName;
    }

    return publicName;
}
