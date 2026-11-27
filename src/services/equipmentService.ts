import { equipmentData } from '@/data/equipment'
import { resolveStatic } from '@/services/apiClient'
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

export const equipmentService = {
  getAll: async (): Promise<EquipmentItemDto[]> => resolveStatic(equipmentData),

  getBySlug: async (slug: string): Promise<EquipmentItemDto | undefined> =>
    resolveStatic(equipmentData.find((item) => item.slug === slug)),

  getByCategory: async (category: EquipmentCategory): Promise<EquipmentItemDto[]> =>
    resolveStatic(equipmentData.filter((item) => item.category === category)),

  getRelated: async (slug: string, limit = 3): Promise<EquipmentItemDto[]> => {
    const current = equipmentData.find((item) => item.slug === slug)
    const others = equipmentData.filter((item) => item.slug !== slug)
    if (!current) return resolveStatic(others.slice(0, limit))
    const sameCategory = others.filter((item) => item.category === current.category)
    const fallback = others.filter((item) => item.category !== current.category)
    return resolveStatic([...sameCategory, ...fallback].slice(0, limit))
  },
}
