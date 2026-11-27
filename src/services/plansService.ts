import { planAddonsData, planComparisonData, plansData } from '@/data/plans'
import { resolveStatic } from '@/services/apiClient'
import type { MembershipPlanDto, PlanAddonDto, PlanComparisonRowDto } from '@/types/gym'

export const plansService = {
  getAll: async (): Promise<MembershipPlanDto[]> => resolveStatic(plansData),

  getBySlug: async (slug: string): Promise<MembershipPlanDto | undefined> =>
    resolveStatic(plansData.find((item) => item.slug === slug)),

  getFeatured: async (): Promise<MembershipPlanDto | undefined> =>
    resolveStatic(plansData.find((item) => item.highlighted) ?? plansData[0]),

  getComparison: async (): Promise<PlanComparisonRowDto[]> => resolveStatic(planComparisonData),

  getAddons: async (): Promise<PlanAddonDto[]> => resolveStatic(planAddonsData),
}
