import { useState, type FormEvent } from 'react'
import { Plus, Save, Trash2, X } from 'lucide-react'
import { FormField, SlugField, StringListEditor } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { slugifyText } from '@/admin/services/adminDataService'
import { gymImages } from '@/data/gymConfig'
import type { TrainerProfileDto, TrainerSocialLinkDto } from '@/types/gym'

interface TrainerFormProps {
  initial?: TrainerProfileDto | null
  saving?: boolean
  onSave: (payload: Omit<TrainerProfileDto, 'id' | 'updatedAt'>) => Promise<void>
  onCancel: () => void
}

export function TrainerForm({ initial, saving = false, onSave, onCancel }: TrainerFormProps) {
  const isEdit = Boolean(initial)
  const [name, setName] = useState(initial?.name ?? '')
  const [slug, setSlug] = useState(initial?.slug ?? '')
  const [role, setRole] = useState(initial?.role ?? '')
  const [specialty, setSpecialty] = useState(initial?.specialty ?? '')
  const [experience, setExperience] = useState(initial?.experience ?? '')
  const [bio, setBio] = useState(initial?.bio ?? '')
  const [certifications, setCertifications] = useState<string[]>(initial?.certifications ?? [])
  const [image, setImage] = useState(initial?.image ?? gymImages.coachPortrait1)
  const [alt, setAlt] = useState(initial?.alt ?? '')
  const [socials, setSocials] = useState<TrainerSocialLinkDto[]>(initial?.socials ?? [])
  const [visible, setVisible] = useState(initial ? initial.visible !== false : true)
  const [featured, setFeatured] = useState(Boolean(initial?.featured))
  const [errors, setErrors] = useState<Record<string, string>>({})

  function addSocialRow() {
    setSocials((prev) => [...prev, { label: 'Instagram', url: '' }])
  }

  function updateSocialRow(index: number, field: keyof TrainerSocialLinkDto, val: string) {
    setSocials((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: val } : row)),
    )
  }

  function removeSocialRow(index: number) {
    setSocials((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!name.trim()) nextErrors.name = 'Trainer name is required.'
    const cleanSlug = slugifyText(slug || name)
    if (!cleanSlug) nextErrors.slug = 'Unique URL slug is required.'
    if (!role.trim()) nextErrors.role = 'Coach role is required.'
    if (!specialty.trim()) nextErrors.specialty = 'Specialization is required.'
    if (!image.trim()) nextErrors.image = 'Profile photo is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    await onSave({
      name: name.trim(),
      slug: cleanSlug,
      role: role.trim(),
      specialty: specialty.trim(),
      experience: experience.trim() || undefined,
      bio: bio.trim() || specialty.trim(),
      certifications,
      image: image.trim(),
      alt: alt.trim() || `${name.trim()} — ${role.trim()}`,
      socials: socials.filter((s) => s.label.trim() && s.url.trim()),
      visible,
      featured,
    })
  }

  return (
    <div
      className="admin-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trainer-form-title"
      onClick={onCancel}
    >
      <div className="admin-modal admin-modal--lg" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h2 id="trainer-form-title">{isEdit ? 'Edit Trainer Profile' : 'Add Trainer'}</h2>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={onCancel}
            aria-label="Close trainer form"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="admin-modal-body" noValidate>
          <div className="admin-fields-stack">
            <div className="admin-two-col">
              <FormField label="Trainer Name" htmlFor="tr-name" required error={errors.name}>
                <input
                  id="tr-name"
                  type="text"
                  className="admin-input"
                  value={name}
                  onChange={(event) => {
                    const next = event.target.value
                    setName(next)
                    if (!isEdit) setSlug(slugifyText(next))
                  }}
                  placeholder="e.g. Trainer Name (Sample Profile)"
                />
              </FormField>

              <FormField label="Role / Title" htmlFor="tr-role" required error={errors.role}>
                <input
                  id="tr-role"
                  type="text"
                  className="admin-input"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  placeholder="e.g. Head Strength Coach"
                />
              </FormField>
            </div>

            <SlugField
              id="tr-slug"
              value={slug}
              sourceTitle={name}
              onChange={setSlug}
              error={errors.slug}
            />

            <div className="admin-two-col">
              <FormField
                label="Specializations"
                htmlFor="tr-specialty"
                required
                error={errors.specialty}
              >
                <input
                  id="tr-specialty"
                  type="text"
                  className="admin-input"
                  value={specialty}
                  onChange={(event) => setSpecialty(event.target.value)}
                />
              </FormField>

              <FormField label="Experience (Optional)" htmlFor="tr-exp">
                <input
                  id="tr-exp"
                  type="text"
                  className="admin-input"
                  value={experience}
                  onChange={(event) => setExperience(event.target.value)}
                  placeholder="e.g. 6+ Years Coaching (Sample)"
                />
              </FormField>
            </div>

            <FormField label="Biography" htmlFor="tr-bio">
              <textarea
                id="tr-bio"
                className="admin-input"
                rows={3}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
              />
            </FormField>

            <ImageUploader
              id="tr-photo"
              label="Profile Photo"
              value={image}
              onChange={setImage}
              required
              error={errors.image}
            />

            <FormField label="Photo Alt Text" htmlFor="tr-alt">
              <input
                id="tr-alt"
                type="text"
                className="admin-input"
                value={alt}
                onChange={(event) => setAlt(event.target.value)}
              />
            </FormField>

            <StringListEditor
              label="Certifications (Sample / Verified)"
              values={certifications}
              onChange={setCertifications}
              placeholder="e.g. Certified Personal Trainer (Sample)"
            />

            <FormField label="Social Links">
              <div className="admin-list-editor">
                {socials.map((soc, idx) => (
                  <div key={idx} className="admin-list-row">
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="Label (Instagram)"
                      value={soc.label}
                      onChange={(e) => updateSocialRow(idx, 'label', e.target.value)}
                    />
                    <input
                      type="url"
                      className="admin-input"
                      placeholder="https://..."
                      value={soc.url}
                      onChange={(e) => updateSocialRow(idx, 'url', e.target.value)}
                    />
                    <button
                      type="button"
                      className="admin-icon-btn admin-icon-btn--danger"
                      onClick={() => removeSocialRow(idx)}
                      aria-label="Remove social link"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary admin-btn--sm"
                  onClick={addSocialRow}
                >
                  <Plus size={14} /> Add Social Link
                </button>
              </div>
            </FormField>

            <div className="admin-two-col">
              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={visible}
                  onChange={(e) => setVisible(e.target.checked)}
                />
                <span>
                  <strong>Published on About & Programs</strong>
                </span>
              </label>

              <label className="admin-switch-row">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <span>
                  <strong>Featured Coach</strong>
                </span>
              </label>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn--secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
              <Save size={15} /> {saving ? 'Saving...' : isEdit ? 'Save Trainer' : 'Add Trainer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
