import { equipmentData } from '@/data/equipment'
import { facilitiesData } from '@/data/facilities'
import { faqData } from '@/data/faq'
import { galleryData } from '@/data/gallery'
import { getWhatsAppHref, gymConfig, gymImages, themePresets } from '@/data/gymConfig'
import { planAddonsData, planComparisonData, plansData } from '@/data/plans'
import { programsData } from '@/data/programs'
import { testimonialsData } from '@/data/testimonials'
import { trainersData } from '@/data/trainers'

export type { ThemeId, ThemePresetDto as ThemePreset } from '@/types/gym'
export { themePresets, getWhatsAppHref, gymImages }

/**
 * Aggregated site configuration backed by dedicated modular data files in `src/data/`.
 * Keeps backwards compatibility for shared layout/brand consumers while separating
 * each business module cleanly for future ASP.NET Core Web API migration.
 */
export const siteConfig = {
  ...gymConfig,
  programs: programsData,
  memberships: plansData,
  planComparison: planComparisonData,
  planAddons: planAddonsData,
  equipmentCatalog: equipmentData,
  facilities: facilitiesData,
  trainers: trainersData,
  faqs: faqData,
  gallery: galleryData,
  testimonials: testimonialsData,
} as const
