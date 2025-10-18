// src/auth/auth.ts
type JwtPayload = { sub: string; exp?: number; auth?: string };

function parseJwt(token: string): JwtPayload | null {
    try {
        const [, payload] = token.split(".");
        return JSON.parse(decodeURIComponent(atob(payload).split("").map(c =>
            "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
        ).join("")));
    } catch {
        return null;
    }
}

function isExpired(token: string) {
    const p = parseJwt(token);
    if (!p?.exp) return true;
    return Date.now() >= p.exp * 1000;
}

function hasRole(token: string, role: string) {
    const p = parseJwt(token);
    if (!p?.auth) return false;
    return p.auth.split(",").map(s => s.trim()).includes(role);
}

export const auth = {
    save(accessToken: string, refreshToken?: string | null) {
        localStorage.setItem("accessToken", accessToken);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
    },
    getAccessToken() {
        return localStorage.getItem("accessToken") ?? "";
    },
    isAuthenticated() {
        const t = auth.getAccessToken();
        return !!t && !isExpired(t);
    },
    hasRole(role: string) {
        const t = auth.getAccessToken();
        return !!t && hasRole(t, role);
    },
    logout() {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        sessionStorage.clear();
    },
};
