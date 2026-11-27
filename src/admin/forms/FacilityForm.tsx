import { useEffect, useState, type FormEvent } from 'react'
import { ExternalLink, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormField, SlugField, StringListEditor } from '@/admin/components/FormField'
import { ImageUploader, MultiImageEditor } from '@/admin/components/ImageUploader'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService, slugifyText } from '@/admin/services/adminDataService'
import { gymImages } from '@/data/gymConfig'
import type { FacilityItemDto } from '@/types/gym'

interface FacilityDraft {
  name: string
  slug: string
  shortDescription: string
  description: string
  mainImage: string
  mainImageAlt: string
  additionalImages: string[]
  features: string[]
  benefits: string[]
  timings: string
  displayOrder: number
  featured: boolean
  visible: boolean
}

const EMPTY_DRAFT: FacilityDraft = {
  name: '',
  slug: '',
  shortDescription: '',
  description: '',
  mainImage: gymImages.interior,
  mainImageAlt: '',
  additionalImages: [],
  features: [],
  benefits: [],
  timings: 'Open daily: 5:30 AM – 10:00 PM (Sample)',
  displayOrder: 1,
  featured: false,
  visible: true,
}

export default function FacilityForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [draft, setDraft] = useState<FacilityDraft>(EMPTY_DRAFT)
  const [loading, setLoading] = useState(isEdit)
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    let active = true
    if (!id) {
      adminDataService.facilities.getAll().then((items) => {
        if (active) setDraft((prev) => ({ ...prev, displayOrder: items.length + 1 }))
      })
      return
    }
    setLoading(true)
    adminDataService.facilities
      .getById(id)
      .then((record) => {
        if (!active) return
        if (!record) {
          setNotFound(true)
          setLoading(false)
          return
        }
        setDraft({
          name: record.name,
          slug: record.slug,
          shortDescription: record.shortDescription,
          description: record.description,
          mainImage: record.mainImage,
          mainImageAlt: record.mainImageAlt,
          additionalImages: record.additionalImages ?? [],
          features: record.features ?? [],
          benefits: record.benefits ?? [],
          timings: record.timings,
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

  function updateField<K extends keyof FacilityDraft>(key: K, value: FacilityDraft[K]) {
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

    if (!draft.name.trim()) nextErrors.name = 'Facility name is required.'
    const cleanSlug = slugifyText(draft.slug || draft.name)
    if (!cleanSlug) nextErrors.slug = 'Unique URL slug is required.'
    if (!draft.shortDescription.trim())
      nextErrors.shortDescription = 'Short description is required.'
    if (!draft.mainImage.trim()) nextErrors.mainImage = 'Main image is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      showToast('Please fix highlighted fields before saving.', 'error')
      return
    }

    const payload: Omit<FacilityItemDto, 'id' | 'updatedAt'> = {
      name: draft.name.trim(),
      slug: cleanSlug,
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim() || draft.shortDescription.trim(),
      mainImage: draft.mainImage.trim(),
      mainImageAlt: draft.mainImageAlt.trim() || `${draft.name.trim()} gym facility`,
      additionalImages: draft.additionalImages,
      features: draft.features,
      benefits: draft.benefits,
      timings: draft.timings.trim() || 'Open daily (Sample)',
      displayOrder: Math.max(1, Number(draft.displayOrder) || 1),
      featured: draft.featured,
      visible: draft.visible,
    }

    setSaving(true)
    try {
      if (isEdit && id) {
        await adminDataService.facilities.update(id, payload)
        showToast('Facility updated and synced.')
      } else {
        await adminDataService.facilities.create(payload)
        showToast('Facility created.')
      }
      navigate('/admin/facilities')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save facility.'
      if (msg.toLowerCase().includes('slug')) {
        setErrors((prev) => ({ ...prev, slug: msg }))
      }
      showToast(msg, 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="admin-card admin-empty">
        <p>Loading facility details...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="admin-card admin-empty">
        <h2>Facility not found</h2>
        <Link to="/admin/facilities" className="admin-btn admin-btn--primary">
          Back to Facilities
        </Link>
      </div>
    )
  }

  return (
    <form className="admin-form-page" onSubmit={handleSubmit} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>{isEdit ? 'Edit Facility' : 'Add Facility'}</h1>
          <p>Update studio zones, amenities, timings, and multi-photo galleries.</p>
        </div>
        <div className="admin-head-actions">
          {isEdit && draft.visible && draft.slug && (
            <Link
              to={`/facilities/${draft.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn admin-btn--secondary"
            >
              View Public Page <ExternalLink size={14} />
            </Link>
          )}
          <Link to="/admin/facilities" className="admin-btn admin-btn--ghost">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Facility'}
          </button>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <section className="admin-card">
            <h2 className="admin-card-title">Facility Details</h2>
            <div className="admin-fields-stack">
              <FormField label="Facility Name" htmlFor="fac-name" required error={errors.name}>
                <input
                  id="fac-name"
                  type="text"
                  className="admin-input"
                  value={draft.name}
                  onChange={(event) => {
                    const nextName = event.target.value
                    setDraft((prev) => ({
                      ...prev,
                      name: nextName,
                      slug:
                        !isEdit && (!prev.slug || prev.slug === slugifyText(prev.name))
                          ? slugifyText(nextName)
                          : prev.slug,
                    }))
                  }}
                />
              </FormField>

              <SlugField
                id="fac-slug"
                value={draft.slug}
                sourceTitle={draft.name}
                onChange={(val) => updateField('slug', val)}
                error={errors.slug}
              />

              <div className="admin-two-col">
                <FormField label="Availability / Timings" htmlFor="fac-timings">
                  <input
                    id="fac-timings"
                    type="text"
                    className="admin-input"
                    value={draft.timings}
                    onChange={(event) => updateField('timings', event.target.value)}
                  />
                </FormField>

                <FormField label="Display Order" htmlFor="fac-order">
                  <input
                    id="fac-order"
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

              <FormField
                label="Short Description"
                htmlFor="fac-short"
                required
                error={errors.shortDescription}
              >
                <textarea
                  id="fac-short"
                  className="admin-input"
                  rows={2}
                  value={draft.shortDescription}
                  onChange={(event) => updateField('shortDescription', event.target.value)}
                />
              </FormField>

              <FormField label="Detailed Description" htmlFor="fac-desc">
                <textarea
                  id="fac-desc"
                  className="admin-input"
                  rows={4}
                  value={draft.description}
                  onChange={(event) => updateField('description', event.target.value)}
                />
              </FormField>

              <StringListEditor
                label="Key Features"
                values={draft.features}
                onChange={(next) => updateField('features', next)}
                placeholder="e.g. 4 full commercial power racks"
              />

              <StringListEditor
                label="Member Benefits"
                values={draft.benefits}
                onChange={(next) => updateField('benefits', next)}
                placeholder="e.g. Supports beginner and athlete workflows"
              />
            </div>
          </section>
        </div>

        <div className="admin-form-side">
          <section className="admin-card">
            <h2 className="admin-card-title">Publishing & Status</h2>
            <div className="admin-fields-stack">
              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.visible}
                  onChange={(event) => updateField('visible', event.target.checked)}
                />
                <span>
                  <strong>Published on Website</strong>
                  <small>Visible on Facilities & Plan links.</small>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(event) => updateField('featured', event.target.checked)}
                />
                <span>
                  <strong>Featured Zone</strong>
                  <small>Mark as highlighted facility zone.</small>
                </span>
              </label>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Media Gallery</h2>
            <div className="admin-fields-stack">
              <ImageUploader
                id="fac-image"
                label="Main Image"
                value={draft.mainImage}
                onChange={(val) => updateField('mainImage', val)}
                required
                error={errors.mainImage}
              />

              <FormField label="Image Alt Text" htmlFor="fac-alt">
                <input
                  id="fac-alt"
                  type="text"
                  className="admin-input"
                  value={draft.mainImageAlt}
                  onChange={(event) => updateField('mainImageAlt', event.target.value)}
                />
              </FormField>

              <MultiImageEditor
                label="Additional Photos"
                values={draft.additionalImages}
                onChange={(next) => updateField('additionalImages', next)}
              />
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
