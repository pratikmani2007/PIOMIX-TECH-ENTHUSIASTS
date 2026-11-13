export const WHATSAPP_GROUP_URL =
  'https://chat.whatsapp.com/BOiY3gRGJlg2FuULbJzDKI';

export const WHATSAPP_ADMIN_URL = 'https://wa.me/917044814059';

export const PIOMIX_LOGO_SRC =
  '/assets/aistudio/Futuristic_PIOMIX_Tech_Emblem_b9f3dc33.png';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Opportunities', href: '#opportunities', id: 'opportunities' },
  { label: 'Roadmap', href: '#roadmap', id: 'roadmap' },
  { label: 'Founder', href: '#founder', id: 'founder' },
];

export interface AboutValue {
  number: string;
  title: string;
  description: string;
  iconName: 'compass' | 'code' | 'trending';
}

export const ABOUT_VALUES: AboutValue[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Explore new platforms, resources and opportunities.',
    iconName: 'compass',
  },
  {
    number: '02',
    title: 'PARTICIPATE',
    description: 'Take part in competitions, challenges and events.',
    iconName: 'code',
  },
  {
    number: '03',
    title: 'GROW',
    description:
      'Build experience, explore new skills and connect with like-minded students.',
    iconName: 'trending',
  },
];

export interface OpportunityItem {
  number: string;
  title: string;
  description: string;
  focusDetail: string;
  iconName: 'trophy' | 'terminal' | 'cpu' | 'help' | 'calendar' | 'book';
  accent: 'cyan' | 'violet';
}

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    number: '01',
    title: 'HACKATHONS',
    description:
      'Discover online and offline hackathons, innovation challenges and team-based competitions.',
    focusDetail:
      'Product sprints, national student hackathons, and problem-solving tracks hosted across major portals.',
    iconName: 'trophy',
    accent: 'cyan',
  },
  {
    number: '02',
    title: 'CODING COMPETITIONS',
    description:
      'Explore programming contests, problem-solving challenges and technical competitions.',
    focusDetail:
      'Algorithmic rounds, rated contests, and timed coding challenges for sharpening core fundamentals.',
    iconName: 'terminal',
    accent: 'violet',
  },
  {
    number: '03',
    title: 'AI & TECHNOLOGY',
    description:
      'Discover AI challenges, emerging technologies and practical learning opportunities.',
    focusDetail:
      'Machine learning competitions, data science challenges, and emerging tech tracks.',
    iconName: 'cpu',
    accent: 'cyan',
  },
  {
    number: '04',
    title: 'TECHNICAL QUIZZES',
    description:
      'Participate in online quizzes, knowledge challenges and exciting competitions.',
    focusDetail:
      'Fast-paced CS fundamentals quizzes, tech trivia rounds, and inter-college knowledge events.',
    iconName: 'help',
    accent: 'violet',
  },
  {
    number: '05',
    title: 'WORKSHOPS & EVENTS',
    description:
      'Explore technical workshops, webinars, student programmes and technology events.',
    focusDetail:
      'Community sessions, developer webinars, and student-focused learning programmes.',
    iconName: 'calendar',
    accent: 'cyan',
  },
  {
    number: '06',
    title: 'LEARNING RESOURCES',
    description:
      'Discover useful platforms, educational resources and opportunities to develop new skills.',
    focusDetail:
      'Structured skill paths, cloud labs, and free technical learning portals worth bookmarking.',
    iconName: 'book',
    accent: 'violet',
  },
];

export type PlatformCategory =
  | 'All Platforms'
  | 'Coding & Contests'
  | 'Hackathons & AI'
  | 'Cloud & Learning';

export interface PlatformItem {
  name: string;
  category: Exclude<PlatformCategory, 'All Platforms'>;
  focus: string;
}

export const PLATFORM_CATEGORIES: PlatformCategory[] = [
  'All Platforms',
  'Coding & Contests',
  'Hackathons & AI',
  'Cloud & Learning',
];

