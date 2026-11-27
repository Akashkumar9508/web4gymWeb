/**
 * Centralized API Client Abstraction
 * --------------------------------------------------------------------------
 * Connects React public pages & Admin CMS to the ASP.NET Core 10 Web API
 * (backed by Supabase PostgreSQL stored procedures and Cloudinary media).
 */

const rawEnvUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
    ? String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '')
    : ''

const defaultDevUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.DEV ? 'http://localhost:5045' : ''

export const API_BASE_URL = rawEnvUrl || defaultDevUrl

export const AUTH_SESSION_STORAGE_KEY = 'gym_admin_demo_session_v1'
export const TENANT_STORAGE_KEY = 'gym_cms_v1_tenant'
export const AUTH_CHANGED_EVENT = 'gym-auth-changed'

export function isApiMode(): boolean {
  const forcedLocal =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_DATA_MODE === 'local'
  return Boolean(API_BASE_URL) && !forcedLocal
}

export function getActiveTenantId(): string {
  const envTenant =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_TENANT_ID
      ? String(import.meta.env.VITE_TENANT_ID).trim()
      : ''

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(TENANT_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { tenantId?: unknown }
        if (typeof parsed?.tenantId === 'string' && parsed.tenantId.trim()) {
          return parsed.tenantId.trim()
        }
      }
    } catch {
      // ignore invalid tenant JSON
    }
  }

  return envTenant || 'default-gym-client'
}

interface StoredSessionShape {
  token?: string
  expiresAt?: string
}

export function getStoredAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      const raw = storage.getItem(AUTH_SESSION_STORAGE_KEY)
      if (!raw) continue
      const parsed = JSON.parse(raw) as StoredSessionShape
      if (!parsed?.token || parsed.token.split('.').length !== 3) {
        continue
      }
      if (parsed.expiresAt && Date.parse(parsed.expiresAt) <= Date.now()) {
        storage.removeItem(AUTH_SESSION_STORAGE_KEY)
        continue
      }
      return parsed.token
    } catch {
      // ignore corrupted session
    }
  }
  return null
}

export function clearStoredAuthSession(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
  window.sessionStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
  window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
}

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

async function parseErrorMessage(response: Response): Promise<string> {
  const fallback = `API request failed (${response.status}): ${response.statusText || 'Error'}`
  try {
    const text = await response.text()
    if (!text) return fallback
    const json = JSON.parse(text) as {
      detail?: string
      title?: string
      message?: string
      errors?: Record<string, string[]>
    }
    if (json.errors) {
      const validationMsgs = Object.values(json.errors).flat().filter(Boolean)
      if (validationMsgs.length > 0) return validationMsgs.join(' ')
    }
    return json.detail || json.message || json.title || fallback
  } catch {
    return fallback
  }
}

export async function apiFetch<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const isFormData = typeof FormData !== 'undefined' && init?.body instanceof FormData
  const token = getStoredAuthToken()

  const headers = new Headers(init?.headers)
  headers.set('X-Tenant-Id', getActiveTenantId())
  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  let response: Response
  try {
    response = await fetch(url, {
      ...init,
      headers,
    })
  } catch {
    throw new ApiServiceError(
      `Cannot connect to backend API at ${API_BASE_URL || window.location.origin}. Start the .NET backend (dotnet run) and retry.`,
    )
  }

  if (response.status === 401 && token && !endpoint.startsWith('/api/auth/login')) {
    clearStoredAuthSession()
    throw new ApiServiceError('Your admin session expired. Please sign in again.', 401)
  }

  if (!response.ok) {
    throw new ApiServiceError(await parseErrorMessage(response), response.status)
  }

  if (response.status === 204) {
    return undefined as T
  }

  const rawText = await response.text()
  if (!rawText) {
    return undefined as T
  }

  return JSON.parse(rawText) as T
}

export interface MediaUploadResponse {
  publicId: string
  secureUrl: string
  width: number
  height: number
  format: string
}

export async function apiUploadMedia(file: File, folder?: string): Promise<MediaUploadResponse> {
  const formData = new FormData()
  formData.append('file', file)
  const query = folder ? `?folder=${encodeURIComponent(folder)}` : ''
  return apiFetch<MediaUploadResponse>(`/api/media/upload${query}`, {
    method: 'POST',
    body: formData,
  })
}
