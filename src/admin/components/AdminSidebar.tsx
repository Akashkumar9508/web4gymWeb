import {
  Building2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Dumbbell,
  ExternalLink,
  Flame,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
  UserCircle,
  Users,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useSiteConfig } from '@/lib/site-config-context'

interface AdminSidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onToggleCollapse: () => void
  onCloseMobile: () => void
  onLogout: () => void
}

const CONTENT_LINKS = [
  { to: '/admin/equipment', label: 'Equipment', icon: Dumbbell },
  { to: '/admin/plans', label: 'Membership Plans', icon: CreditCard },
  { to: '/admin/programs', label: 'Programs', icon: Flame },
  { to: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { to: '/admin/facilities', label: 'Facilities', icon: Building2 },
  { to: '/admin/trainers', label: 'Trainers', icon: Users },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/faq', label: 'FAQs', icon: HelpCircle },
] as const

export function AdminSidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onLogout,
}: AdminSidebarProps) {
  const { pathname } = useLocation()
  const { config } = useSiteConfig()

  const isRouteActive = (path: string, exact = false) =>
    exact ? pathname === path : pathname === path || pathname.startsWith(`${path}/`)

  return (
    <>
      {mobileOpen && (
        <div
          className="admin-sidebar-backdrop"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`admin-sidebar ${collapsed ? 'admin-sidebar--collapsed' : ''} ${
          mobileOpen ? 'admin-sidebar--mobile-open' : ''
        }`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar-brand">
          <Link to="/admin" className="admin-brand-link" onClick={onCloseMobile}>
            <span className="admin-brand-mark">{config.brand.monogram}</span>
            {!collapsed && (
              <span className="admin-brand-text">
                <strong>
                  {config.brand.namePrefix} <b>{config.brand.nameHighlight}</b>
                </strong>
                <small>CMS Admin · Demo</small>
              </span>
            )}
          </Link>

          <button
            type="button"
            className="admin-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          <button
            type="button"
            className="admin-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation drawer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav-groups" data-lenis-prevent>
          <div className="admin-nav-group">
            {!collapsed && <span className="admin-nav-group-title">OVERVIEW</span>}
            <Link
              to="/admin"
              onClick={onCloseMobile}
              className={`admin-nav-link ${isRouteActive('/admin', true) ? 'is-active' : ''}`}
              title="Dashboard"
            >
              <LayoutDashboard size={18} />
              {!collapsed && <span>Dashboard</span>}
            </Link>
          </div>

          <div className="admin-nav-group">
            {!collapsed && <span className="admin-nav-group-title">CONTENT MANAGEMENT</span>}
            {CONTENT_LINKS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onCloseMobile}
                  className={`admin-nav-link ${isRouteActive(item.to) ? 'is-active' : ''}`}
                  title={item.label}
                >
                  <Icon size={18} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              )
            })}
          </div>

          <div className="admin-nav-group">
            {!collapsed && <span className="admin-nav-group-title">WEBSITE</span>}
            <Link
              to="/admin/settings"
              onClick={onCloseMobile}
              className={`admin-nav-link ${
                isRouteActive('/admin/settings') || isRouteActive('/admin/contact')
                  ? 'is-active'
                  : ''
              }`}
              title="Branding & Settings"
            >
              <Settings size={18} />
              {!collapsed && <span>Branding & Settings</span>}
            </Link>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCloseMobile}
              className="admin-nav-link"
              title="View Website"
            >
              <ExternalLink size={18} />
              {!collapsed && <span>View Website</span>}
            </Link>
          </div>

          <div className="admin-nav-group">
            {!collapsed && <span className="admin-nav-group-title">ACCOUNT</span>}
            <Link
              to="/admin/profile"
              onClick={onCloseMobile}
              className={`admin-nav-link ${isRouteActive('/admin/profile') ? 'is-active' : ''}`}
              title="Profile"
            >
              <UserCircle size={18} />
              {!collapsed && <span>Profile</span>}
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="admin-nav-link admin-nav-btn"
              title="Logout"
            >
              <LogOut size={18} />
              {!collapsed && <span>Logout</span>}
            </button>
          </div>
        </nav>
      </aside>
    </>
  )
}
