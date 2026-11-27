import type { MembershipPlanDto, PlanAddonDto, PlanComparisonRowDto } from '@/types/gym'

export const plansData: MembershipPlanDto[] = [
  {
    id: 'plan-basic',
    slug: 'basic-membership',
    name: 'Basic Membership',
    tier: 'Basic',
    price: '₹X,XXX / mo',
    quarterlyPrice: '₹X,XXX / qtr (Sample)',
    annualPrice: '₹XX,XXX / yr (Sample)',
    duration: 'Monthly / Quarterly / Annual (Sample)',
    idealFor: 'Self-guided lifters & cardio training',
    badge: 'Starter Plan (Sample)',
    highlighted: false,
    shortDescription:
      'Essential access to our open strength floor, free weights, and cardio studio.',
    description:
      'Built for independent gym-goers who know their routine and want reliable daily access to commercial Olympic racks, dumbbells, machines, and cardio equipment without paying for extras they do not use.',
    features: [
      'Full gym floor & cardio access (Sample)',
      'Locker & shower amenities',
      '1 introductory fitness assessment',
    ],
    benefits: [
      'Train 7 days a week within posted club hours (Sample)',
      'Access every free-weight station, barbell rack, and cardio console',
      'Clean locker rooms, showers, and filtered hydration access included',
    ],
    facilitiesIncluded: [
      'Modern Strength Training Area',
      'Cardio Zone',
      'Locker Rooms',
      'Shower Facilities',
      'Changing Rooms',
      'Parking',
    ],
    termsAndConditions: [
      'Sample term: Membership pricing and taxes are finalized at the front desk during onboarding.',
      'Sample term: Non-transferable individual access; valid photo ID required at check-in.',
      'Sample term: Replace with client cancellation, freeze, and renewal policies prior to launch.',
    ],
    ctaText: 'Choose Basic Membership',
  },
  {
    id: 'plan-standard',
    slug: 'standard-membership',
    name: 'Standard Membership',
    tier: 'Standard',
    price: '₹X,XXX / mo',
    quarterlyPrice: '₹X,XXX / qtr (Sample)',
    annualPrice: '₹XX,XXX / yr (Sample)',
    duration: 'Monthly / Quarterly / Annual (Sample)',
    idealFor: 'Consistency + coach-led group workouts',
    badge: 'Most Popular (Sample)',
    highlighted: true,
    shortDescription:
      'Complete facility access plus unlimited coach-led group conditioning sessions.',
    description:
      'Our most balanced option for members who enjoy open-gym strength workouts alongside the energy, accountability, and structured pacing of coach-led group fitness classes and monthly progress reviews.',
    features: [
      'Everything in Basic plan (Sample)',
      'Unlimited group workout classes',
      'Monthly progress & body check-ins',
    ],
    benefits: [
      'Combine independent strength sessions with unlimited group conditioning classes',
      'Stay accountable through monthly body composition & milestone check-ins',
      'Full access to functional turf, sleds, and mobility recovery tools',
    ],
    facilitiesIncluded: [
      'Modern Strength Training Area',
      'Cardio Zone',
      'Functional Training Zone',
      'Locker Rooms',
      'Shower Facilities',
      'Changing Rooms',
      'Parking',
    ],
    termsAndConditions: [
      'Sample term: Class spots may require advance booking during peak morning/evening slots.',
      'Sample term: Includes 1 monthly check-in with floor coaching staff (Sample).',
      'Sample term: Replace with client freeze, upgrade, and billing rules prior to launch.',
    ],
    ctaText: 'Choose Standard Membership',
  },
  {
    id: 'plan-premium',
    slug: 'premium-membership',
    name: 'Premium Membership',
    tier: 'Premium',
    price: '₹X,XXX / mo',
    quarterlyPrice: '₹X,XXX / qtr (Sample)',
    annualPrice: '₹XX,XXX / yr (Sample)',
    duration: 'Monthly / Quarterly / Annual (Sample)',
    idealFor: 'Dedicated 1-on-1 personal coaching',
    badge: 'All-Access (Sample)',
    highlighted: false,
    shortDescription:
      'Priority all-access membership paired with dedicated 1-on-1 personal training.',
    description:
      'Designed for members seeking rapid, guided progress with minimal guesswork. Pairs full all-zone gym access with weekly 1-on-1 coaching sessions, personalized programming, and ongoing recovery guidance.',
    features: [
      'Everything in Standard plan (Sample)',
      'Weekly 1-on-1 personal training sessions',
      'Customized workout & recovery roadmap',
    ],
    benefits: [
      'Dedicated coach tailoring form cues, progressive overload, and weekly check-ins',
      'Priority booking across personal training slots and group sessions',
      'Structured workout split plus mobility and habit guidance aligned to your schedule',
    ],
    facilitiesIncluded: [
      'Modern Strength Training Area',
      'Personal Training Area',
      'Cardio Zone',
      'Functional Training Zone',
      'Locker Rooms',
      'Shower Facilities',
      'Changing Rooms',
      'Parking',
    ],
    termsAndConditions: [
      'Sample term: Personal training sessions require 12-hour reschedule notice (Sample policy).',
      'Sample term: Unused weekly sessions follow client-defined rollover rules.',
      'Sample term: Replace with verified contract terms before production deployment.',
    ],
    ctaText: 'Choose Premium Membership',
  },
]

export const planComparisonData: PlanComparisonRowDto[] = [
  { feature: 'Open Strength Floor & Free Weights (Sample)', basic: true, standard: true, premium: true },
  { feature: 'Cardio Studio & Functional Turf (Sample)', basic: true, standard: true, premium: true },
  { feature: 'Locker, Shower & Hydration Access (Sample)', basic: true, standard: true, premium: true },
  { feature: 'Introductory Floor Orientation (Sample)', basic: true, standard: true, premium: true },
  { feature: 'Unlimited Group Conditioning Workouts (Sample)', basic: false, standard: true, premium: true },
  { feature: 'Monthly Body & Progress Check-Ins (Sample)', basic: false, standard: true, premium: true },
  { feature: 'Weekly 1-on-1 Personal Training Sessions (Sample)', basic: false, standard: false, premium: true },
  { feature: 'Customized Training & Recovery Roadmap (Sample)', basic: false, standard: false, premium: true },
]

export const planAddonsData: PlanAddonDto[] = [
  {
    id: 'addon-day-pass',
    title: 'Day Pass & Trial Visit (Sample)',
    text: 'Single-day studio access to test equipment, layout, and atmosphere before committing.',
  },
  {
    id: 'addon-pt-pack',
    title: 'Personal Training Pack (Sample)',
    text: 'Add structured 1-on-1 coaching sessions focused on strength technique, mobility, or conditioning.',
  },
  {
    id: 'addon-nutrition',
    title: 'Nutrition & Goal Check-In (Sample)',
    text: 'Optional habit and milestone review tailored to complement any active membership tier.',
  },
]
