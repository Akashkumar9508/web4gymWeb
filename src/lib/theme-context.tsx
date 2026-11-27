import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Context,
  type ReactNode,
} from 'react'
import { gymConfig, themePresets } from '@/data/gymConfig'
import { useOptionalSiteConfig } from '@/lib/site-config-context'
import type { ThemeId, ThemePresetDto } from '@/types/gym'

const STORAGE_KEY = 'gym-template-theme'
const THEME_CTX_KEY = '__GYM_THEME_CONTEXT__'
const globalThemeHolder = globalThis as Record<string, unknown>

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  presets: ThemePresetDto[]
}

const ThemeContext: Context<ThemeContextValue | null> =
  (globalThemeHolder[THEME_CTX_KEY] as Context<ThemeContextValue | null> | undefined) ??
  createContext<ThemeContextValue | null>(null)

globalThemeHolder[THEME_CTX_KEY] = ThemeContext

function isValidThemeId(value: string | null): value is ThemeId {
  return themePresets.some((preset) => preset.id === value)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const siteConfigCtx = useOptionalSiteConfig()
  const activeConfig = siteConfigCtx?.config ?? gymConfig

  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') {
      return activeConfig.theme.defaultTheme
    }
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isValidThemeId(stored) ? stored : activeConfig.theme.defaultTheme
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored && isValidThemeId(activeConfig.theme.defaultTheme)) {
      setTheme(activeConfig.theme.defaultTheme)
    }
  }, [activeConfig.theme.defaultTheme])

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
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        presets: activeConfig.theme.presets.length ? activeConfig.theme.presets : themePresets,
      }}
    >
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
