import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, Edit2, Eye, EyeOff, ExternalLink, Plus, Star, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { FacilityItemDto } from '@/types/gym'

export default function FacilityManagement() {
  const { showToast } = useToast()
  const { data: facilities, loading, reload } = useAsyncData(
    () => adminDataService.facilities.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<FacilityItemDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (facilities ?? []).filter((item) => {
      if (visibilityFilter === 'published' && item.visible === false) return false
      if (visibilityFilter === 'hidden' && item.visible !== false) return false
      if (q) {
        const hay = `${item.name} ${item.timings} ${item.shortDescription}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [facilities, query, visibilityFilter])

  async function handleMove(id: string, dir: 'up' | 'down') {
    try {
      await adminDataService.facilities.moveOrder(id, dir)
      await reload()
      showToast('Facility order updated.')
    } catch {
      showToast('Failed to reorder facilities.', 'error')
    }
  }

  async function handleToggleFeatured(item: FacilityItemDto) {
    try {
      const updated = await adminDataService.facilities.toggleFeatured(item.id)
      await reload()
      showToast(`${updated.name} ${updated.featured ? 'featured' : 'unfeatured'}.`)
    } catch {
      showToast('Failed to update facility.', 'error')
    }
  }

  async function handleToggleVisibility(item: FacilityItemDto) {
    try {
      const updated = await adminDataService.facilities.toggleVisibility(item.id)
      await reload()
      showToast(`${updated.name} ${updated.visible === false ? 'unpublished' : 'published'}.`)
    } catch {
      showToast('Failed to update status.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDataService.facilities.delete(deleteTarget.id)
      await reload()
      showToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete facility.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<FacilityItemDto>> = [
    {
      key: 'order',
      header: 'Order',
      sortable: true,
      sortValue: (row) => row.displayOrder ?? 999,
      render: (row) => (
        <div className="admin-order-cell">
          <span>#{row.displayOrder ?? 1}</span>
          <div className="admin-order-btns">
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleMove(row.id, 'up')}
              aria-label={`Move ${row.name} up`}
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleMove(row.id, 'down')}
              aria-label={`Move ${row.name} down`}
            >
              <ArrowDown size={13} />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'Facility',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="admin-table-media-cell">
          <img src={row.mainImage} alt={row.mainImageAlt} className="admin-thumb" />
          <div>
            <strong>{row.name}</strong>
            <small>/{row.slug}</small>
          </div>
        </div>
      ),
    },
    {
      key: 'timings',
      header: 'Timings',
      render: (row) => <span className="admin-cell-muted">{row.timings}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <div className="admin-status-stack">
          <VisibilityBadge visible={row.visible} />
          {row.featured && <StatusBadge label="Featured" tone="warning" />}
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
          >
            <Star size={15} fill={row.featured ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => void handleToggleVisibility(row)}
            title={row.visible === false ? 'Publish' : 'Unpublish'}
          >
            {row.visible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {row.visible !== false && (
            <Link
              to={`/facilities/${row.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-icon-btn"
              title="View public page"
            >
              <ExternalLink size={15} />
            </Link>
          )}
          <Link
            to={`/admin/facilities/edit/${row.id}`}
            className="admin-icon-btn"
            title="Edit facility"
          >
            <Edit2 size={15} />
          </Link>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete facility"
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
          <h1>Facilities Management</h1>
          <p>Manage training zones, club amenities, timings, and multi-photo galleries.</p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/facilities/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Add Facility
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search facility name or timings..."
        hasActiveFilters={query !== '' || visibilityFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'fac-vis',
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
        emptyTitle="No facilities found"
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Facility?"
        description={`Are you sure you want to remove "${deleteTarget?.name ?? ''}"?`}
        confirmLabel="Delete Facility"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
