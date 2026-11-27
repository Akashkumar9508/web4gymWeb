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
import { EQUIPMENT_CATEGORIES } from '@/services/equipmentService'
import type { EquipmentItemDto } from '@/types/gym'

export default function EquipmentManagement() {
  const { showToast } = useToast()
  const { data: items, loading, reload } = useAsyncData(
    () => adminDataService.equipment.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<EquipmentItemDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const list = items ?? []
    const q = query.trim().toLowerCase()
    return list.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false
      if (visibilityFilter === 'published' && item.visible === false) return false
      if (visibilityFilter === 'hidden' && item.visible !== false) return false
      if (q) {
        const hay = `${item.name} ${item.category} ${item.zone} ${item.primaryMuscleGroups.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [items, query, categoryFilter, visibilityFilter])

  async function handleToggleVisibility(item: EquipmentItemDto) {
    try {
      const updated = await adminDataService.equipment.toggleVisibility(item.id)
      await reload()
      showToast(
        `${updated.name} is now ${updated.visible === false ? 'hidden from public site' : 'published'}.`,
      )
    } catch {
      showToast('Failed to update equipment status.', 'error')
    }
  }

  async function handleToggleFeatured(item: EquipmentItemDto) {
    try {
      const updated = await adminDataService.equipment.toggleFeatured(item.id)
      await reload()
      showToast(
        `${updated.name} ${updated.featured ? 'marked as featured' : 'removed from featured'}.`,
      )
    } catch {
      showToast('Failed to toggle featured state.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDataService.equipment.delete(deleteTarget.id)
      await reload()
      showToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete item.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<EquipmentItemDto>> = [
    {
      key: 'name',
      header: 'Equipment',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="admin-table-media-cell">
          <img src={row.image} alt={row.imageAlt} className="admin-thumb" />
          <div>
            <strong>{row.name}</strong>
            <small>/{row.slug}</small>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      sortValue: (row) => row.category,
      render: (row) => <StatusBadge label={row.category} tone="info" />,
    },
    {
      key: 'muscles',
      header: 'Primary Muscles',
      render: (row) => (
        <span className="admin-cell-muted">{row.primaryMuscleGroups.join(', ') || '—'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (row) => (row.visible === false ? 1 : 0),
      render: (row) => (
        <div className="admin-status-stack">
          <VisibilityBadge visible={row.visible} />
          {row.featured && <StatusBadge label="Featured" tone="warning" />}
        </div>
      ),
    },
    {
      key: 'updatedAt',
      header: 'Last Modified',
      sortable: true,
      sortValue: (row) => row.updatedAt ?? '',
      render: (row) => (
        <span className="admin-cell-muted">
          {row.updatedAt ? new Date(row.updatedAt).toLocaleDateString() : 'Seed data'}
        </span>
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
            title={row.featured ? 'Unfeature' : 'Mark featured'}
            aria-label={`Toggle featured for ${row.name}`}
          >
            <Star size={15} fill={row.featured ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => void handleToggleVisibility(row)}
            title={row.visible === false ? 'Publish' : 'Hide from public'}
            aria-label={`Toggle visibility for ${row.name}`}
          >
            {row.visible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {row.visible !== false && (
            <Link
              to={`/equipment/${row.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-icon-btn"
              title="View public page"
              aria-label={`View ${row.name} details`}
            >
              <ExternalLink size={15} />
            </Link>
          )}
          <Link
            to={`/admin/equipment/edit/${row.id}`}
            className="admin-icon-btn"
            title="Edit"
            aria-label={`Edit ${row.name}`}
          >
            <Edit2 size={15} />
          </Link>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ]

  const hasFilters = query !== '' || categoryFilter !== 'All' || visibilityFilter !== 'all'

  return (
    <div className="admin-page-stack">
      <div className="admin-page-head">
        <div>
          <h1>Equipment Management</h1>
          <p>
            Create, edit, publish/hide, or remove machines displayed across the public{' '}
            <code>/equipment</code> catalog.
          </p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/equipment/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Add Equipment
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search equipment name, zone, or muscle..."
        hasActiveFilters={hasFilters}
        onReset={() => {
          setQuery('')
          setCategoryFilter('All')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'eq-cat-filter',
            label: 'Filter by category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: EQUIPMENT_CATEGORIES.map((c) => ({
              label: c === 'All' ? 'All Categories' : c,
              value: c,
            })),
          },
          {
            id: 'eq-vis-filter',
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
        emptyTitle="No matching equipment"
        emptyDescription="Clear active filters or add a new machine to the inventory."
        emptyAction={
          <Link to="/admin/equipment/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Add Equipment
          </Link>
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Equipment?"
        description={`Are you sure you want to remove "${deleteTarget?.name ?? ''}"? It will also be removed from the public Equipment listing.`}
        confirmLabel="Delete Equipment"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
