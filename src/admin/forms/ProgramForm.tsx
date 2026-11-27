import { useEffect, useState, type FormEvent } from 'react'
import { ExternalLink, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormField, SlugField, StringListEditor } from '@/admin/components/FormField'
import { ImageUploader, MultiImageEditor } from '@/admin/components/ImageUploader'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService, slugifyText } from '@/admin/services/adminDataService'
import { gymImages } from '@/data/gymConfig'
import type { ProgramDifficulty, ProgramItemDto, TrainerProfileDto } from '@/types/gym'

const DIFFICULTIES: ProgramDifficulty[] = ['Beginner', 'Intermediate', 'Advanced', 'All Levels']

interface ProgramDraft {
  name: string
  slug: string
  category: string
  image: string
  images: string[]
  imageAlt: string
  shortDescription: string
  description: string
  objectives: string[]
  benefits: string[]
  targetAudience: string
  trainingApproach: string
  duration: string
  difficultyLevel: ProgramDifficulty
  relatedTrainerIds: string[]
  ctaText: string
  featured: boolean
  visible: boolean
}

const EMPTY_DRAFT: ProgramDraft = {
  name: '',
  slug: '',
  category: 'Strength & Conditioning',
  image: gymImages.barbellLift,
  images: [],
  imageAlt: '',
  shortDescription: '',
  description: '',
  objectives: [],
  benefits: [],
  targetAudience: '',
  trainingApproach: '',
  duration: '8-Week Guided Cycle (Sample)',
  difficultyLevel: 'All Levels',
  relatedTrainerIds: [],
  ctaText: 'Join Program',
  featured: false,
  visible: true,
}

