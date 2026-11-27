import { equipmentData } from '@/data/equipment'
import { facilitiesData } from '@/data/facilities'
import { faqData } from '@/data/faq'
import { galleryData } from '@/data/gallery'
import { gymConfig } from '@/data/gymConfig'
import { plansData } from '@/data/plans'
import { programsData } from '@/data/programs'
import { testimonialsData } from '@/data/testimonials'
import { trainersData } from '@/data/trainers'
import {
  API_BASE_URL,
  apiFetch,
  ApiServiceError,
  getActiveTenantId,
  isApiMode,
} from '@/services/apiClient'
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

export type StorageMode = 'local' | 'api'

export interface TenantContext {
  tenantId: string
  apiBaseUrl: string
  mode: StorageMode
}

export interface PaginatedQuery {
  page?: number
  pageSize?: number
  search?: string
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ICollectionRepository<T extends { id: string } & CmsRecordMeta> {
  getAll(options?: { includeHidden?: boolean }): Promise<T[]>
  getPaginated(query?: PaginatedQuery): Promise<PaginatedResult<T>>
  getById(id: string): Promise<T | undefined>
  getBySlug(slug: string): Promise<T | undefined>
  create(item: T): Promise<T>
  update(id: string, patch: Partial<T>): Promise<T>
  delete(id: string): Promise<void>
  replaceAll(items: T[]): Promise<T[]>
  reset(): Promise<T[]>
  toggleFlag?(id: string, flag: 'visibility' | 'featured'): Promise<T>
}

export const STORAGE_KEYS = {
  equipment: 'gym_cms_v1_equipment',
  plans: 'gym_cms_v1_plans',
  programs: 'gym_cms_v1_programs',
  gallery: 'gym_cms_v1_gallery',
  facilities: 'gym_cms_v1_facilities',
  trainers: 'gym_cms_v1_trainers',
  testimonials: 'gym_cms_v1_testimonials',
  faq: 'gym_cms_v1_faq',
  config: 'gym_cms_v1_config',
  inquiries: 'gym_cms_v1_inquiries',
  audit: 'gym_cms_v1_audit',
  tenant: 'gym_cms_v1_tenant',
} as const

export const DATA_UPDATED_EVENT = 'gym-data-updated'

function cloneValue<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function notifyDataChanged(module = 'all'): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT, { detail: { module } }))
}

export function subscribeDataChanges(listener: (module: string) => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const onCustomEvent = (event: Event) => {
    const customEvent = event as CustomEvent<{ module?: string }>
    listener(customEvent.detail?.module ?? 'all')
  }

  const onStorageEvent = (event: StorageEvent) => {
    if (!event.key || event.key.startsWith('gym_cms_v1_')) {
      listener('storage')
    }
  }

  window.addEventListener(DATA_UPDATED_EVENT, onCustomEvent)
  window.addEventListener('storage', onStorageEvent)

  return () => {
    window.removeEventListener(DATA_UPDATED_EVENT, onCustomEvent)
    window.removeEventListener('storage', onStorageEvent)
  }
}

export function safeReadArray<T>(key: string, fallback: readonly T[]): T[] {
  if (typeof window === 'undefined') {
    return cloneValue(fallback as T[])
  }
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return cloneValue(fallback as T[])
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      window.localStorage.removeItem(key)
      return cloneValue(fallback as T[])
    }
    return parsed as T[]
  } catch {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore storage cleanup errors
    }
    return cloneValue(fallback as T[])
  }
}

export function safeReadObject<T extends object>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return cloneValue(fallback)
  }
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return cloneValue(fallback)
    }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      window.localStorage.removeItem(key)
      return cloneValue(fallback)
    }
    return mergeDeep(cloneValue(fallback), parsed as Partial<T>)
  } catch {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore storage cleanup errors
    }
    return cloneValue(fallback)
  }
}

function mergeDeep<T extends object>(base: T, override: Partial<T>): T {
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const [key, val] of Object.entries(override as Record<string, unknown>)) {
    if (val === undefined) continue
    const baseVal = result[key]
    if (
      val &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      baseVal &&
      typeof baseVal === 'object' &&
      !Array.isArray(baseVal)
    ) {
      result[key] = mergeDeep(baseVal as Record<string, unknown>, val as Record<string, unknown>)
    } else {
      result[key] = val
    }
  }
  return result as T
}

