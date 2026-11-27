import { useMemo, useState } from 'react'
import { Edit2, Eye, EyeOff, Plus, Trash2 } from 'lucide-react'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { TrainerForm } from '@/admin/forms/TrainerForm'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { TrainerProfileDto } from '@/types/gym'

export default function TrainerManagement() {
  const { showToast } = useToast()
  const { data: trainers, loading, reload } = useAsyncData(
    () => adminDataService.trainers.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<TrainerProfileDto | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<TrainerProfileDto | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (trainers ?? []).filter((tr) => {
      if (visibilityFilter === 'published' && tr.visible === false) return false
      if (visibilityFilter === 'hidden' && tr.visible !== false) return false
      if (q) {
        const hay = `${tr.name} ${tr.role} ${tr.specialty} ${tr.certifications.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [trainers, query, visibilityFilter])

  async function handleSaveTrainer(payload: Omit<TrainerProfileDto, 'id' | 'updatedAt'>) {
    setSaving(true)
    try {
      if (editing) {
        await adminDataService.trainers.update(editing.id, payload)
        showToast('Trainer profile updated.')
      } else {
        await adminDataService.trainers.create(payload)
        showToast('New trainer profile added.')
      }
      setFormOpen(false)
      setEditing(null)
      await reload()
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save trainer.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleVisibility(tr: TrainerProfileDto) {
    try {
      const updated = await adminDataService.trainers.toggleVisibility(tr.id)
      await reload()
      showToast(`${updated.name} ${updated.visible === false ? 'unpublished' : 'published'}.`)
    } catch {
      showToast('Failed to update trainer visibility.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const { detachedProgramCount } = await adminDataService.trainers.delete(deleteTarget.id)
      await reload()
      showToast(
        detachedProgramCount > 0
          ? `Deleted trainer and unlinked from ${detachedProgramCount} program(s).`
          : `Deleted "${deleteTarget.name}".`,
      )
      setDeleteTarget(null)
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to delete trainer.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const columns: Array<TableColumn<TrainerProfileDto>> = [
    {
      key: 'name',
      header: 'Trainer',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="admin-table-media-cell">
          <img src={row.image} alt={row.alt} className="admin-thumb admin-thumb--round" />
          <div>
            <strong>{row.name}</strong>
            <small>{row.role}</small>
          </div>
        </div>
      ),
    },
    {
      key: 'specialty',
      header: 'Specialization',
      render: (row) => (
        <div>
          <span>{row.specialty}</span>
          {row.experience && <div className="admin-cell-sub">{row.experience}</div>}
        </div>
      ),
    },
    {
      key: 'certs',
      header: 'Certifications',
      render: (row) => (
        <span className="admin-cell-muted">{row.certifications.length} listed</span>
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
            onClick={() => void handleToggleVisibility(row)}
            title={row.visible === false ? 'Publish' : 'Unpublish'}
          >
            {row.visible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => {
              setEditing(row)
              setFormOpen(true)
            }}
            title="Edit trainer"
          >
            <Edit2 size={15} />
          </button>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete trainer"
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
          <h1>Trainer Management</h1>
          <p>
            Manage coaches displayed on About Us and assigned inside Programs. Deleting a trainer
            automatically detaches them from linked programs.
          </p>
        </div>
        <div className="admin-head-actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus size={15} /> Add Trainer
          </button>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search coach name, role, or certification..."
        hasActiveFilters={query !== '' || visibilityFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'tr-vis',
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
        emptyTitle="No trainers match filters"
      />

      {formOpen && (
        <TrainerForm
          initial={editing}
          saving={saving}
          onSave={handleSaveTrainer}
          onCancel={() => {
            setFormOpen(false)
            setEditing(null)
          }}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Trainer Profile?"
        description={`Remove "${deleteTarget?.name ?? ''}"? Any Program referencing this trainer will be updated automatically.`}
        confirmLabel="Delete Trainer"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
