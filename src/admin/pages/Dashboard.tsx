import { useState } from 'react'
import {
  Building2,
  CreditCard,
  Dumbbell,
  ExternalLink,
  Flame,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  MessageSquareQuote,
  Palette,
  Plus,
  RotateCcw,
  Settings,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { StatCard } from '@/admin/components/StatCard'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export default function Dashboard() {
  const { showToast } = useToast()
  const { data: summary, loading, reload } = useAsyncData(
    () => adminDataService.dashboard.getSummary(),
    [],
  )
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetting, setResetting] = useState(false)

  async function handleResetAll() {
    setResetting(true)
    try {
      await adminDataService.resetAll()
      await reload()
      showToast('All collections and settings reset to demo seed data.')
      setConfirmReset(false)
    } catch {
      showToast('Unable to reset local storage data.', 'error')
    } finally {
      setResetting(false)
    }
  }

  if (loading || !summary) {
    return (
      <div className="admin-page-stack">
        <div className="admin-stats-grid">
          <div className="admin-stat-card admin-skeleton-row" />
          <div className="admin-stat-card admin-skeleton-row" />
          <div className="admin-stat-card admin-skeleton-row" />
          <div className="admin-stat-card admin-skeleton-row" />
        </div>
      </div>
    )
  }

  const { totals, publishedTotals, categoryBreakdown, recentActivity, config, tenant } = summary
  const maxCategoryCount = Math.max(1, ...categoryBreakdown.map((c) => c.count))

  return (
    <div className="admin-page-stack">
      <div className="admin-page-head">
        <div>
          <h1>
            CMS <em>Overview.</em>
          </h1>
          <p>
            Live inventory synchronized from{' '}
            {tenant.mode === 'api' ? 'ASP.NET Core API & Supabase PostgreSQL' : 'local repository'} (
            {tenant.mode} mode · {tenant.tenantId}).
          </p>
        </div>
        <div className="admin-head-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={15} /> Reset Demo Data
          </button>
          <Link to="/admin/settings" className="admin-btn admin-btn--primary">
            <Settings size={15} /> Website Settings
          </Link>
        </div>
      </div>

      <section aria-label="Content statistics" className="admin-stats-grid">
        <StatCard
          label="Total Equipment"
          value={totals.equipment}
          meta={`${publishedTotals.equipment} published on website`}
          icon={<Dumbbell size={18} />}
          to="/admin/equipment"
        />
        <StatCard
          label="Membership Plans"
          value={totals.plans}
          meta={`${publishedTotals.plans} published tiers`}
          icon={<CreditCard size={18} />}
          to="/admin/plans"
        />
        <StatCard
          label="Training Programs"
          value={totals.programs}
          meta={`${publishedTotals.programs} active programs`}
          icon={<Flame size={18} />}
          to="/admin/programs"
        />
        <StatCard
          label="Gallery Images"
          value={totals.gallery}
          meta={`${publishedTotals.gallery} published photos`}
          icon={<ImageIcon size={18} />}
          to="/admin/gallery"
        />
        <StatCard
          label="Facilities"
          value={totals.facilities}
          meta={`${publishedTotals.facilities} active zones`}
          icon={<Building2 size={18} />}
          to="/admin/facilities"
        />
        <StatCard
          label="Trainers"
          value={totals.trainers}
          meta={`${publishedTotals.trainers} published profiles`}
          icon={<Users size={18} />}
          to="/admin/trainers"
        />
        <StatCard
          label="Testimonials (Sample)"
          value={totals.testimonials}
          meta={`${publishedTotals.testimonials} visible quotes`}
          icon={<MessageSquareQuote size={18} />}
          to="/admin/testimonials"
        />
        <StatCard
          label="FAQs"
          value={totals.faq}
          meta={`${publishedTotals.faq} visible answers`}
          icon={<HelpCircle size={18} />}
          to="/admin/faq"
        />
      </section>

      <div className="admin-dashboard-grid">
        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2>Quick Content Actions</h2>
              <p>Jump straight to adding or editing website modules.</p>
            </div>
          </div>

          <div className="admin-quick-actions">
            <Link to="/admin/equipment/create" className="admin-quick-btn">
              <Plus size={16} /> Add Equipment
            </Link>
            <Link to="/admin/plans/create" className="admin-quick-btn">
              <Plus size={16} /> Create Plan
            </Link>
            <Link to="/admin/programs/create" className="admin-quick-btn">
              <Plus size={16} /> Create Program
            </Link>
            <Link to="/admin/gallery/create" className="admin-quick-btn">
              <Plus size={16} /> Add Gallery Image
            </Link>
            <Link to="/admin/facilities/create" className="admin-quick-btn">
              <Plus size={16} /> Add Facility
            </Link>
            <Link to="/admin/trainers" className="admin-quick-btn">
              <Users size={16} /> Manage Trainers
            </Link>
            <Link to="/admin/contact" className="admin-quick-btn">
              <Inbox size={16} /> Demo Inquiries ({totals.inquiries})
            </Link>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-quick-btn admin-quick-btn--accent"
            >
              <ExternalLink size={16} /> Preview Public Site
            </Link>
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2>Brand & Theme Overview</h2>
              <p>Current live configuration applied across the public site.</p>
            </div>
            <Link to="/admin/settings" className="admin-btn admin-btn--secondary admin-btn--sm">
              Edit Branding
            </Link>
          </div>

          <dl className="admin-brand-dl">
            <div>
              <dt>Gym Name</dt>
              <dd>{config.brand.name}</dd>
            </div>
            <div>
              <dt>Tagline</dt>
              <dd>{config.brand.tagline}</dd>
            </div>
            <div>
              <dt>Active Theme</dt>
              <dd>
                <span className="admin-inline-icon">
                  <Palette size={14} />{' '}
                  {config.theme.customColors.enabled
                    ? 'Custom Brand Palette'
                    : config.theme.defaultTheme}
                </span>
              </dd>
            </div>
            <div>
              <dt>Primary Contact</dt>
              <dd>
                {config.contact.email} · {config.contact.phone}
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{config.contact.address}</dd>
            </div>
          </dl>
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2>Equipment Distribution by Category</h2>
              <p>Calculated dynamically from current inventory items.</p>
            </div>
            <Link to="/admin/equipment" className="admin-btn admin-btn--ghost admin-btn--sm">
              Manage
            </Link>
          </div>

          <div className="admin-bars">
            {categoryBreakdown.map((item) => (
              <div key={item.label} className="admin-bar-row">
                <div className="admin-bar-meta">
                  <span>{item.label}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="admin-bar-track">
                  <div
                    className="admin-bar-fill"
                    style={{ width: `${Math.round((item.count / maxCategoryCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2>Recently Modified Content</h2>
              <p>Tracked edits persisted in local CMS audit history.</p>
            </div>
          </div>

          {recentActivity.length === 0 ? (
            <div className="admin-empty-inline">
              <p>
                No edits recorded yet in this browser. Create, edit, or toggle any item to see live
                change history here.
              </p>
            </div>
          ) : (
            <ul className="admin-activity-list">
              {recentActivity.slice(0, 7).map((entry) => (
                <li key={entry.id}>
                  <div>
                    <StatusBadge label={entry.module} tone="info" />
                    <span className="admin-activity-label">{entry.label}</span>
                  </div>
                  <time>{formatTimestamp(entry.timestamp)}</time>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all CMS data to demo defaults?"
        description="This clears local edits across equipment, plans, programs, gallery, facilities, trainers, testimonials, FAQs, and settings, restoring the original src/data defaults."
        confirmLabel="Reset Everything"
        loading={resetting}
        onConfirm={() => void handleResetAll()}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  )
}