export function safeWriteStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    throw new ApiServiceError(
      'Unable to save changes in browser storage (quota exceeded or blocked). Use smaller images or clear space.',
    )
  }
}

export function getTenantContext(): TenantContext {
  return {
    tenantId: getActiveTenantId(),
    apiBaseUrl: API_BASE_URL,
    mode: isApiMode() ? 'api' : 'local',
  }
}

export function appendAuditLog(entry: Omit<AuditEntryDto, 'id' | 'timestamp'>): void {
  if (isApiMode()) return
  const current = safeReadArray<AuditEntryDto>(STORAGE_KEYS.audit, [])
  const next: AuditEntryDto = {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  }
  try {
    safeWriteStorage(STORAGE_KEYS.audit, [next, ...current].slice(0, 35))
  } catch {
    // audit log failure should not block primary action
  }
}

export function getAuditLog(): AuditEntryDto[] {
  return safeReadArray<AuditEntryDto>(STORAGE_KEYS.audit, [])
}

function normalizeCollection<T extends CmsRecordMeta>(items: T[]): T[] {
  return items.map((item, idx) => ({
    ...item,
    visible: item.visible !== false,
    featured: Boolean(item.featured),
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : idx + 1,
  }))
}

export function sortByDisplayOrder<T extends CmsRecordMeta>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
}

class LocalCollectionRepository<
  T extends { id: string; slug?: string } & CmsRecordMeta,
> implements ICollectionRepository<T>
{
  private readonly storageKey: string
  private readonly seedData: readonly T[]
  private readonly moduleName: string

  constructor(storageKey: string, seedData: readonly T[], moduleName: string) {
    this.storageKey = storageKey
    this.seedData = seedData
    this.moduleName = moduleName
  }

  private readRaw(): T[] {
    return sortByDisplayOrder(normalizeCollection(safeReadArray<T>(this.storageKey, this.seedData)))
  }

  private writeRaw(items: T[]): void {
    safeWriteStorage(this.storageKey, items)
    notifyDataChanged(this.moduleName)
  }

  async getAll(): Promise<T[]> {
    return this.readRaw()
  }

  async getPaginated(query: PaginatedQuery = {}): Promise<PaginatedResult<T>> {
    const page = Math.max(1, query.page ?? 1)
    const pageSize = Math.max(1, query.pageSize ?? 20)
    const all = this.readRaw()
    const total = all.length
    const totalPages = Math.max(1, Math.ceil(total / pageSize))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * pageSize
    return {
      items: all.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    }
  }

  async getById(id: string): Promise<T | undefined> {
    return this.readRaw().find((item) => item.id === id)
  }

  async getBySlug(slug: string): Promise<T | undefined> {
    return this.readRaw().find((item) => item.slug === slug)
  }

  async create(item: T): Promise<T> {
    const current = this.readRaw()
    const now = new Date().toISOString()
    const record: T = {
      ...item,
      visible: item.visible !== false,
      featured: Boolean(item.featured),
      displayOrder:
        typeof item.displayOrder === 'number' ? item.displayOrder : current.length + 1,
      updatedAt: now,
    }
    const next = [...current, record]
    this.writeRaw(next)
    appendAuditLog({
      module: this.moduleName,
      action: 'create',
      label: getRecordLabel(record),
    })
    return record
  }

  async update(id: string, patch: Partial<T>): Promise<T> {
    const current = this.readRaw()
    const index = current.findIndex((item) => item.id === id)
    if (index === -1) {
      throw new ApiServiceError(`${this.moduleName} record "${id}" was not found.`, 404)
    }
    const updated: T = {
      ...current[index],
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    }
    const next = [...current]
    next[index] = updated
    this.writeRaw(next)
    appendAuditLog({
      module: this.moduleName,
      action: 'update',
      label: getRecordLabel(updated),
    })
    return updated
  }

  async delete(id: string): Promise<void> {
    const current = this.readRaw()
    const target = current.find((item) => item.id === id)
    if (!target) {
      throw new ApiServiceError(`${this.moduleName} record "${id}" was not found.`, 404)
    }
    const next = current
      .filter((item) => item.id !== id)
      .map((item, idx) => ({ ...item, displayOrder: idx + 1 }))
    this.writeRaw(next)
    appendAuditLog({
      module: this.moduleName,
      action: 'delete',
      label: getRecordLabel(target),
    })
  }

  async replaceAll(items: T[]): Promise<T[]> {
    const now = new Date().toISOString()
    const normalized = items.map((item, idx) => ({
      ...item,
      displayOrder: idx + 1,
      updatedAt: item.updatedAt ?? now,
    }))
    this.writeRaw(normalized)
    appendAuditLog({
      module: this.moduleName,
      action: 'reorder',
      label: `Reordered ${this.moduleName} (${normalized.length} items)`,
    })
    return normalized
  }

  async reset(): Promise<T[]> {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(this.storageKey)
    }
    const restored = this.readRaw()
    notifyDataChanged(this.moduleName)
    appendAuditLog({
      module: this.moduleName,
      action: 'reset',
      label: `Reset ${this.moduleName} to demo seed`,
    })
    return restored
  }
}

