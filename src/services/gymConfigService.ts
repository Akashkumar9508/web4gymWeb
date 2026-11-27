import { gymConfig } from '@/data/gymConfig'
import { resolveStatic } from '@/services/apiClient'

export const gymConfigService = {
  getConfig: async () => resolveStatic(gymConfig),
}
