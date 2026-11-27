import { useEffect, useState, type FormEvent } from 'react'
import { ExternalLink, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormField, SlugField, StringListEditor } from '@/admin/components/FormField'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService, slugifyText } from '@/admin/services/adminDataService'
import type { FacilityItemDto, MembershipPlanDto } from '@/types/gym'

interface PlanDraft {
  name: string
  slug: string
  tier: string
  badge: string
  price: string
  discountPrice: string
  quarterlyPrice: string
  annualPrice: string
  duration: string
  idealFor: string
  shortDescription: string
  description: string
  features: string[]
  benefits: string[]
  facilitiesIncluded: string[]
  termsAndConditions: string[]
  ctaText: string
  highlighted: boolean
  visible: boolean
}

const EMPTY_DRAFT: PlanDraft = {
  name: '',
  slug: '',
  tier: '',
  badge: 'Membership Tier',
  price: '',
  discountPrice: '',
  quarterlyPrice: '',
  annualPrice: '',
  duration: 'Monthly / Quarterly / Annual (Sample)',
  idealFor: '',
  shortDescription: '',
  description: '',
  features: [],
  benefits: [],
  facilitiesIncluded: [],
  termsAndConditions: [],
  ctaText: 'Choose Plan',
  highlighted: false,
  visible: true,
}

