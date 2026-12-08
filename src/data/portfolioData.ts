import travelMountainsImg from '../assets/images/travel_mountains_1794301041081.jpg';
import travelCoastalImg from '../assets/images/travel_coastal_1794301041322.jpg';

export interface TeachingTrack {
  id: string;
  title: string;
  level: string;
  duration: string;
  cohortSize: string;
  summary: string;
  outcomes: string[];
  tools: string;
}

export interface OrganizationInitiative {
  index: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  milestone: string;
}

export interface AbrittiPiece {
  id: string;
  title: string;
  bengaliTitle: string;
  poet: string;
  venue: string;
  year: string;
  durationSeconds: number;
  durationLabel: string;
  baseFrequency: number;
  excerpt: string[];
  translationNote: string;
}

export type TravelCategory = 'all' | 'mountains' | 'coastal';

export interface TravelEntry {
  id: string;
  title: string;
  location: string;
  region: string;
  category: Exclude<TravelCategory, 'all'>;
  date: string;
  camera: string;
  image: string;
  featured?: boolean;
  story: string;
}

export const HERO_METRICS = [
  { value: '1,200+', label: 'Students Mentored', context: 'Across 28 cohorts since 2021' },
  { value: '45+', label: 'Coding Workshops', context: 'Web, Python & problem solving' },
  { value: '18', label: 'Stage Recitations', context: 'Cultural festivals & literary evenings' },
  { value: '24', label: 'Trails & Cities', context: 'Documented across hills & coasts' },
];

export const TEACHING_TRACKS: TeachingTrack[] = [
  {
    id: 'web-engineering',
    title: 'Modern Web Engineering',
    level: 'Beginner to Intermediate',
    duration: '12 Weeks',
    cohortSize: '25 Learners',
    summary:
      'Hands-on foundation in semantic HTML, responsive CSS architecture, TypeScript, and React. Learners build and deploy real-world applications from scratch.',
    outcomes: [
      'Component-driven UI architecture and state management',
      'Accessible, responsive layouts without framework bloat',
      'End-to-end deployment and code review habits',
    ],
    tools: 'TypeScript · React · Tailwind CSS · Git',
  },
  {
    id: 'python-logic',
    title: 'Python & Computational Thinking',
    level: 'Foundational',
    duration: '8 Weeks',
    cohortSize: '30 Learners',
    summary:
      'Designed for first-time programmers to master logic, data structures, and clean problem decomposition through practical scripting projects.',
    outcomes: [
      'Breaking complex problems into testable functions',
      'Working fluently with files, APIs, and structured data',
      'Debugging systematically with confidence',
    ],
    tools: 'Python 3 · CLI Tools · JSON · Automated Testing',
  },
  {
    id: 'algorithms',
    title: 'Data Structures & Algorithms',
    level: 'Intermediate',
    duration: '10 Weeks',
    cohortSize: '20 Learners',
    summary:
      'Visual, intuition-first exploration of trees, graphs, recursion, and dynamic programming—bridging textbook theory with interview and engineering reality.',
    outcomes: [
      'Time and space complexity analysis in practice',
      'Graph traversal, recursion trees, and state transitions',
      'Structured problem-solving under time constraints',
    ],
    tools: 'C++ · Python · Complexity Analysis · Whiteboard Drills',
  },
  {
    id: 'creative-coding',
    title: 'Creative Coding & Interactive Art',
    level: 'All Levels',
    duration: '6 Weeks',
    cohortSize: '18 Learners',
    summary:
      'Where programming meets rhythm and visual expression. Learners craft generative typography, audio-reactive canvases, and interactive storytelling pieces.',
    outcomes: [
      'Canvas geometry, motion curves, and frame loops',
      'Audio synthesis and visual rhythm mapping',
      'Publishing interactive web experiments',
    ],
    tools: 'HTML5 Canvas · Web Audio API · SVG · Motion',
  },
];

export const ORGANIZATION_INITIATIVES: OrganizationInitiative[] = [
  {
    index: '01',
    role: 'Lead Curriculum & Tech Coordinator',
    organization: 'Dreamers Tech & Youth Collective',
    period: '2022 — Present',
    description:
      'Designing open-access technical bootcamps, pairing industry mentors with university students, and organizing community build-days across campuses.',
    milestone: 'Scaled peer-mentorship circles to 14 active study groups',
  },
  {
    index: '02',
    role: 'Program Organizer',
    organization: 'OpenCode Community Chapters',
    period: '2021 — 2024',
    description:
      'Coordinated annual hackathons, documentation sprints, and beginner-friendly open-source onboarding workshops for underrepresented learners.',
    milestone: 'Guided 300+ first-time contributors to their initial pull requests',
  },
  {
    index: '03',
    role: 'Cultural Secretary & Stage Curator',
    organization: 'Katha o Sur Literary Forum',
    period: '2020 — Present',
    description:
      'Curating seasonal poetry evenings, intergenerational abritti workshops, and acoustic literary gatherings celebrating Bengali verse.',
    milestone: 'Produced 12 sold-out evening recitals and vocal workshops',
  },
];

