import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, Edit2, Eye, EyeOff, Plus, Star, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import { GALLERY_CATEGORIES } from '@/services/galleryService'
import type { GalleryItemDto } from '@/types/gym'

export default function GalleryManagement() {
  const { showToast } = useToast()
  const { data: items, loading, reload } = useAsyncData(
    () => adminDataService.gallery.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<GalleryItemDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (items ?? []).filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false
      if (visibilityFilter === 'published' && item.visible === false) return false
      if (visibilityFilter === 'hidden' && item.visible !== false) return false
      if (q) {
        const hay = `${item.label} ${item.category} ${item.description}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [items, query, categoryFilter, visibilityFilter])

  async function handleMove(id: string, dir: 'up' | 'down') {
    try {
      await adminDataService.gallery.moveOrder(id, dir)
      await reload()
      showToast('Gallery display order updated.')
    } catch {
      showToast('Unable to reorder gallery photo.', 'error')
    }
  }

  async function handleToggleFeatured(item: GalleryItemDto) {
    try {
      const updated = await adminDataService.gallery.toggleFeatured(item.id)
      await reload()
      showToast(`${updated.label} ${updated.featured ? 'featured' : 'unfeatured'}.`)
    } catch {
      showToast('Failed to update gallery item.', 'error')
    }
  }

  async function handleToggleVisibility(item: GalleryItemDto) {
    try {
      const updated = await adminDataService.gallery.toggleVisibility(item.id)
      await reload()
      showToast(`${updated.label} ${updated.visible === false ? 'hidden' : 'published'}.`)
    } catch {
      showToast('Failed to change visibility.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDataService.gallery.delete(deleteTarget.id)
      await reload()
      showToast(`Deleted "${deleteTarget.label}".`)
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete photo.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<GalleryItemDto>> = [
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
              aria-label={`Move ${row.label} earlier`}
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleMove(row.id, 'down')}
              aria-label={`Move ${row.label} later`}
            >
              <ArrowDown size={13} />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: 'photo',
      header: 'Photo',
      sortable: true,
      sortValue: (row) => row.label,
      render: (row) => (
        <div className="admin-table-media-cell">
          <img src={row.src} alt={row.alt} className="admin-thumb" />
          <div>
            <strong>{row.label}</strong>
            <small>{row.description}</small>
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
            title={row.visible === false ? 'Publish' : 'Hide'}
          >
            {row.visible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          <Link
            to={`/admin/gallery/edit/${row.id}`}
            className="admin-icon-btn"
            title="Edit gallery photo"
          >
            <Edit2 size={15} />
          </Link>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete gallery photo"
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
          <h1>Gallery Management</h1>
          <p>Curate, reorder, categorize, and preview photos shown on Home and `/gallery`.</p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/gallery/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Add Gallery Image
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search photo title or caption..."
        hasActiveFilters={query !== '' || categoryFilter !== 'All' || visibilityFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setCategoryFilter('All')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'gal-cat-filter',
            label: 'Filter by category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: GALLERY_CATEGORIES.map((cat) => ({
              label: cat === 'All' ? 'All Categories' : cat,
              value: cat,
            })),
          },
          {
            id: 'gal-vis-filter',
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
        emptyTitle="No gallery images match filters"
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Gallery Photo?"
        description={`Remove "${deleteTarget?.label ?? ''}" from the website gallery?`}
        confirmLabel="Delete Photo"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
