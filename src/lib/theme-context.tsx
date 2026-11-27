import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { siteConfig, themePresets, type ThemeId, type ThemePreset } from '@/config/site-config'

const STORAGE_KEY = 'gym-template-theme'

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  presets: ThemePreset[]
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function isValidThemeId(value: string | null): value is ThemeId {
  return themePresets.some((preset) => preset.id === value)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') {
      return siteConfig.theme.defaultTheme
    }
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isValidThemeId(stored) ? stored : siteConfig.theme.defaultTheme
  })

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)

    const computed = window.getComputedStyle(root)
    const metaThemeColor = computed.getPropertyValue('--theme-meta-color').trim()
    const colorScheme = computed.getPropertyValue('--color-scheme').trim()

    if (metaThemeColor) {
      const themeMeta = document.querySelector('meta[name="theme-color"]')
      if (themeMeta) {
        themeMeta.setAttribute('content', metaThemeColor)
      }
    }
    if (colorScheme) {
      const schemeMeta = document.querySelector('meta[name="color-scheme"]')
      if (schemeMeta) {
        schemeMeta.setAttribute('content', colorScheme)
      }
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, presets: themePresets }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
