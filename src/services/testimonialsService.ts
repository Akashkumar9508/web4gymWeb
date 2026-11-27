import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
import type { TestimonialItemDto } from '@/types/gym'

export const testimonialsService = {
  getAll: async (): Promise<TestimonialItemDto[]> => {
    const items = await collectionRepositories.testimonials.getAll()
    return sortByDisplayOrder(items.filter((item) => item.visible !== false))
  },
}
