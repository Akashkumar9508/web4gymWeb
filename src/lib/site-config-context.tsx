import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type Context,
  type ReactNode,
} from 'react'
import { gymConfig } from '@/data/gymConfig'
import {
  configRepository,
  safeReadObject,
  STORAGE_KEYS,
  subscribeDataChanges,
} from '@/services/repository'
import type { GymConfigDto } from '@/types/gym'

interface SiteConfigContextValue {
  config: GymConfigDto
  reload: () => Promise<void>
}

const CONTEXT_KEY = '__GYM_SITE_CONFIG_CONTEXT__'
const globalHolder = globalThis as Record<string, unknown>

const SiteConfigContext: Context<SiteConfigContextValue | null> =
  (globalHolder[CONTEXT_KEY] as Context<SiteConfigContextValue | null> | undefined) ??
  createContext<SiteConfigContextValue | null>(null)

globalHolder[CONTEXT_KEY] = SiteConfigContext

const CUSTOM_CSS_VAR_KEYS = [
  '--color-primary',
  '--color-secondary',
  '--color-accent',
  '--color-accent-on-dark',
  '--color-preloader-fg',
  '--color-background',
  '--color-surface',
  '--color-footer-bg',
  '--color-heading',
  '--color-text',
  '--color-button',
  '--color-button-text',
  '--color-brand-section-bg',
  '--primary',
  '--primary-foreground',
] as const

export function useOptionalSiteConfig(): SiteConfigContextValue | null {
  return useContext(SiteConfigContext)
}

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext)
  if (!ctx) {
    return {
      config: safeReadObject<GymConfigDto>(STORAGE_KEYS.config, gymConfig),
      reload: async () => {},
    }
  }
  return ctx
}

function applyThemeAndBrandDomEffects(config: GymConfigDto) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const custom = config.theme.customColors
  if (custom?.enabled) {
    root.style.setProperty('--color-primary', custom.primary)
    root.style.setProperty('--color-secondary', custom.secondary)
    root.style.setProperty('--color-accent', custom.accent)
    root.style.setProperty('--color-accent-on-dark', custom.accent)
    root.style.setProperty('--color-preloader-fg', custom.accent)
    root.style.setProperty('--color-background', custom.background)
    root.style.setProperty('--color-surface', custom.background)
    root.style.setProperty('--color-footer-bg', custom.background)
    root.style.setProperty('--color-heading', custom.heading)
    root.style.setProperty('--color-text', custom.bodyText)
    root.style.setProperty('--color-button', custom.buttonBg)
    root.style.setProperty('--color-button-text', custom.buttonText)
    root.style.setProperty('--color-brand-section-bg', custom.primary)
    root.style.setProperty('--primary', custom.primary)
    root.style.setProperty('--primary-foreground', custom.buttonText)
  } else {
    for (const key of CUSTOM_CSS_VAR_KEYS) {
      root.style.removeProperty(key)
    }
  }

  const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (iconLink) {
    iconLink.href = config.brand.faviconSrc || '/icon.svg'
  }

  if (config.seo?.keywords) {
    let metaKeywords = document.querySelector<HTMLMetaElement>('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.name = 'keywords'
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.content = config.seo.keywords
  }

  if (config.seo?.ogImage) {
    let ogImg = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
    if (!ogImg) {
      ogImg = document.createElement('meta')
      ogImg.setAttribute('property', 'og:image')
      document.head.appendChild(ogImg)
    }
    ogImg.content = config.seo.ogImage
  }
}

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<GymConfigDto>(() =>
    safeReadObject<GymConfigDto>(STORAGE_KEYS.config, gymConfig),
  )

  const reload = useCallback(async () => {
    try {
      const latest = await configRepository.get()
      setConfig(latest)
    } catch {
      // keep fallback config in state if backend is temporarily unreachable
    }
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  useEffect(() => {
    applyThemeAndBrandDomEffects(config)
  }, [config])

  useEffect(() => {
    return subscribeDataChanges((module) => {
      if (module === 'Settings' || module === 'all' || module === 'storage') {
        void reload()
      }
    })
  }, [reload])

  return (
    <SiteConfigContext.Provider value={{ config, reload }}>
      {children}
    </SiteConfigContext.Provider>
  )
}
