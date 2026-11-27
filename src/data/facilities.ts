import { gymImages } from '@/data/gymConfig'
import type { FacilityItemDto } from '@/types/gym'

export const facilitiesData: FacilityItemDto[] = [
  {
    id: 'fac-strength-area',
    slug: 'modern-strength-training-area',
    name: 'Modern Strength Training Area',
    mainImage: gymImages.facilitiesStrength,
    mainImageAlt: 'Modern strength training floor equipped with Olympic racks, barbells, and free weights',
    additionalImages: [gymImages.barbellLift, gymImages.detail, gymImages.aboutStandard],
    shortDescription:
      'Free weights, Olympic power racks, calibrated plates, and plate-loaded machines built for serious progression.',
    description:
      'Designed with generous spacing between racks and benches so lifters never feel crowded during peak hours. Includes commercial Olympic power cages, flat and incline benches, dual cable stacks, and heavy dumbbells up to 50 kg (Sample).',
    features: [
      '4 full commercial power racks with safety spotter arms (Sample)',
      '20 kg competition & training Olympic barbells + bumper plates',
      'Full 2.5 kg – 50 kg urethane dumbbell run',
      'Iso-lateral plate-loaded machines and adjustable dual cable stations',
    ],
    benefits: [
      'Supports beginner machine workflows and heavy compound barbell lifts alike',
      'Anti-shock rubber subflooring absorbs noise and protects joints',
      'Thoughtful mirror and lighting layout helps monitor lifting posture',
    ],
    timings: 'Open daily: 5:30 AM – 10:00 PM (Sample)',
  },
  {
    id: 'fac-cardio-zone',
    slug: 'cardio-zone',
    name: 'Cardio Zone',
    mainImage: gymImages.facilitiesCardio,
    mainImageAlt: 'Cardio zone equipped with treadmills and conditioning machines beside bright windows',
    additionalImages: [gymImages.cardio, gymImages.treadmillRun],
    shortDescription:
      'Cushioned treadmills, rowing ergometers, and spin/air bikes arranged beside natural daylight windows.',
    description:
      'Our Cardio Zone turns conditioning work into something you actually look forward to. Spacious machine spacing, crisp ventilation, and unobstructed views keep endurance sessions comfortable whether you are warming up or running intervals.',
    features: [
      'Commercial cushioned & incline treadmills (Sample: 8 units)',
      'Magnetic resistance indoor spin bikes & HIIT air bikes (Sample: 6 units)',
      'Full-body air-resistance rowing ergometers (Sample: 4 units)',
      'Heart-rate telemetry & interval timer consoles',
    ],
    benefits: [
      'Shock-absorbing treadmill decks minimize knee and ankle fatigue',
      'Zero-impact rowing and cycling options suit joint-sensitive members',
      'Ample airflow and window light reduce heat buildup',
    ],
    timings: 'Open daily: 5:30 AM – 10:00 PM (Sample)',
  },
  {
    id: 'fac-pt-area',
    slug: 'personal-training-area',
    name: 'Personal Training Area',
    mainImage: gymImages.coachPortrait2,
    mainImageAlt: 'Dedicated coaching space for 1-on-1 personal training assessments and sessions',
    additionalImages: [gymImages.coachPortrait3, gymImages.dumbbellSession],
    shortDescription:
      'Dedicated semi-private coaching space designed for focused 1-on-1 assessments and technique refinement.',
    description:
      'Gives personal training clients and beginners a calm, distraction-free zone for posture screenings, movement coaching, mobility routines, and guided progressive workouts alongside a certified trainer.',
    features: [
      'Dedicated coach-client training stations during peak hours',
      'Mobility, resistance band, and posture assessment toolkit',
      'Progress tracking logs and regular body check-in support (Sample)',
    ],
    benefits: [
      'Removes beginner intimidation during initial gym sessions',
      'Allows uninterrupted 1-on-1 instruction without waiting for machines',
      'Tailored progression aligned to individual injury history and goals',
    ],
    timings: 'By coach appointment: 6:00 AM – 9:30 PM (Sample)',
  },
  {
    id: 'fac-functional-zone',
    slug: 'functional-training-zone',
    name: 'Functional Training Zone',
    mainImage: gymImages.programsHero,
    mainImageAlt: 'Functional athletic turf zone with conditioning equipment',
    additionalImages: [gymImages.hero, gymImages.interior],
    shortDescription:
      'Indoor athletic turf lane, kettlebells, sleds, plyo boxes, and recovery tools for agility and conditioning.',
    description:
      'Built for dynamic full-body movement outside fixed machine tracks. Ideal for warm-ups, metabolic conditioning circuits, core stability drills, sled drives, and post-workout stretching.',
    features: [
      'High-traction indoor sled push & sprint turf lane',
      'Cast-iron kettlebells (4 kg – 32 kg), battle ropes & medicine balls (Sample)',
      'Soft plyometric boxes, agility ladders & stretching mats',
    ],
    benefits: [
      'Enhances athletic power, core stability, and everyday joint mobility',
      'Accommodates both solo finishers and small-group circuits',
      'Dedicated space to warm up properly before heavy barbell lifts',
    ],
    timings: 'Open daily: 5:30 AM – 10:00 PM (Sample)',
  },
  {
    id: 'fac-locker-rooms',
    slug: 'locker-rooms',
    name: 'Locker Rooms',
    mainImage: gymImages.interior,
    mainImageAlt: 'Clean modern gym facility interior near locker and changing amenities',
    additionalImages: [gymImages.contactHero],
    shortDescription:
      'Well-ventilated personal storage lockers keeping bags, valuables, and work gear organized.',
    description:
      'Designed for members training before work, at lunch, or on the way home. Secure day lockers and spacious benches make transitioning between the office and workout floor seamless.',
    features: [
      'Secure individual day lockers (Sample)',
      'Dedicated seating benches and bag storage space',
      'Regular attendant checks and daily sanitization (Sample)',
    ],
    benefits: [
      'Keeps personal belongings safe off the main gym floor',
      'Maintains clutter-free, trip-safe walkways around lifting racks',
    ],
    timings: 'Accessible during all operating hours (Sample)',
  },
  {
    id: 'fac-shower-facilities',
    slug: 'shower-facilities',
    name: 'Shower Facilities',
    mainImage: gymImages.contactHero,
    mainImageAlt: 'Clean athletic club interior adjacent to private shower amenities',
    additionalImages: [gymImages.galleryHero],
    shortDescription:
      'Private, regularly sanitized hot-and-cold shower stalls stocked for pre-work and post-session refresh.',
    description:
      'Clean, private shower stalls allow busy members to train hard in the morning or midday and step back into their workday refreshed.',
    features: [
      'Private shower enclosures with temperature-controlled water',
      'Non-slip tiled flooring and bright vanity lighting',
      'Frequent housekeeping schedule throughout the day (Sample)',
    ],
    benefits: [
      'Saves commute time by letting you head straight to work after training',
      'Supports high hygiene and comfort standards for daily members',
    ],
    timings: 'Accessible during all operating hours (Sample)',
  },
  {
    id: 'fac-changing-rooms',
    slug: 'changing-rooms',
    name: 'Changing Rooms',
    mainImage: gymImages.galleryHero,
    mainImageAlt: 'Clean contemporary studio interior leading to member changing rooms',
    additionalImages: [gymImages.interior],
    shortDescription:
      'Comfortable, well-lit changing spaces equipped with mirrors, benches, and grooming outlets.',
    description:
      'Separate, private changing areas built with generous mirrors, ventilation, and convenient power outlets so getting ready before or after training feels effortless.',
    features: [
      'Full-length mirrors and dedicated grooming counters',
      'Quiet ventilation and climate control',
      'Hooks, benches, and sanitary waste bins inside stalls',
    ],
    benefits: [
      'Spacious layout prevents crowding during peak morning and evening hours',
      'Supports stress-free prep before work or evening plans',
    ],
    timings: 'Accessible during all operating hours (Sample)',
  },
  {
    id: 'fac-parking',
    slug: 'parking',
    name: 'Parking',
    mainImage: gymImages.aboutHero,
    mainImageAlt: 'Accessible modern gym studio entrance and parking access',
    additionalImages: [gymImages.hero],
    shortDescription:
      'Convenient member parking access right outside Your Gym Address, Your City (Sample).',
    description:
      'Eliminates the daily hassle of hunting for a spot before a morning or evening workout. Customize these details with your client’s dedicated car, two-wheeler, or basement parking instructions.',
    features: [
      'Dedicated two-wheeler & car parking access (Sample)',
      'Well-lit approach for early morning and late evening sessions',
      'Close ground/elevator access directly to the studio entrance (Sample)',
    ],
    benefits: [
      'Removes commute friction so consistency stays effortless',
      'Safe visibility during 5:30 AM and 9:00 PM workout slots',
    ],
    timings: 'Available during all operating hours (Sample)',
  },
]
