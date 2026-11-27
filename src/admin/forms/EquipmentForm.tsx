import { useEffect, useState, type FormEvent } from 'react'
import { ExternalLink, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormField, SlugField, StringListEditor } from '@/admin/components/FormField'
import { ImageUploader, MultiImageEditor } from '@/admin/components/ImageUploader'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService, slugifyText } from '@/admin/services/adminDataService'
import { gymImages } from '@/data/gymConfig'
import { EQUIPMENT_CATEGORIES } from '@/services/equipmentService'
import type { EquipmentCategory, EquipmentItemDto } from '@/types/gym'

const CATEGORY_OPTIONS = EQUIPMENT_CATEGORIES.filter(
  (c): c is EquipmentCategory => c !== 'All',
)

interface EquipmentDraft {
  name: string
  slug: string
  category: EquipmentCategory
  zone: string
  count: string
  image: string
  images: string[]
  imageAlt: string
  shortDescription: string
  description: string
  primaryMuscleGroups: string[]
  secondaryMuscleGroups: string[]
  benefits: string[]
  howToUse: string[]
  safetyInstructions: string[]
  recommendedUsage: string
  variations: string[]
  featured: boolean
  visible: boolean
}

const EMPTY_DRAFT: EquipmentDraft = {
  name: '',
  slug: '',
  category: 'Chest',
  zone: 'Strength Floor',
  count: '2 Units (Sample)',
  image: gymImages.barbellLift,
  images: [],
  imageAlt: '',
  shortDescription: '',
  description: '',
  primaryMuscleGroups: [],
  secondaryMuscleGroups: [],
  benefits: [],
  howToUse: [],
  safetyInstructions: [],
  recommendedUsage: '',
  variations: [],
  featured: false,
  visible: true,
}

