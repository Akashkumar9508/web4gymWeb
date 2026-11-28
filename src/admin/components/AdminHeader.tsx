import { Fragment } from 'react'
import { ExternalLink, Menu, ShieldAlert } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { AdminThemeSelector } from '@/admin/components/AdminThemeSelector'
import type { AdminUser } from '@/admin/services/authService'

const SEGMENT_LABELS: Record<string, string> = {
  admin: 'Dashboard',
  equipment: 'Equipment',
  plans: 'Membership Plans',
  programs: 'Programs',
  gallery: 'Gallery',
  facilities: 'Facilities',
  trainers: 'Trainers',
  testimonials: 'Testimonials',
  faq: 'FAQs',
  settings: 'Branding & Settings',
  contact: 'Contact & Inquiries',
  profile: 'Profile',
  create: 'Create New',
  edit: 'Edit',
}

export function AdminHeader({
  user,
  onOpenMobileMenu,
}: {
  user: AdminUser
  onOpenMobileMenu: () => void
}) {
  const { pathname } = useLocation()
  const rawSegments = pathname.split('/').filter(Boolean)

  const crumbs = rawSegments.reduce<Array<{ label: string; to: string }>>(
    (acc, seg, idx) => {
      if (idx > 0 && rawSegments[idx - 1] === 'edit') {
        return acc
      }
      const path = `/${rawSegments.slice(0, idx + 1).join('/')}`
      const label = SEGMENT_LABELS[seg] ?? seg
      acc.push({ label, to: path })
      return acc
    },
    [],
  )

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <button
          type="button"
          className="admin-mobile-trigger"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <nav className="admin-breadcrumbs" aria-label="Admin breadcrumb">
          <ol>
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1
              return (
                <Fragment key={crumb.to}>
                  <li>
                    {isLast || crumb.label === 'Edit' ? (
                      <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                    ) : (
                      <Link to={crumb.to}>{crumb.label}</Link>
                    )}
                  </li>
                  {!isLast && (
                    <li className="admin-breadcrumb-sep" aria-hidden="true">
                      /
                    </li>
                  )}
                </Fragment>
              )
            })}
          </ol>
        </nav>
      </div>

      <div className="admin-topbar-right">
        <span className="admin-demo-pill" title="Connected to ASP.NET Core API & Supabase">
          <ShieldAlert size={13} /> Database JWT
        </span>
        <AdminThemeSelector />
        <Link to="/" target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--secondary admin-btn--sm">
          View Site <ExternalLink size={13} />
        </Link>
        <Link to="/admin/profile" className="admin-user-chip" title={user.email}>
          <span className="admin-user-avatar">{user.name.slice(0, 2).toUpperCase()}</span>
          <span className="admin-user-name">{user.name}</span>
        </Link>
      </div>
    </header>
  )
}
