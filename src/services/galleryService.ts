import { galleryData } from '@/data/gallery'
import { resolveStatic } from '@/services/apiClient'
import type { GalleryCategory, GalleryItemDto } from '@/types/gym'

export const GALLERY_CATEGORIES: ReadonlyArray<'All' | GalleryCategory> = [
  'All',
  'Gym Interior',
  'Equipment',
  'Workout Sessions',
  'Trainers',
  'Events',
  'Transformation Stories',
]

export const galleryService = {
  getAll: async (): Promise<GalleryItemDto[]> => resolveStatic(galleryData),

  getByCategory: async (category: GalleryCategory): Promise<GalleryItemDto[]> =>
    resolveStatic(galleryData.filter((item) => item.category === category)),
}
