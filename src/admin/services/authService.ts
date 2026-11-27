import {
  apiFetch,
  AUTH_CHANGED_EVENT,
  AUTH_SESSION_STORAGE_KEY,
  clearStoredAuthSession,
  getActiveTenantId,
  isApiMode,
} from '@/services/apiClient'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  tenantId: string
}

export interface AdminSession {
  user: AdminUser
  token: string
  mode: 'demo' | 'api'
  rememberMe: boolean
  signedInAt: string
  expiresAt?: string
}

export interface LoginCredentials {
  email: string
  password: string
  rememberMe: boolean
}

export interface IAuthService {
  login(credentials: LoginCredentials): Promise<AdminSession>
  logout(): Promise<void>
  getSession(): AdminSession | null
  updateProfile(patch: Pick<AdminUser, 'name' | 'email'>): Promise<AdminSession>
}

export const DEMO_AUTH_HINT = {
  demoEmail: 'admin@yourgym.demo',
  demoPasswordExample: 'DemoPassword!2026',
  notice: isApiMode()
    ? 'Connected to ASP.NET Core 10 JWT API (Demo Identity Provider). Sign in to manage live Supabase PostgreSQL & Cloudinary content.'
    : 'Demo Mode Only: Offline browser authentication for template previewing.',
} as const

function persistSession(session: AdminSession): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
  window.sessionStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
  const targetStorage = session.rememberMe ? window.localStorage : window.sessionStorage
  targetStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session))
  window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
}

function parseStoredSession(raw: string | null): AdminSession | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<AdminSession>
    if (
      !parsed ||
      !parsed.token ||
      !parsed.user ||
      typeof parsed.user.email !== 'string' ||
      typeof parsed.user.name !== 'string'
    ) {
      return null
    }
    if (isApiMode()) {
      if (parsed.token.split('.').length !== 3) {
        return null
      }
      if (parsed.expiresAt && Date.parse(parsed.expiresAt) <= Date.now()) {
        return null
      }
    }
    return parsed as AdminSession
  } catch {
    return null
  }
}

export const authService: IAuthService = {
  async login({ email, password, rememberMe }: LoginCredentials): Promise<AdminSession> {
    const cleanEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.')
    }
    if (password.trim().length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }

    if (isApiMode()) {
      const response = await apiFetch<{
        user: AdminUser
        token: string
        mode: string
        rememberMe: boolean
        signedInAt: string
        expiresAt: string
      }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: cleanEmail,
          password,
          rememberMe,
        }),
      })

      const session: AdminSession = {
        user: response.user,
        token: response.token,
        mode: 'api',
        rememberMe: response.rememberMe,
        signedInAt: response.signedInAt,
        expiresAt: response.expiresAt,
      }
      persistSession(session)
      return session
    }

    const displayName = cleanEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase())

    const session: AdminSession = {
      user: {
        id: 'demo-admin-1',
        name: displayName || 'Studio Admin',
        email: cleanEmail,
        role: 'Demo Administrator',
        tenantId: getActiveTenantId(),
      },
      token: `demo-token-${Date.now()}`,
      mode: 'demo',
      rememberMe,
      signedInAt: new Date().toISOString(),
    }
    persistSession(session)
    return session
  },

  async logout(): Promise<void> {
    clearStoredAuthSession()
  },

  getSession(): AdminSession | null {
    if (typeof window === 'undefined') return null
    for (const storage of [window.localStorage, window.sessionStorage]) {
      const raw = storage.getItem(AUTH_SESSION_STORAGE_KEY)
      if (!raw) continue
      const parsed = parseStoredSession(raw)
      if (parsed) return parsed
      storage.removeItem(AUTH_SESSION_STORAGE_KEY)
    }
    return null
  },

  async updateProfile(patch: Pick<AdminUser, 'name' | 'email'>): Promise<AdminSession> {
    const existing = this.getSession()
    if (!existing) {
      throw new Error('No active session found.')
    }
    const cleanEmail = patch.email.trim().toLowerCase()
    const cleanName = patch.name.trim()
    if (!cleanName) {
      throw new Error('Display name is required.')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Please provide a valid email address.')
    }

    if (isApiMode()) {
      const updatedUser = await apiFetch<AdminUser>('/api/auth/me', {
        method: 'PUT',
        body: JSON.stringify({ name: cleanName, email: cleanEmail }),
      })
      const nextSession: AdminSession = {
        ...existing,
        user: updatedUser,
      }
      persistSession(nextSession)
      return nextSession
    }

    const nextSession: AdminSession = {
      ...existing,
      user: {
        ...existing.user,
        name: cleanName,
        email: cleanEmail,
      },
    }
    persistSession(nextSession)
    return nextSession
  },
}
