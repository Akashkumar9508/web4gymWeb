import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { TrainerProfileDto } from '@/types/gym'

function filterVisible(items: TrainerProfileDto[]): TrainerProfileDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const trainersService = {
  getAll: async (): Promise<TrainerProfileDto[]> =>
    filterVisible(await collectionRepositories.trainers.getAll()),

  getByIds: async (ids: readonly string[]): Promise<TrainerProfileDto[]> => {
    const items = filterVisible(await collectionRepositories.trainers.getAll())
    return items.filter((trainer) => ids.includes(trainer.id))
  },

  getBySlug: async (slug: string): Promise<TrainerProfileDto | undefined> => {
    const items = filterVisible(await collectionRepositories.trainers.getAll())
    return items.find((trainer) => trainer.slug === slug)
  },
}
