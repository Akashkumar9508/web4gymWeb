import { configRepository, inquiriesRepository } from '@/services/repository'
import type { ContactInquiryDto, GymConfigDto } from '@/types/gym'

export const gymConfigService = {
  getConfig: async (): Promise<GymConfigDto> => configRepository.get(),

  updateConfig: async (patch: Partial<GymConfigDto>): Promise<GymConfigDto> =>
    configRepository.update(patch),

  resetConfig: async (): Promise<GymConfigDto> => configRepository.reset(),

  submitInquiry: async (
    payload: Omit<ContactInquiryDto, 'id' | 'status' | 'createdAt'>,
  ): Promise<ContactInquiryDto> => inquiriesRepository.create(payload),
}
