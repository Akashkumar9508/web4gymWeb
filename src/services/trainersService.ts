import { trainersData } from '@/data/trainers'
import { resolveStatic } from '@/services/apiClient'
import type { TrainerProfileDto } from '@/types/gym'

export const trainersService = {
  getAll: async (): Promise<TrainerProfileDto[]> => resolveStatic(trainersData),

  getByIds: async (ids: readonly string[]): Promise<TrainerProfileDto[]> =>
    resolveStatic(trainersData.filter((trainer) => ids.includes(trainer.id))),

  getBySlug: async (slug: string): Promise<TrainerProfileDto | undefined> =>
    resolveStatic(trainersData.find((trainer) => trainer.slug === slug)),
}