class ApiCollectionRepository<
  T extends { id: string; slug?: string } & CmsRecordMeta,
> implements ICollectionRepository<T>
{
  private readonly endpoint: string
  private readonly moduleName: string
  private readonly hasSlugRoute: boolean
  private readonly hasReorderRoute: boolean

  constructor(
    endpoint: string,
    moduleName: string,
    options?: { hasSlugRoute?: boolean; hasReorderRoute?: boolean },
  ) {
    this.endpoint = endpoint
    this.moduleName = moduleName
    this.hasSlugRoute = options?.hasSlugRoute ?? false
    this.hasReorderRoute = options?.hasReorderRoute ?? false
  }

  async getAll(options?: { includeHidden?: boolean }): Promise<T[]> {
    const qs = options?.includeHidden ? '?includeHidden=true' : ''
    const items = await apiFetch<T[]>(`${this.endpoint}${qs}`)
    return sortByDisplayOrder(normalizeCollection(items))
  }

  async getPaginated(query: PaginatedQuery = {}): Promise<PaginatedResult<T>> {
    const page = Math.max(1, query.page ?? 1)
    const pageSize = Math.max(1, query.pageSize ?? 20)
    const all = await this.getAll({ includeHidden: true })
    const total = all.length
    const totalPages = Math.max(1, Math.ceil(total / pageSize))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * pageSize
    return {
      items: all.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    }
  }

  async getById(id: string): Promise<T | undefined> {
    try {
      return await apiFetch<T>(`${this.endpoint}/${encodeURIComponent(id)}`)
    } catch (err) {
      if (err instanceof ApiServiceError && err.status === 404) return undefined
      throw err
    }
  }

  async getBySlug(slug: string): Promise<T | undefined> {
    if (!this.hasSlugRoute) {
      const all = await this.getAll()
      return all.find((item) => item.slug === slug)
    }
    try {
      return await apiFetch<T>(`${this.endpoint}/slug/${encodeURIComponent(slug)}`)
    } catch (err) {
      if (err instanceof ApiServiceError && err.status === 404) return undefined
      throw err
    }
  }

  async create(item: T): Promise<T> {
    const created = await apiFetch<T>(this.endpoint, {
      method: 'POST',
      body: JSON.stringify(item),
    })
    notifyDataChanged(this.moduleName)
    return created
  }

  async update(id: string, patch: Partial<T>): Promise<T> {
    const existing = await this.getById(id)
    if (!existing) {
      throw new ApiServiceError(`${this.moduleName} record "${id}" was not found.`, 404)
    }
    const merged = { ...existing, ...patch, id }
    const updated = await apiFetch<T>(`${this.endpoint}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(merged),
    })
    notifyDataChanged(this.moduleName)
    return updated
  }

  async toggleFlag(id: string, flag: 'visibility' | 'featured'): Promise<T> {
    await apiFetch(`${this.endpoint}/${encodeURIComponent(id)}/${flag}`, {
      method: 'PATCH',
    })
    const reloaded = await this.getById(id)
    if (!reloaded) {
      throw new ApiServiceError(`${this.moduleName} record "${id}" was not found.`, 404)
    }
    notifyDataChanged(this.moduleName)
    return reloaded
  }

  async delete(id: string): Promise<void> {
    await apiFetch<void>(`${this.endpoint}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
    notifyDataChanged(this.moduleName)
    if (this.moduleName === 'Trainers') {
      notifyDataChanged('Programs')
    }
  }

  async replaceAll(items: T[]): Promise<T[]> {
    const ordered = items.map((item, idx) => ({ ...item, displayOrder: idx + 1 }))
    if (this.hasReorderRoute) {
      await apiFetch<void>(`${this.endpoint}/reorder`, {
        method: 'PUT',
        body: JSON.stringify({
          items: ordered.map((item) => ({ id: item.id, displayOrder: item.displayOrder })),
        }),
      })
    } else {
      for (const item of ordered) {
        await apiFetch<T>(`${this.endpoint}/${encodeURIComponent(item.id)}`, {
          method: 'PUT',
          body: JSON.stringify(item),
        })
      }
    }
    notifyDataChanged(this.moduleName)
    return ordered
  }

  async reset(): Promise<T[]> {
    await apiFetch<void>('/api/admin/reset-demo', { method: 'POST' })
    notifyDataChanged('all')
    return this.getAll({ includeHidden: true })
  }
}

function createRepo<T extends { id: string; slug?: string } & CmsRecordMeta>(
  endpoint: string,
  storageKey: string,
  seedData: readonly T[],
  moduleName: string,
  options?: { hasSlugRoute?: boolean; hasReorderRoute?: boolean },
): ICollectionRepository<T> {
  if (isApiMode()) {
    return new ApiCollectionRepository<T>(endpoint, moduleName, options)
  }
  return new LocalCollectionRepository<T>(storageKey, seedData, moduleName)
}

function getRecordLabel(record: unknown): string {
  if (!record || typeof record !== 'object') return 'Item'
  const candidate = record as Record<string, unknown>
  return String(
    candidate.name ??
      candidate.label ??
      candidate.question ??
      candidate.author ??
      candidate.title ??
      candidate.id ??
      'Item',
  )
}

export const collectionRepositories = {
  equipment: createRepo<EquipmentItemDto>(
    '/api/equipment',
    STORAGE_KEYS.equipment,
    equipmentData,
    'Equipment',
    { hasSlugRoute: true },
  ),
  plans: createRepo<MembershipPlanDto>(
    '/api/plans',
    STORAGE_KEYS.plans,
    plansData,
    'Plans',
    { hasSlugRoute: true },
  ),
  programs: createRepo<ProgramItemDto>(
    '/api/programs',
    STORAGE_KEYS.programs,
    programsData,
    'Programs',
    { hasSlugRoute: true },
  ),
  gallery: createRepo<GalleryItemDto>(
    '/api/gallery',
    STORAGE_KEYS.gallery,
    galleryData,
    'Gallery',
    { hasReorderRoute: true },
  ),
  facilities: createRepo<FacilityItemDto>(
    '/api/facilities',
    STORAGE_KEYS.facilities,
    facilitiesData,
    'Facilities',
    { hasSlugRoute: true, hasReorderRoute: true },
  ),
  trainers: createRepo<TrainerProfileDto>(
    '/api/trainers',
    STORAGE_KEYS.trainers,
    trainersData,
    'Trainers',
    { hasSlugRoute: true },
  ),
  testimonials: createRepo<TestimonialItemDto>(
    '/api/testimonials',
    STORAGE_KEYS.testimonials,
    testimonialsData,
    'Testimonials',
  ),
  faq: createRepo<FaqItemDto>(
    '/api/faq',
    STORAGE_KEYS.faq,
    faqData,
    'FAQs',
    { hasReorderRoute: true },
  ),
}

export const configRepository = {
  async get(): Promise<GymConfigDto> {
    if (isApiMode()) {
      const remote = await apiFetch<Partial<GymConfigDto>>('/api/settings')
      const merged = mergeDeep(cloneValue(gymConfig as GymConfigDto), remote)
      try {
        safeWriteStorage(STORAGE_KEYS.config, merged)
      } catch {
        // ignore local cache failures
      }
      return merged
    }
    return safeReadObject<GymConfigDto>(STORAGE_KEYS.config, gymConfig as GymConfigDto)
  },

  async update(patch: Partial<GymConfigDto>): Promise<GymConfigDto> {
    const current = await this.get()
    const merged: GymConfigDto = {
      ...mergeDeep(current, patch),
      updatedAt: new Date().toISOString(),
    }

    if (isApiMode()) {
      const saved = await apiFetch<Partial<GymConfigDto>>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify(merged),
      })
      const full = mergeDeep(cloneValue(gymConfig as GymConfigDto), saved)
      try {
        safeWriteStorage(STORAGE_KEYS.config, full)
      } catch {
        // ignore cache failure
      }
      notifyDataChanged('Settings')
      return full
    }

    safeWriteStorage(STORAGE_KEYS.config, merged)
    notifyDataChanged('Settings')
    appendAuditLog({
      module: 'Settings',
      action: 'settings',
      label: `Updated branding/settings (${merged.brand.name})`,
    })
    return merged
  },

  async reset(): Promise<GymConfigDto> {
    if (isApiMode()) {
      const restored = await apiFetch<Partial<GymConfigDto>>('/api/settings/reset', {
        method: 'POST',
      })
      const full = mergeDeep(cloneValue(gymConfig as GymConfigDto), restored)
      try {
        safeWriteStorage(STORAGE_KEYS.config, full)
      } catch {
        // ignore cache failure
      }
      notifyDataChanged('Settings')
      return full
    }

    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEYS.config)
    }
    const restored = await this.get()
    notifyDataChanged('Settings')
    appendAuditLog({
      module: 'Settings',
      action: 'reset',
      label: 'Reset website settings to demo defaults',
    })
    return restored
  },
}

