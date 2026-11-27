import { programsData } from '@/data/programs'
import { resolveStatic } from '@/services/apiClient'
import type { ProgramDifficulty, ProgramItemDto } from '@/types/gym'

export const programsService = {
  getAll: async (): Promise<ProgramItemDto[]> => resolveStatic(programsData),

  getBySlug: async (slug: string): Promise<ProgramItemDto | undefined> =>
    resolveStatic(programsData.find((item) => item.slug === slug)),

  getByDifficulty: async (difficulty: ProgramDifficulty): Promise<ProgramItemDto[]> =>
    resolveStatic(programsData.filter((item) => item.difficultyLevel === difficulty)),

  getRelated: async (slug: string, limit = 3): Promise<ProgramItemDto[]> =>
    resolveStatic(programsData.filter((item) => item.slug !== slug).slice(0, limit)),
}
