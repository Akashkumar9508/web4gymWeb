/**
 * Centralized API Client Abstraction
 * --------------------------------------------------------------------------
 * Currently resolves static data asynchronously to simulate real API calls
 * while keeping components decoupled. When connecting an ASP.NET Core Web API,
 * configure `API_BASE_URL` (e.g. `import.meta.env.VITE_API_BASE_URL`) and
 * switch individual service methods to use `apiFetch<T>()`.
 */

export const API_BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
    ? String(import.meta.env.VITE_API_BASE_URL)
    : ''

export class ApiServiceError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiServiceError'
    this.status = status
  }
}

export async function resolveStatic<T>(payload: T): Promise<T> {
  return Promise.resolve(payload)
}

export async function apiFetch<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    throw new ApiServiceError(
      `API request failed (${response.status}): ${response.statusText}`,
      response.status,
    )
  }

  return (await response.json()) as T
}
