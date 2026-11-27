import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { FacilityItemDto } from '@/types/gym'

function filterVisible(items: FacilityItemDto[]): FacilityItemDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const facilitiesService = {
  getAll: async (): Promise<FacilityItemDto[]> =>
    filterVisible(await collectionRepositories.facilities.getAll()),

  getBySlug: async (slug: string): Promise<FacilityItemDto | undefined> => {
    const items = filterVisible(await collectionRepositories.facilities.getAll())
    return items.find((item) => item.slug === slug)
  },

  getRelated: async (slug: string, limit = 3): Promise<FacilityItemDto[]> => {
    const items = filterVisible(await collectionRepositories.facilities.getAll())
    return items.filter((item) => item.slug !== slug).slice(0, limit)
  },
}
