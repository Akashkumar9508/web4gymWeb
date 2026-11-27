import { gymImages } from '@/data/gymConfig'
import type { ProgramItemDto } from '@/types/gym'

export const programsData: ProgramItemDto[] = [
  {
    id: 'prog-weight-training',
    slug: 'weight-training',
    name: 'Weight Training',
    title: 'Weight Training',
    category: 'Hypertrophy & Resistance',
    image: gymImages.barbellLift,
    images: [gymImages.barbellLift, gymImages.detail, gymImages.dumbbellSession],
    imageAlt: 'Athlete lifting weights with a barbell inside the strength zone',
    shortDescription:
      'Structured resistance training using barbells, dumbbells, and cables to build lean muscle and joint resilience.',
    description:
      'A foundational resistance track combining compound free-weight movements and targeted machine work to increase lean muscle mass, bone density, and everyday functional strength.',
    objectives: [
      'Master safe movement mechanics across push, pull, squat, and hinge patterns',
      'Apply systematic progressive overload week after week',
      'Balance upper-body, lower-body, and core muscular development',
    ],
    benefits: [
      'Increases lean muscle tone and resting metabolic efficiency',
      'Strengthens tendons, ligaments, and postural alignment',
      'Scalable split schedules (3, 4, or 5 days per week)',
    ],
    targetAudience: 'Beginners through experienced lifters seeking balanced physique and strength development.',
    trainingApproach:
      'Alternates compound barbell/dumbbell anchors with controlled machine isolation across 8–12 rep hypertrophy blocks.',
    duration: '45–60 minutes / session (Sample)',
    difficultyLevel: 'All Levels',
    relatedTrainerIds: ['trainer-1', 'trainer-2'],
    ctaText: 'Start Weight Training',
  },
  {
    id: 'prog-personal-training',
    slug: 'personal-training',
    name: 'Personal Training',
    title: 'Personal Training',
    category: '1-on-1 Coaching',
    image: gymImages.coachPortrait2,
    images: [gymImages.coachPortrait2, gymImages.coachPortrait3],
    imageAlt: 'Certified coach portrait inside a fitness studio',
    shortDescription:
      'One-to-one coaching tailored to your mobility, schedule, technique cues, and measurable milestones.',
    description:
      'Dedicated private coaching built entirely around your goals, injury history, and lifestyle. Your coach handles programming, real-time form feedback, pacing, and weekly accountability.',
    objectives: [
      'Complete an initial movement, posture, and fitness baseline assessment',
      'Follow a customized weekly training plan calibrated to your schedule',
      'Eliminate guesswork with hands-on technique correction and progression',
    ],
    benefits: [
      'Faster, safer results with real-time biomechanical coaching',
      'Flexible appointment scheduling aligned to busy workweeks',
      'Ongoing habit, nutrition, and recovery check-ins',
    ],
    targetAudience: 'Beginners wanting confident guidance, busy professionals, and goal-driven athletes.',
    trainingApproach:
      '1-on-1 private or semi-private coaching sessions using progressive periodization and continuous milestone tracking.',
    duration: '60 minutes / session (Sample)',
    difficultyLevel: 'All Levels',
    relatedTrainerIds: ['trainer-2', 'trainer-1'],
    ctaText: 'Book Personal Training',
  },
  {
    id: 'prog-weight-loss',
    slug: 'weight-loss',
    name: 'Weight Loss',
    title: 'Weight Loss',
    category: 'Fat Loss & Conditioning',
    image: gymImages.treadmillRun,
    images: [gymImages.treadmillRun, gymImages.facilitiesCardio],
    imageAlt: 'Member completing a cardio conditioning workout on a gym treadmill',
    shortDescription:
      'Sustainable fat-loss programming combining resistance training, metabolic cardio, and practical lifestyle habits.',
    description:
      'Instead of crash dieting or exhausting random workouts, our Weight Loss track preserves lean muscle through full-body strength sessions while elevating daily energy burn through smart low-impact and interval conditioning.',
    objectives: [
      'Build sustainable weekly activity and calorie-burn habits',
      'Preserve lean muscle mass while reducing body fat percentage',
      'Track measurable waist, stamina, and strength improvements steadily',
    ],
    benefits: [
      'Prevents metabolic slowdown common in cardio-only crash programs',
      'Joint-friendly scaling options suitable for every starting fitness level',
      'Boosts daily energy, sleep quality, and cardiovascular endurance',
    ],
    targetAudience: 'Anyone aiming for steady, sustainable fat loss without extreme crash routines.',
    trainingApproach:
      '3 full-body strength circuits paired with 2 structured incline-walk, row, or bike conditioning sessions per week.',
    duration: '8–12 Week Guided Cycle (Sample)',
    difficultyLevel: 'Beginner',
    relatedTrainerIds: ['trainer-2', 'trainer-3'],
    ctaText: 'Start Weight Loss Program',
  },
  {
    id: 'prog-muscle-building',
    slug: 'muscle-building',
    name: 'Muscle Building',
    title: 'Muscle Building',
    category: 'Hypertrophy',
    image: gymImages.dumbbellSession,
    images: [gymImages.dumbbellSession, gymImages.benchPress],
    imageAlt: 'Lifter executing focused dumbbell hypertrophy work',
    shortDescription:
      'Targeted hypertrophy programming emphasizing mechanical tension, controlled eccentrics, and volume progression.',
    description:
      'Built around proven hypertrophy principles, this program organizes Push/Pull/Legs or Upper/Lower training splits to maximize time under tension, symmetrical proportions, and clean progressive overload.',
    objectives: [
      'Increase cross-sectional muscle size across primary upper and lower muscle groups',
      'Optimize weekly set volume, tempo control, and recovery windows',
      'Address weak points with targeted isolation and unilateral movements',
    ],
    benefits: [
      'Eliminates junk volume with structured exercise selection',
      'Combines heavy free weights with high-tension cable and machine finishers',
      'Teaches repeatable tracking of reps, load, and recovery cues',
    ],
    targetAudience: 'Lifters focused on physique development, lean mass gain, and muscular symmetry.',
    trainingApproach:
      '4–5 day Push/Pull/Legs or Upper/Lower split utilizing 6–15 rep hypertrophy ranges and logged progressive loads.',
    duration: '8-Week Hypertrophy Block (Sample)',
    difficultyLevel: 'Intermediate',
    relatedTrainerIds: ['trainer-1'],
    ctaText: 'Start Muscle Building',
  },
  {
    id: 'prog-strength-training',
    slug: 'strength-training',
    name: 'Strength Training',
    title: 'Strength Training',
    category: 'Power & Compound Lifts',
    image: gymImages.facilitiesStrength,
    images: [gymImages.facilitiesStrength, gymImages.detail],
    imageAlt: 'Barbell racks and Olympic lifting setup in the strength floor',
    shortDescription:
      'Structured programming around squats, presses, deadlifts, and rows to build measurable raw strength.',
    description:
      'Focused on mastering big compound barbell lifts and accessory stability work. Ideal for members who love tracking concrete weight numbers and building durable full-body power.',
    objectives: [
      'Refine barbell technique on squat, bench press, deadlift, and overhead press',
      'Follow wave-loaded percentage or RPE progression cycles safely',
      'Build rock-solid core bracing and upper-back rigidity',
    ],
    benefits: [
      'Clear quantitative benchmarks every training cycle',
      'Builds dense athletic strength that carries into daily life and sports',
      'Includes dedicated mobility warm-ups and technique cues',
    ],
    targetAudience: 'Beginners to advanced lifters motivated by performance numbers and heavy barbell work.',
    trainingApproach:
      'Primary compound barbell work (3–6 reps) backed by targeted accessory lifts and posterior-chain reinforcement.',
    duration: '6–10 Week Strength Cycle (Sample)',
    difficultyLevel: 'Intermediate',
    relatedTrainerIds: ['trainer-1'],
    ctaText: 'Start Strength Training',
  },
  {
    id: 'prog-cardio-training',
    slug: 'cardio-training',
    name: 'Cardio Training',
    title: 'Cardio Training',
    category: 'Endurance & Heart Health',
    image: gymImages.cardio,
    images: [gymImages.cardio, gymImages.treadmillRun],
    imageAlt: 'Sunlit cardio studio lined with treadmills and cycling machines',
    shortDescription:
      'Heart-rate zone conditioning across treadmills, rowers, and spin cycles to elevate stamina and recovery.',
    description:
      'Blends aerobic Zone 2 base work with structured VO2 max intervals across low-impact rowers, stationary bikes, and cushioned treadmills—improving heart health, lung capacity, and workout recovery.',
    objectives: [
      'Build an aerobic engine that speeds recovery between strength sets',
      'Improve resting heart rate, stamina, and metabolic endurance',
      'Mix impact-free cycling/rowing with progressive incline running',
    ],
    benefits: [
      'Reduces mid-day fatigue and improves cardiovascular markers',
      'Prevents overuse burnout with smart Zone 2 vs. interval pacing',
      'Easy to track split pace, distance, and heart-rate trends',
    ],
    targetAudience: 'Runners, beginners improving stamina, and lifters wanting better work capacity.',
    trainingApproach:
      'Heart-rate guided Zone 2 endurance sessions paired with 1–2 weekly anaerobic interval sprints.',
    duration: '30–45 minutes / session (Sample)',
    difficultyLevel: 'All Levels',
    relatedTrainerIds: ['trainer-3'],
    ctaText: 'Start Cardio Training',
  },
  {
    id: 'prog-crossfit',
    slug: 'crossfit',
    name: 'CrossFit',
    title: 'CrossFit',
    category: 'High-Intensity Conditioning',
    image: gymImages.programsHero,
    images: [gymImages.programsHero, gymImages.hero],
    imageAlt: 'High-intensity conditioning athlete resting after barbell and turf work',
    shortDescription:
      'High-intensity functional movements combining Olympic lifting elements, bodyweight skills, and metcons.',
    description:
      'Varied, coach-led high-output training blending barbell lifts, kettlebell conditioning, rowing sprints, and bodyweight gymnastics movements—scalable for newcomers and competitive athletes alike.',
    objectives: [
      'Develop broad work capacity across strength, speed, power, and stamina',
      'Learn Olympic lifting mechanics and gymnastics scaling safely',
      'Thrive inside energetic, coach-supervised small-group workouts',
    ],
    benefits: [
      'Never repetitive—daily WODs keep motivation high',
      'Builds mental grit and full-body athletic versatility',
      'Every movement offers clear beginner scaling options',
    ],
    targetAudience: 'Members who enjoy intense, varied workouts and thriving community accountability.',
    trainingApproach:
      'Skill/strength warm-up block followed by timed AMRAP, EMOM, or for-time metabolic conditioning.',
    duration: '60 minutes / class (Sample)',
    difficultyLevel: 'Intermediate',
    relatedTrainerIds: ['trainer-3', 'trainer-1'],
    ctaText: 'Try a CrossFit Session',
  },
  {
    id: 'prog-functional-training',
    slug: 'functional-training',
    name: 'Functional Training',
    title: 'Functional Training',
    category: 'Mobility & Athletic Movement',
    image: gymImages.interior,
    images: [gymImages.interior, gymImages.aboutStandard],
    imageAlt: 'Open gym turf and free-weight area configured for functional movement',
    shortDescription:
      'Multi-planar strength, core stability, sled pushes, and kettlebell flow built for real-world agility.',
    description:
      'Focuses on how your body moves across multiple planes—training rotational core strength, single-leg balance, sled drive power, and overhead mobility so you feel athletic inside and outside the gym.',
    objectives: [
      'Improve hip/shoulder mobility, balance, and anti-rotation core stability',
      'Build real-world carrying, pushing, and pulling strength',
      'Bridge the gap between traditional gym lifting and recreational sports',
    ],
    benefits: [
      'Reduces stiff joints and desk-posture tightness',
      'Improves athletic agility, balance, and injury resilience',
      'Engaging mix of kettlebells, turf sleds, cables, and bodyweight drills',
    ],
    targetAudience: 'Desk professionals, recreational athletes, and anyone seeking pain-free mobility + strength.',
    trainingApproach:
      'Movement prep + multi-planar kettlebell, landmine, sled, and suspension drills in circuit or superset format.',
    duration: '45–55 minutes / session (Sample)',
    difficultyLevel: 'All Levels',
    relatedTrainerIds: ['trainer-2', 'trainer-3'],
    ctaText: 'Join Functional Training',
  },
  {
    id: 'prog-group-fitness',
    slug: 'group-fitness',
    name: 'Group Fitness',
    title: 'Group Fitness',
    category: 'Community Conditioning',
    image: gymImages.hero,
    images: [gymImages.hero, gymImages.cardio],
    imageAlt: 'Spacious gym floor built for energetic group workout sessions',
    shortDescription:
      'Coach-led small-group workouts delivering structured programming, music, and reliable community accountability.',
    description:
      'Take the guesswork out of walking into the gym. Show up to scheduled small-group sessions where a coach sets the warm-up, demonstrates every station, keeps pacing sharp, and motivates the room from start to finish.',
    objectives: [
      'Build rock-solid workout attendance through shared class schedules',
      'Combine full-body circuit strength with upbeat conditioning finishers',
      'Receive coach form cues inside an encouraging small-group setting',
    ],
    benefits: [
      'High energy makes 45–50 minute workouts fly by',
      'Beginner-friendly weight and pace modifications on every station',
      'Included unlimited access inside Standard and Premium memberships',
    ],
    targetAudience: 'Members who stay more consistent working out alongside coaches and peers.',
    trainingApproach:
      'Timed station rotations combining dumbbells, kettlebells, rowers, and bodyweight conditioning.',
    duration: '50 minutes / session (Sample)',
    difficultyLevel: 'Beginner',
    relatedTrainerIds: ['trainer-3'],
    ctaText: 'Join Group Fitness',
  },
]
