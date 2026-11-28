import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Database, Eye, EyeOff, Lock, UserPlus } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AdminThemeSelector } from '@/admin/components/AdminThemeSelector'
import { authService } from '@/admin/services/authService'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'
import '@/admin/styles/admin.css'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { config } = useSiteConfig()

  usePageMeta(
    `Admin Sign In | ${config.brand.name}`,
    `Sign in to manage website content, pricing plans, programs, and branding for ${config.brand.name}.`,
  )

  const existingSession = authService.getSession()
  const [checkingDb, setCheckingDb] = useState(!existingSession)
  const [hasAdmin, setHasAdmin] = useState<boolean>(true)
  const [statusError, setStatusError] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fromPath = (location.state as { from?: string } | null)?.from || '/admin'

  useEffect(() => {
    if (existingSession) return
    let cancelled = false
    setCheckingDb(true)
    setStatusError('')
    authService
      .getStatus()
      .then((status) => {
        if (!cancelled) {
          setHasAdmin(status.hasAdmin)
          setCheckingDb(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setStatusError(
            err instanceof Error
              ? err.message
              : 'Unable to reach backend authentication service.',
          )
          setCheckingDb(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [existingSession])

  if (existingSession) {
    return <Navigate to={fromPath} replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!hasAdmin && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      if (!hasAdmin) {
        await authService.setupInitialAdmin({ name, email, password, rememberMe })
      } else {
        await authService.login({ email, password, rememberMe })
      }
      navigate(fromPath, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to authenticate.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-theme-corner">
        <AdminThemeSelector showSettingsLink={false} />
      </div>
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <span className="admin-brand-mark">{config.brand.monogram}</span>
          <div>
            <strong>
              {config.brand.namePrefix} <b>{config.brand.nameHighlight}</b>
            </strong>
            <small>{config.brand.tagline} · CMS</small>
          </div>
        </div>

        <h1>
          {hasAdmin ? (
            <>
              Sign in to <em>Admin.</em>
            </>
          ) : (
            <>
              Create <em>Admin Account.</em>
            </>
          )}
        </h1>
        <p className="admin-login-sub">
          {hasAdmin
            ? ''
            : 'No administrator exists in the database yet. Register your owner login to secure the CMS.'}
        </p>

        {!hasAdmin && !checkingDb && !statusError && (
          <div className="admin-demo-banner" role="note">
            <div className="admin-demo-banner-head">
              <Database size={16} />
              <strong>One-Time Database Admin Setup</strong>
            </div>
            <p>
              This form creates your salted PBKDF2 administrator record in Supabase PostgreSQL and
              automatically disables itself once saved.
            </p>
          </div>
        )}

        {statusError && (
          <div className="admin-alert admin-alert--error" role="alert">
            {statusError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-fields-stack" noValidate>
          {!hasAdmin && (
            <div className="admin-field">
              <label className="admin-label" htmlFor="setup-name">
                Full Name
              </label>
              <input
                id="setup-name"
                type="text"
                autoComplete="name"
                className="admin-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Studio Owner"
                required
              />
            </div>
          )}

          <div className="admin-field">
            <label className="admin-label" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className="admin-input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="owner@yourgym.com"
              required
            />
          </div>

          <div className="admin-field">
            <label className="admin-label" htmlFor="login-password">
              Password
            </label>
            <div className="admin-password-wrap">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={hasAdmin ? 'current-password' : 'new-password'}
                className="admin-input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={hasAdmin ? 'Enter your password' : 'Minimum 8 characters'}
                required
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {!hasAdmin && (
            <div className="admin-field">
              <label className="admin-label" htmlFor="setup-confirm-password">
                Confirm Password
              </label>
              <input
                id="setup-confirm-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                className="admin-input"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter password"
                required
              />
            </div>
          )}

          <label className="admin-checkbox-inline">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Keep me signed in on this browser</span>
          </label>

          {error && (
            <div className="admin-alert admin-alert--error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-btn--full"
            disabled={submitting || checkingDb}
          >
            {hasAdmin ? <Lock size={15} /> : <UserPlus size={15} />}
            {checkingDb
              ? 'Checking database...'
              : submitting
                ? hasAdmin
                  ? 'Signing in...'
                  : 'Creating Admin Account...'
                : hasAdmin
                  ? 'Sign in to Dashboard'
                  : 'Create Admin & Sign In'}
            <ArrowRight size={15} />
          </button>
        </form>

        <div className="admin-login-footer">
          <Link to="/">← Back to Public Website</Link>
        </div>
      </div>
    </div>
  )
}
