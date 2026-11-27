import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'
import { adminDataService } from '@/admin/services/adminDataService'
import { useSiteConfig } from '@/lib/site-config-context'
import { useTheme } from '@/lib/theme-context'
import type { ThemeId } from '@/types/gym'

export function AdminThemeSelector({ showSettingsLink = true }: { showSettingsLink?: boolean }) {
  const { theme, setTheme, presets } = useTheme()
  const { config, reload } = useSiteConfig()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  const activePreset = presets.find((p) => p.id === theme) ?? presets[0]

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  async function handleSelectPreset(presetId: ThemeId) {
    setTheme(presetId)
    setOpen(false)
    try {
      await adminDataService.settings.update({
        theme: {
          ...config.theme,
          defaultTheme: presetId,
          customColors: {
            ...config.theme.customColors,
            enabled: false,
          },
        },
      })
      await reload()
    } catch {
      // keep instant client theme state even if localStorage write fails
    }
  }

  return (
    <div className="admin-theme-selector" ref={wrapRef}>
      <button
        type="button"
        className="admin-btn admin-btn--secondary admin-btn--sm admin-theme-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Select website theme (current: ${activePreset.name})`}
      >
        <span
          className="admin-theme-dot"
          style={{ backgroundColor: activePreset.swatchPrimary }}
          aria-hidden="true"
        />
        <Palette size={13} aria-hidden="true" />
        <span className="admin-theme-trigger-label">{activePreset.name}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>

      {open && (
        <div className="admin-theme-menu" role="menu" aria-label="Theme presets">
          <div className="admin-theme-menu-head">
            <span>Theme Presets</span>
            <small>Updates Admin &amp; Public Site</small>
          </div>
          <div className="admin-theme-menu-list">
            {presets.map((preset) => {
              const selected = preset.id === theme && !config.theme.customColors.enabled
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  className={`admin-theme-menu-item ${selected ? 'is-selected' : ''}`}
                  onClick={() => void handleSelectPreset(preset.id)}
                >
                  <span className="admin-preset-swatches" aria-hidden="true">
                    <span style={{ background: preset.swatchPrimary }} />
                    <span style={{ background: preset.swatchBackground }} />
                    <span style={{ background: preset.swatchAccent }} />
                  </span>
                  <span className="admin-theme-item-copy">
                    <strong>{preset.name}</strong>
                    <small>{preset.subtitle}</small>
                  </span>
                  {selected && <Check size={14} className="admin-theme-check" />}
                </button>
              )
            })}
          </div>
          {showSettingsLink && (
            <Link
              to="/admin/settings"
              className="admin-theme-menu-footer"
              onClick={() => setOpen(false)}
            >
              Custom palette &amp; SEO settings →
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
