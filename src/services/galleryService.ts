import { collectionRepositories, sortByDisplayOrder } from '@/services/repository'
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

function filterVisible(items: GalleryItemDto[]): GalleryItemDto[] {
  return sortByDisplayOrder(items.filter((item) => item.visible !== false))
}

export const galleryService = {
  getAll: async (): Promise<GalleryItemDto[]> =>
    filterVisible(await collectionRepositories.gallery.getAll()),

  getByCategory: async (category: GalleryCategory): Promise<GalleryItemDto[]> => {
    const items = filterVisible(await collectionRepositories.gallery.getAll())
    return items.filter((item) => item.category === category)
  },
}
