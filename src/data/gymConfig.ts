import type {
  CustomThemeColorsDto,
  GymConfigDto,
  GymImagesDto,
  NavItemDto,
  PageMetaDto,
  SeoSettingsDto,
  ThemeId,
  ThemePresetDto,
} from '@/types/gym'

export const themePresets: ThemePresetDto[] = [
  {
    id: 'red-black',
    name: 'Red & Black',
    subtitle: 'Premium Fitness',
    swatchPrimary: '#d92638',
    swatchBackground: '#101010',
    swatchAccent: '#ffffff',
  },
  {
    id: 'blue-white',
    name: 'Blue & White',
    subtitle: 'Modern Fitness',
    swatchPrimary: '#2563eb',
    swatchBackground: '#ffffff',
    swatchAccent: '#0f172a',
  },
  {
    id: 'green-black',
    name: 'Green & Black',
    subtitle: 'Strength & Performance',
    swatchPrimary: '#22c55e',
    swatchBackground: '#090d0a',
    swatchAccent: '#ffffff',
  },
  {
    id: 'orange-dark',
    name: 'Orange & Dark',
    subtitle: 'High Energy Fitness',
    swatchPrimary: '#f97316',
    swatchBackground: '#12100e',
    swatchAccent: '#ffffff',
  },
  {
    id: 'purple-black',
    name: 'Purple & Black',
    subtitle: 'Premium Lifestyle',
    swatchPrimary: '#7c3aed',
    swatchBackground: '#0c0a12',
    swatchAccent: '#ffffff',
  },
]

export const gymImages = {
  hero: 'https://images.pexels.com/photos/4716814/pexels-photo-4716814.jpeg?auto=compress&cs=tinysrgb&w=1600',
  interior: 'https://images.unsplash.com/photo-1685633224330-d2bd56d7adf1?auto=format&fit=crop&w=1200&q=80',
  cardio: 'https://images.pexels.com/photos/5411023/pexels-photo-5411023.jpeg?auto=compress&cs=tinysrgb&w=1000',
  detail: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?auto=format&fit=crop&w=1200&q=80',
  contactSplit: 'https://images.unsplash.com/photo-1709315957145-a4bad1feef28?auto=format&fit=crop&w=1200&q=80',

  aboutHero: 'https://images.unsplash.com/photo-1771586791190-97ed536c54af?auto=format&fit=crop&w=1600&q=80',
  aboutStandard: 'https://images.pexels.com/photos/2652236/pexels-photo-2652236.jpeg?auto=compress&cs=tinysrgb&w=1200',
  facilitiesHero: 'https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg?auto=compress&cs=tinysrgb&w=1600',
  facilitiesStrength: 'https://images.unsplash.com/photo-1639653822887-4059671b3ccb?auto=format&fit=crop&w=1200&q=80',
  facilitiesCardio: 'https://images.pexels.com/photos/31012865/pexels-photo-31012865.jpeg?auto=compress&cs=tinysrgb&w=1200',
  programsHero: 'https://images.pexels.com/photos/3888405/pexels-photo-3888405.jpeg?auto=compress&cs=tinysrgb&w=1600',
  plansHero: 'https://images.pexels.com/photos/3838705/pexels-photo-3838705/free-photo-of-tired-young-muscular-male-athlete-in-casual-sportswear-and-sneakers-sitting-on-bench-and-resting.jpeg?auto=compress&cs=tinysrgb&w=1600',
  equipmentHero: 'https://images.pexels.com/photos/19025674/pexels-photo-19025674/free-photo-of-a-row-of-dumbbells-in-a-gym.jpeg?auto=compress&cs=tinysrgb&w=1600',
  galleryHero: 'https://images.unsplash.com/photo-1775993719568-290840203239?auto=format&fit=crop&w=1600&q=80',
  contactHero: 'https://images.pexels.com/photos/40371849/pexels-photo-40371849/free-photo-of-modern-gym-interior-with-exercise-machines.jpeg?auto=compress&cs=tinysrgb&w=1600',
  contactShowcase: 'https://images.pexels.com/photos/17210041/pexels-photo-17210041/free-photo-of-bodybuilder-admiring-own-biceps.jpeg?auto=compress&cs=tinysrgb&w=1200',

  benchPress: 'https://images.pexels.com/photos/3837743/pexels-photo-3837743.jpeg?auto=compress&cs=tinysrgb&w=1200',
  barbellLift: 'https://images.pexels.com/photos/5327456/pexels-photo-5327456.jpeg?auto=compress&cs=tinysrgb&w=1200',
  treadmillRun: 'https://images.pexels.com/photos/40006615/pexels-photo-40006615.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dumbbellSession: 'https://images.pexels.com/photos/8033046/pexels-photo-8033046.jpeg?auto=compress&cs=tinysrgb&w=1200',
  coachPortrait1: 'https://images.pexels.com/photos/13122470/pexels-photo-13122470.jpeg?auto=compress&cs=tinysrgb&w=1000',
  coachPortrait2: 'https://images.pexels.com/photos/36519666/pexels-photo-36519666/free-photo-of-portrait-of-a-confident-woman-in-fitness-attire.jpeg?auto=compress&cs=tinysrgb&w=1000',
  coachPortrait3: 'https://images.pexels.com/photos/24244667/pexels-photo-24244667/free-photo-of-woman-exercising-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=1000',
} as const

