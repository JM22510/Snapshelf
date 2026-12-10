export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'


export async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${API_URL}${path}`, init)
    if (!response.ok) {
        const body = await response.json().catch(() => null)
        throw new Error(body?.error ?? `Request failed (${response.status})`)
    }
    return response.json() as Promise<T>
}