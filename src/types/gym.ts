export type ThemeId =
  | 'red-black'
  | 'blue-white'
  | 'green-black'
  | 'orange-dark'
  | 'purple-black'

export interface CmsRecordMeta {
  visible?: boolean
  featured?: boolean
  displayOrder?: number
  updatedAt?: string
}

export interface ThemePresetDto {
  id: ThemeId
  name: string
  subtitle: string
  swatchPrimary: string
  swatchBackground: string
  swatchAccent: string
}

export interface CustomThemeColorsDto {
  enabled: boolean
  primary: string
  secondary: string
  accent: string
  background: string
  heading: string
  bodyText: string
  buttonBg: string
  buttonText: string
}

export interface SeoSettingsDto {
  defaultTitle: string
  metaDescription: string
  keywords: string
  ogImage: string
}

export type EquipmentCategory =
  | 'Chest'
  | 'Back'
  | 'Shoulder'
  | 'Legs'
  | 'Arms'
  | 'Cardio'
  | 'Functional Training'

export interface EquipmentItemDto extends CmsRecordMeta {
  id: string
  slug: string
  name: string
  category: EquipmentCategory
  zone: string
  count: string
  image: string
  images: string[]
  imageAlt: string
  shortDescription: string
  description: string
  primaryMuscleGroups: string[]
  secondaryMuscleGroups: string[]
  benefits: string[]
  howToUse: string[]
  safetyInstructions: string[]
  recommendedUsage: string
  variations?: string[]
}

export interface MembershipPlanDto extends CmsRecordMeta {
  id: string
  slug: string
  name: string
  tier: string
  price: string
  discountPrice?: string
  quarterlyPrice: string
  annualPrice: string
  duration: string
  idealFor: string
  badge: string
  highlighted: boolean
  shortDescription: string
  description: string
  features: string[]
  benefits: string[]
  facilitiesIncluded: string[]
  termsAndConditions: string[]
  ctaText: string
}

export interface PlanComparisonRowDto {
  feature: string
  basic: boolean
  standard: boolean
  premium: boolean
}

export interface PlanAddonDto {
  id: string
  title: string
  text: string
}

export type ProgramDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'

export interface ProgramItemDto extends CmsRecordMeta {
  id: string
  slug: string
  name: string
  title: string
  category: string
  image: string
  images: string[]
  imageAlt: string
  shortDescription: string
  description: string
  objectives: string[]
  benefits: string[]
  targetAudience: string
  trainingApproach: string
  duration: string
  difficultyLevel: ProgramDifficulty
  relatedTrainerIds: string[]
  ctaText: string
}

export type GalleryCategory =
  | 'Gym Interior'
  | 'Equipment'
  | 'Workout Sessions'
  | 'Trainers'
  | 'Events'
  | 'Transformation Stories'

export interface GalleryItemDto extends CmsRecordMeta {
  id: string
  src: string
  label: string
  alt: string
  description: string
  category: GalleryCategory
}

export interface FacilityItemDto extends CmsRecordMeta {
  id: string
  slug: string
  name: string
  mainImage: string
  mainImageAlt: string
  additionalImages: string[]
  shortDescription: string
  description: string
  features: string[]
  benefits: string[]
  timings: string
}

export interface TrainerSocialLinkDto {
  label: string
  url: string
}

export interface TrainerProfileDto extends CmsRecordMeta {
  id: string
  slug: string
  name: string
  role: string
  specialty: string
  experience?: string
  bio: string
  certifications: string[]
  image: string
  alt: string
  socials?: TrainerSocialLinkDto[]
}

export interface TestimonialItemDto extends CmsRecordMeta {
  id: string
  quote: string
  author: string
  role: string
  avatar?: string
  rating?: number
}

export interface FaqItemDto extends CmsRecordMeta {
  id: string
  category: string
  question: string
  answer: string
}

export interface NavItemDto {
  href: string
  label: string
}

export interface PageMetaDto {
  title: string
  description: string
}

export interface ContactInquiryDto {
  id: string
  name: string
  email: string
  phone: string
  plan: string
  message: string
  status: 'New' | 'Reviewed' | 'Archived'
  createdAt: string
}

export interface AuditEntryDto {
  id: string
  module: string
  action: 'create' | 'update' | 'delete' | 'reorder' | 'settings' | 'reset'
  label: string
  timestamp: string
}

export interface GymImagesDto {
  hero: string
  interior: string
  cardio: string
  detail: string
  contactSplit: string
  aboutHero: string
  aboutStandard: string
  facilitiesHero: string
  facilitiesStrength: string
  facilitiesCardio: string
  programsHero: string
  plansHero: string
  equipmentHero: string
  galleryHero: string
  contactHero: string
  contactShowcase: string
  benchPress: string
  barbellLift: string
  treadmillRun: string
  dumbbellSession: string
  coachPortrait1: string
  coachPortrait2: string
  coachPortrait3: string
}

export interface GymConfigDto {
  theme: {
    defaultTheme: ThemeId
    showSwitcher: boolean
    presets: ThemePresetDto[]
    customColors: CustomThemeColorsDto
  }
  brand: {
    name: string
    namePrefix: string
    nameHighlight: string
    monogram: string
    tagline: string
    logoSrc: string
    logoAlt: string
    faviconSrc: string
    copyright: string
  }
  seo: SeoSettingsDto
  contact: {
    email: string
    emailHref: string
    phone: string
    phoneHref: string
    whatsappNumber: string
    whatsappLabel: string
    address: string
    addressLine1: string
    addressLine2: string
    landmarkNote: string
    mapsHref: string
    mapsLabel: string
    mapsEmbedUrl?: string
    hours: string
    hoursDetail: string
    responsePromise: string
    socials: Array<{ label: string; href: string }>
  }
  navItems: NavItemDto[]
  footerUtilityLinks: NavItemDto[]
  headerCtaLabel: string
  images: GymImagesDto
  home: {
    hero: {
      eyebrow: string
      titleLine1: string
      titleEmphasis: string
      titleLine2: string
      copy: string
      primaryCta: string
      secondaryCta: string
      footerStep: string
      footerPrompt: string
    }
    intro: {
      tag: string
      headingLine1: string
      headingHighlight: string
      copy: string
      cta: string
    }
    experience: {
      tag: string
      headingLine1: string
      headingEmphasis: string
      copy: string
      card1: { number: string; title: string; text: string; alt: string }
      card2: { number: string; title: string; text: string; alt: string }
      accentCard: { statValue: string; title: string; text: string; cta: string }
    }
    equipment: {
      tag: string
      headingLine1: string
      headingHighlight: string
      copy: string
      cta: string
      imageAlt: string
      captionLine1: string
      captionLine2: string
    }
    programsSection: {
      tag: string
      headingLine1: string
      headingEmphasis: string
      copy: string
    }
    membershipsSection: {
      tag: string
      headingLine1: string
      headingEmphasis: string
      copy: string
      cta: string
    }
    gallerySection: {
      tag: string
      headingLine1: string
      headingEmphasis: string
    }
    contactSection: {
      tag: string
      headingLine1: string
      headingEmphasis: string
      copy: string
      cta: string
    }
  }
  stats: {
    notice: string
    items: Array<{ value: string; label: string; caption: string }>
  }
  equipmentStandards: Array<{ title: string; text: string }>
  legal: {
    notice: string
    privacySections: Array<{ heading: string; body: string }>
    termsSections: Array<{ heading: string; body: string }>
  }
  pageMeta: Record<string, PageMetaDto>
  updatedAt?: string
}
