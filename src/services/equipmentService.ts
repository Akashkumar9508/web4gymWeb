import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { EquipmentCategory, EquipmentItemDto } from '@/types/gym'

export const EQUIPMENT_CATEGORIES: ReadonlyArray<'All' | EquipmentCategory> = [
  'All',
  'Chest',
  'Back',
  'Shoulder',
  'Legs',
  'Arms',
  'Cardio',
  'Functional Training',
]

function filterVisible(items: EquipmentItemDto[]): EquipmentItemDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const equipmentService = {
  getAll: async (): Promise<EquipmentItemDto[]> =>
    filterVisible(await collectionRepositories.equipment.getAll()),

  getBySlug: async (slug: string): Promise<EquipmentItemDto | undefined> => {
    const items = filterVisible(await collectionRepositories.equipment.getAll())
    return items.find((item) => item.slug === slug)
  },

  getByCategory: async (category: EquipmentCategory): Promise<EquipmentItemDto[]> => {
    const items = filterVisible(await collectionRepositories.equipment.getAll())
    return items.filter((item) => item.category === category)
  },

  getRelated: async (slug: string, limit = 3): Promise<EquipmentItemDto[]> => {
    const items = filterVisible(await collectionRepositories.equipment.getAll())
    const current = items.find((item) => item.slug === slug)
    const others = items.filter((item) => item.slug !== slug)
    if (!current) return others.slice(0, limit)
    const sameCategory = others.filter((item) => item.category === current.category)
    const fallback = others.filter((item) => item.category !== current.category)
    return [...sameCategory, ...fallback].slice(0, limit)
  },
}
