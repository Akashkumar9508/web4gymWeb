import { facilitiesData } from '@/data/facilities'
import { resolveStatic } from '@/services/apiClient'
import type { FacilityItemDto } from '@/types/gym'

export const facilitiesService = {
  getAll: async (): Promise<FacilityItemDto[]> => resolveStatic(facilitiesData),

  getBySlug: async (slug: string): Promise<FacilityItemDto | undefined> =>
    resolveStatic(facilitiesData.find((item) => item.slug === slug)),

  getRelated: async (slug: string, limit = 3): Promise<FacilityItemDto[]> =>
    resolveStatic(facilitiesData.filter((item) => item.slug !== slug).slice(0, limit)),
}
