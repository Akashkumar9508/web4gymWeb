import { testimonialsData } from '@/data/testimonials'
import { resolveStatic } from '@/services/apiClient'
import type { TestimonialItemDto } from '@/types/gym'

export const testimonialsService = {
  getAll: async (): Promise<TestimonialItemDto[]> => resolveStatic(testimonialsData),
}
