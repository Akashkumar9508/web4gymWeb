import { useState, type ChangeEvent } from 'react'
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react'
import { gymImages } from '@/data/gymConfig'
import { apiUploadMedia, isApiMode } from '@/services/apiClient'
import { FormField } from '@/admin/components/FormField'

const STOCK_IMAGE_OPTIONS = Object.entries(gymImages).map(([key, url]) => ({
  key,
  label: key
    .replace(/([A-Z])/g, ' $1')
    .replace(/(\d+)/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase())
    .trim(),
  url,
}))

const MAX_LOCAL_IMAGE_BYTES = 350 * 1024
const MAX_CLOUD_IMAGE_BYTES = 10 * 1024 * 1024

interface ImageUploaderProps {
  id: string
  label: string
  value: string
  onChange: (nextUrl: string) => void
  required?: boolean
  error?: string
  hint?: string
}

export function ImageUploader({
  id,
  label,
  value,
  onChange,
  required = false,
  error,
  hint = isApiMode()
    ? 'Enter an image URL, pick a studio preset, or upload directly to Cloudinary via the backend API.'
    : 'Enter an external image URL, choose a bundled studio preset, or preview a local file (browser storage).',
}: ImageUploaderProps) {
  const [uploadError, setUploadError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, WEBP, AVIF, SVG).')
      return
    }

    if (isApiMode()) {
      if (file.size > MAX_CLOUD_IMAGE_BYTES) {
        setUploadError('Image exceeds the 10 MB Cloudinary upload limit.')
        return
      }
      setUploadError('')
      setUploading(true)
      try {
        const uploaded = await apiUploadMedia(file, 'cms')
        setPreviewFailed(false)
        onChange(uploaded.secureUrl)
      } catch (err) {
        setUploadError(err instanceof Error ? err.message : 'Unable to upload image.')
      } finally {
        setUploading(false)
      }
      return
    }

    if (file.size > MAX_LOCAL_IMAGE_BYTES) {
      setUploadError(
        'Demo browser storage keeps images under 350 KB. Use an image URL or compressed photo.',
      )
      return
    }
    setUploadError('')
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewFailed(false)
        onChange(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <FormField
      label={label}
      htmlFor={id}
      required={required}
      error={error || uploadError}
      hint={hint}
    >
      <div className="admin-image-uploader">
        <div className="admin-image-preview">
          {value && !previewFailed ? (
            <img
              src={value}
              alt={`${label} preview`}
              onLoad={() => setPreviewFailed(false)}
              onError={() => setPreviewFailed(true)}
            />
          ) : (
            <div className="admin-image-placeholder">
              <ImageIcon size={24} />
              <span>{previewFailed ? 'Preview unavailable' : 'No image selected'}</span>
            </div>
          )}
        </div>

        <div className="admin-image-controls">
          <input
            id={id}
            type="text"
            className="admin-input"
            value={value}
            onChange={(event) => {
              setPreviewFailed(false)
              setUploadError('')
              onChange(event.target.value)
            }}
            placeholder="https://images.pexels.com/..."
          />

          <div className="admin-image-actions">
            <select
              className="admin-input"
              aria-label={`Select preset image for ${label}`}
              value={STOCK_IMAGE_OPTIONS.some((opt) => opt.url === value) ? value : ''}
              onChange={(event) => {
                if (!event.target.value) return
                setPreviewFailed(false)
                setUploadError('')
                onChange(event.target.value)
              }}
            >
              <option value="">Choose studio asset preset...</option>
              {STOCK_IMAGE_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.url}>
                  {opt.label}
                </option>
              ))}
            </select>

            <label className="admin-btn admin-btn--secondary admin-upload-btn">
              <Upload size={14} /> {uploading ? 'Uploading...' : isApiMode() ? 'Upload Image' : 'Local preview'}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileSelect(e)}
                disabled={uploading}
                hidden
              />
            </label>
          </div>
        </div>
      </div>
    </FormField>
  )
}

export function MultiImageEditor({
  label,
  values,
  onChange,
  hint = 'Additional image URLs rendered in the detail page thumbnail gallery.',
}: {
  label: string
  values: string[]
  onChange: (next: string[]) => void
  hint?: string
}) {
  const [draftUrl, setDraftUrl] = useState('')

  function addUrl(urlToAdd: string) {
    const clean = urlToAdd.trim()
    if (!clean) return
    if (values.includes(clean)) {
      setDraftUrl('')
      return
    }
    onChange([...values, clean])
    setDraftUrl('')
  }

  return (
    <FormField label={label} hint={hint}>
      <div className="admin-multi-images">
        {values.length > 0 && (
          <div className="admin-multi-grid">
            {values.map((url, idx) => (
              <div key={`${url}-${idx}`} className="admin-multi-thumb">
                <img src={url} alt={`Gallery item ${idx + 1}`} />
                <button
                  type="button"
                  className="admin-multi-remove"
                  onClick={() => onChange(values.filter((_, i) => i !== idx))}
                  aria-label={`Remove additional image ${idx + 1}`}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="admin-image-actions">
          <input
            type="url"
            className="admin-input"
            value={draftUrl}
            placeholder="Paste additional image URL..."
            onChange={(event) => setDraftUrl(event.target.value)}
          />
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => addUrl(draftUrl)}
          >
            <Plus size={14} /> Add URL
          </button>
          <select
            className="admin-input"
            aria-label={`Append preset to ${label}`}
            value=""
            onChange={(event) => {
              if (event.target.value) addUrl(event.target.value)
            }}
          >
            <option value="">+ Add preset photo...</option>
            {STOCK_IMAGE_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.url}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </FormField>
  )
}