export default function PlanForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [draft, setDraft] = useState<PlanDraft>(EMPTY_DRAFT)
  const [availableFacilities, setAvailableFacilities] = useState<FacilityItemDto[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    let active = true
    setLoading(true)
    Promise.all([
      adminDataService.facilities.getAll(),
      id ? adminDataService.plans.getById(id) : Promise.resolve(undefined),
    ])
      .then(([facs, record]) => {
        if (!active) return
        setAvailableFacilities(facs)
        if (id) {
          if (!record) {
            setNotFound(true)
            setLoading(false)
            return
          }
          setDraft({
            name: record.name,
            slug: record.slug,
            tier: record.tier,
            badge: record.badge,
            price: record.price,
            discountPrice: record.discountPrice ?? '',
            quarterlyPrice: record.quarterlyPrice,
            annualPrice: record.annualPrice,
            duration: record.duration,
            idealFor: record.idealFor,
            shortDescription: record.shortDescription,
            description: record.description,
            features: record.features ?? [],
            benefits: record.benefits ?? [],
            facilitiesIncluded: record.facilitiesIncluded ?? [],
            termsAndConditions: record.termsAndConditions ?? [],
            ctaText: record.ctaText,
            highlighted: Boolean(record.highlighted || record.featured),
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

  function updateField<K extends keyof PlanDraft>(key: K, value: PlanDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function toggleFacilityInclusion(facName: string) {
    const exists = draft.facilitiesIncluded.includes(facName)
    updateField(
      'facilitiesIncluded',
      exists
        ? draft.facilitiesIncluded.filter((name) => name !== facName)
        : [...draft.facilitiesIncluded, facName],
    )
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!draft.name.trim()) nextErrors.name = 'Plan name is required.'
    const cleanSlug = slugifyText(draft.slug || draft.name)
    if (!cleanSlug) nextErrors.slug = 'Unique URL slug is required.'
    if (!draft.price.trim()) nextErrors.price = 'Price label is required.'
    if (!draft.shortDescription.trim())
      nextErrors.shortDescription = 'Short description is required.'
    if (draft.features.length === 0) nextErrors.features = 'Add at least one included feature.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      showToast('Please fix the highlighted fields.', 'error')
      return
    }

    const derivedTier =
      draft.tier.trim() || draft.name.trim().replace(/\s*Membership$/i, '') || draft.name.trim()

    const payload: Omit<MembershipPlanDto, 'id' | 'updatedAt'> = {
      name: draft.name.trim(),
      slug: cleanSlug,
      tier: derivedTier,
      badge: draft.badge.trim() || 'Membership Plan',
      price: draft.price.trim(),
      discountPrice: draft.discountPrice.trim() || undefined,
      quarterlyPrice: draft.quarterlyPrice.trim() || draft.price.trim(),
      annualPrice: draft.annualPrice.trim() || draft.price.trim(),
      duration: draft.duration.trim() || 'Monthly (Sample)',
      idealFor: draft.idealFor.trim() || 'All members',
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim() || draft.shortDescription.trim(),
      features: draft.features,
      benefits: draft.benefits,
      facilitiesIncluded: draft.facilitiesIncluded,
      termsAndConditions: draft.termsAndConditions,
      ctaText: draft.ctaText.trim() || `Choose ${derivedTier}`,
      highlighted: draft.highlighted,
      featured: draft.highlighted,
      visible: draft.visible,
    }

    setSaving(true)
    try {
      if (isEdit && id) {
        await adminDataService.plans.update(id, payload)
        showToast('Membership plan updated.')
      } else {
        await adminDataService.plans.create(payload)
        showToast('Membership plan created.')
      }
      navigate('/admin/plans')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save plan.'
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
        <p>Loading membership plan...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="admin-card admin-empty">
        <h2>Membership plan not found</h2>
        <Link to="/admin/plans" className="admin-btn admin-btn--primary">
          Back to Plans
        </Link>
      </div>
    )
  }

  return (
    <form className="admin-form-page" onSubmit={handleSubmit} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>{isEdit ? 'Edit Membership Plan' : 'Create Membership Plan'}</h1>
          <p>Changes reflect automatically on Home, Plans comparison, and Contact inquiry options.</p>
        </div>
        <div className="admin-head-actions">
          {isEdit && draft.visible && draft.slug && (
            <Link
              to={`/plans/${draft.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn admin-btn--secondary"
            >
              View Public Page <ExternalLink size={14} />
            </Link>
          )}
          <Link to="/admin/plans" className="admin-btn admin-btn--ghost">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Plan'}
          </button>
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-col">
          <section className="admin-card">
            <h2 className="admin-card-title">Plan Overview & Pricing</h2>
            <div className="admin-fields-stack">
              <FormField label="Plan Name" htmlFor="plan-name" required error={errors.name}>
                <input
                  id="plan-name"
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
                  placeholder="e.g. Premium Membership"
                />
              </FormField>

              <SlugField
                id="plan-slug"
                value={draft.slug}
                sourceTitle={draft.name}
                onChange={(val) => updateField('slug', val)}
                error={errors.slug}
              />

              <div className="admin-two-col">
                <FormField label="Tier Label" htmlFor="plan-tier">
                  <input
                    id="plan-tier"
                    type="text"
                    className="admin-input"
                    value={draft.tier}
                    onChange={(event) => updateField('tier', event.target.value)}
                    placeholder="e.g. Premium"
                  />
                </FormField>
                <FormField label="Badge Text" htmlFor="plan-badge">
                  <input
                    id="plan-badge"
                    type="text"
                    className="admin-input"
                    value={draft.badge}
                    onChange={(event) => updateField('badge', event.target.value)}
                    placeholder="e.g. Most Popular (Sample)"
                  />
                </FormField>
              </div>

              <div className="admin-two-col">
                <FormField label="Monthly Price" htmlFor="plan-price" required error={errors.price}>
                  <input
                    id="plan-price"
                    type="text"
                    className="admin-input"
                    value={draft.price}
                    onChange={(event) => updateField('price', event.target.value)}
                    placeholder="e.g. ₹X,XXX / mo"
                  />
                </FormField>

                <FormField label="Discount Price (Optional)" htmlFor="plan-discount">
                  <input
                    id="plan-discount"
                    type="text"
                    className="admin-input"
                    value={draft.discountPrice}
                    onChange={(event) => updateField('discountPrice', event.target.value)}
                    placeholder="e.g. ₹X,XXX / mo (Intro Offer)"
                  />
                </FormField>
              </div>

              <div className="admin-two-col">
                <FormField label="Quarterly Price" htmlFor="plan-quarterly">
                  <input
                    id="plan-quarterly"
                    type="text"
                    className="admin-input"
                    value={draft.quarterlyPrice}
                    onChange={(event) => updateField('quarterlyPrice', event.target.value)}
                  />
                </FormField>

                <FormField label="Annual Price" htmlFor="plan-annual">
                  <input
                    id="plan-annual"
                    type="text"
                    className="admin-input"
                    value={draft.annualPrice}
                    onChange={(event) => updateField('annualPrice', event.target.value)}
                  />
                </FormField>
              </div>

              <div className="admin-two-col">
                <FormField label="Billing Duration" htmlFor="plan-duration">
                  <input
                    id="plan-duration"
                    type="text"
                    className="admin-input"
                    value={draft.duration}
                    onChange={(event) => updateField('duration', event.target.value)}
                  />
                </FormField>

                <FormField label="CTA Button Text" htmlFor="plan-cta">
                  <input
                    id="plan-cta"
                    type="text"
                    className="admin-input"
                    value={draft.ctaText}
                    onChange={(event) => updateField('ctaText', event.target.value)}
                  />
                </FormField>
              </div>

              <FormField label="Ideal For" htmlFor="plan-ideal">
                <input
                  id="plan-ideal"
                  type="text"
                  className="admin-input"
                  value={draft.idealFor}
                  onChange={(event) => updateField('idealFor', event.target.value)}
                  placeholder="e.g. Dedicated 1-on-1 personal coaching"
                />
              </FormField>

              <FormField
                label="Short Description"
                htmlFor="plan-short"
                required
                error={errors.shortDescription}
              >
                <textarea
                  id="plan-short"
                  className="admin-input"
                  rows={2}
                  value={draft.shortDescription}
                  onChange={(event) => updateField('shortDescription', event.target.value)}
                />
              </FormField>

              <FormField label="Detailed Description" htmlFor="plan-desc">
                <textarea
                  id="plan-desc"
                  className="admin-input"
                  rows={4}
                  value={draft.description}
                  onChange={(event) => updateField('description', event.target.value)}
                />
              </FormField>
            </div>
          </section>

          <section className="admin-card">
            <h2 className="admin-card-title">Features, Facilities & Policies</h2>
            <div className="admin-fields-stack">
              <StringListEditor
                label="Included Features"
                values={draft.features}
                onChange={(next) => updateField('features', next)}
                placeholder="e.g. Unlimited group workout classes"
                error={errors.features}
              />

              <StringListEditor
                label="Member Benefits"
                values={draft.benefits}
                onChange={(next) => updateField('benefits', next)}
                placeholder="e.g. Priority slot scheduling"
              />

              <FormField
                label="Included Facilities (Linked to Public Facility Pages)"
                hint="Select facilities included with this membership plan."
              >
                <div className="admin-check-grid">
                  {availableFacilities.map((fac) => {
                    const checked = draft.facilitiesIncluded.includes(fac.name)
                    return (
                      <label
                        key={fac.id}
                        className={`admin-check-chip ${checked ? 'is-checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleFacilityInclusion(fac.name)}
                        />
                        <span>{fac.name}</span>
                      </label>
                    )
                  })}
                </div>
              </FormField>

              <StringListEditor
                label="Terms & Conditions"
                values={draft.termsAndConditions}
                onChange={(next) => updateField('termsAndConditions', next)}
                placeholder="e.g. Membership freeze & renewal rules"
              />
            </div>
          </section>
        </div>

        <div className="admin-form-side">
          <section className="admin-card">
            <h2 className="admin-card-title">Visibility & Featured Status</h2>
            <div className="admin-fields-stack">
              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.visible}
                  onChange={(event) => updateField('visible', event.target.checked)}
                />
                <span>
                  <strong>Published on Website</strong>
                  <small>Visible on Home, Plans, Programs, and Contact selector.</small>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={draft.highlighted}
                  onChange={(event) => updateField('highlighted', event.target.checked)}
                />
                <span>
                  <strong>Featured / Highlighted Tier</strong>
                  <small>Emphasizes card border & primary recommendation state.</small>
                </span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
