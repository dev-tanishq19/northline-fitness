// Centralised site content for Northline Fitness.
// All content is fictional demo material for a concept website.

export const NAV_LINKS = [
  { label: 'Programmes', href: '#programmes' },
  { label: 'Membership', href: '#membership' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const SITE = {
  name: 'Northline Fitness',
  tagline: 'Premium Strength & Conditioning Studio',
  email: 'hello@northline.fitness',
  phone: '+1 (212) 555-0142',
  address: '412 Greene Street, SoHo, New York, NY 10012',
  hours: [
    { day: 'Mon – Fri', time: '05:00 – 22:00' },
    { day: 'Saturday', time: '07:00 – 20:00' },
    { day: 'Sunday', time: '08:00 – 18:00' },
  ],
}

export const HERO = {
  eyebrow: 'Strength Training · Conditioning · Power',
  headlineTop: 'BUILT FOR',
  headlineBottom: 'MORE.',
  statement:
    'Northline Fitness is a premium gym and strength & conditioning studio. We offer strength training, personal coaching, functional fitness programmes, and elite conditioning sessions for serious athletes.',
  image:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  stats: [
    { value: '12K+', label: 'Sessions coached' },
    { value: '48', label: 'Weekly classes' },
    { value: '98%', label: 'Member retention' },
  ],
}

export const ABOUT = {
  eyebrow: 'The Studio',
  heading: 'Where discipline meets design.',
  paragraphs: [
    'Northline is not a gym — it is a training environment. Every rack, plate and platform was selected for one purpose: to help you become measurably, unmistakably stronger.',
    'Founded by strength coaches who got tired of average, Northline pairs world-class equipment with programming that adapts to you. No crowds. No chaos. Just focused, intelligent training.',
  ],
  stats: [
    { value: '4,200', label: 'Sq ft of training floor' },
    { value: '14', label: 'Dedicated lifting stations' },
    { value: '6', label: 'Expert coaches on floor' },
  ],
  image:
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop',
  imageSecondary:
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=900&auto=format&fit=crop',
}

export const PROGRAMMES = [
  {
    id: 'strength',
    index: '01',
    title: 'Strength Training',
    tagline: 'Build a foundation that lasts.',
    description:
      'Barbell-centric programming built around the squat, bench and deadlift. Progressive overload, precise technique coaching and measurable results week after week.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1600&auto=format&fit=crop',
    features: ['Barbell fundamentals', 'Progressive overload', 'Technique video review'],
    duration: '60 min',
    intensity: 'High',
    accent: 'lime',
  },
  {
    id: 'personal',
    index: '02',
    title: 'Personal Training',
    tagline: 'Coaching built around you.',
    description:
      'One-on-one sessions with a dedicated coach. Fully bespoke programming, nutrition guidance and accountability designed around your body, your goals and your schedule.',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop',
    features: ['Bespoke programming', 'Nutrition coaching', 'Monthly assessments'],
    duration: '60 min',
    intensity: 'Bespoke',
    accent: 'white',
  },
  {
    id: 'functional',
    index: '03',
    title: 'Functional Fitness',
    tagline: 'Move better. Live better.',
    description:
      'Unconventional training that builds real-world strength — sleds, carries, sled pushes, ropes and gymnastics. Engineered for mobility, resilience and athletic capacity.',
    image:
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1600&auto=format&fit=crop',
    features: ['Sled work & carries', 'Mobility & resilience', 'Conditioning circuits'],
    duration: '45 min',
    intensity: 'Moderate',
    accent: 'lime',
  },
  {
    id: 'conditioning',
    index: '04',
    title: 'Conditioning',
    tagline: 'Engineered engine capacity.',
    description:
      'High-intensity metabolic work that builds a bigger engine. Rowers, bikes, ski ergs and interval-based sessions designed to push your aerobic and anaerobic ceiling.',
    image:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1600&auto=format&fit=crop',
    features: ['Engine-building intervals', 'Row / bike / ski ergs', 'Heart-rate monitored'],
    duration: '45 min',
    intensity: 'High',
    accent: 'white',
  },
]

export const MEMBERSHIPS = [
  {
    id: 'essential',
    name: 'Essential',
    price: 89,
    period: '/month',
    blurb: 'Everything you need to train with intent.',
    features: [
      'Unlimited gym floor access',
      'Open strength & conditioning area',
      'Locker room & showers',
      'Member app access',
    ],
    highlighted: false,
  },
  {
    id: 'performance',
    name: 'Performance',
    price: 149,
    period: '/month',
    blurb: 'Our most popular tier. Train with structure.',
    features: [
      'Everything in Essential',
      'Unlimited group classes',
      'Quarterly movement assessment',
      'Personalised programming',
      'Guest passes (2 / month)',
    ],
    highlighted: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 249,
    period: '/month',
    blurb: 'Full coaching. Full attention. Full results.',
    features: [
      'Everything in Performance',
      '2 personal training sessions / month',
      'Monthly 1:1 coaching review',
      'Recovery & mobility suite',
      'Priority class booking',
    ],
    highlighted: false,
  },
]

export const TRAINERS = [
  {
    id: 'marcus',
    name: 'Marcus Reed',
    role: 'Head of Strength',
    specialty: 'Barbell · Powerlifting',
    bio: 'Former national-level powerlifter with 12 years of coaching. Marcus built Northline\'s strength system from the ground up.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'lena',
    name: 'Lena Okafor',
    role: 'Conditioning Lead',
    specialty: 'Engine · Conditioning',
    bio: 'Ex-competitive rower turned conditioning specialist. Lena designs the engine-building sessions that keep members coming back.',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'daniel',
    name: 'Daniel Soto',
    role: 'Functional Coach',
    specialty: 'Mobility · Athleticism',
    bio: 'A gymnast-turned-coach who believes strength means little without control. Daniel leads functional fitness and mobility work.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'amara',
    name: 'Amara Chen',
    role: 'Personal Training',
    specialty: 'Bespoke · Nutrition',
    bio: 'Precision coach for clients chasing specific goals. Amara pairs bespoke programming with practical nutrition guidance.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop',
  },
]

// Weekly class schedule — 7 days, realistic demo data.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const CLASS_TEMPLATE = {
  strength: { name: 'Strength Foundations', coach: 'Marcus Reed', category: 'Strength' },
  barbell: { name: 'Barbell Club', coach: 'Marcus Reed', category: 'Strength' },
  personal: { name: '1:1 Coaching', coach: 'Amara Chen', category: 'Personal' },
  functional: { name: 'Functional Circuit', coach: 'Daniel Soto', category: 'Functional' },
  engine: { name: 'Engine Builder', coach: 'Lena Okafor', category: 'Conditioning' },
  mobility: { name: 'Mobility & Recover', coach: 'Daniel Soto', category: 'Recovery' },
  power: { name: 'Power Hour', coach: 'Lena Okafor', category: 'Conditioning' },
  olympic: { name: 'Olympic Lifting', coach: 'Marcus Reed', category: 'Strength' },
  open: { name: 'Open Gym', coach: 'All Coaches', category: 'Open' },
  core: { name: 'Core & Stability', coach: 'Amara Chen', category: 'Recovery' },
}

const SCHEDULE_DATA = {
  Mon: [
    { time: '06:00', cls: CLASS_TEMPLATE.strength },
    { time: '07:00', cls: CLASS_TEMPLATE.barbell },
    { time: '12:00', cls: CLASS_TEMPLATE.engine },
    { time: '17:00', cls: CLASS_TEMPLATE.functional },
    { time: '18:30', cls: CLASS_TEMPLATE.olympic },
  ],
  Tue: [
    { time: '06:30', cls: CLASS_TEMPLATE.engine },
    { time: '09:00', cls: CLASS_TEMPLATE.mobility },
    { time: '12:30', cls: CLASS_TEMPLATE.personal },
    { time: '18:00', cls: CLASS_TEMPLATE.power },
  ],
  Wed: [
    { time: '06:00', cls: CLASS_TEMPLATE.strength },
    { time: '07:15', cls: CLASS_TEMPLATE.functional },
    { time: '12:00', cls: CLASS_TEMPLATE.engine },
    { time: '17:30', cls: CLASS_TEMPLATE.olympic },
    { time: '19:00', cls: CLASS_TEMPLATE.core },
  ],
  Thu: [
    { time: '06:30', cls: CLASS_TEMPLATE.barbell },
    { time: '10:00', cls: CLASS_TEMPLATE.personal },
    { time: '12:30', cls: CLASS_TEMPLATE.mobility },
    { time: '18:00', cls: CLASS_TEMPLATE.engine },
  ],
  Fri: [
    { time: '06:00', cls: CLASS_TEMPLATE.strength },
    { time: '07:00', cls: CLASS_TEMPLATE.power },
    { time: '12:00', cls: CLASS_TEMPLATE.functional },
    { time: '17:00', cls: CLASS_TEMPLATE.barbell },
    { time: '18:30', cls: CLASS_TEMPLATE.open },
  ],
  Sat: [
    { time: '08:00', cls: CLASS_TEMPLATE.engine },
    { time: '09:30', cls: CLASS_TEMPLATE.strength },
    { time: '11:00', cls: CLASS_TEMPLATE.olympic },
  ],
  Sun: [
    { time: '09:00', cls: CLASS_TEMPLATE.mobility },
    { time: '10:30', cls: CLASS_TEMPLATE.open },
    { time: '12:00', cls: CLASS_TEMPLATE.functional },
  ],
}

export const SCHEDULE = DAYS.map((day) => ({
  day,
  classes: SCHEDULE_DATA[day],
}))

export const TESTIMONIALS = [
  {
    quote:
      'Northline changed how I think about training. The programming is intentional, the coaches actually coach, and I\'ve added 60kg to my total in eight months.',
    name: 'Sarah Whitmore',
    role: 'Member since 2023',
    highlight: 'Demo testimonial',
  },
  {
    quote:
      'I\'ve trained in commercial gyms for a decade. Nothing compares to the focus here — every session has a purpose and every rep is on the programme.',
    name: 'James O\'Connell',
    role: 'Member since 2022',
    highlight: 'Demo testimonial',
  },
  {
    quote:
      'As a beginner I was intimidated. The coaches met me exactly where I was and built me up with patience. Now I deadlift double bodyweight.',
    name: 'Priya Nair',
    role: 'Member since 2024',
    highlight: 'Demo testimonial',
  },
]

export const FOOTER = {
  about:
    'A premium strength and conditioning studio built for people who want more. Concept website — all content is fictional demo material.',
}
