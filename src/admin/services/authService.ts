import {
  apiFetch,
  AUTH_CHANGED_EVENT,
  AUTH_SESSION_STORAGE_KEY,
  clearStoredAuthSession,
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
  mode: string
  rememberMe: boolean
  signedInAt: string
  expiresAt?: string
}

export interface AuthStatus {
  hasAdmin: boolean
  tenantId: string
}

export interface LoginCredentials {
  email: string
  password: string
  rememberMe: boolean
}

export interface SetupAdminCredentials {
  name: string
  email: string
  password: string
  rememberMe: boolean
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}

export interface IAuthService {
  getStatus(): Promise<AuthStatus>
  setupInitialAdmin(credentials: SetupAdminCredentials): Promise<AdminSession>
  login(credentials: LoginCredentials): Promise<AdminSession>
  logout(): Promise<void>
  getSession(): AdminSession | null
  updateProfile(patch: Pick<AdminUser, 'name' | 'email'>): Promise<AdminSession>
  changePassword(payload: ChangePasswordPayload): Promise<void>
}

interface ApiAuthPayload {
  user: AdminUser
  token: string
  mode: string
  rememberMe: boolean
  signedInAt: string
  expiresAt: string
}

function persistSession(payload: ApiAuthPayload): AdminSession {
  const session: AdminSession = {
    user: payload.user,
    token: payload.token,
    mode: payload.mode || 'Database',
    rememberMe: payload.rememberMe,
    signedInAt: payload.signedInAt,
    expiresAt: payload.expiresAt,
  }
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
    window.sessionStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
    const targetStorage = session.rememberMe ? window.localStorage : window.sessionStorage
    targetStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session))
    window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
  }
  return session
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
      typeof parsed.user.name !== 'string' ||
      parsed.token.split('.').length !== 3
    ) {
      return null
    }
    if (parsed.expiresAt && Date.parse(parsed.expiresAt) <= Date.now()) {
      return null
    }
    return parsed as AdminSession
  } catch {
    return null
  }
}

export const authService: IAuthService = {
  async getStatus(): Promise<AuthStatus> {
    return apiFetch<AuthStatus>('/api/auth/status')
  },

  async setupInitialAdmin({
    name,
    email,
    password,
    rememberMe,
  }: SetupAdminCredentials): Promise<AdminSession> {
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanName) throw new Error('Administrator name is required.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.')
    }
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long.')
    }

    const response = await apiFetch<ApiAuthPayload>('/api/auth/setup', {
      method: 'POST',
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        password,
        rememberMe,
      }),
    })
    return persistSession(response)
  },

  async login({ email, password, rememberMe }: LoginCredentials): Promise<AdminSession> {
    const cleanEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.')
    }
    if (password.length < 6) {
      throw new Error('Password is required.')
    }

    const response = await apiFetch<ApiAuthPayload>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: cleanEmail,
        password,
        rememberMe,
      }),
    })
    return persistSession(response)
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

    const updatedUser = await apiFetch<AdminUser>('/api/auth/me', {
      method: 'PUT',
      body: JSON.stringify({ name: cleanName, email: cleanEmail }),
    })

    const nextSession: AdminSession = {
      ...existing,
      user: updatedUser,
    }
    if (typeof window !== 'undefined') {
      const targetStorage = existing.rememberMe ? window.localStorage : window.sessionStorage
      targetStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(nextSession))
      window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
    }
    return nextSession
  },

  async changePassword({ currentPassword, newPassword }: ChangePasswordPayload): Promise<void> {
    if (!currentPassword) throw new Error('Current password is required.')
    if (newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters long.')
    }
    await apiFetch<void>('/api/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    })
  },
}
