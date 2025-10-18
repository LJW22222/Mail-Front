// src/libs/api.ts
import { auth } from "../auth/auth";

const API_BASE = import.meta.env.VITE_API_BASE;

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
    const token = auth.getAccessToken();
    const headers: HeadersInit = {
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    return fetch(`${API_BASE}${path}`, {
        credentials: "include",
        ...options,
        headers,
    });
}
