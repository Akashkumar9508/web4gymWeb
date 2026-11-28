import { useState, type FormEvent } from 'react'
import { KeyRound, Save, ShieldCheck } from 'lucide-react'
import { FormField } from '@/admin/components/FormField'
import { useToast } from '@/admin/components/ToastProvider'
import { authService } from '@/admin/services/authService'

export default function AdminProfile() {
  const { showToast } = useToast()
  const session = authService.getSession()

  const [name, setName] = useState(session?.user.name ?? 'Administrator')
  const [email, setEmail] = useState(session?.user.email ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [changingPwd, setChangingPwd] = useState(false)
  const [pwdError, setPwdError] = useState('')

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await authService.updateProfile({ name, email })
      showToast('Administrator profile saved to database.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update profile.')
    } finally {
      setSaving(false)
    }
  }

  async function handleChangePassword(event: FormEvent) {
    event.preventDefault()
    setPwdError('')
    if (newPassword !== confirmPassword) {
      setPwdError('New passwords do not match.')
      return
    }
    setChangingPwd(true)
    try {
      await authService.changePassword({ currentPassword, newPassword })
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      showToast('Administrator password updated in database.')
    } catch (err) {
      setPwdError(err instanceof Error ? err.message : 'Unable to change password.')
    } finally {
      setChangingPwd(false)
    }
  }

  return (
    <div className="admin-page-stack">
      <div className="admin-page-head">
        <div>
          <h1>Admin Account Profile</h1>
          <p>Manage your stored database administrator account, email, and password.</p>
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
                  value={session?.user.role ?? 'Admin'}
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

          <form className="admin-card" onSubmit={handleChangePassword} noValidate>
            <h2 className="admin-card-title">
              <KeyRound size={16} /> Change Password
            </h2>
            <div className="admin-fields-stack">
              <FormField label="Current Password" htmlFor="cur-pwd" required>
                <input
                  id="cur-pwd"
                  type="password"
                  autoComplete="current-password"
                  className="admin-input"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </FormField>

              <FormField label="New Password" htmlFor="new-pwd" required>
                <input
                  id="new-pwd"
                  type="password"
                  autoComplete="new-password"
                  className="admin-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                />
              </FormField>

              <FormField label="Confirm New Password" htmlFor="conf-pwd" required>
                <input
                  id="conf-pwd"
                  type="password"
                  autoComplete="new-password"
                  className="admin-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </FormField>

              {pwdError && (
                <div className="admin-alert admin-alert--error" role="alert">
                  {pwdError}
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="admin-btn admin-btn--secondary"
                  disabled={changingPwd}
                >
                  <KeyRound size={15} /> {changingPwd ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="admin-form-side">
          <section className="admin-card">
            <h2 className="admin-card-title">
              <ShieldCheck size={16} /> Security Status
            </h2>
            <p className="admin-field-hint" style={{ fontSize: 13 }}>
              Authenticated against database table <code>admin_users</code> with salted
              PBKDF2-HMAC-SHA256 password verification and JWT Bearer tokens.
            </p>
            <p className="admin-field-hint" style={{ fontSize: 13, marginTop: 10 }}>
              Session Signed In:{' '}
              {session?.signedInAt
                ? new Date(session.signedInAt).toLocaleString()
                : 'Active JWT session'}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
