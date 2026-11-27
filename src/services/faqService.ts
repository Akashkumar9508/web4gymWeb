import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { FaqItemDto } from '@/types/gym'

function filterVisible(items: FaqItemDto[]): FaqItemDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const faqService = {
  getAll: async (): Promise<FaqItemDto[]> =>
    filterVisible(await collectionRepositories.faq.getAll()),

  getByCategory: async (category: string): Promise<FaqItemDto[]> => {
    const items = filterVisible(await collectionRepositories.faq.getAll())
    return items.filter((item) => item.category === category)
  },
}