export const ABRITTI_PIECES: AbrittiPiece[] = [
  {
    id: 'nirjhar',
    title: 'Nirjharer Swapnabhanga',
    bengaliTitle: 'নির্ঝরের স্বপ্নভঙ্গ',
    poet: 'Rabindranath Tagore',
    venue: 'Shilpakala Evening Recital',
    year: '2025',
    durationSeconds: 48,
    durationLabel: '0:48',
    baseFrequency: 196, // G3
    excerpt: [
      'আজি এ প্রভাতে রবির কর',
      'কেমনে পশিল প্রাণের পর,',
      'কেমনে পশিল গুহার আঁধারে প্রভাতপাখির গান!',
      'না জানি কেন রে এত দিন পরে জাগিয়া উঠিল প্রাণ।',
    ],
    translationNote:
      'An awakening of spirit—performed with measured crescendo from quiet stillness to resonant conviction.',
  },
  {
    id: 'banalata',
    title: 'Banalata Sen',
    bengaliTitle: 'বনলতা সেন',
    poet: 'Jibanananda Das',
    venue: 'Monsoon Literary Guild',
    year: '2024',
    durationSeconds: 56,
    durationLabel: '0:56',
    baseFrequency: 174.61, // F3
    excerpt: [
      'হাজার বছর ধরে আমি পথ হাঁটিতেছি পৃথিবীর পথে,',
      'সিংহল সমুদ্র থেকে নিশীথের অন্ধকারে মালয় সাগরে',
      'অনেক ঘুরেছি আমি; বিম্বিসার অশোকের ধূসর জগতে',
      'সেখানে ছিলাম আমি; আরও দূর অন্ধকারে বিদর্ভ নগরে।',
    ],
    translationNote:
      'A meditative journey through memory and dusk, voiced with unhurried cadence and soft pauses.',
  },
  {
    id: 'chharpatra',
    title: 'Chharpatra (The Passport)',
    bengaliTitle: 'ছাড়পত্র',
    poet: 'Sukanta Bhattacharya',
    venue: 'Youth Cultural Summit',
    year: '2024',
    durationSeconds: 42,
    durationLabel: '0:42',
    baseFrequency: 220, // A3
    excerpt: [
      'এসেছে নতুন শিশু, তাকে ছেড়ে দিতে হবে স্থান;',
      'জীর্ণ পৃথিবীতে ব্যর্থ, মৃত আর ধ্বংসস্তূপ-পিঠে',
      'চলে যেতে হবে আমাদের।',
      'তবু আজ যতক্ষণ দেহে আছে প্রাণ, প্রাণপণে পৃথিবীর সরাব জঞ্জাল।',
    ],
    translationNote:
      'A declaration of responsibility to the next generation—delivered with crisp articulation and resolve.',
  },
];

export const TRAVEL_ENTRIES: TravelEntry[] = [
  {
    id: 'sandakphu-ridge',
    title: 'Above the Cloud Line at Dawn',
    location: 'Sandakphu Ridge',
    region: 'Eastern Himalayas',
    category: 'mountains',
    date: 'November 2025',
    camera: '35mm · f/4 · ISO 200',
    image: travelMountainsImg,
    featured: true,
    story:
      'Four days of steady ascent through rhododendron forests led to this ridgeline above the morning mist. Watching first light touch the distant peaks reminded me why slow travel teaches patience.',
  },
  {
    id: 'kuakata-dusk',
    title: 'Quiet Tide at Kuakata',
    location: 'Kuakata Shoreline',
    region: 'Southern Coast',
    category: 'coastal',
    date: 'January 2025',
    camera: '50mm · f/2.8 · ISO 400',
    image: travelCoastalImg,
    featured: false,
    story:
      'When the fishing boats return before twilight, the entire coastline settles into a warm amber hush. I spent two evenings sketching and recording wave rhythms for a creative coding study.',
  },
  {
    id: 'sajek-mist',
    title: 'Valley of Shifting Clouds',
    location: 'Sajek & Bandarban Trails',
    region: 'Chittagong Hill Tracts',
    category: 'mountains',
    date: 'August 2024',
    camera: '35mm · f/5.6 · ISO 100',
    image: travelMountainsImg,
    featured: false,
    story:
      'Monsoon clouds roll across the bamboo ridges in minutes, turning a sunlit valley into a sea of white. Ideal weather for reading poetry on wooden verandas.',
  },
];
