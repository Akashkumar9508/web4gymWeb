import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { ProgramDifficulty, ProgramItemDto } from '@/types/gym'

function filterVisible(items: ProgramItemDto[]): ProgramItemDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const programsService = {
  getAll: async (): Promise<ProgramItemDto[]> =>
    filterVisible(await collectionRepositories.programs.getAll()),

  getBySlug: async (slug: string): Promise<ProgramItemDto | undefined> => {
    const items = filterVisible(await collectionRepositories.programs.getAll())
    return items.find((item) => item.slug === slug)
  },

  getByDifficulty: async (difficulty: ProgramDifficulty): Promise<ProgramItemDto[]> => {
    const items = filterVisible(await collectionRepositories.programs.getAll())
    return items.filter((item) => item.difficultyLevel === difficulty)
  },

  getRelated: async (slug: string, limit = 3): Promise<ProgramItemDto[]> => {
    const items = filterVisible(await collectionRepositories.programs.getAll())
    return items.filter((item) => item.slug !== slug).slice(0, limit)
  },
}
