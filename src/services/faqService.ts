import { faqData } from '@/data/faq'
import { resolveStatic } from '@/services/apiClient'
import type { FaqItemDto } from '@/types/gym'

export const faqService = {
  getAll: async (): Promise<FaqItemDto[]> => resolveStatic(faqData),

  getByCategory: async (category: string): Promise<FaqItemDto[]> =>
    resolveStatic(faqData.filter((item) => item.category === category)),
}
