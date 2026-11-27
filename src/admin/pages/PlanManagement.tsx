import { useMemo, useState } from 'react'
import { Edit2, Eye, EyeOff, ExternalLink, Plus, Star, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { MembershipPlanDto } from '@/types/gym'

export default function PlanManagement() {
  const { showToast } = useToast()
  const { data: plans, loading, reload } = useAsyncData(
    () => adminDataService.plans.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [durationFilter, setDurationFilter] = useState('all')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<MembershipPlanDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const durationOptions = useMemo(() => {
    const unique = Array.from(new Set((plans ?? []).map((p) => p.duration)))
    return [
      { label: 'All Durations', value: 'all' },
      ...unique.map((d) => ({ label: d, value: d })),
    ]
  }, [plans])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (plans ?? []).filter((plan) => {
      if (durationFilter !== 'all' && plan.duration !== durationFilter) return false
      if (visibilityFilter === 'published' && plan.visible === false) return false
      if (visibilityFilter === 'hidden' && plan.visible !== false) return false
      if (q) {
        const hay = `${plan.name} ${plan.tier} ${plan.price} ${plan.idealFor}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [plans, query, durationFilter, visibilityFilter])

  async function handleToggleFeatured(plan: MembershipPlanDto) {
    try {
      const nextHighlighted = !(plan.highlighted || plan.featured)
      await adminDataService.plans.update(plan.id, {
        highlighted: nextHighlighted,
        featured: nextHighlighted,
      })
      await reload()
      showToast(
        `${plan.name} ${nextHighlighted ? 'marked as featured tier' : 'removed from featured'}.`,
      )
    } catch {
      showToast('Failed to update plan highlight.', 'error')
    }
  }

  async function handleToggleVisibility(plan: MembershipPlanDto) {
    try {
      const updated = await adminDataService.plans.toggleVisibility(plan.id)
      await reload()
      showToast(
        `${updated.name} ${updated.visible === false ? 'hidden from public site' : 'published'}.`,
      )
    } catch {
      showToast('Failed to toggle visibility.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDataService.plans.delete(deleteTarget.id)
      await reload()
      showToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete plan.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<MembershipPlanDto>> = [
    {
      key: 'name',
      header: 'Plan',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div>
          <strong>{row.name}</strong>
          <div className="admin-cell-sub">
            /{row.slug} · {row.badge}
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Pricing',
      render: (row) => (
        <div>
          <strong>{row.discountPrice || row.price}</strong>
          {row.discountPrice && <div className="admin-cell-sub">Base: {row.price}</div>}
          <div className="admin-cell-sub">{row.duration}</div>
        </div>
      ),
    },
    {
      key: 'inclusions',
      header: 'Facilities & Features',
      render: (row) => (
        <span className="admin-cell-muted">
          {row.features.length} features · {row.facilitiesIncluded.length} facilities
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <div className="admin-status-stack">
          <VisibilityBadge visible={row.visible} />
          {(row.highlighted || row.featured) && <StatusBadge label="Featured" tone="warning" />}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="admin-row-actions">
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => void handleToggleFeatured(row)}
            title="Toggle featured"
            aria-label={`Toggle featured for ${row.name}`}
          >
            <Star size={15} fill={row.highlighted || row.featured ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => void handleToggleVisibility(row)}
            title={row.visible === false ? 'Publish' : 'Hide'}
            aria-label={`Toggle visibility for ${row.name}`}
          >
            {row.visible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {row.visible !== false && (
            <Link
              to={`/plans/${row.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-icon-btn"
              title="View public plan"
            >
              <ExternalLink size={15} />
            </Link>
          )}
          <Link
            to={`/admin/plans/edit/${row.id}`}
            className="admin-icon-btn"
            title="Edit plan"
            aria-label={`Edit ${row.name}`}
          >
            <Edit2 size={15} />
          </Link>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete plan"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="admin-page-stack">
      <div className="admin-page-head">
        <div>
          <h1>Membership Plans Management</h1>
          <p>Create, update, highlight, or archive tiers synced live with `/plans` and `/contact`.</p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/plans/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Create Plan
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search plans by name, tier, or pricing..."
        hasActiveFilters={query !== '' || durationFilter !== 'all' || visibilityFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setDurationFilter('all')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'plan-dur',
            label: 'Filter by duration',
            value: durationFilter,
            onChange: setDurationFilter,
            options: durationOptions,
          },
          {
            id: 'plan-vis',
            label: 'Filter by visibility',
            value: visibilityFilter,
            onChange: setVisibilityFilter,
            options: [
              { label: 'All Statuses', value: 'all' },
              { label: 'Published', value: 'published' },
              { label: 'Hidden', value: 'hidden' },
            ],
          },
        ]}
      />

      <DataTable
        rows={filtered}
        columns={columns}
        loading={loading}
        emptyTitle="No membership plans match filters"
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Membership Plan?"
        description={`Removing "${deleteTarget?.name ?? ''}" removes it from both Home and Plans pages.`}
        confirmLabel="Delete Plan"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
