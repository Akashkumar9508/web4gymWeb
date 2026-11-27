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
 * programs, membership plans, trainers, FAQs, legal copy, testimonials,
 * images, and active theme preset for a new client without touching UI files.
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
    whatsappNumber: '+910000000000',
    whatsappLabel: 'Chat on WhatsApp',
    address: 'Your Gym Address, Your City',
    addressLine1: 'Your Gym Address',
    addressLine2: 'Your City',
    landmarkNote: 'Sample landmark & parking details (Replace with client info)',
    mapsHref: 'https://maps.google.com/?q=Your+Gym+Address+Your+City',
    mapsLabel: 'Get Directions',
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

  images: {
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
      copy: 'Sample Basic, Standard, and Premium tiers. Compare inclusions or book a trial visit first.',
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
      quarterlyPrice: '₹X,XXX / qtr (Sample)',
      annualPrice: '₹XX,XXX / yr (Sample)',
      idealFor: 'Self-guided lifters & cardio training',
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
      quarterlyPrice: '₹X,XXX / qtr (Sample)',
      annualPrice: '₹XX,XXX / yr (Sample)',
      idealFor: 'Consistency + coach-led group workouts',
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
      quarterlyPrice: '₹X,XXX / qtr (Sample)',
      annualPrice: '₹XX,XXX / yr (Sample)',
      idealFor: 'Dedicated 1-on-1 personal coaching',
      badge: 'All-Access (Sample)',
      description: 'Priority all-access membership paired with dedicated 1-on-1 personal training.',
      features: [
        'Everything in Standard plan (Sample)',
        'Weekly 1-on-1 personal training sessions',
        'Customized workout & recovery roadmap',
      ],
    },
  ],

  planComparison: [
    { feature: 'Open Strength Floor & Free Weights (Sample)', basic: true, standard: true, premium: true },
    { feature: 'Cardio Studio & Functional Turf (Sample)', basic: true, standard: true, premium: true },
    { feature: 'Locker, Shower & Hydration Access (Sample)', basic: true, standard: true, premium: true },
    { feature: 'Introductory Floor Orientation (Sample)', basic: true, standard: true, premium: true },
    { feature: 'Unlimited Group Conditioning Workouts (Sample)', basic: false, standard: true, premium: true },
    { feature: 'Monthly Body & Progress Check-Ins (Sample)', basic: false, standard: true, premium: true },
    { feature: 'Weekly 1-on-1 Personal Training Sessions (Sample)', basic: false, standard: false, premium: true },
    { feature: 'Customized Training & Recovery Roadmap (Sample)', basic: false, standard: false, premium: true },
  ],

  planAddons: [
    {
      title: 'Day Pass & Trial Visit (Sample)',
      text: 'Single-day studio access to test equipment, layout, and atmosphere before committing.',
    },
    {
      title: 'Personal Training Pack (Sample)',
      text: 'Add structured 1-on-1 coaching sessions focused on strength technique, mobility, or conditioning.',
    },
    {
      title: 'Nutrition & Goal Check-In (Sample)',
      text: 'Optional habit and milestone review tailored to complement any active membership tier.',
    },
  ],

  equipmentCatalog: [
    {
      name: 'Olympic Power Racks & Half Racks',
      category: 'strength',
      zone: 'Strength Floor',
      count: '4 Stations (Sample)',
      specs: 'Heavy-gauge steel uprights, numbered laser-cut holes, safety spotter arms, and multi-grip chin-up bars.',
    },
    {
      name: 'Plate-Loaded Chest & Shoulder Presses',
      category: 'strength',
      zone: 'Strength Floor',
      count: '3 Machines (Sample)',
      specs: 'Independent converging arms with ergonomic back pads for balanced upper-body hypertrophy.',
    },
    {
      name: 'Dual-Pulley Functional Cable Towers',
      category: 'strength',
      zone: 'Strength Floor',
      count: '2 Towers (Sample)',
      specs: 'Smooth 2:1 ratio cable stacks with lat pulldown, seated row, triceps rope, and D-handle attachments.',
    },
    {
      name: 'Leg Press, Hack Squat & Hamstring Curl',
      category: 'strength',
      zone: 'Lower Body Zone',
      count: '4 Stations (Sample)',
      specs: 'Linear-bearing carriages and adjustable footplates built for controlled lower-body loading.',
    },
    {
      name: 'Calibrated & Bumper Olympic Plates',
      category: 'free-weights',
      zone: 'Free Weights',
      count: '1.25 kg – 25 kg (Sample)',
      specs: 'Color-coded shock-absorbing bumper plates and precision iron plates for compound lifts.',
    },
    {
      name: '20 kg Olympic Power & Training Barbells',
      category: 'free-weights',
      zone: 'Free Weights',
      count: '8 Bars (Sample)',
      specs: 'Medium volcanic knurling with dual bronze-bushing rotation sleeves and center-knurl squat bars.',
    },
    {
      name: 'Commercial Dumbbell Rack Run',
      category: 'free-weights',
      zone: 'Free Weights',
      count: '2.5 kg – 50 kg (Sample)',
      specs: 'Full dual-tier anti-roll urethane dumbbell lineup in 2.5 kg increments with knurled steel handles.',
    },
    {
      name: 'Adjustable & Competition Flat Benches',
      category: 'free-weights',
      zone: 'Free Weights',
      count: '6 Benches (Sample)',
      specs: 'Zero-gap ladder-locking incline/decline benches and wide-pad flat competition benches.',
    },
    {
      name: 'Commercial Cushion & Incline Treadmills',
      category: 'cardio',
      zone: 'Cardio Studio',
      count: '8 Units (Sample)',
      specs: 'Shock-absorbing running decks, quick-jump speed/incline keys, and heart-rate console tracking.',
    },
    {
      name: 'Indoor Spin & Air Resistance Bikes',
      category: 'cardio',
      zone: 'Cardio Studio',
      count: '6 Units (Sample)',
      specs: 'Magnetic belt-drive spin cycles alongside fan-resistance air bikes for high-output HIIT intervals.',
    },
    {
      name: 'Air-Resistance Rowing Ergometers',
      category: 'cardio',
      zone: 'Cardio Studio',
      count: '4 Units (Sample)',
      specs: 'Adjustable damper settings and performance monitors for low-impact full-body endurance work.',
    },
    {
      name: 'Functional Turf, Kettlebells & Mobility Gear',
      category: 'functional',
      zone: 'Functional & Recovery',
      count: '4 kg – 32 kg (Sample)',
      specs: 'Weighted sled lane, cast-iron kettlebells, soft plyo boxes, battle ropes, medicine balls, and mobility mats.',
    },
  ],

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

  faqs: [
    {
      category: 'Memberships & Trials',
      question: 'Can I visit the gym or book a trial workout before joining? (Sample)',
      answer:
        'Sample policy: Yes. You can book a guided tour or trial session through our Contact form or WhatsApp desk before selecting a Basic, Standard, or Premium plan.',
    },
    {
      category: 'Memberships & Trials',
      question: 'What is included across Basic, Standard, and Premium plans? (Sample)',
      answer:
        'Sample structure: Basic covers full open-gym and cardio floor access; Standard adds unlimited group conditioning workouts; Premium adds weekly 1-on-1 personal training and custom recovery programming.',
    },
    {
      category: 'Getting Started',
      question: 'Is this gym suitable for complete beginners? (Sample)',
      answer:
        'Sample policy: Every new membership begins with an introductory floor orientation covering machine setup, safe movement basics, and a starter routine tailored to your comfort level.',
    },
    {
      category: 'Memberships & Trials',
      question: 'Can I pause, freeze, or upgrade my membership later? (Sample)',
      answer:
        'Sample policy: Replace this text with your client’s actual freeze, upgrade, and cancellation terms so prospects know expectations upfront.',
    },
    {
      category: 'Facilities & Hours',
      question: 'What are your daily hours and peak times? (Sample)',
      answer:
        'Sample schedule: Open 7 days a week (Mon–Sun, 5:30 AM – 10:00 PM). Update with your client’s exact holiday hours and parking details.',
    },
    {
      category: 'Facilities & Hours',
      question: 'Are lockers, showers, and drinking water available? (Sample)',
      answer:
        'Sample amenity details: Clean changing areas, secure day lockers, shower facilities, and hydration stations are included for active members.',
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
      title: 'About & Coaches | Your Gym Demo Template',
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
        'Browse strength training, personal coaching, group workouts, FAQ, and Basic, Standard, and Premium membership plans.',
    },
    plans: {
      title: 'Membership Plans & Pricing | Your Gym Demo Template',
      description:
        'Compare all Basic, Standard, and Premium membership plans, billing options, add-ons, and trial passes at Your Gym.',
    },
    equipment: {
      title: 'Gym Equipment Inventory | Your Gym Demo Template',
      description:
        'Browse all strength machines, Olympic racks, free weights, cardio consoles, and functional gear at Your Gym.',
    },
    gallery: {
      title: 'Gallery | Your Gym Demo Template',
      description:
        'Preview gym interiors, free weights, cardio zones, and workout photography at Your Gym.',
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
  },
} as const

export function getWhatsAppHref(plan?: string) {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '')
  const text = plan
    ? `Hi ${siteConfig.brand.name}, I would like to book a trial visit and learn more about the ${plan} membership.`
    : `Hi ${siteConfig.brand.name}, I would like to book a trial visit or ask about memberships.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}
