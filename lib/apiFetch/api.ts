const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function apiFetch(
    endpoint: string,
    options?: RequestInit
) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,

        headers: {
            "Content-Type": "application/json",
            ...(options?.headers || {}),
        },

        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("API Error");
    }

    return res.json();
}