export const gymConfig: GymConfigDto = {
  theme: {
    defaultTheme: 'red-black' as ThemeId,
    showSwitcher: true,
    presets: themePresets,
    customColors: {
      enabled: false,
      primary: '#d92638',
      secondary: '#ffffff',
      accent: '#ff4d5a',
      background: '#101010',
      heading: '#ffffff',
      bodyText: '#d4d4d4',
      buttonBg: '#d92638',
      buttonText: '#ffffff',
    } satisfies CustomThemeColorsDto,
  },

  brand: {
    name: 'Your Gym',
    namePrefix: 'YOUR',
    nameHighlight: 'GYM',
    monogram: 'YG',
    tagline: 'DEMO FITNESS STUDIO',
    logoSrc: '',
    logoAlt: 'Your Gym logo',
    faviconSrc: '',
    copyright: '© 2026 Your Gym. Demo White-Label Template.',
  },

  seo: {
    defaultTitle: 'Your Gym | Demo Fitness Website Template',
    metaDescription:
      'Your Gym — A modern, white-label fitness and strength studio template designed for gyms, health clubs, and personal training centers.',
    keywords: 'gym, fitness studio, strength training, personal training, cardio, memberships',
    ogImage: gymImages.hero,
  } satisfies SeoSettingsDto,

  contact: {
    email: 'yourgym@gmail.com',
    emailHref: 'mailto:yourgym@gmail.com',
    phone: '+91 XXXXX XXXXX',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '+910000000000',
    whatsappLabel: 'Chat on WhatsApp',
    address: 'Your Gym Address, Your City',
    addressLine1: 'Your Gym Address',
    addressLine2: 'Your City',
    landmarkNote: 'Sample landmark & parking details (Replace with client info)',
    mapsHref: 'https://maps.google.com/?q=Your+Gym+Address+Your+City',
    mapsLabel: 'Get Directions',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.97198935031!2d86.16199877376484!3d23.699013194012146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f423c79a4194a1%3A0xca46afdc80c95294!2sFITNESSPLACE%20GYM!5e1!3m2!1sen!2sin!4v1795845560828!5m2!1sen!2sin',
    hours: 'Open 7 days a week',
    hoursDetail: 'Mon–Sun: 5:30 AM – 10:00 PM (Sample)',
    responsePromise: 'Sample desk SLA: Replies within 1 business day.',
    socials: [
      { label: 'Instagram', href: '#instagram-demo' },
      { label: 'Facebook', href: '#facebook-demo' },
      { label: 'YouTube', href: '#youtube-demo' },
    ],
  },

  navItems: [
    { href: '/about', label: 'About' },
    { href: '/facilities', label: 'Facilities' },
    { href: '/programs', label: 'Programs' },
    { href: '/plans', label: 'Plans' },
    { href: '/equipment', label: 'Equipment' },
    { href: '/gallery', label: 'Gallery' },
  ],

  footerUtilityLinks: [
    { href: '/faq', label: 'FAQ' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms & Conditions' },
  ],

  headerCtaLabel: 'Join Now',
  images: gymImages,

  home: {
    hero: {
      eyebrow: 'Your City’s modern standard of fitness',
      titleLine1: 'Build your',
      titleEmphasis: 'strongest',
      titleLine2: 'routine.',
      copy: 'A focused, white-label fitness environment built for stronger bodies, clearer minds, and lasting consistency.',
      primaryCta: 'Claim your membership',
      secondaryCta: 'Explore the gym',
      footerStep: '01 / 07',
      footerPrompt: 'Scroll to discover',
    },
    intro: {
      tag: '01 / The philosophy',
      headingLine1: 'A gym should make you',
      headingHighlight: 'want to show up.',
      copy: 'Your Gym is designed as a focused, welcoming training studio in Your City. Quality equipment, structured guidance, and an atmosphere built around real progress.',
      cta: 'Explore our programs',
    },
    experience: {
      tag: '02 / The experience',
      headingLine1: 'Room to',
      headingEmphasis: 'perform.',
      copy: 'Every zone is planned with intent. From functional turf and free weights to dedicated conditioning spaces.',
      card1: {
        number: '01',
        title: 'The training floor',
        text: 'Open space to move with precision racks, benches, and free weights.',
        alt: 'Modern gym training floor equipped with racks, barbells, and free weights',
      },
      card2: {
        number: '02',
        title: 'Cardio studio',
        text: 'Build endurance in a bright, spacious conditioning zone.',
        alt: 'Row of modern treadmills beside bright gym windows',
      },
      accentCard: {
        statValue: '7',
        title: 'Days a week',
        text: 'Sample schedule: open daily so your training fits every week.',
        cta: 'Get started',
      },
    },
    equipment: {
      tag: '03 / The equipment',
      headingLine1: 'Built for',
      headingHighlight: 'progression.',
      copy: 'Commercial-grade barbells, calibrated plates, cable stations, and ergonomic machines curated for beginners and seasoned athletes alike.',
      cta: 'Explore all equipment',
      imageAlt: 'Barbell loaded with Olympic weight plates on the gym floor',
      captionLine1: 'Olympic Weights & Racks',
      captionLine2: 'Sample equipment highlight',
    },
    programsSection: {
      tag: '04 / Choose your path',
      headingLine1: 'Train with',
      headingEmphasis: 'purpose.',
      copy: 'Whether you are starting out or chasing a new personal record, choose a program tailored to your goals.',
    },
    membershipsSection: {
      tag: '05 / Membership plans',
      headingLine1: 'Transparent',
      headingEmphasis: 'options.',
      copy: 'Sample Basic, Standard, and Premium tiers. Compare inclusions or view full plan details.',
      cta: 'Compare full plans',
    },
    gallerySection: {
      tag: '06 / Inside Your Gym',
      headingLine1: 'See it for',
      headingEmphasis: 'yourself.',
    },
    contactSection: {
      tag: '07 / Start here',
      headingLine1: 'Ready to',
      headingEmphasis: 'get stronger?',
      copy: 'Demo trial visits and memberships are open. Visit our facility in Your City, chat on WhatsApp, or book your tour online.',
      cta: 'Book trial or enquire',
    },
  },

  stats: {
    notice: 'Demo Statistics — Sample figures for client presentation',
    items: [
      { value: '7', label: 'Days open weekly', caption: 'Sample operating schedule' },
      { value: '50+', label: 'Equipment stations', caption: 'Sample floor capacity' },
      { value: '12+', label: 'Weekly classes', caption: 'Sample group schedule' },
      { value: '500+', label: 'Active members', caption: 'Sample community milestone' },
    ],
  },

  equipmentStandards: [
    {
      title: 'Scheduled maintenance & calibration (Sample)',
      text: 'Cables, bearings, pins, and barbell sleeves are inspected regularly so every rep feels smooth and secure.',
    },
    {
      title: 'Daily sanitization & chalk discipline (Sample)',
      text: 'Wipe stations and antimicrobial floor care keep benches, mats, and cardio consoles fresh throughout the day.',
    },
    {
      title: 'Complimentary equipment orientation (Sample)',
      text: 'New members receive a walk-through of rack safeties, machine seat adjustments, and free-weight etiquette.',
    },
  ],

  legal: {
    notice: 'Template Legal Copy — Customize with the client’s official business name and local legal terms before launch.',
    privacySections: [
      {
        heading: '1. Information We Collect (Sample)',
        body: 'When you submit a trial request or membership inquiry on Your Gym, we collect only the contact details you provide—such as your full name, email address, phone number, preferred membership plan, and fitness notes.',
      },
      {
        heading: '2. How Your Details Are Used (Sample)',
        body: 'Your inquiry information is used solely by our coaching and front-desk team to schedule gym tours, answer membership questions, and coordinate trial sessions. We do not sell or rent prospect data to third parties.',
      },
      {
        heading: '3. Data Retention & Contact (Sample)',
        body: 'To request updates or deletion of your inquiry details, contact Your Gym at yourgym@gmail.com or +91 XXXXX XXXXX.',
      },
    ],
    termsSections: [
      {
        heading: '1. Trial Passes & Facility Visits (Sample)',
        body: 'Trial workouts and studio tours are subject to front-desk scheduling and standard safety orientation. First-time visitors must follow posted equipment etiquette and footwear rules.',
      },
      {
        heading: '2. Membership Tiers & Billing (Sample)',
        body: 'Basic, Standard, and Premium plan inclusions, billing cycles, freeze policies, and renewal rules are confirmed in writing during onboarding at Your Gym Address, Your City.',
      },
      {
        heading: '3. Health & Safety Responsibility (Sample)',
        body: 'Members and trial guests are encouraged to consult a qualified physician before beginning high-intensity exercise and notify coaches of any pre-existing injuries.',
      },
    ],
  },

  pageMeta: {
    home: {
      title: 'Your Gym | Demo Fitness Website Template',
      description:
        'Your Gym — A modern, white-label fitness and strength studio template designed for gyms, health clubs, and personal training centers.',
    },
    about: {
      title: 'About & Coaches | Your Gym Demo Template',
      description:
        'Learn about the training philosophy, sample metrics, and coaching team template at Your Gym.',
    },
    facilities: {
      title: 'Facilities | Your Gym Demo Template',
      description:
        'Explore the strength floor, cardio studio, locker rooms, showers, and functional recovery zones at Your Gym.',
    },
    programs: {
      title: 'Programs & Training | Your Gym Demo Template',
      description:
        'Browse weight training, personal training, weight loss, muscle building, CrossFit, and group fitness programs at Your Gym.',
    },
    plans: {
      title: 'Membership Plans & Pricing | Your Gym Demo Template',
      description:
        'Compare all Basic, Standard, and Premium membership plans, billing options, add-ons, and trial passes at Your Gym.',
    },
    equipment: {
      title: 'Gym Equipment Inventory | Your Gym Demo Template',
      description:
        'Browse all chest, back, shoulder, legs, arms, cardio, and functional training equipment at Your Gym.',
    },
    gallery: {
      title: 'Gallery | Your Gym Demo Template',
      description:
        'Preview gym interiors, equipment, workout sessions, trainers, events, and transformation placeholders at Your Gym.',
    },
    contact: {
      title: 'Contact & Book a Trial | Your Gym Demo Template',
      description:
        'Contact Your Gym at Your Gym Address, Your City, call +91 XXXXX XXXXX, message on WhatsApp, or email yourgym@gmail.com.',
    },
    faq: {
      title: 'Frequently Asked Questions | Your Gym Demo Template',
      description:
        'Answers to common sample questions on trial sessions, Basic/Standard/Premium memberships, beginner orientation, and gym hours.',
    },
    privacy: {
      title: 'Privacy Policy | Your Gym Demo Template',
      description: 'Template privacy notice explaining how demo trial and membership inquiry details are handled.',
    },
    terms: {
      title: 'Terms & Conditions | Your Gym Demo Template',
      description: 'Template terms covering trial passes, memberships, and studio safety policies.',
    },
    notFound: {
      title: 'Page Not Found | Your Gym Demo Template',
      description: 'The requested page or item could not be found in this gym website template.',
    },
  },
}

export function getWhatsAppHref(plan?: string, configOverride: GymConfigDto = gymConfig) {
  const digits = configOverride.contact.whatsappNumber.replace(/[^\d]/g, '')
  const text = plan
    ? `Hi ${configOverride.brand.name}, I would like to book a trial visit and learn more about the ${plan}.`
    : `Hi ${configOverride.brand.name}, I would like to book a trial visit or ask about memberships.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}
