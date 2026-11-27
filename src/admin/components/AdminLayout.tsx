import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AdminHeader } from '@/admin/components/AdminHeader'
import { AdminSidebar } from '@/admin/components/AdminSidebar'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { ToastProvider } from '@/admin/components/ToastProvider'
import { authService } from '@/admin/services/authService'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'
import { AUTH_CHANGED_EVENT } from '@/services/apiClient'
import '@/admin/styles/admin.css'

export function AdminLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { config } = useSiteConfig()
  const [session, setSession] = useState(() => authService.getSession())

  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)

  useEffect(() => {
    const syncSession = () => setSession(authService.getSession())
    window.addEventListener(AUTH_CHANGED_EVENT, syncSession)
    return () => window.removeEventListener(AUTH_CHANGED_EVENT, syncSession)
  }, [])

  usePageMeta(
    `Admin Panel | ${config.brand.name}`,
    `Manage gym website content, plans, programs, equipment, and branding for ${config.brand.name}.`,
  )

  if (!session) {
    return <Navigate to="/admin/login" replace state={{ from: pathname }} />
  }

  async function handleConfirmLogout() {
    await authService.logout()
    setConfirmLogout(false)
    navigate('/admin/login', { replace: true })
  }

  return (
    <ToastProvider>
      <div className="admin-root">
        <AdminSidebar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          onCloseMobile={() => setMobileOpen(false)}
          onLogout={() => {
            setMobileOpen(false)
            setConfirmLogout(true)
          }}
        />

        <div className={`admin-main ${collapsed ? 'admin-main--expanded' : ''}`}>
          <AdminHeader
            user={session.user}
            onOpenMobileMenu={() => setMobileOpen(true)}
          />
          <main className="admin-content">
            <Outlet />
          </main>
        </div>

        <ConfirmDialog
          open={confirmLogout}
          title="Sign out of Admin Panel?"
          description="You will be signed out of this demo admin session. Your saved website changes in browser storage will remain intact."
          confirmLabel="Logout"
          tone="primary"
          onConfirm={() => void handleConfirmLogout()}
          onCancel={() => setConfirmLogout(false)}
        />
      </div>
    </ToastProvider>
  )
}
