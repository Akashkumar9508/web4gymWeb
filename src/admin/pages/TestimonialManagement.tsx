import { useMemo, useState, type FormEvent } from 'react'
import { Edit2, Eye, EyeOff, Plus, Save, Star, Trash2, X } from 'lucide-react'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { FormField } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { TestimonialItemDto } from '@/types/gym'

export default function TestimonialManagement() {
  const { showToast } = useToast()
  const { data: testimonials, loading, reload } = useAsyncData(
    () => adminDataService.testimonials.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [visibilityFilter, setVisibilityFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<TestimonialItemDto | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<TestimonialItemDto | null>(null)

  const [author, setAuthor] = useState('')
  const [role, setRole] = useState('')
  const [quote, setQuote] = useState('')
  const [rating, setRating] = useState(5)
  const [avatar, setAvatar] = useState('')
  const [featured, setFeatured] = useState(false)
  const [visible, setVisible] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  function openCreate() {
    setEditing(null)
    setAuthor('Demo Customer Name')
    setRole('Member (Sample Testimonial)')
    setQuote('')
    setRating(5)
    setAvatar('')
    setFeatured(false)
    setVisible(true)
    setFormError('')
    setModalOpen(true)
  }

  function openEdit(item: TestimonialItemDto) {
    setEditing(item)
    setAuthor(item.author)
    setRole(item.role)
    setQuote(item.quote)
    setRating(item.rating ?? 5)
    setAvatar(item.avatar ?? '')
    setFeatured(Boolean(item.featured))
    setVisible(item.visible !== false)
    setFormError('')
    setModalOpen(true)
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    if (!author.trim() || !quote.trim()) {
      setFormError('Customer name and review quote are required.')
      return
    }
    setSaving(true)
    try {
      const payload: Omit<TestimonialItemDto, 'id' | 'updatedAt'> = {
        author: author.trim(),
        role: role.trim() || 'Member (Sample Testimonial)',
        quote: quote.trim(),
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        avatar: avatar.trim() || undefined,
        featured,
        visible,
      }
      if (editing) {
        await adminDataService.testimonials.update(editing.id, payload)
        showToast('Testimonial updated.')
      } else {
        await adminDataService.testimonials.create(payload)
        showToast('Testimonial added.')
      }
      setModalOpen(false)
      await reload()
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save testimonial.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleFeatured(item: TestimonialItemDto) {
    try {
      await adminDataService.testimonials.toggleFeatured(item.id)
      await reload()
      showToast('Updated testimonial featured state.')
    } catch {
      showToast('Unable to update.', 'error')
    }
  }

  async function handleToggleVisibility(item: TestimonialItemDto) {
    try {
      await adminDataService.testimonials.toggleVisibility(item.id)
      await reload()
      showToast('Updated testimonial visibility.')
    } catch {
      showToast('Unable to update.', 'error')
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    try {
      await adminDataService.testimonials.delete(deleteTarget.id)
      await reload()
      showToast('Deleted testimonial.')
      setDeleteTarget(null)
    } catch {
      showToast('Unable to delete testimonial.', 'error')
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (testimonials ?? []).filter((item) => {
      if (visibilityFilter === 'published' && item.visible === false) return false
      if (visibilityFilter === 'hidden' && item.visible !== false) return false
      if (q) {
        const hay = `${item.author} ${item.role} ${item.quote}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [testimonials, query, visibilityFilter])

  const columns: Array<TableColumn<TestimonialItemDto>> = [
    {
      key: 'author',
      header: 'Customer (Sample)',
      sortable: true,
      sortValue: (row) => row.author,
      render: (row) => (
        <div className="admin-table-media-cell">
          {row.avatar ? (
            <img src={row.avatar} alt={row.author} className="admin-thumb admin-thumb--round" />
          ) : (
            <span className="admin-avatar-fallback">{row.author.slice(0, 2).toUpperCase()}</span>
          )}
          <div>
            <strong>{row.author}</strong>
            <small>{row.role}</small>
          </div>
        </div>
      ),
    },
    {
      key: 'quote',
      header: 'Review Content',
      render: (row) => <span className="admin-quote-preview">{row.quote}</span>,
    },
    {
      key: 'rating',
      header: 'Rating',
      render: (row) => <span>{row.rating ?? 5} / 5 ★</span>,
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
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => openEdit(row)}
            title="Edit testimonial"
          >
            <Edit2 size={15} />
          </button>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete testimonial"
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
          <h1>Testimonials Management</h1>
          <p>
            Sample customer testimonials for template preview — replace only with verified member
            reviews prior to production launch.
          </p>
        </div>
        <div className="admin-head-actions">
          <button type="button" className="admin-btn admin-btn--primary" onClick={openCreate}>
            <Plus size={15} /> Add Testimonial
          </button>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search reviewer name or quote..."
        hasActiveFilters={query !== '' || visibilityFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setVisibilityFilter('all')
        }}
        filters={[
          {
            id: 'test-vis',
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
        emptyTitle="No testimonials found"
      />

      {modalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>{editing ? 'Edit Testimonial' : 'Add Testimonial (Sample)'}</h2>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="admin-modal-body" noValidate>
              <div className="admin-fields-stack">
                <FormField label="Customer Name" htmlFor="test-author" required>
                  <input
                    id="test-author"
                    type="text"
                    className="admin-input"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </FormField>

                <div className="admin-two-col">
                  <FormField label="Role / Label" htmlFor="test-role">
                    <input
                      id="test-role"
                      type="text"
                      className="admin-input"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </FormField>

                  <FormField label="Rating (1–5)" htmlFor="test-rating">
                    <select
                      id="test-rating"
                      className="admin-input"
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} Stars
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <FormField label="Review Quote" htmlFor="test-quote" required>
                  <textarea
                    id="test-quote"
                    className="admin-input"
                    rows={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                  />
                </FormField>

                <ImageUploader
                  id="test-avatar"
                  label="Profile Image (Optional)"
                  value={avatar}
                  onChange={setAvatar}
                />

                <div className="admin-two-col">
                  <label className="admin-switch-row">
                    <input
                      type="checkbox"
                      checked={visible}
                      onChange={(e) => setVisible(e.target.checked)}
                    />
                    <span>
                      <strong>Published on Home</strong>
                    </span>
                  </label>
                  <label className="admin-switch-row">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                    />
                    <span>
                      <strong>Featured Quote</strong>
                    </span>
                  </label>
                </div>

                {formError && (
                  <p className="admin-field-error" role="alert">
                    {formError}
                  </p>
                )}
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
                  <Save size={15} /> {saving ? 'Saving...' : 'Save Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial?"
        description={`Remove testimonial from "${deleteTarget?.author ?? ''}"?`}
        confirmLabel="Delete"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
