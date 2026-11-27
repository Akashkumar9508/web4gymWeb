import { useEffect, useState, type FormEvent } from 'react'
import { Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormField } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { gymImages } from '@/data/gymConfig'
import { GALLERY_CATEGORIES } from '@/services/galleryService'
import type { GalleryCategory, GalleryItemDto } from '@/types/gym'

const CATEGORY_OPTIONS = GALLERY_CATEGORIES.filter(
  (c): c is GalleryCategory => c !== 'All',
)

interface GalleryDraft {
  label: string
  src: string
  category: GalleryCategory
  description: string
  alt: string
  displayOrder: number
  featured: boolean
  visible: boolean
}

const EMPTY_DRAFT: GalleryDraft = {
  label: '',
  src: gymImages.galleryHero,
  category: 'Gym Interior',
  description: '',
  alt: '',
  displayOrder: 1,
  featured: false,
  visible: true,
}

export default function GalleryForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [draft, setDraft] = useState<GalleryDraft>(EMPTY_DRAFT)
  const [loading, setLoading] = useState(isEdit)
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    let active = true
    if (!id) {
      adminDataService.gallery.getAll().then((items) => {
        if (active) setDraft((prev) => ({ ...prev, displayOrder: items.length + 1 }))
      })
      return
    }
    setLoading(true)
    adminDataService.gallery
      .getById(id)
      .then((record) => {
        if (!active) return
        if (!record) {
          setNotFound(true)
          setLoading(false)
          return
        }
        setDraft({
          label: record.label,
          src: record.src,
          category: record.category,
          description: record.description,
          alt: record.alt,
          displayOrder: record.displayOrder ?? 1,
          featured: Boolean(record.featured),
          visible: record.visible !== false,
        })
        setLoading(false)
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  function updateField<K extends keyof GalleryDraft>(key: K, value: GalleryDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!draft.label.trim()) nextErrors.label = 'Image title is required.'
    if (!draft.src.trim()) nextErrors.src = 'Image URL or local preview asset is required.'
    if (!draft.alt.trim()) nextErrors.alt = 'Accessible alt text is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      showToast('Please fix required gallery fields.', 'error')
      return
    }

    const payload: Omit<GalleryItemDto, 'id' | 'updatedAt'> = {
      label: draft.label.trim(),
      src: draft.src.trim(),
      category: draft.category,
      description: draft.description.trim() || draft.label.trim(),
      alt: draft.alt.trim(),
      displayOrder: Math.max(1, Number(draft.displayOrder) || 1),
      featured: draft.featured,
      visible: draft.visible,
    }

    setSaving(true)
    try {
      if (isEdit && id) {
        await adminDataService.gallery.update(id, payload)
        showToast('Gallery photo updated.')
      } else {
        await adminDataService.gallery.create(payload)
        showToast('Gallery photo added.')
      }
      navigate('/admin/gallery')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save gallery item.', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="admin-card admin-empty">
        <p>Loading gallery photo...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="admin-card admin-empty">
        <h2>Gallery item not found</h2>
        <Link to="/admin/gallery" className="admin-btn admin-btn--primary">
          Back to Gallery
        </Link>
      </div>
    )
  }

  return (
    <form className="admin-form-page" onSubmit={handleSubmit} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>{isEdit ? 'Edit Gallery Photo' : 'Add Gallery Photo'}</h1>
          <p>Update captions, categories, ordering, and previews displayed on the public Gallery.</p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/gallery" className="admin-btn admin-btn--ghost">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Photo' : 'Add Photo'}
          </button>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <section className="admin-card">
            <h2 className="admin-card-title">Photo Metadata</h2>
            <div className="admin-fields-stack">
              <FormField label="Image Title" htmlFor="gal-title" required error={errors.label}>
                <input
                  id="gal-title"
                  type="text"
                  className="admin-input"
                  value={draft.label}
                  onChange={(event) => updateField('label', event.target.value)}
                  placeholder="e.g. Main Strength & Machine Floor"
                />
              </FormField>

              <div className="admin-two-col">
                <FormField label="Category" htmlFor="gal-cat" required>
                  <select
                    id="gal-cat"
                    className="admin-input"
                    value={draft.category}
                    onChange={(event) =>
                      updateField('category', event.target.value as GalleryCategory)
                    }
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Display Order" htmlFor="gal-order">
                  <input
                    id="gal-order"
                    type="number"
                    min={1}
                    className="admin-input"
                    value={draft.displayOrder}
                    onChange={(event) =>
                      updateField('displayOrder', Number(event.target.value) || 1)
                    }
                  />
                </FormField>
              </div>

              <FormField label="Alt Text" htmlFor="gal-alt" required error={errors.alt}>
                <input
                  id="gal-alt"
                  type="text"
                  className="admin-input"
                  value={draft.alt}
                  onChange={(event) => updateField('alt', event.target.value)}
                  placeholder="Describe what appears in the photo"
                />
              </FormField>

              <FormField label="Lightbox Description" htmlFor="gal-desc">
                <textarea
                  id="gal-desc"
                  className="admin-input"
                  rows={3}
                  value={draft.description}
                  onChange={(event) => updateField('description', event.target.value)}
                />
              </FormField>

              <ImageUploader
                id="gal-src"
                label="Image Source & Live Preview"
                value={draft.src}
                onChange={(val) => updateField('src', val)}
                required
                error={errors.src}
              />
            </div>
          </section>
        </div>

        <div className="admin-form-side">
          <section className="admin-card">
            <h2 className="admin-card-title">Visibility & Highlight</h2>
            <div className="admin-fields-stack">
              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.visible}
                  onChange={(event) => updateField('visible', event.target.checked)}
                />
                <span>
                  <strong>Published in Public Gallery</strong>
                  <small>Hidden photos stay saved in Admin only.</small>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(event) => updateField('featured', event.target.checked)}
                />
                <span>
                  <strong>Featured Photo</strong>
                  <small>Flag for featured studio showcase slots.</small>
                </span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
