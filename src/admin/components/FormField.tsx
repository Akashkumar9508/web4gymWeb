import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, Plus, Trash2, Wand2 } from 'lucide-react'
import { slugifyText } from '@/admin/services/adminDataService'

interface FormFieldProps {
  label: string
  htmlFor?: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}

export function FormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className={`admin-field ${error ? 'admin-field--error' : ''}`}>
      <label className="admin-label" htmlFor={htmlFor}>
        {label}
        {required && <span className="admin-required" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p className="admin-field-hint">{hint}</p>}
      {error && (
        <p className="admin-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function SlugField({
  id,
  value,
  sourceTitle,
  onChange,
  error,
  hint = 'Unique URL slug used in public links (lowercase, hyphens only).',
}: {
  id: string
  value: string
  sourceTitle: string
  onChange: (slug: string) => void
  error?: string
  hint?: string
}) {
  return (
    <FormField label="URL Slug" htmlFor={id} required error={error} hint={hint}>
      <div className="admin-slug-row">
        <input
          id={id}
          type="text"
          className="admin-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="e.g. Olympic Bench Press -> olympic-bench-press"
        />
        <button
          type="button"
          className="admin-btn admin-btn--secondary"
          onClick={() => onChange(slugifyText(sourceTitle))}
          title="Generate slug from name"
        >
          <Wand2 size={14} /> Generate
        </button>
      </div>
    </FormField>
  )
}

export function StringListEditor({
  label,
  values,
  onChange,
  placeholder = 'Add an entry...',
  addLabel = 'Add item',
  hint,
  error,
  ordered = false,
}: {
  label: string
  values: string[]
  onChange: (next: string[]) => void
  placeholder?: string
  addLabel?: string
  hint?: string
  error?: string
  ordered?: boolean
}) {
  const [draft, setDraft] = useState('')

  function handleAdd() {
    const clean = draft.trim()
    if (!clean) return
    onChange([...values, clean])
    setDraft('')
  }

  function updateItem(index: number, nextValue: string) {
    const copy = [...values]
    copy[index] = nextValue
    onChange(copy)
  }

  function removeItem(index: number) {
    onChange(values.filter((_, i) => i !== index))
  }

  function moveItem(index: number, dir: -1 | 1) {
    const target = index + dir
    if (target < 0 || target >= values.length) return
    const copy = [...values]
    ;[copy[index], copy[target]] = [copy[target], copy[index]]
    onChange(copy)
  }

  return (
    <FormField label={label} hint={hint} error={error}>
      <div className="admin-list-editor">
        {values.length > 0 && (
          <div className="admin-list-items">
            {values.map((item, idx) => (
              <div key={`${idx}-${values.length}`} className="admin-list-row">
                {ordered && <span className="admin-list-num">{idx + 1}.</span>}
                <input
                  type="text"
                  className="admin-input"
                  value={item}
                  onChange={(event) => updateItem(idx, event.target.value)}
                  aria-label={`${label} item ${idx + 1}`}
                />
                {ordered && (
                  <>
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move up"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === values.length - 1}
                      aria-label="Move down"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="admin-icon-btn admin-icon-btn--danger"
                  onClick={() => removeItem(idx)}
                  aria-label={`Remove ${label} item ${idx + 1}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="admin-list-add">
          <input
            type="text"
            className="admin-input"
            value={draft}
            placeholder={placeholder}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                handleAdd()
              }
            }}
          />
          <button type="button" className="admin-btn admin-btn--secondary" onClick={handleAdd}>
            <Plus size={14} /> {addLabel}
          </button>
        </div>
      </div>
    </FormField>
  )
}
