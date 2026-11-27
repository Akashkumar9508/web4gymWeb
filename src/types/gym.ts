export type ThemeId =
  | 'red-black'
  | 'blue-white'
  | 'green-black'
  | 'orange-dark'
  | 'purple-black'

export interface ThemePresetDto {
  id: ThemeId
  name: string
  subtitle: string
  swatchPrimary: string
  swatchBackground: string
  swatchAccent: string
}

export type EquipmentCategory =
  | 'Chest'
  | 'Back'
  | 'Shoulder'
  | 'Legs'
  | 'Arms'
  | 'Cardio'
  | 'Functional Training'

export interface EquipmentItemDto {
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

export interface MembershipPlanDto {
  id: string
  slug: string
  name: string
  tier: string
  price: string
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

export interface ProgramItemDto {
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

export interface GalleryItemDto {
  id: string
  src: string
  label: string
  alt: string
  description: string
  category: GalleryCategory
}

export interface FacilityItemDto {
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

export interface TrainerProfileDto {
  id: string
  slug: string
  name: string
  role: string
  specialty: string
  bio: string
  certifications: string[]
  image: string
  alt: string
}

export interface TestimonialItemDto {
  id: string
  quote: string
  author: string
  role: string
}

export interface FaqItemDto {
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