export const inquiriesRepository = {
  async getAll(): Promise<ContactInquiryDto[]> {
    if (isApiMode()) {
      return apiFetch<ContactInquiryDto[]>('/api/inquiries')
    }
    return safeReadArray<ContactInquiryDto>(STORAGE_KEYS.inquiries, [])
  },

  async create(
    payload: Omit<ContactInquiryDto, 'id' | 'status' | 'createdAt'>,
  ): Promise<ContactInquiryDto> {
    if (isApiMode()) {
      const created = await apiFetch<ContactInquiryDto>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      notifyDataChanged('Inquiries')
      return created
    }

    const current = await this.getAll()
    const nextItem: ContactInquiryDto = {
      ...payload,
      id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    }
    safeWriteStorage(STORAGE_KEYS.inquiries, [nextItem, ...current])
    notifyDataChanged('Inquiries')
    appendAuditLog({
      module: 'Inquiries',
      action: 'create',
      label: `Demo inquiry from ${nextItem.name}`,
    })
    return nextItem
  },

  async updateStatus(id: string, status: ContactInquiryDto['status']): Promise<void> {
    if (isApiMode()) {
      await apiFetch<void>(`/api/inquiries/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      notifyDataChanged('Inquiries')
      return
    }

    const current = await this.getAll()
    const next = current.map((item) => (item.id === id ? { ...item, status } : item))
    safeWriteStorage(STORAGE_KEYS.inquiries, next)
    notifyDataChanged('Inquiries')
  },

  async delete(id: string): Promise<void> {
    if (isApiMode()) {
      await apiFetch<void>(`/api/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      })
      notifyDataChanged('Inquiries')
      return
    }

    const current = await this.getAll()
    const next = current.filter((item) => item.id !== id)
    safeWriteStorage(STORAGE_KEYS.inquiries, next)
    notifyDataChanged('Inquiries')
  },

  async reset(): Promise<void> {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEYS.inquiries)
    }
    notifyDataChanged('Inquiries')
  },
}

export async function resetAllCmsData(): Promise<void> {
  if (isApiMode()) {
    await apiFetch<void>('/api/admin/reset-demo', { method: 'POST' })
    if (typeof window !== 'undefined') {
      Object.values(STORAGE_KEYS).forEach((key) => {
        if (key !== STORAGE_KEYS.tenant) {
          window.localStorage.removeItem(key)
        }
      })
    }
    notifyDataChanged('all')
    return
  }

  await Promise.all([
    collectionRepositories.equipment.reset(),
    collectionRepositories.plans.reset(),
    collectionRepositories.programs.reset(),
    collectionRepositories.gallery.reset(),
    collectionRepositories.facilities.reset(),
    collectionRepositories.trainers.reset(),
    collectionRepositories.testimonials.reset(),
    collectionRepositories.faq.reset(),
    configRepository.reset(),
    inquiriesRepository.reset(),
  ])
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEYS.audit)
  }
  notifyDataChanged('all')
}
