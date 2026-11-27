import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AdminThemeSelector } from '@/admin/components/AdminThemeSelector'
import { authService, DEMO_AUTH_HINT } from '@/admin/services/authService'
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
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fromPath =
    (location.state as { from?: string } | null)?.from || '/admin'

  if (existingSession) {
    return <Navigate to={fromPath} replace />
  }

  function fillDemoCredentials() {
    setEmail(DEMO_AUTH_HINT.demoEmail)
    setPassword(DEMO_AUTH_HINT.demoPasswordExample)
    setError('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await authService.login({ email, password, rememberMe })
      navigate(fromPath, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.')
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
          Sign in to <em>Admin.</em>
        </h1>
        <p className="admin-login-sub">
          Manage equipment, membership plans, programs, gallery assets, and studio branding.
        </p>

        <div className="admin-demo-banner" role="note">
          <div className="admin-demo-banner-head">
            <ShieldCheck size={16} />
            <strong>Demo Authentication Mode</strong>
          </div>
          <p>{DEMO_AUTH_HINT.notice}</p>
          <button
            type="button"
            className="admin-btn admin-btn--secondary admin-btn--sm"
            onClick={fillDemoCredentials}
          >
            <Sparkles size={13} /> Fill demo credentials
          </button>
        </div>

        <form onSubmit={handleSubmit} className="admin-fields-stack" noValidate>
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
              placeholder={DEMO_AUTH_HINT.demoEmail}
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
                autoComplete="current-password"
                className="admin-input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters (Demo)"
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

          <label className="admin-checkbox-inline">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember my demo session in this browser</span>
          </label>

          {error && (
            <div className="admin-alert admin-alert--error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-btn--full"
            disabled={submitting}
          >
            <Lock size={15} />
            {submitting ? 'Signing in...' : 'Sign in to Dashboard'}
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