export default function ProgramForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [draft, setDraft] = useState<ProgramDraft>(EMPTY_DRAFT)
  const [trainers, setTrainers] = useState<TrainerProfileDto[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    let active = true
    setLoading(true)
    Promise.all([
      adminDataService.trainers.getAll(),
      id ? adminDataService.programs.getById(id) : Promise.resolve(undefined),
    ])
      .then(([allTrainers, record]) => {
        if (!active) return
        setTrainers(allTrainers)
        if (id) {
          if (!record) {
            setNotFound(true)
            setLoading(false)
            return
          }
          setDraft({
            name: record.name,
            slug: record.slug,
            category: record.category,
            image: record.image,
            images: record.images ?? [],
            imageAlt: record.imageAlt,
            shortDescription: record.shortDescription,
            description: record.description,
            objectives: record.objectives ?? [],
            benefits: record.benefits ?? [],
            targetAudience: record.targetAudience,
            trainingApproach: record.trainingApproach,
            duration: record.duration,
            difficultyLevel: record.difficultyLevel,
            relatedTrainerIds: record.relatedTrainerIds ?? [],
            ctaText: record.ctaText,
            featured: Boolean(record.featured),
            visible: record.visible !== false,
          })
        }
        setLoading(false)
      })
      .catch(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  function updateField<K extends keyof ProgramDraft>(key: K, value: ProgramDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function toggleTrainer(trainerId: string) {
    const exists = draft.relatedTrainerIds.includes(trainerId)
    updateField(
      'relatedTrainerIds',
      exists
        ? draft.relatedTrainerIds.filter((tid) => tid !== trainerId)
        : [...draft.relatedTrainerIds, trainerId],
    )
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!draft.name.trim()) nextErrors.name = 'Program name is required.'
    const cleanSlug = slugifyText(draft.slug || draft.name)
    if (!cleanSlug) nextErrors.slug = 'Unique URL slug is required.'
    if (!draft.shortDescription.trim())
      nextErrors.shortDescription = 'Short description is required.'
    if (!draft.image.trim()) nextErrors.image = 'Main program image is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      showToast('Please complete required program fields.', 'error')
      return
    }

    const mergedImages = Array.from(
      new Set([draft.image.trim(), ...draft.images.map((u) => u.trim()).filter(Boolean)]),
    )

    const payload: Omit<ProgramItemDto, 'id' | 'updatedAt'> = {
      name: draft.name.trim(),
      title: draft.name.trim(),
      slug: cleanSlug,
      category: draft.category.trim() || 'Fitness Training',
      image: draft.image.trim(),
      images: mergedImages,
      imageAlt: draft.imageAlt.trim() || `${draft.name.trim()} workout session`,
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim() || draft.shortDescription.trim(),
      objectives: draft.objectives,
      benefits: draft.benefits,
      targetAudience: draft.targetAudience.trim() || 'Members of all experience backgrounds.',
      trainingApproach:
        draft.trainingApproach.trim() || 'Progressive coach-guided weekly sessions.',
      duration: draft.duration.trim() || '8-Week Cycle (Sample)',
      difficultyLevel: draft.difficultyLevel,
      relatedTrainerIds: draft.relatedTrainerIds,
      ctaText: draft.ctaText.trim() || `Start ${draft.name.trim()}`,
      featured: draft.featured,
      visible: draft.visible,
    }

    setSaving(true)
    try {
      if (isEdit && id) {
        await adminDataService.programs.update(id, payload)
        showToast('Training program updated.')
      } else {
        await adminDataService.programs.create(payload)
        showToast('Training program created.')
      }
      navigate('/admin/programs')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save program.'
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
        <p>Loading program details...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="admin-card admin-empty">
        <h2>Program not found</h2>
        <Link to="/admin/programs" className="admin-btn admin-btn--primary">
          Back to Programs
        </Link>
      </div>
    )
  }

  return (
    <form className="admin-form-page" onSubmit={handleSubmit} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>{isEdit ? 'Edit Program' : 'Create Training Program'}</h1>
          <p>Define curriculum goals, difficulty, media, and linked coaches for public detail pages.</p>
        </div>
        <div className="admin-head-actions">
          {isEdit && draft.visible && draft.slug && (
            <Link
              to={`/programs/${draft.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn admin-btn--secondary"
            >
              View Public Page <ExternalLink size={14} />
            </Link>
          )}
          <Link to="/admin/programs" className="admin-btn admin-btn--ghost">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Program'}
          </button>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <section className="admin-card">
            <h2 className="admin-card-title">Program Overview</h2>
            <div className="admin-fields-stack">
              <FormField label="Program Name" htmlFor="prog-name" required error={errors.name}>
                <input
                  id="prog-name"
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
                  placeholder="e.g. Weight Loss"
                />
              </FormField>

              <SlugField
                id="prog-slug"
                value={draft.slug}
                sourceTitle={draft.name}
                onChange={(val) => updateField('slug', val)}
                error={errors.slug}
              />

              <div className="admin-two-col">
                <FormField label="Category" htmlFor="prog-category">
                  <input
                    id="prog-category"
                    type="text"
                    className="admin-input"
                    value={draft.category}
                    onChange={(event) => updateField('category', event.target.value)}
                  />
                </FormField>

                <FormField label="Difficulty Level" htmlFor="prog-difficulty">
                  <select
                    id="prog-difficulty"
                    className="admin-input"
                    value={draft.difficultyLevel}
                    onChange={(event) =>
                      updateField('difficultyLevel', event.target.value as ProgramDifficulty)
                    }
                  >
                    {DIFFICULTIES.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <div className="admin-two-col">
                <FormField label="Duration" htmlFor="prog-duration">
                  <input
                    id="prog-duration"
                    type="text"
                    className="admin-input"
                    value={draft.duration}
                    onChange={(event) => updateField('duration', event.target.value)}
                  />
                </FormField>

                <FormField label="CTA Button Text" htmlFor="prog-cta">
                  <input
                    id="prog-cta"
                    type="text"
                    className="admin-input"
                    value={draft.ctaText}
                    onChange={(event) => updateField('ctaText', event.target.value)}
                  />
                </FormField>
              </div>

              <FormField
                label="Short Description"
                htmlFor="prog-short"
                required
                error={errors.shortDescription}
              >
                <textarea
                  id="prog-short"
                  className="admin-input"
                  rows={2}
                  value={draft.shortDescription}
                  onChange={(event) => updateField('shortDescription', event.target.value)}
                />
              </FormField>

              <FormField label="Detailed Description" htmlFor="prog-desc">
                <textarea
                  id="prog-desc"
                  className="admin-input"
                  rows={4}
                  value={draft.description}
                  onChange={(event) => updateField('description', event.target.value)}
                />
              </FormField>

              <FormField label="Target Audience" htmlFor="prog-audience">
                <input
                  id="prog-audience"
                  type="text"
                  className="admin-input"
                  value={draft.targetAudience}
                  onChange={(event) => updateField('targetAudience', event.target.value)}
                />
              </FormField>

              <FormField label="Training Approach" htmlFor="prog-approach">
                <textarea
                  id="prog-approach"
                  className="admin-input"
                  rows={2}
                  value={draft.trainingApproach}
                  onChange={(event) => updateField('trainingApproach', event.target.value)}
                />
              </FormField>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Curriculum & Related Trainers</h2>
            <div className="admin-fields-stack">
              <StringListEditor
                label="Program Objectives"
                values={draft.objectives}
                onChange={(next) => updateField('objectives', next)}
                placeholder="e.g. Build aerobic capacity safely"
              />

              <StringListEditor
                label="Key Benefits"
                values={draft.benefits}
                onChange={(next) => updateField('benefits', next)}
                placeholder="e.g. Improves recovery and metabolic stamina"
              />

              <FormField
                label="Related Trainers"
                hint="Assigned coaches display directly on the Program details page."
              >
                {trainers.length === 0 ? (
                  <p className="admin-field-hint">No trainers available yet.</p>
                ) : (
                  <div className="admin-check-grid">
                    {trainers.map((tr) => {
                      const checked = draft.relatedTrainerIds.includes(tr.id)
                      return (
                        <label
                          key={tr.id}
                          className={`admin-check-chip ${checked ? 'is-checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTrainer(tr.id)}
                          />
                          <span>
                            {tr.name} — {tr.role}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                )}
              </FormField>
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
                  <small>Toggle draft vs live visibility on public pages.</small>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(event) => updateField('featured', event.target.checked)}
                />
                <span>
                  <strong>Featured Program</strong>
                  <small>Highlight on dashboard and program showcases.</small>
                </span>
              </label>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Media</h2>
            <div className="admin-fields-stack">
              <ImageUploader
                id="prog-image"
                label="Cover Image"
                value={draft.image}
                onChange={(val) => updateField('image', val)}
                required
                error={errors.image}
              />

              <FormField label="Image Alt Text" htmlFor="prog-alt">
                <input
                  id="prog-alt"
                  type="text"
                  className="admin-input"
                  value={draft.imageAlt}
                  onChange={(event) => updateField('imageAlt', event.target.value)}
                />
              </FormField>

              <MultiImageEditor
                label="Additional Photos"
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
