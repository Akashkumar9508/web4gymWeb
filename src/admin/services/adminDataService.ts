import { apiFetch, isApiMode } from '@/services/apiClient'
import {
  collectionRepositories,
  configRepository,
  getAuditLog,
  getTenantContext,
  inquiriesRepository,
  notifyDataChanged,
  resetAllCmsData,
  type ICollectionRepository,
} from '@/services/repository'
import type {
  AuditEntryDto,
  CmsRecordMeta,
  ContactInquiryDto,
  EquipmentItemDto,
  FacilityItemDto,
  FaqItemDto,
  GalleryItemDto,
  GymConfigDto,
  MembershipPlanDto,
  ProgramItemDto,
  TestimonialItemDto,
  TrainerProfileDto,
} from '@/types/gym'

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function generateRecordId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

function createModuleCrud<T extends { id: string; slug?: string } & CmsRecordMeta>(
  repo: ICollectionRepository<T>,
  prefix: string,
) {
  return {
    getAll: async (): Promise<T[]> => repo.getAll({ includeHidden: true }),
    getPaginated: repo.getPaginated.bind(repo),
    getById: async (id: string): Promise<T | undefined> => repo.getById(id),
    getBySlug: async (slug: string): Promise<T | undefined> => repo.getBySlug(slug),

    create: async (payload: Omit<T, 'id' | 'updatedAt'>): Promise<T> => {
      const items = await repo.getAll({ includeHidden: true })
      const candidateSlug = payload.slug?.trim()
      if (candidateSlug) {
        const duplicate = items.find(
          (item) => item.slug?.toLowerCase() === candidateSlug.toLowerCase(),
        )
        if (duplicate) {
          throw new Error(`Slug "${candidateSlug}" is already used by another item.`)
        }
      }
      const nextItem = {
        ...payload,
        id: generateRecordId(prefix),
      } as T
      return repo.create(nextItem)
    },

    update: async (id: string, patch: Partial<T>): Promise<T> => {
      if (patch.slug !== undefined) {
        const cleanSlug = patch.slug.trim()
        const items = await repo.getAll({ includeHidden: true })
        const duplicate = items.find(
          (item) =>
            item.id !== id && item.slug?.toLowerCase() === cleanSlug.toLowerCase(),
        )
        if (duplicate) {
          throw new Error(`Slug "${cleanSlug}" is already assigned to another item.`)
        }
      }
      return repo.update(id, patch)
    },

    delete: async (id: string): Promise<void> => repo.delete(id),

    toggleVisibility: async (id: string): Promise<T> => {
      if (repo.toggleFlag) {
        return repo.toggleFlag(id, 'visibility')
      }
      const existing = await repo.getById(id)
      if (!existing) throw new Error('Record not found.')
      return repo.update(id, { visible: existing.visible === false } as Partial<T>)
    },

    toggleFeatured: async (id: string): Promise<T> => {
      if (repo.toggleFlag) {
        return repo.toggleFlag(id, 'featured')
      }
      const existing = await repo.getById(id)
      if (!existing) throw new Error('Record not found.')
      return repo.update(id, { featured: !existing.featured } as Partial<T>)
    },

    moveOrder: async (id: string, direction: 'up' | 'down'): Promise<T[]> => {
      const current = await repo.getAll({ includeHidden: true })
      const index = current.findIndex((item) => item.id === id)
      if (index === -1) return current
      const swapIndex = direction === 'up' ? index - 1 : index + 1
      if (swapIndex < 0 || swapIndex >= current.length) return current
      const copy = [...current]
      ;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
      return repo.replaceAll(copy)
    },

    reorder: async (items: T[]): Promise<T[]> => repo.replaceAll(items),
    reset: async (): Promise<T[]> => repo.reset(),
  }
}

const equipmentCrud = createModuleCrud<EquipmentItemDto>(collectionRepositories.equipment, 'eq')
const plansCrud = createModuleCrud<MembershipPlanDto>(collectionRepositories.plans, 'plan')
const programsCrud = createModuleCrud<ProgramItemDto>(collectionRepositories.programs, 'prog')
const galleryCrud = createModuleCrud<GalleryItemDto>(collectionRepositories.gallery, 'gal')
const facilitiesCrud = createModuleCrud<FacilityItemDto>(collectionRepositories.facilities, 'fac')
const baseTrainersCrud = createModuleCrud<TrainerProfileDto>(collectionRepositories.trainers, 'trainer')
const testimonialsCrud = createModuleCrud<TestimonialItemDto>(
  collectionRepositories.testimonials,
  'test',
)
const faqCrud = createModuleCrud<FaqItemDto>(collectionRepositories.faq, 'faq')

export interface DashboardSummary {
  totals: {
    equipment: number
    plans: number
    programs: number
    gallery: number
    facilities: number
    trainers: number
    testimonials: number
    faq: number
    inquiries: number
  }
  publishedTotals: {
    equipment: number
    plans: number
    programs: number
    gallery: number
    facilities: number
    trainers: number
    testimonials: number
    faq: number
  }
  categoryBreakdown: Array<{ label: string; count: number }>
  recentActivity: AuditEntryDto[]
  config: GymConfigDto
  tenant: ReturnType<typeof getTenantContext>
}

