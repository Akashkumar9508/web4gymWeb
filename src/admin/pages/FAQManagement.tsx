import { useMemo, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowUp, Edit2, Eye, EyeOff, Plus, Save, Trash2, X } from 'lucide-react'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { FormField } from '@/admin/components/FormField'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge, VisibilityBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { FaqItemDto } from '@/types/gym'

export default function FAQManagement() {
  const { showToast } = useToast()
  const { data: faqs, loading, reload } = useAsyncData(
    () => adminDataService.faq.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<FaqItemDto | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<FaqItemDto | null>(null)

  const [category, setCategory] = useState('Memberships & Trials')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [visible, setVisible] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set((faqs ?? []).map((f) => f.category)))
    return [
      { label: 'All Categories', value: 'all' },
      ...unique.map((c) => ({ label: c, value: c })),
    ]
  }, [faqs])

  function openCreate() {
    setEditing(null)
    setCategory('Memberships & Trials')
    setQuestion('')
    setAnswer('')
    setVisible(true)
    setFormError('')
    setModalOpen(true)
  }

  function openEdit(item: FaqItemDto) {
    setEditing(item)
    setCategory(item.category)
    setQuestion(item.question)
    setAnswer(item.answer)
    setVisible(item.visible !== false)
    setFormError('')
    setModalOpen(true)
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    if (!question.trim() || !answer.trim()) {
      setFormError('Both question and answer are required.')
      return
    }
    setSaving(true)
    try {
      const payload: Omit<FaqItemDto, 'id' | 'updatedAt'> = {
        category: category.trim() || 'General',
        question: question.trim(),
        answer: answer.trim(),
        visible,
      }
      if (editing) {
        await adminDataService.faq.update(editing.id, payload)
        showToast('FAQ updated.')
      } else {
        await adminDataService.faq.create(payload)
        showToast('FAQ added.')
      }
      setModalOpen(false)
      await reload()
    } catch {
      showToast('Unable to save FAQ.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleMove(id: string, dir: 'up' | 'down') {
    await adminDataService.faq.moveOrder(id, dir)
    await reload()
    showToast('FAQ display order updated.')
  }

  async function handleToggleVisibility(item: FaqItemDto) {
    const updated = await adminDataService.faq.toggleVisibility(item.id)
    await reload()
    showToast(`FAQ ${updated.visible === false ? 'unpublished' : 'published'}.`)
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    await adminDataService.faq.delete(deleteTarget.id)
    await reload()
    showToast('Deleted FAQ item.')
    setDeleteTarget(null)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (faqs ?? []).filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (q) {
        const hay = `${item.category} ${item.question} ${item.answer}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [faqs, query, categoryFilter])

  const columns: Array<TableColumn<FaqItemDto>> = [
    {
      key: 'order',
      header: 'Order',
      render: (row) => (
        <div className="admin-order-cell">
          <span>#{row.displayOrder ?? 1}</span>
          <div className="admin-order-btns">
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleMove(row.id, 'up')}
              aria-label="Move question up"
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleMove(row.id, 'down')}
              aria-label="Move question down"
            >
              <ArrowDown size={13} />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: 'question',
      header: 'Question & Answer',
      sortable: true,
      sortValue: (row) => row.question,
      render: (row) => (
        <div>
          <strong>{row.question}</strong>
          <div className="admin-cell-sub">{row.answer}</div>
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
      render: (row) => <VisibilityBadge visible={row.visible} />,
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
            onClick={() => openEdit(row)}
            title="Edit FAQ"
          >
            <Edit2 size={15} />
          </button>
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete FAQ"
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
          <h1>FAQ Management</h1>
          <p>Add, edit, categorize, reorder, and publish FAQs synced across `/faq`, `/plans`, and `/programs`.</p>
        </div>
        <div className="admin-head-actions">
          <button type="button" className="admin-btn admin-btn--primary" onClick={openCreate}>
            <Plus size={15} /> Add Question
          </button>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search questions or answers..."
        hasActiveFilters={query !== '' || categoryFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setCategoryFilter('all')
        }}
        filters={[
          {
            id: 'faq-cat',
            label: 'Filter by category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: categoryOptions,
          },
        ]}
      />

      <DataTable
        rows={filtered}
        columns={columns}
        loading={loading}
        emptyTitle="No FAQ entries found"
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
              <h2>{editing ? 'Edit FAQ' : 'Add New Question'}</h2>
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
                <FormField label="Category" htmlFor="faq-category" required>
                  <input
                    id="faq-category"
                    type="text"
                    className="admin-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Memberships & Trials"
                  />
                </FormField>

                <FormField label="Question" htmlFor="faq-question" required>
                  <input
                    id="faq-question"
                    type="text"
                    className="admin-input"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                  />
                </FormField>

                <FormField label="Answer" htmlFor="faq-answer" required>
                  <textarea
                    id="faq-answer"
                    className="admin-input"
                    rows={4}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                  />
                </FormField>

                <label className="admin-switch-row">
                  <input
                    type="checkbox"
                    checked={visible}
                    onChange={(e) => setVisible(e.target.checked)}
                  />
                  <span>
                    <strong>Published on Website</strong>
                  </span>
                </label>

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
                  <Save size={15} /> {saving ? 'Saving...' : 'Save FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ?"
        description={`Remove "${deleteTarget?.question ?? ''}"?`}
        confirmLabel="Delete"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
