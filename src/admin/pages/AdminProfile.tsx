import { useState, type FormEvent } from 'react'
import { Save, ShieldCheck } from 'lucide-react'
import { FormField } from '@/admin/components/FormField'
import { useToast } from '@/admin/components/ToastProvider'
import { authService, DEMO_AUTH_HINT } from '@/admin/services/authService'

export default function AdminProfile() {
  const { showToast } = useToast()
  const session = authService.getSession()

  const [name, setName] = useState(session?.user.name ?? 'Studio Admin')
  const [email, setEmail] = useState(session?.user.email ?? DEMO_AUTH_HINT.demoEmail)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await authService.updateProfile({ name, email })
      showToast('Demo admin profile updated.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="admin-page-stack">
      <div className="admin-page-head">
        <div>
          <h1>Admin Account Profile</h1>
          <p>Review demo session identity and tenant context prepared for ASP.NET Identity / JWT.</p>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <form className="admin-card" onSubmit={handleSave} noValidate>
            <h2 className="admin-card-title">Profile Details</h2>
            <div className="admin-fields-stack">
              <FormField label="Display Name" htmlFor="prof-name" required>
                <input
                  id="prof-name"
                  type="text"
                  className="admin-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </FormField>

              <FormField label="Admin Email" htmlFor="prof-email" required>
                <input
                  id="prof-email"
                  type="email"
                  className="admin-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormField>

              <FormField label="Role">
                <input
                  type="text"
                  className="admin-input"
                  value={session?.user.role ?? 'Demo Administrator'}
                  disabled
                />
              </FormField>

              <FormField label="Active Tenant Context">
                <input
                  type="text"
                  className="admin-input"
                  value={session?.user.tenantId ?? 'default-gym-client'}
                  disabled
                />
              </FormField>

              {error && (
                <div className="admin-alert admin-alert--error" role="alert">
                  {error}
                </div>
              )}

              <div>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
                  <Save size={15} /> {saving ? 'Updating...' : 'Save Profile'}
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="admin-form-side">
          <section className="admin-card">
            <h2 className="admin-card-title">
              <ShieldCheck size={16} /> Security Notice
            </h2>
            <p className="admin-field-hint" style={{ fontSize: 13 }}>
              {DEMO_AUTH_HINT.notice}
            </p>
            <p className="admin-field-hint" style={{ fontSize: 13, marginTop: 10 }}>
              Session Signed In:{' '}
              {session?.signedInAt
                ? new Date(session.signedInAt).toLocaleString()
                : 'Active demo session'}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
