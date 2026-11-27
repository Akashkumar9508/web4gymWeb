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
import type { ProgramItemDto } from '@/types/gym'

export default function ProgramManagement() {
  const { showToast } = useToast()
  const { data: programs, loading, reload } = useAsyncData(
    () => adminDataService.programs.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<ProgramItemDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set((programs ?? []).map((p) => p.category)))
    return [
      { label: 'All Categories', value: 'all' },
      ...unique.map((cat) => ({ label: cat, value: cat })),
    ]
  }, [programs])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (programs ?? []).filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (difficultyFilter !== 'all' && item.difficultyLevel !== difficultyFilter) return false
      if (q) {
        const hay = `${item.name} ${item.category} ${item.difficultyLevel} ${item.shortDescription}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [programs, query, categoryFilter, difficultyFilter])

  async function handleToggleFeatured(item: ProgramItemDto) {
    try {
      const updated = await adminDataService.programs.toggleFeatured(item.id)
      await reload()
      showToast(
        `${updated.name} ${updated.featured ? 'marked as featured' : 'unfeatured'}.`,
      )
    } catch {
      showToast('Failed to update program.', 'error')
    }
  }

  async function handleToggleVisibility(item: ProgramItemDto) {
    try {
      const updated = await adminDataService.programs.toggleVisibility(item.id)
      await reload()
      showToast(
        `${updated.name} ${updated.visible === false ? 'unpublished' : 'published'}.`,
      )
    } catch {
      showToast('Failed to change visibility.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDataService.programs.delete(deleteTarget.id)
      await reload()
      showToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete program.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<ProgramItemDto>> = [
    {
      key: 'name',
      header: 'Program',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="admin-table-media-cell">
          <img src={row.image} alt={row.imageAlt} className="admin-thumb" />
          <div>
            <strong>{row.name}</strong>
            <small>
              /{row.slug} · {row.category}
            </small>
          </div>
        </div>
      ),
    },
    {
      key: 'difficulty',
      header: 'Difficulty',
      sortable: true,
      sortValue: (row) => row.difficultyLevel,
      render: (row) => <StatusBadge label={row.difficultyLevel} tone="info" />,
    },
    {
      key: 'duration',
      header: 'Duration / Coaches',
      render: (row) => (
        <div>
          <span>{row.duration}</span>
          <div className="admin-cell-sub">{row.relatedTrainerIds.length} assigned trainers</div>
        </div>
      ),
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
              to={`/programs/${row.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-icon-btn"
              title="View public page"
            >
              <ExternalLink size={15} />
            </Link>
          )}
          <Link
            to={`/admin/programs/edit/${row.id}`}
            className="admin-icon-btn"
            title="Edit program"
          >
            <Edit2 size={15} />
          </Link>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete program"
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
          <h1>Programs Management</h1>
          <p>Manage training programs, curriculum details, coaches, and difficulty filters.</p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/programs/create" className="admin-btn admin-btn--primary">
            <Plus size={15} /> Create Program
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search programs..."
        hasActiveFilters={query !== '' || categoryFilter !== 'all' || difficultyFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setCategoryFilter('all')
          setDifficultyFilter('all')
        }}
        filters={[
          {
            id: 'prog-cat',
            label: 'Filter by category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: categoryOptions,
          },
          {
            id: 'prog-diff',
            label: 'Filter by difficulty',
            value: difficultyFilter,
            onChange: setDifficultyFilter,
            options: [
              { label: 'All Levels', value: 'all' },
              { label: 'Beginner', value: 'Beginner' },
              { label: 'Intermediate', value: 'Intermediate' },
              { label: 'Advanced', value: 'Advanced' },
              { label: 'All Levels (Track)', value: 'All Levels' },
            ],
          },
        ]}
      />

      <DataTable
        rows={filtered}
        columns={columns}
        loading={loading}
        emptyTitle="No training programs found"
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Training Program?"
        description={`Are you sure you want to delete "${deleteTarget?.name ?? ''}"?`}
        confirmLabel="Delete Program"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
