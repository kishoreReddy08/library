const API_BASE = "http://localhost:8080";
const STORAGE_KEY = "auth";

export function getStoredAuth() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function setStoredAuth(auth) {
    if (auth) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
        localStorage.removeItem(STORAGE_KEY);
    }
}

export async function apiFetch(path, options = {}) {
    const auth = getStoredAuth();
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };
    if (auth?.token) {
        headers.Authorization = `Bearer ${auth.token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

    if (res.status === 401) {
        setStoredAuth(null);
        if (window.location.pathname !== "/login") {
            window.location.assign("/login");
        }
        throw new Error("Unauthorized");
    }

    if (!res.ok) {
        let message = `Request failed (${res.status})`;
        try {
            const body = await res.json();
            if (body?.error) message = body.error;
        } catch {
            // ignore parse failure
        }
        throw new Error(message);
    }

    if (res.status === 204) return null;
    return res.json();
}

export const API_BASE_URL = API_BASE;