export const PLATFORMS: PlatformItem[] = [
  { name: 'GeeksforGeeks', category: 'Coding & Contests', focus: 'DSA & CS Practice' },
  { name: 'Unstop', category: 'Hackathons & AI', focus: 'Competitions & Quizzes' },
  { name: 'HackerRank', category: 'Coding & Contests', focus: 'Skill Challenges' },
  { name: 'LeetCode', category: 'Coding & Contests', focus: 'Algorithm Contests' },
  { name: 'CodeChef', category: 'Coding & Contests', focus: 'Competitive Coding' },
  { name: 'HackerEarth', category: 'Coding & Contests', focus: 'Coding & Hackathons' },
  { name: 'Codeforces', category: 'Coding & Contests', focus: 'Rated Contests' },
  { name: 'Devfolio', category: 'Hackathons & AI', focus: 'Student Hackathons' },
  { name: 'Devpost', category: 'Hackathons & AI', focus: 'Global Hackathons' },
  { name: 'Major League Hacking', category: 'Hackathons & AI', focus: 'Hackathon Seasons' },
  { name: 'Kaggle', category: 'Hackathons & AI', focus: 'AI & Data Science' },
  { name: 'AWS Skill Builder', category: 'Cloud & Learning', focus: 'Cloud Foundations' },
  { name: 'Google Cloud Skills Boost', category: 'Cloud & Learning', focus: 'Cloud & AI Labs' },
  { name: 'Microsoft Learn', category: 'Cloud & Learning', focus: 'Guided Learning Paths' },
  { name: 'Cisco Networking Academy', category: 'Cloud & Learning', focus: 'Networking & Security' },
  { name: 'Devengers', category: 'Hackathons & AI', focus: 'Tech Events & Builds' },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeframe: string;
  tag: string;
  paragraphs: string[];
  accent: 'cyan' | 'violet';
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'PHASE 01',
    title: 'PLATFORM DISCOVERY',
    timeframe: '16 NOVEMBER – 30 NOVEMBER 2026',
    tag: '15 DAYS OF EXPLORATION',
    paragraphs: [
      "For the first 15 days, we'll introduce useful technology platforms, their features, registration resources and opportunities available to students.",
      'The objective is to help members discover these platforms and get familiar with the opportunities they offer.',
    ],
    accent: 'cyan',
  },
  {
    phase: 'PHASE 02',
    title: 'REGULAR OPPORTUNITY UPDATES',
    timeframe: 'STARTING 1 DECEMBER 2026',
    tag: 'YOUR REGULAR OPPORTUNITY RADAR',
    paragraphs: [
      'Once the platform discovery phase is complete, PIOMIX will begin sharing regular updates about hackathons, coding competitions, quizzes, AI challenges, workshops and other student opportunities.',
    ],
    accent: 'violet',
  },
];

export interface WhyPiomixItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_PIOMIX_ITEMS: WhyPiomixItem[] = [
  {
    number: '01',
    title: 'ONLINE-FIRST',
    description:
      'Prioritising opportunities that students can participate in remotely.',
  },
  {
    number: '02',
    title: 'FREE-FIRST',
    description:
      'Focusing on competitions and opportunities that do not require registration fees.',
  },
  {
    number: '03',
    title: 'OPEN TO ALL',
    description:
      'Students from different colleges, universities and departments are welcome.',
  },
  {
    number: '04',
    title: 'REGULAR UPDATES',
    description:
      'Relevant opportunities shared directly with the community.',
  },
];

export const FOUNDER_PARAGRAPHS = [
  "Hello, I'm Pratik Mani, a first-year B.Tech Computer Science and Engineering student.",
  'I started PIOMIX with a simple intention: to make useful technology-related opportunities easier to discover for students.',
  "While exploring different platforms and participating in online hackathons and competitions, I realised that many students miss valuable opportunities simply because they don't know where to look.",
  'PIOMIX is my attempt to change that by bringing students together and making opportunity discovery easier.',
  'This is an independently managed student initiative, and I hope to grow it into a community connecting technology enthusiasts from different colleges across India.',
];