export default function EquipmentForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [draft, setDraft] = useState<EquipmentDraft>(EMPTY_DRAFT)
  const [loading, setLoading] = useState(isEdit)
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!id) return
    let active = true
    setLoading(true)
    adminDataService.equipment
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
          category: record.category,
          zone: record.zone,
          count: record.count,
          image: record.image,
          images: record.images ?? [],
          imageAlt: record.imageAlt,
          shortDescription: record.shortDescription,
          description: record.description,
          primaryMuscleGroups: record.primaryMuscleGroups ?? [],
          secondaryMuscleGroups: record.secondaryMuscleGroups ?? [],
          benefits: record.benefits ?? [],
          howToUse: record.howToUse ?? [],
          safetyInstructions: record.safetyInstructions ?? [],
          recommendedUsage: record.recommendedUsage ?? '',
          variations: record.variations ?? [],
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

  function updateField<K extends keyof EquipmentDraft>(key: K, value: EquipmentDraft[K]) {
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

    if (!draft.name.trim()) nextErrors.name = 'Equipment name is required.'
    const normalizedSlug = slugifyText(draft.slug || draft.name)
    if (!normalizedSlug) nextErrors.slug = 'A valid URL slug is required.'
    if (!draft.shortDescription.trim())
      nextErrors.shortDescription = 'Short description is required for cards.'
    if (!draft.description.trim())
      nextErrors.description = 'Detailed description is required for the details page.'
    if (!draft.image.trim()) nextErrors.image = 'Main equipment image is required.'
    if (draft.primaryMuscleGroups.length === 0)
      nextErrors.primaryMuscleGroups = 'Add at least one primary muscle group.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      showToast('Please fix the highlighted fields before saving.', 'error')
      return
    }

    const combinedImages = Array.from(
      new Set([draft.image.trim(), ...draft.images.map((u) => u.trim()).filter(Boolean)]),
    )

    const payload: Omit<EquipmentItemDto, 'id' | 'updatedAt'> = {
      name: draft.name.trim(),
      slug: normalizedSlug,
      category: draft.category,
      zone: draft.zone.trim() || 'Training Floor',
      count: draft.count.trim() || '1 Unit (Sample)',
      image: draft.image.trim(),
      images: combinedImages,
      imageAlt: draft.imageAlt.trim() || `${draft.name.trim()} equipment inside the gym`,
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim(),
      primaryMuscleGroups: draft.primaryMuscleGroups,
      secondaryMuscleGroups: draft.secondaryMuscleGroups,
      benefits: draft.benefits,
      howToUse: draft.howToUse,
      safetyInstructions: draft.safetyInstructions,
      recommendedUsage: draft.recommendedUsage.trim(),
      variations: draft.variations,
      featured: draft.featured,
      visible: draft.visible,
    }

    setSaving(true)
    try {
      if (isEdit && id) {
        await adminDataService.equipment.update(id, payload)
        showToast('Equipment updated and synced to public website.')
      } else {
        await adminDataService.equipment.create(payload)
        showToast('Equipment created and published.')
      }
      navigate('/admin/equipment')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save equipment.'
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
        <p>Loading equipment details...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="admin-card admin-empty">
        <h2>Equipment record not found</h2>
        <p>The equipment ID "{id}" could not be found in local storage.</p>
        <Link to="/admin/equipment" className="admin-btn admin-btn--primary">
          Back to Equipment
        </Link>
      </div>
    )
  }

  return (
    <form className="admin-form-page" onSubmit={handleSubmit} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>{isEdit ? 'Edit Equipment' : 'Add Equipment'}</h1>
          <p>
            Configure machine metadata, training instructions, and photography shown on the
            public Equipment listing and detail views.
          </p>
        </div>
        <div className="admin-head-actions">
          {isEdit && draft.visible && draft.slug && (
            <Link
              to={`/equipment/${draft.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn admin-btn--secondary"
            >
              View Public Page <ExternalLink size={14} />
            </Link>
          )}
          <Link to="/admin/equipment" className="admin-btn admin-btn--ghost">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Equipment'}
          </button>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <section className="admin-card">
            <h2 className="admin-card-title">Basic Information</h2>
            <div className="admin-fields-stack">
              <FormField label="Equipment Name" htmlFor="eq-name" required error={errors.name}>
                <input
                  id="eq-name"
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
                  placeholder="e.g. Commercial Cushion Treadmill"
                />
              </FormField>

              <SlugField
                id="eq-slug"
                value={draft.slug}
                sourceTitle={draft.name}
                onChange={(val) => updateField('slug', val)}
                error={errors.slug}
              />

              <div className="admin-two-col">
                <FormField label="Category" htmlFor="eq-category" required>
                  <select
                    id="eq-category"
                    className="admin-input"
                    value={draft.category}
                    onChange={(event) =>
                      updateField('category', event.target.value as EquipmentCategory)
                    }
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Floor Zone" htmlFor="eq-zone">
                  <input
                    id="eq-zone"
                    type="text"
                    className="admin-input"
                    value={draft.zone}
                    onChange={(event) => updateField('zone', event.target.value)}
                    placeholder="e.g. Strength Floor / Cardio Studio"
                  />
                </FormField>
              </div>

              <FormField label="Units / Availability Label" htmlFor="eq-count">
                <input
                  id="eq-count"
                  type="text"
                  className="admin-input"
                  value={draft.count}
                  onChange={(event) => updateField('count', event.target.value)}
                  placeholder="e.g. 4 Stations (Sample)"
                />
              </FormField>

              <FormField
                label="Short Description"
                htmlFor="eq-short"
                required
                error={errors.shortDescription}
              >
                <textarea
                  id="eq-short"
                  className="admin-input"
                  rows={2}
                  value={draft.shortDescription}
                  onChange={(event) => updateField('shortDescription', event.target.value)}
                />
              </FormField>

              <FormField
                label="Detailed Description"
                htmlFor="eq-desc"
                required
                error={errors.description}
              >
                <textarea
                  id="eq-desc"
                  className="admin-input"
                  rows={4}
                  value={draft.description}
                  onChange={(event) => updateField('description', event.target.value)}
                />
              </FormField>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Muscles, Instructions & Safety</h2>
            <div className="admin-fields-stack">
              <StringListEditor
                label="Primary Muscle Groups"
                values={draft.primaryMuscleGroups}
                onChange={(next) => updateField('primaryMuscleGroups', next)}
                placeholder="e.g. Pectoralis Major"
                error={errors.primaryMuscleGroups}
              />

              <StringListEditor
                label="Secondary Muscle Groups"
                values={draft.secondaryMuscleGroups}
                onChange={(next) => updateField('secondaryMuscleGroups', next)}
                placeholder="e.g. Anterior Deltoids"
              />

              <StringListEditor
                label="Key Benefits"
                values={draft.benefits}
                onChange={(next) => updateField('benefits', next)}
                placeholder="e.g. Smooth cam-guided resistance curve"
              />

              <StringListEditor
                label="Usage Instructions (Ordered Steps)"
                values={draft.howToUse}
                onChange={(next) => updateField('howToUse', next)}
                placeholder="Step-by-step setup and execution cue..."
                ordered
              />

              <StringListEditor
                label="Safety Instructions"
                values={draft.safetyInstructions}
                onChange={(next) => updateField('safetyInstructions', next)}
                placeholder="e.g. Lock safety pin before adding load"
              />

              <FormField label="Recommended Usage" htmlFor="eq-usage">
                <textarea
                  id="eq-usage"
                  className="admin-input"
                  rows={2}
                  value={draft.recommendedUsage}
                  onChange={(event) => updateField('recommendedUsage', event.target.value)}
                  placeholder="e.g. 3–4 sets of 8–12 controlled reps"
                />
              </FormField>

              <StringListEditor
                label="Available Variations / Models"
                values={draft.variations}
                onChange={(next) => updateField('variations', next)}
                placeholder="e.g. Flat Converging Press (Sample)"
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
                  <strong>Published on Public Website</strong>
                  <small>Uncheck to hide from public visitors while keeping as draft.</small>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(event) => updateField('featured', event.target.checked)}
                />
                <span>
                  <strong>Featured Equipment</strong>
                  <small>Highlight on admin metrics and featured showcases.</small>
                </span>
              </label>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Media & Gallery</h2>
            <div className="admin-fields-stack">
              <ImageUploader
                id="eq-image"
                label="Main Image"
                value={draft.image}
                onChange={(val) => updateField('image', val)}
                required
                error={errors.image}
              />

              <FormField label="Image Alt Text" htmlFor="eq-alt">
                <input
                  id="eq-alt"
                  type="text"
                  className="admin-input"
                  value={draft.imageAlt}
                  onChange={(event) => updateField('imageAlt', event.target.value)}
                  placeholder="Descriptive alt text for accessibility & SEO"
                />
              </FormField>

              <MultiImageEditor
                label="Additional Equipment Photos"
                values={draft.images}
                onChange={(next) => updateField('images', next)}
              />
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
