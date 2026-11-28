import { useEffect, useState, type FormEvent } from 'react'
import { Download, ExternalLink, Palette, Plus, RotateCcw, Save, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { FormField } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { useToast } from '@/admin/components/ToastProvider'
import { adminDataService } from '@/admin/services/adminDataService'
import { extractGoogleMapsEmbedSrc } from '@/lib/maps'
import { useSiteConfig } from '@/lib/site-config-context'
import { useTheme } from '@/lib/theme-context'
import type { GymConfigDto, ThemeId } from '@/types/gym'

type SettingsTab = 'general' | 'theme' | 'seo' | 'contact'

export default function WebsiteSettings() {
  const { config, reload } = useSiteConfig()
  const { setTheme } = useTheme()
  const { showToast } = useToast()

  const [tab, setTab] = useState<SettingsTab>('general')
  const [draft, setDraft] = useState<GymConfigDto>(config)
  const [saving, setSaving] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    setDraft(config)
  }, [config])

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    if (!draft.brand.name.trim()) {
      showToast('Gym name cannot be empty.', 'error')
      setTab('general')
      return
    }
    setSaving(true)
    try {
      await adminDataService.settings.update(draft)
      setTheme(draft.theme.defaultTheme)
      await reload()
      showToast('Website branding, theme & SEO settings saved live.')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save settings.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleResetSettings() {
    setSaving(true)
    try {
      const restored = await adminDataService.settings.reset()
      setDraft(restored)
      setTheme(restored.theme.defaultTheme)
      await reload()
      setConfirmReset(false)
      showToast('Website settings reset to demo defaults.')
    } finally {
      setSaving(false)
    }
  }

  async function handleExportBackup() {
    const json = await adminDataService.exportAllJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `gym-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    showToast('Downloaded JSON backup snapshot.')
  }

  const previewThemeColors = draft.theme.customColors.enabled
    ? {
        bg: draft.theme.customColors.background,
        primary: draft.theme.customColors.primary,
        accent: draft.theme.customColors.accent,
        heading: draft.theme.customColors.heading,
        body: draft.theme.customColors.bodyText,
        btnBg: draft.theme.customColors.buttonBg,
        btnText: draft.theme.customColors.buttonText,
      }
    : (() => {
        const preset =
          draft.theme.presets.find((p) => p.id === draft.theme.defaultTheme) ??
          draft.theme.presets[0]
        return {
          bg: preset.swatchBackground === '#ffffff' ? '#111827' : preset.swatchBackground,
          primary: preset.swatchPrimary,
          accent: preset.swatchPrimary,
          heading: '#ffffff',
          body: '#d4d4d4',
          btnBg: preset.swatchPrimary,
          btnText: '#ffffff',
        }
      })()

  return (
    <form className="admin-form-page" onSubmit={handleSave} noValidate>
      <div className="admin-page-head">
        <div>
          <h1>Website Branding & Settings</h1>
          <p>
            Configure gym identity, color theme presets, custom palette overrides, SEO tags, and
            contact channels synced site-wide.
          </p>
        </div>
        <div className="admin-head-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => void handleExportBackup()}
          >
            <Download size={15} /> Export JSON
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={15} /> Reset Defaults
          </button>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      <div className="admin-tabs" role="tablist" aria-label="Settings sections">
        {(
          [
            { id: 'general', label: 'General & Branding' },
            { id: 'theme', label: 'Theme & Live Preview' },
            { id: 'seo', label: 'SEO Metadata' },
            { id: 'contact', label: 'Contact & Hours' },
          ] as Array<{ id: SettingsTab; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`admin-tab ${tab === item.id ? 'is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'general' && (
        <div className="admin-form-grid">
          <div className="admin-form-col">
            <section className="admin-card">
              <h2 className="admin-card-title">Gym Identity</h2>
              <div className="admin-fields-stack">
                <div className="admin-two-col">
                  <FormField label="Gym Full Name" htmlFor="set-name" required>
                    <input
                      id="set-name"
                      type="text"
                      className="admin-input"
                      value={draft.brand.name}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, name: e.target.value },
                        }))
                      }
                    />
                  </FormField>

                  <FormField label="Monogram Mark (2–3 letters)" htmlFor="set-mono">
                    <input
                      id="set-mono"
                      type="text"
                      maxLength={4}
                      className="admin-input"
                      value={draft.brand.monogram}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, monogram: e.target.value.toUpperCase() },
                        }))
                      }
                    />
                  </FormField>
                </div>

                <div className="admin-two-col">
                  <FormField label="Logo Prefix Word" htmlFor="set-prefix">
                    <input
                      id="set-prefix"
                      type="text"
                      className="admin-input"
                      value={draft.brand.namePrefix}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, namePrefix: e.target.value },
                        }))
                      }
                    />
                  </FormField>
                  <FormField label="Logo Highlight Word" htmlFor="set-hl">
                    <input
                      id="set-hl"
                      type="text"
                      className="admin-input"
                      value={draft.brand.nameHighlight}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, nameHighlight: e.target.value },
                        }))
                      }
                    />
                  </FormField>
                </div>

                <div className="admin-two-col">
                  <FormField label="Header Tagline" htmlFor="set-tagline">
                    <input
                      id="set-tagline"
                      type="text"
                      className="admin-input"
                      value={draft.brand.tagline}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, tagline: e.target.value },
                        }))
                      }
                    />
                  </FormField>
                  <FormField label="Navbar Primary CTA" htmlFor="set-cta">
                    <input
                      id="set-cta"
                      type="text"
                      className="admin-input"
                      value={draft.headerCtaLabel}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, headerCtaLabel: e.target.value }))
                      }
                    />
                  </FormField>
                </div>

                <FormField label="Footer Copyright Line" htmlFor="set-copy">
                  <input
                    id="set-copy"
                    type="text"
                    className="admin-input"
                    value={draft.brand.copyright}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        brand: { ...prev.brand, copyright: e.target.value },
                      }))
                    }
                  />
                </FormField>
              </div>
            </section>

            <section className="admin-card">
              <h2 className="admin-card-title">Social Media Links</h2>
              <div className="admin-fields-stack">
                {draft.contact.socials.map((soc, idx) => (
                  <div key={idx} className="admin-list-row">
                    <input
                      type="text"
                      className="admin-input"
                      value={soc.label}
                      placeholder="Platform (e.g. Instagram)"
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            socials: prev.contact.socials.map((s, i) =>
                              i === idx ? { ...s, label: e.target.value } : s,
                            ),
                          },
                        }))
                      }
                    />
                    <input
                      type="text"
                      className="admin-input"
                      value={soc.href}
                      placeholder="https://instagram.com/..."
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            socials: prev.contact.socials.map((s, i) =>
                              i === idx ? { ...s, href: e.target.value } : s,
                            ),
                          },
                        }))
                      }
                    />
                    <button
                      type="button"
                      className="admin-icon-btn admin-icon-btn--danger"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            socials: prev.contact.socials.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      aria-label="Remove social link"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary admin-btn--sm"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        socials: [...prev.contact.socials, { label: '', href: '' }],
                      },
                    }))
                  }
                >
                  <Plus size={14} /> Add Social Link
                </button>
              </div>
            </section>
          </div>

          <div className="admin-form-side">
            <section className="admin-card">
              <h2 className="admin-card-title">Logo & Favicon</h2>
              <div className="admin-fields-stack">
                <ImageUploader
                  id="set-logo"
                  label="Custom Brand Logo (Optional)"
                  value={draft.brand.logoSrc}
                  onChange={(val) =>
                    setDraft((prev) => ({
                      ...prev,
                      brand: { ...prev.brand, logoSrc: val },
                    }))
                  }
                  hint="Leave blank to render the dynamic geometric monogram badge."
                />

                <ImageUploader
                  id="set-favicon"
                  label="Browser Favicon URL (Optional)"
                  value={draft.brand.faviconSrc}
                  onChange={(val) =>
                    setDraft((prev) => ({
                      ...prev,
                      brand: { ...prev.brand, faviconSrc: val },
                    }))
                  }
                  hint="Leave blank to use default /icon.svg."
                />
              </div>
            </section>
          </div>
        </div>
      )}

      {tab === 'theme' && (
        <div className="admin-form-grid">
          <div className="admin-form-col">
            <section className="admin-card">
              <h2 className="admin-card-title">Theme Presets</h2>
              <div className="admin-preset-grid">
                {draft.theme.presets.map((preset) => {
                  const selected = draft.theme.defaultTheme === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`admin-preset-card ${selected ? 'is-selected' : ''}`}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          theme: {
                            ...prev.theme,
                            defaultTheme: preset.id as ThemeId,
                          },
                        }))
                      }
                    >
                      <div className="admin-preset-swatches">
                        <span style={{ background: preset.swatchPrimary }} />
                        <span style={{ background: preset.swatchBackground }} />
                        <span style={{ background: preset.swatchAccent }} />
                      </div>
                      <div>
                        <strong>{preset.name}</strong>
                        <small>{preset.subtitle}</small>
                      </div>
                    </button>
                  )
                })}
              </div>

              <label className="admin-switch-row" style={{ marginTop: 18 }}>
                <input
                  type="checkbox"
                  checked={draft.theme.showSwitcher}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, showSwitcher: e.target.checked },
                    }))
                  }
                />
                <span>
                  <strong>Show Public Theme Switcher Widget</strong>
                  <small>Displays floating theme preview toggle on the public site.</small>
                </span>
              </label>
            </section>

            <section className="admin-card">
              <h2 className="admin-card-title">Custom Color Override</h2>
              <label className="admin-switch-row" style={{ marginBottom: 16 }}>
                <input
                  type="checkbox"
                  checked={draft.theme.customColors.enabled}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      theme: {
                        ...prev.theme,
                        customColors: {
                          ...prev.theme.customColors,
                          enabled: e.target.checked,
                        },
                      },
                    }))
                  }
                />
                <span>
                  <strong>Enable Custom Brand Colors</strong>
                  <small>
                    Overrides CSS theme variables (`--color-primary`, `--color-background`, buttons)
                    across the public website when enabled.
                  </small>
                </span>
              </label>

              <div className="admin-color-grid">
                {(
                  [
                    { key: 'primary', label: 'Primary Color' },
                    { key: 'secondary', label: 'Secondary Color' },
                    { key: 'accent', label: 'Accent Color' },
                    { key: 'background', label: 'Background Color' },
                    { key: 'heading', label: 'Heading Color' },
                    { key: 'bodyText', label: 'Body Text Color' },
                    { key: 'buttonBg', label: 'Button Background' },
                    { key: 'buttonText', label: 'Button Text' },
                  ] as const
                ).map(({ key, label }) => (
                  <div key={key} className="admin-color-picker">
                    <label htmlFor={`color-${key}`}>{label}</label>
                    <div className="admin-color-row">
                      <input
                        id={`color-${key}`}
                        type="color"
                        value={draft.theme.customColors[key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              customColors: {
                                ...prev.theme.customColors,
                                [key]: e.target.value,
                              },
                            },
                          }))
                        }
                      />
                      <input
                        type="text"
                        className="admin-input"
                        value={draft.theme.customColors[key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              customColors: {
                                ...prev.theme.customColors,
                                [key]: e.target.value,
                              },
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="admin-form-side">
            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-card-title">
                  <Palette size={16} /> Live Theme Preview
                </h2>
              </div>
              <div
                className="admin-theme-preview-box"
                style={{
                  backgroundColor: previewThemeColors.bg,
                  color: previewThemeColors.body,
                  borderColor: previewThemeColors.primary,
                }}
              >
                <span
                  className="admin-preview-eyebrow"
                  style={{ color: previewThemeColors.accent }}
                >
                  {draft.brand.tagline}
                </span>
                <h3 style={{ color: previewThemeColors.heading }}>
                  {draft.brand.namePrefix}{' '}
                  <em style={{ color: previewThemeColors.accent, fontStyle: 'normal' }}>
                    {draft.brand.nameHighlight}
                  </em>
                </h3>
                <p style={{ color: previewThemeColors.body }}>
                  Sample hero preview reflecting your selected preset or custom colors before
                  publishing.
                </p>
                <div className="admin-preview-actions">
                  <span
                    className="admin-preview-btn"
                    style={{
                      backgroundColor: previewThemeColors.btnBg,
                      color: previewThemeColors.btnText,
                    }}
                  >
                    {draft.headerCtaLabel} ↗
                  </span>
                  <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-preview-link"
                    style={{ color: previewThemeColors.heading }}
                  >
                    Open Public Site <ExternalLink size={12} />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {tab === 'seo' && (
        <section className="admin-card">
          <h2 className="admin-card-title">Global SEO Settings</h2>
          <div className="admin-fields-stack">
            <FormField label="Default Website Title" htmlFor="seo-title">
              <input
                id="seo-title"
                type="text"
                className="admin-input"
                value={draft.seo.defaultTitle}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    seo: { ...prev.seo, defaultTitle: e.target.value },
                    pageMeta: {
                      ...prev.pageMeta,
                      home: { ...prev.pageMeta.home, title: e.target.value },
                    },
                  }))
                }
              />
            </FormField>

            <FormField label="Homepage & Default Meta Description" htmlFor="seo-desc">
              <textarea
                id="seo-desc"
                className="admin-input"
                rows={3}
                value={draft.seo.metaDescription}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    seo: { ...prev.seo, metaDescription: e.target.value },
                    pageMeta: {
                      ...prev.pageMeta,
                      home: { ...prev.pageMeta.home, description: e.target.value },
                    },
                  }))
                }
              />
            </FormField>

            <FormField label="Default Keywords" htmlFor="seo-kw">
              <input
                id="seo-kw"
                type="text"
                className="admin-input"
                value={draft.seo.keywords}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    seo: { ...prev.seo, keywords: e.target.value },
                  }))
                }
              />
            </FormField>

            <ImageUploader
              id="seo-og"
              label="Open Graph Share Image"
              value={draft.seo.ogImage}
              onChange={(val) =>
                setDraft((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, ogImage: val },
                }))
              }
            />
          </div>
        </section>
      )}

      {tab === 'contact' && (
        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">Contact Information & Opening Hours</h2>
              <p>Updates header/footer links, `/contact`, FAQ WhatsApp CTA, and About.</p>
            </div>
            <Link to="/admin/contact" className="admin-btn admin-btn--secondary admin-btn--sm">
              View Demo Inquiries →
            </Link>
          </div>
          <div className="admin-fields-stack">
            <div className="admin-two-col">
              <FormField label="Contact Email" htmlFor="cnt-email">
                <input
                  id="cnt-email"
                  type="email"
                  className="admin-input"
                  value={draft.contact.email}
                  onChange={(e) => {
                    const email = e.target.value
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email, emailHref: `mailto:${email}` },
                    }))
                  }}
                />
              </FormField>

              <FormField label="Display Phone Number" htmlFor="cnt-phone">
                <input
                  id="cnt-phone"
                  type="text"
                  className="admin-input"
                  value={draft.contact.phone}
                  onChange={(e) => {
                    const phone = e.target.value
                    const digits = phone.replace(/[^\d+]/g, '')
                    setDraft((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        phone,
                        phoneHref: digits ? `tel:${digits}` : prev.contact.phoneHref,
                      },
                    }))
                  }}
                />
              </FormField>
            </div>

            <div className="admin-two-col">
              <FormField label="WhatsApp Number (digits with country code)" htmlFor="cnt-wa">
                <input
                  id="cnt-wa"
                  type="text"
                  className="admin-input"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, whatsappNumber: e.target.value },
                    }))
                  }
                />
              </FormField>

              <FormField label="WhatsApp CTA Label" htmlFor="cnt-wa-lbl">
                <input
                  id="cnt-wa-lbl"
                  type="text"
                  className="admin-input"
                  value={draft.contact.whatsappLabel}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, whatsappLabel: e.target.value },
                    }))
                  }
                />
              </FormField>
            </div>

            <div className="admin-two-col">
              <FormField label="Address Line 1" htmlFor="cnt-addr1">
                <input
                  id="cnt-addr1"
                  type="text"
                  className="admin-input"
                  value={draft.contact.addressLine1}
                  onChange={(e) => {
                    const line1 = e.target.value
                    setDraft((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        addressLine1: line1,
                        address: `${line1}, ${prev.contact.addressLine2}`,
                      },
                    }))
                  }}
                />
              </FormField>

              <FormField label="City / Address Line 2" htmlFor="cnt-addr2">
                <input
                  id="cnt-addr2"
                  type="text"
                  className="admin-input"
                  value={draft.contact.addressLine2}
                  onChange={(e) => {
                    const line2 = e.target.value
                    setDraft((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        addressLine2: line2,
                        address: `${prev.contact.addressLine1}, ${line2}`,
                      },
                    }))
                  }}
                />
              </FormField>
            </div>

            <FormField label="Google Maps URL" htmlFor="cnt-maps">
              <input
                id="cnt-maps"
                type="url"
                className="admin-input"
                value={draft.contact.mapsHref}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, mapsHref: e.target.value },
                  }))
                }
              />
            </FormField>

            <FormField
              label="Google Maps Embed URL (or paste full <iframe> snippet)"
              htmlFor="cnt-maps-embed"
              hint="Displays the live interactive Google Map on the Contact page. Pasting Google Maps' <iframe> code automatically extracts the safe embed URL."
            >
              <input
                id="cnt-maps-embed"
                type="text"
                className="admin-input"
                placeholder="https://www.google.com/maps/embed?pb=..."
                value={draft.contact.mapsEmbedUrl ?? ''}
                onChange={(e) => {
                  const raw = e.target.value
                  const extracted = extractGoogleMapsEmbedSrc(raw)
                  setDraft((prev) => ({
                    ...prev,
                    contact: {
                      ...prev.contact,
                      mapsEmbedUrl: extracted || raw,
                    },
                  }))
                }}
              />
            </FormField>

            <div className="admin-two-col">
              <FormField label="Opening Hours Heading" htmlFor="cnt-hrs">
                <input
                  id="cnt-hrs"
                  type="text"
                  className="admin-input"
                  value={draft.contact.hours}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, hours: e.target.value },
                    }))
                  }
                />
              </FormField>

              <FormField label="Detailed Hours" htmlFor="cnt-hrs-det">
                <input
                  id="cnt-hrs-det"
                  type="text"
                  className="admin-input"
                  value={draft.contact.hoursDetail}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, hoursDetail: e.target.value },
                    }))
                  }
                />
              </FormField>
            </div>

            <FormField label="Landmark / Parking Note" htmlFor="cnt-landmark">
              <input
                id="cnt-landmark"
                type="text"
                className="admin-input"
                value={draft.contact.landmarkNote}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, landmarkNote: e.target.value },
                  }))
                }
              />
            </FormField>
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirmReset}
        title="Reset Website Branding & Settings?"
        description="Restore default white-label gym name, colors, SEO fields, and contact placeholders?"
        confirmLabel="Reset Settings"
        onConfirm={() => void handleResetSettings()}
        onCancel={() => setConfirmReset(false)}
      />
    </form>
  )
}
