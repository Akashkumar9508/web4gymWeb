export type ThemeId =
  | 'red-black'
  | 'blue-white'
  | 'green-black'
  | 'orange-dark'
  | 'purple-black'

export interface ThemePreset {
  id: ThemeId
  name: string
  subtitle: string
  swatchPrimary: string
  swatchBackground: string
  swatchAccent: string
}

export const themePresets: ThemePreset[] = [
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

/**
 * Centralized White-Label Gym Website Configuration
 * --------------------------------------------------------------------------
 * Edit this file to customize the gym's identity, contact details, sample
 * programs, membership plans, trainers, testimonials, images, and active
 * theme preset for a new client without touching UI components.
 */
export const siteConfig = {
  theme: {
    defaultTheme: 'red-black' as ThemeId,
    showSwitcher: true,
    presets: themePresets,
  },

  brand: {
    name: 'Your Gym',
    namePrefix: 'YOUR',
    nameHighlight: 'GYM',
    monogram: 'YG',
    tagline: 'DEMO FITNESS STUDIO',
    /**
     * Optional custom logo URL or path (e.g. '/client-logo.png').
     * When left empty, the theme-aware vector monogram + wordmark renders automatically.
     */
    logoSrc: '',
    logoAlt: 'Your Gym logo',
    copyright: '© 2026 Your Gym. Demo White-Label Template.',
  },

  contact: {
    email: 'yourgym@gmail.com',
    emailHref: 'mailto:yourgym@gmail.com',
    phone: '+91 XXXXX XXXXX',
    phoneHref: 'tel:+910000000000',
    address: 'Your Gym Address, Your City',
    addressLine1: 'Your Gym Address',
    addressLine2: 'Your City',
    hours: 'Open 7 days a week',
    hoursDetail: 'Mon–Sun: 5:30 AM – 10:00 PM (Sample)',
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
    { href: '/gallery', label: 'Gallery' },
  ],
  headerCtaLabel: 'Join Now',

  images: {
    // Verified high-resolution Unsplash & Pexels gym photography (no duplicates across primary slots)
    hero: 'https://images.pexels.com/photos/4716814/pexels-photo-4716814.jpeg?auto=compress&cs=tinysrgb&w=1600',
    interior: 'https://images.unsplash.com/photo-1685633224330-d2bd56d7adf1?auto=format&fit=crop&w=1200&q=80',
    cardio: 'https://images.pexels.com/photos/5411023/pexels-photo-5411023.jpeg?auto=compress&cs=tinysrgb&w=1000',
    detail: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?auto=format&fit=crop&w=1200&q=80',
    contactSplit: 'https://images.unsplash.com/photo-1709315957145-a4bad1feef28?auto=format&fit=crop&w=1200&q=80',

    // Route hero & section photography
    aboutHero: 'https://images.unsplash.com/photo-1771586791190-97ed536c54af?auto=format&fit=crop&w=1600&q=80',
    aboutStandard: 'https://images.pexels.com/photos/2652236/pexels-photo-2652236.jpeg?auto=compress&cs=tinysrgb&w=1200',
    facilitiesHero: 'https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg?auto=compress&cs=tinysrgb&w=1600',
    facilitiesStrength: 'https://images.unsplash.com/photo-1639653822887-4059671b3ccb?auto=format&fit=crop&w=1200&q=80',
    facilitiesCardio: 'https://images.pexels.com/photos/31012865/pexels-photo-31012865.jpeg?auto=compress&cs=tinysrgb&w=1200',
    programsHero: 'https://images.pexels.com/photos/3888405/pexels-photo-3888405.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryHero: 'https://images.unsplash.com/photo-1775993719568-290840203239?auto=format&fit=crop&w=1600&q=80',
    contactHero: 'https://images.pexels.com/photos/40371849/pexels-photo-40371849/free-photo-of-modern-gym-interior-with-exercise-machines.jpeg?auto=compress&cs=tinysrgb&w=1600',
    contactShowcase: 'https://images.pexels.com/photos/17210041/pexels-photo-17210041/free-photo-of-bodybuilder-admiring-own-biceps.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },

  home: {
    hero: {
      eyebrow: 'Your City’s modern standard of fitness',
      titleLine1: 'Build your',
      titleEmphasis: 'strongest',
      titleLine2: 'routine.',
      copy: 'A focused, white-label fitness environment built for stronger bodies, clearer minds, and lasting consistency.',
      primaryCta: 'Claim your membership',
      secondaryCta: 'Explore the gym',
      footerStep: '01 / 06',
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
      cta: 'Explore facilities',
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
    gallerySection: {
      tag: '05 / Inside Your Gym',
      headingLine1: 'See it for',
      headingEmphasis: 'yourself.',
    },
    contactSection: {
      tag: '06 / Start here',
      headingLine1: 'Ready to',
      headingEmphasis: 'get stronger?',
      copy: 'Demo membership spots are open. Visit our facility in Your City, meet our coaching team, and book a trial workout.',
      cta: 'Talk to our team',
    },
  },

  programs: [
    {
      title: 'Strength training',
      text: 'Structured programming, free weights, and Olympic racks designed to build foundational power.',
    },
    {
      title: 'Personal training',
      text: 'One-to-one coaching tailored to your mobility, nutrition habits, and long-term milestones.',
    },
    {
      title: 'Group workouts',
      text: 'Coach-led conditioning sessions that bring energy, accountability, and measurable progress.',
    },
  ],

  memberships: [
    {
      tier: 'Basic',
      price: '₹X,XXX / mo',
      badge: 'Starter Plan (Sample)',
      description: 'Essential access to our open strength floor, free weights, and cardio studio.',
      features: [
        'Full gym floor & cardio access (Sample)',
        'Locker & shower amenities',
        '1 introductory fitness assessment',
      ],
    },
    {
      tier: 'Standard',
      price: '₹X,XXX / mo',
      badge: 'Most Popular (Sample)',
      highlighted: true,
      description: 'Complete facility access plus unlimited coach-led group conditioning sessions.',
      features: [
        'Everything in Basic plan (Sample)',
        'Unlimited group workout classes',
        'Monthly progress & body check-ins',
      ],
    },
    {
      tier: 'Premium',
      price: '₹X,XXX / mo',
      badge: 'All-Access (Sample)',
      description: 'Priority all-access membership paired with dedicated 1-on-1 personal training.',
      features: [
        'Everything in Standard plan (Sample)',
        'Weekly 1-on-1 personal training sessions',
        'Customized workout & recovery roadmap',
      ],
    },
  ],

  facilities: [
    {
      title: 'Strength floor',
      text: 'Free weights, power racks, competition benches, and plate-loaded machines for every training split.',
    },
    {
      title: 'Cardio studio',
      text: 'Treadmills, rowing ergometers, and indoor bikes arranged for uninterrupted endurance work.',
    },
    {
      title: 'Functional & recovery zone',
      text: 'Dedicated turf, mobility tools, and stretching areas to warm up, sprint, and recover effectively.',
    },
  ],

  trainers: [
    {
      name: 'Trainer Name',
      role: 'Head Strength Coach (Sample Profile)',
      specialty: 'Barbell mechanics, strength progression, and athletic conditioning.',
      image:
        'https://images.pexels.com/photos/13122470/pexels-photo-13122470.jpeg?auto=compress&cs=tinysrgb&w=1000',
      alt: 'Portrait of a strength coach inside a gym studio',
    },
    {
      name: 'Trainer Name',
      role: 'Personal Training Lead (Sample Profile)',
      specialty: '1-on-1 transformation programs, mobility work, and sustainable habits.',
      image:
        'https://images.pexels.com/photos/36519666/pexels-photo-36519666/free-photo-of-portrait-of-a-confident-woman-in-fitness-attire.jpeg?auto=compress&cs=tinysrgb&w=1000',
      alt: 'Portrait of a female fitness trainer in athletic wear',
    },
    {
      name: 'Trainer Name',
      role: 'Group & Cardio Coach (Sample Profile)',
      specialty: 'High-energy metabolic conditioning, endurance pacing, and core stability.',
      image:
        'https://images.pexels.com/photos/24244667/pexels-photo-24244667/free-photo-of-woman-exercising-with-dumbbells.jpeg?auto=compress&cs=tinysrgb&w=1000',
      alt: 'Fitness coach demonstrating dumbbell form during a training session',
    },
  ],

  stats: {
    notice: 'Demo Statistics — Sample figures for client presentation',
    items: [
      { value: '7', label: 'Days open weekly', caption: 'Sample operating schedule' },
      { value: '50+', label: 'Equipment stations', caption: 'Sample floor capacity' },
      { value: '12+', label: 'Weekly classes', caption: 'Sample group schedule' },
      { value: '500+', label: 'Active members', caption: 'Sample community milestone' },
    ],
  },

  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1775993719568-290840203239?auto=format&fit=crop&w=1200&q=80',
      label: 'Strength & machine floor',
      category: 'space',
    },
    {
      src: 'https://images.pexels.com/photos/5327456/pexels-photo-5327456.jpeg?auto=compress&cs=tinysrgb&w=1200',
      label: 'Barbell training session',
      category: 'strength',
    },
    {
      src: 'https://images.pexels.com/photos/40006615/pexels-photo-40006615.jpeg?auto=compress&cs=tinysrgb&w=1200',
      label: 'Cardio endurance zone',
      category: 'cardio',
    },
    {
      src: 'https://images.pexels.com/photos/19025674/pexels-photo-19025674/free-photo-of-a-row-of-dumbbells-in-a-gym.jpeg?auto=compress&cs=tinysrgb&w=1200',
      label: 'Free-weight dumbbell rack',
      category: 'strength',
    },
    {
      src: 'https://images.pexels.com/photos/8033046/pexels-photo-8033046.jpeg?auto=compress&cs=tinysrgb&w=1200',
      label: 'Focused hypertrophy work',
      category: 'training',
    },
    {
      src: 'https://images.pexels.com/photos/40371849/pexels-photo-40371849/free-photo-of-modern-gym-interior-with-exercise-machines.jpeg?auto=compress&cs=tinysrgb&w=1200',
      label: 'Open studio interior',
      category: 'space',
    },
  ],

  testimonials: [
    {
      quote:
        '“Sample review: Clean training spaces, reliable equipment, and an atmosphere that makes every workout consistent.”',
      author: 'Demo Customer Name',
      role: 'Basic Plan Member (Sample Testimonial)',
    },
    {
      quote:
        '“Sample review: Having structured coaching and flexible hours helped me stay on track week after week.”',
      author: 'Demo Customer Name',
      role: 'Standard Plan Member (Sample Testimonial)',
    },
    {
      quote:
        '“Sample review: Supportive trainers, great equipment variety, and clear progress from day one.”',
      author: 'Demo Customer Name',
      role: 'Premium Plan Member (Sample Testimonial)',
    },
  ],

  pageMeta: {
    home: {
      title: 'Your Gym | Demo Fitness Website Template',
      description:
        'Your Gym — A modern, white-label fitness and strength studio template designed for gyms, health clubs, and personal training centers.',
    },
    about: {
      title: 'About | Your Gym Demo Template',
      description:
        'Learn about the training philosophy, sample metrics, and coaching team template at Your Gym.',
    },
    facilities: {
      title: 'Facilities | Your Gym Demo Template',
      description:
        'Explore the strength floor, cardio studio, and functional recovery zones at Your Gym.',
    },
    programs: {
      title: 'Programs & Memberships | Your Gym Demo Template',
      description:
        'Browse strength training, personal coaching, group workouts, and Basic, Standard, and Premium membership plans.',
    },
    gallery: {
      title: 'Gallery | Your Gym Demo Template',
      description:
        'Preview gym interiors, free weights, cardio zones, and workout photography at Your Gym.',
    },
    contact: {
      title: 'Contact & Join | Your Gym Demo Template',
      description:
        'Contact Your Gym at Your Gym Address, Your City, call +91 XXXXX XXXXX, or email yourgym@gmail.com.',
    },
  },
} as const
