import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Palette, Check, X } from 'lucide-react'
import { animateThemePanel, attachButtonAnimations } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useTheme } from '@/lib/theme-context'

export function ThemeSwitcher() {
  const { pathname } = useLocation()
  const { config } = useSiteConfig()
  const { theme, setTheme, presets } = useTheme()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useGSAP(
    (_context, contextSafe) => {
      const mmButtons = attachButtonAnimations(containerRef.current, contextSafe)
      return () => {
        mmButtons?.revert()
      }
    },
    { scope: containerRef },
  )

  useGSAP(
    () => {
      if (!open) return
      const mmPanel = animateThemePanel(panelRef.current)
      return () => {
        mmPanel?.revert()
      }
    },
    { scope: panelRef, dependencies: [open], revertOnUpdate: true },
  )

  if (pathname.startsWith('/admin') || !config.theme.showSwitcher) {
    return null
  }

  const activePreset = presets.find((preset) => preset.id === theme) ?? presets[0]

  return (
    <div className="theme-switcher" ref={containerRef} aria-label="Theme preset switcher">
      {open && (
        <div
          className="theme-switcher-panel"
          ref={panelRef}
          role="dialog"
          aria-label="Choose a brand theme"
        >
          <div className="theme-switcher-header">
            <div>
              <span className="theme-switcher-eyebrow">Theme Presets</span>
              <p>Live white-label preview</p>
            </div>
            <button
              type="button"
              className="theme-switcher-close"
              onClick={() => setOpen(false)}
              aria-label="Close theme switcher"
            >
              <X size={16} />
            </button>
          </div>
          <div className="theme-switcher-list">
            {presets.map((preset) => {
              const isSelected = preset.id === theme
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`theme-option ${isSelected ? 'theme-option--active' : ''}`}
                  onClick={() => {
                    setTheme(preset.id)
                    setOpen(false)
                  }}
                  aria-pressed={isSelected}
                >
                  <span className="theme-swatches" aria-hidden="true">
                    <span style={{ backgroundColor: preset.swatchPrimary }} />
                    <span style={{ backgroundColor: preset.swatchBackground }} />
                    <span style={{ backgroundColor: preset.swatchAccent }} />
                  </span>
                  <span className="theme-option-copy">
                    <strong>{preset.name}</strong>
                    <small>{preset.subtitle}</small>
                  </span>
                  {isSelected && <Check size={14} className="theme-option-check" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
      <button
        type="button"
        className="theme-switcher-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Change theme (currently ${activePreset.name})`}
      >
        <Palette size={15} />
        <span>Theme: {activePreset.name}</span>
      </button>
    </div>
  )
}
