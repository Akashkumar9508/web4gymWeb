import { useMemo, useState } from 'react'
import { Check, Settings, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { DataTable, type TableColumn } from '@/admin/components/DataTable'
import { SearchBar } from '@/admin/components/SearchBar'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { useAsyncData } from '@/lib/use-async-data'
import type { ContactInquiryDto } from '@/types/gym'

export default function ContactManagement() {
  const { showToast } = useToast()
  const { data: inquiries, loading, reload } = useAsyncData(
    () => adminDataService.inquiries.getAll(),
    [],
  )

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<ContactInquiryDto | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (inquiries ?? []).filter((inq) => {
      if (statusFilter !== 'all' && inq.status !== statusFilter) return false
      if (q) {
        const hay = `${inq.name} ${inq.email} ${inq.plan} ${inq.message}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [inquiries, query, statusFilter])

  async function handleStatusChange(id: string, nextStatus: ContactInquiryDto['status']) {
    await adminDataService.inquiries.updateStatus(id, nextStatus)
    await reload()
    showToast(`Inquiry marked as ${nextStatus}.`)
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    await adminDataService.inquiries.delete(deleteTarget.id)
    await reload()
    showToast('Deleted demo inquiry.')
    setDeleteTarget(null)
  }

  const columns: Array<TableColumn<ContactInquiryDto>> = [
    {
      key: 'name',
      header: 'Visitor',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div>
          <strong>{row.name}</strong>
          <div className="admin-cell-sub">
            {row.email} · {row.phone}
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      header: 'Selected Plan',
      render: (row) => <StatusBadge label={row.plan} tone="info" />,
    },
    {
      key: 'message',
      header: 'Message',
      render: (row) => (
        <span className="admin-quote-preview">{row.message || 'No message provided'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StatusBadge
          label={row.status}
          tone={row.status === 'New' ? 'warning' : row.status === 'Reviewed' ? 'success' : 'muted'}
        />
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="admin-row-actions">
          {row.status !== 'Reviewed' && (
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => void handleStatusChange(row.id, 'Reviewed')}
              title="Mark as reviewed"
            >
              <Check size={15} />
            </button>
          )}
          <button
            type="button"
            className="admin-icon-btn admin-icon-btn--danger"
            onClick={() => setDeleteTarget(row)}
            title="Delete inquiry"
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
          <h1>Contact Inquiries & Desk</h1>
          <p>
            Review sample trial/membership requests submitted via `/contact` (stored in browser
            localStorage for demo mode) or update studio contact info.
          </p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/settings" className="admin-btn admin-btn--primary">
            <Settings size={15} /> Edit Contact Details
          </Link>
        </div>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search visitor name, email, or plan..."
        hasActiveFilters={query !== '' || statusFilter !== 'all'}
        onReset={() => {
          setQuery('')
          setStatusFilter('all')
        }}
        filters={[
          {
            id: 'inq-status',
            label: 'Filter by status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'All Inquiries', value: 'all' },
              { label: 'New', value: 'New' },
              { label: 'Reviewed', value: 'Reviewed' },
              { label: 'Archived', value: 'Archived' },
            ],
          },
        ]}
      />

      <DataTable
        rows={filtered}
        columns={columns}
        loading={loading}
        emptyTitle="No demo inquiries recorded yet"
        emptyDescription="Submit the form on /contact to test local inquiry persistence, or edit public address/phone inside Branding & Settings."
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Demo Inquiry?"
        description={`Remove inquiry from "${deleteTarget?.name ?? ''}"?`}
        confirmLabel="Delete"
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
