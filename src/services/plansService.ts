import { planAddonsData, planComparisonData } from '@/data/plans'
import { apiFetch, isApiMode, resolveStatic } from '@/services/apiClient'
import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { MembershipPlanDto, PlanAddonDto, PlanComparisonRowDto } from '@/types/gym'

function filterVisible(items: MembershipPlanDto[]): MembershipPlanDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const plansService = {
  getAll: async (): Promise<MembershipPlanDto[]> =>
    filterVisible(await collectionRepositories.plans.getAll()),

  getBySlug: async (slug: string): Promise<MembershipPlanDto | undefined> => {
    const items = filterVisible(await collectionRepositories.plans.getAll())
    return items.find((item) => item.slug === slug)
  },

  getFeatured: async (): Promise<MembershipPlanDto | undefined> => {
    const items = filterVisible(await collectionRepositories.plans.getAll())
    return items.find((item) => item.highlighted || item.featured) ?? items[0]
  },

  getComparison: async (): Promise<PlanComparisonRowDto[]> =>
    isApiMode()
      ? apiFetch<PlanComparisonRowDto[]>('/api/plans/comparison')
      : resolveStatic(planComparisonData),

  getAddons: async (): Promise<PlanAddonDto[]> =>
    isApiMode()
      ? apiFetch<PlanAddonDto[]>('/api/plans/addons')
      : resolveStatic(planAddonsData),
}