interface ApiDashboardResponse {
  totals: DashboardSummary['totals']
  publishedTotals: DashboardSummary['publishedTotals'] & { inquiries?: number }
  categoryBreakdown: Array<{ label: string; count: number }>
  recentActivity: AuditEntryDto[]
  tenantId: string
  storageMode: string
}

export const adminDataService = {
  equipment: equipmentCrud,
  plans: plansCrud,
  programs: programsCrud,
  gallery: galleryCrud,
  facilities: facilitiesCrud,
  testimonials: testimonialsCrud,
  faq: faqCrud,

  trainers: {
    ...baseTrainersCrud,
    /**
     * Deletes a trainer profile and cleans any dangling references in Programs
     * atomically via stored procedure when using API mode.
     */
    delete: async (id: string): Promise<{ detachedProgramCount: number }> => {
      if (isApiMode()) {
        const result = await apiFetch<{ deleted: boolean; detachedProgramCount: number }>(
          `/api/trainers/${encodeURIComponent(id)}`,
          { method: 'DELETE' },
        )
        notifyDataChanged('Trainers')
        notifyDataChanged('Programs')
        return { detachedProgramCount: result.detachedProgramCount ?? 0 }
      }

      await baseTrainersCrud.delete(id)
      const programs = await programsCrud.getAll()
      let detachedProgramCount = 0
      for (const prog of programs) {
        if (prog.relatedTrainerIds.includes(id)) {
          await programsCrud.update(prog.id, {
            relatedTrainerIds: prog.relatedTrainerIds.filter((tid) => tid !== id),
          })
          detachedProgramCount += 1
        }
      }
      return { detachedProgramCount }
    },
  },

  settings: {
    get: (): Promise<GymConfigDto> => configRepository.get(),
    update: (patch: Partial<GymConfigDto>): Promise<GymConfigDto> =>
      configRepository.update(patch),
    reset: (): Promise<GymConfigDto> => configRepository.reset(),
  },

  inquiries: {
    getAll: (): Promise<ContactInquiryDto[]> => inquiriesRepository.getAll(),
    updateStatus: (id: string, status: ContactInquiryDto['status']): Promise<void> =>
      inquiriesRepository.updateStatus(id, status),
    delete: (id: string): Promise<void> => inquiriesRepository.delete(id),
    reset: (): Promise<void> => inquiriesRepository.reset(),
  },

  dashboard: {
    async getSummary(): Promise<DashboardSummary> {
      if (isApiMode()) {
        const [remote, config] = await Promise.all([
          apiFetch<ApiDashboardResponse>('/api/admin/dashboard'),
          configRepository.get(),
        ])
        return {
          totals: remote.totals,
          publishedTotals: remote.publishedTotals,
          categoryBreakdown: remote.categoryBreakdown,
          recentActivity: remote.recentActivity,
          config,
          tenant: getTenantContext(),
        }
      }

      const [
        equipment,
        plans,
        programs,
        gallery,
        facilities,
        trainers,
        testimonials,
        faq,
        inquiries,
        config,
      ] = await Promise.all([
        equipmentCrud.getAll(),
        plansCrud.getAll(),
        programsCrud.getAll(),
        galleryCrud.getAll(),
        facilitiesCrud.getAll(),
        baseTrainersCrud.getAll(),
        testimonialsCrud.getAll(),
        faqCrud.getAll(),
        inquiriesRepository.getAll(),
        configRepository.get(),
      ])

      const countPublished = <T extends CmsRecordMeta>(arr: T[]) =>
        arr.filter((item) => item.visible !== false).length

      const categoryMap = new Map<string, number>()
      for (const eq of equipment) {
        categoryMap.set(eq.category, (categoryMap.get(eq.category) ?? 0) + 1)
      }

      return {
        totals: {
          equipment: equipment.length,
          plans: plans.length,
          programs: programs.length,
          gallery: gallery.length,
          facilities: facilities.length,
          trainers: trainers.length,
          testimonials: testimonials.length,
          faq: faq.length,
          inquiries: inquiries.length,
        },
        publishedTotals: {
          equipment: countPublished(equipment),
          plans: countPublished(plans),
          programs: countPublished(programs),
          gallery: countPublished(gallery),
          facilities: countPublished(facilities),
          trainers: countPublished(trainers),
          testimonials: countPublished(testimonials),
          faq: countPublished(faq),
        },
        categoryBreakdown: Array.from(categoryMap.entries()).map(([label, count]) => ({
          label,
          count,
        })),
        recentActivity: getAuditLog(),
        config,
        tenant: getTenantContext(),
      }
    },
  },

  exportAllJson: async (): Promise<string> => {
    const [
      equipment,
      plans,
      programs,
      gallery,
      facilities,
      trainers,
      testimonials,
      faq,
      config,
      inquiries,
    ] = await Promise.all([
      equipmentCrud.getAll(),
      plansCrud.getAll(),
      programsCrud.getAll(),
      galleryCrud.getAll(),
      facilitiesCrud.getAll(),
      baseTrainersCrud.getAll(),
      testimonialsCrud.getAll(),
      faqCrud.getAll(),
      configRepository.get(),
      inquiriesRepository.getAll(),
    ])
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        equipment,
        plans,
        programs,
        gallery,
        facilities,
        trainers,
        testimonials,
        faq,
        config,
        inquiries,
      },
      null,
      2,
    )
  },

  resetAll: (): Promise<void> => resetAllCmsData(),
}
