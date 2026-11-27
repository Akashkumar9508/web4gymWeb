import { gymImages } from '@/data/gymConfig'
import type { TrainerProfileDto } from '@/types/gym'

export const trainersData: TrainerProfileDto[] = [
  {
    id: 'trainer-1',
    slug: 'head-strength-coach',
    name: 'Trainer Name',
    role: 'Head Strength Coach (Sample Profile)',
    specialty: 'Barbell mechanics, strength progression, and athletic conditioning.',
    bio: 'Sample coach biography: Specializes in structured barbell programming, compound lifting technique, and progressive hypertrophy blocks tailored to all experience levels.',
    certifications: [
      'Sample Strength & Conditioning Certification',
      'First Aid & CPR (Sample Placeholder)',
    ],
    image: gymImages.coachPortrait1,
    alt: 'Portrait of a strength coach inside a gym studio',
  },
  {
    id: 'trainer-2',
    slug: 'personal-training-lead',
    name: 'Trainer Name',
    role: 'Personal Training Lead (Sample Profile)',
    specialty: '1-on-1 transformation programs, mobility work, and sustainable habits.',
    bio: 'Sample coach biography: Focuses on beginner confidence, joint-friendly movement assessments, sustainable fat-loss pacing, and personalized habit accountability.',
    certifications: [
      'Sample Certified Personal Trainer',
      'Mobility & Corrective Exercise (Sample Placeholder)',
    ],
    image: gymImages.coachPortrait2,
    alt: 'Portrait of a female fitness trainer in athletic wear',
  },
  {
    id: 'trainer-3',
    slug: 'group-cardio-coach',
    name: 'Trainer Name',
    role: 'Group & Cardio Coach (Sample Profile)',
    specialty: 'High-energy metabolic conditioning, endurance pacing, and core stability.',
    bio: 'Sample coach biography: Leads dynamic group conditioning circuits, rowing/treadmill interval blocks, and scalable functional sessions designed for community energy.',
    certifications: [
      'Sample Group Fitness Specialist',
      'Endurance & Functional Conditioning (Sample Placeholder)',
    ],
    image: gymImages.coachPortrait3,
    alt: 'Fitness coach demonstrating dumbbell form during a training session',
  },
]
