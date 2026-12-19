export type ProjectStatus = 'Live' | 'In Progress' | 'Coming Soon';
export type TagVariant = 'skill' | 'tool';

export interface ProjectTag {
  label: string;
  variant: TagVariant;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: ProjectTag[];
  status: ProjectStatus;
  featured: boolean;
  /** Optional long-form content. Projects with details get their own page at /portfolio/[id]. */
  details?: ProjectDetails;
}

export interface ProjectSection {
  heading: string;
  points: string[];
}

export interface ProjectDetails {
  tagline?: string;
  timeline?: string;
  role?: string;
  overview: string[];
  sections: ProjectSection[];
  tools: string[];
  skills: string[];
}

export const projects: Project[] = [
  {
    id: 'familieplanleggeren',
    title: 'Familieplanleggeren: a family planner app',
    description:
      'One shared app for the family\'s calendar, grocery list, to-dos and dinners, built to replace paid apps like Cozi. Used daily by my own family.',
    tags: [
      { label: 'Next.js', variant: 'tool' },
      { label: 'TypeScript', variant: 'tool' },
      { label: 'Full-stack Development', variant: 'skill' },
      { label: 'Product Thinking', variant: 'skill' },
    ],
    status: 'Live',
    featured: true,
    details: {
      tagline:
        'One shared app for the family\'s calendar, grocery list, to-dos and dinners, built to replace paid apps like Cozi.',
      timeline: 'May 2026 – present',
      role: 'Solo: design, build, deployment and user testing',
      overview: [
        'I built and run a family planner for my own household. It replaces paid apps like Cozi and OurHome, and brings a shared calendar, a grocery list, to-dos and a weekly dinner plan with recipes into one place.',
        'It is made for iPhone first. You install it on the home screen and it feels like a native app. The interface is in Norwegian and all times are in Oslo time.',
      ],
      sections: [
        {
          heading: 'Works offline, syncs in the background',
          points: [
            'Every change shows on the phone straight away, with or without a connection.',
            'Changes sync with the rest of the family in the background.',
            'Installs on the home screen as a progressive web app.',
          ],
        },
        {
          heading: 'Smart grocery and dinner planning',
          points: [
            'The ingredients from one dinner, or a whole week, go onto the grocery list in one tap, skipping basics you always have at home.',
            'The grocery list is sorted by section in the family\'s own store order, and learns as you use it.',
            'Dinners can be dragged between days.',
          ],
        },
        {
          heading: 'A calendar that handles real family life',
          points: [
            'Repeating events: every N days, weeks, months or years.',
            'Events that span several days.',
            'Editing a single occurrence of a repeating event.',
            'A list view and a filter by family member.',
          ],
        },
        {
          heading: 'Family access',
          points: [
            'Family members join through a share link and sign in with Google.',
          ],
        },
        {
          heading: 'How I worked',
          points: [
            'I ran it as a real product, with my family as the users, testing on their own phones.',
            'I built it in phases, then did a full review covering bugs, iPhone polish, speed, tests and new features.',
            'Still in active development.',
          ],
        },
      ],
      tools: [
        'Next.js 16 (App Router)',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'shadcn/ui (Base UI)',
        'Prisma 7',
        'PostgreSQL (Neon)',
        'Auth.js v5 (Google OAuth)',
        'Dexie / IndexedDB',
        'Service Worker / PWA',
        'dnd-kit',
        'Zod',
        'React Hook Form',
        'rrule',
        'date-fns-tz',
        'Vitest',
        'Vercel',
        'Claude Code',
      ],
      skills: [
        'Full-stack development',
        'Product thinking',
        'UX / mobile-first design',
        'Offline-first architecture',
        'Data modelling',
        'Authentication & privacy',
        'Testing & QA',
        'User feedback & iteration',
        'AI-assisted development',
      ],
    },
  },
  {
    id: 'matlogg',
    title: 'Matlogg: a food and weight tracker with AI photo estimates',
    description:
      'A private calorie and weight tracker for iPhone. Snap a photo of a meal and AI breaks it down into calories and macros. All data stays on the phone.',
    tags: [
      { label: 'React', variant: 'tool' },
      { label: 'Claude API', variant: 'tool' },
      { label: 'AI Integration', variant: 'skill' },
      { label: 'Privacy by Design', variant: 'skill' },
    ],
    status: 'Live',
    featured: true,
    details: {
      tagline:
        'A private calorie and weight tracker for iPhone. Snap a photo of your meal and AI breaks it down into calories and macros.',
      timeline: 'November 2026 – present',
      role: 'Solo: design, build, deployment and testing. I use it every day.',
      overview: [
        'I built a food and weight tracker for my own use, because I wanted something more customized for my needs. It tracks calories and macros (protein, carbs and fat) for each meal, plus body weight over time.',
        'It is made for iPhone first. You install it on the home screen and it feels like a native app. The interface is in Norwegian, and dark mode is supported. The first version was ready in about a week, and new features followed over the next weeks.',
      ],
      sections: [
        {
          heading: 'AI meal estimates',
          points: [
            'Take a photo, write a short description, or both. Claude splits the meal into parts, such as chicken, rice and sauce, and estimates grams, calories and macros for each, with a confidence level.',
            'It knows typical Norwegian foods and counts hidden calories like cooking fat.',
            'You review and adjust the estimate before saving.',
            'Structured output validated with Zod keeps the responses reliable, and the API key stays on the server behind a passcode.',
          ],
        },
        {
          heading: 'Private by design',
          points: [
            'All data stays on the phone: no account and no cloud database.',
            'Backup and restore go through a JSON file in iCloud Drive.',
            'The app reminds you when more than 7 days have passed since your last backup.',
          ],
        },
        {
          heading: 'Fast logging',
          points: [
            'A barcode scanner that uses the camera and looks products up in Open Food Facts.',
            'Saved foods, recipes and fixed meals: log a regular meal again in one tap, or copy a meal from yesterday.',
            'Any AI result can be saved as a recipe.',
          ],
        },
        {
          heading: 'Targets that adjust themselves',
          points: [
            'A TDEE calculator (Mifflin-St Jeor) sets calorie and macro targets from your profile, goal and pace.',
            'The targets follow your latest weight, and switch to maintenance once your trend reaches your goal weight.',
            'You can always override them by hand.',
          ],
        },
        {
          heading: 'Weight tracking',
          points: [
            'A chart with a 7-day trend line, a goal line and your current pace.',
            'An estimated date for reaching your goal.',
          ],
        },
        {
          heading: 'Built for reliability',
          points: [
            'After a code review I fixed iPhone-specific issues: input zoom, share-sheet retries and photo library access.',
            'I fixed a bug where the app went blank after new deploys. Updates now apply while the app is in the background, and screens reload safely if they fail to load.',
            'I tested performance with 6 months of data on a CPU slowed down 4×.',
            'Unit tests cover the nutrition math, the targets, the backups and the barcode lookups.',
          ],
        },
      ],
      tools: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Dexie / IndexedDB',
        'PWA / Service Worker',
        'vite-plugin-pwa',
        'Claude API',
        'Anthropic SDK',
        'Zod',
        'Vercel Functions',
        'ZXing (barcode scanning)',
        'Open Food Facts API',
        'Recharts',
        'date-fns',
        'Vitest',
        'Claude Code',
      ],
      skills: [
        'Front-end development',
        'AI integration',
        'LLM vision & structured output',
        'Product thinking',
        'UX / mobile-first design',
        'Offline-first / local-first architecture',
        'Privacy by design',
        'Data modelling',
        'Testing & QA',
        'Performance debugging',
        'AI-assisted development',
      ],
    },
  },
  {
    id: 'this-portfolio',
    title: 'This Portfolio',
    description:
      'My personal site, built from scratch with Next.js and TypeScript and a hand-made CSS system. Every project gets its own page, generated from one data file.',
    tags: [
      { label: 'Next.js', variant: 'tool' },
      { label: 'TypeScript', variant: 'tool' },
      { label: 'CSS Modules', variant: 'tool' },
      { label: 'Web Design', variant: 'skill' },
    ],
    status: 'Live',
    featured: true,
    details: {
      tagline:
        'My personal portfolio, built from scratch with Next.js and TypeScript and a CSS system I designed myself.',
      timeline: 'September 2024 – present',
      role: 'Solo: design, build and deployment',
      overview: [
        'This is the site you are on: where I present my CV, my projects and how to get in touch. I built it from scratch with Next.js and TypeScript, and designed every part of it myself.',
        'I started it in September 2024, gave it a full redesign in February 2026, and keep improving it as I add new projects.',
      ],
      sections: [
        {
          heading: 'A design system without frameworks',
          points: [
            'Colours, corner radii and transitions are defined once as CSS variables and reused everywhere.',
            'Each component has its own CSS Module: no UI library and no utility classes.',
            'Layouts adapt from wide screens down to phones.',
          ],
        },
        {
          heading: 'Content driven by data',
          points: [
            'Every project lives in one data file. The cards on the home and portfolio pages are generated from it.',
            'Projects with more to tell automatically get their own page, built as static HTML when the site is deployed.',
            'The CV is one component, shared by the home page and the CV page.',
          ],
        },
        {
          heading: 'Accessible and fast',
          points: [
            'Real alt text, navigation marked up for screen readers, and proper links instead of buttons inside links.',
            'Smooth scrolling that turns itself off for visitors who prefer reduced motion.',
            'The menu highlights the section you are reading as you scroll.',
            'Every page is pre-built, and the font is loaded through Next.js for fast first paint.',
          ],
        },
        {
          heading: 'Kept up to date',
          points: [
            'In December 2026 I upgraded from Next.js 14 to 16 and from React 18 to 19, bringing known security vulnerabilities down to zero.',
            'I moved the builds to Node.js 26 when Vercel stopped supporting Node.js 20.',
            'Every push to GitHub deploys automatically to Vercel, at silje.dev.',
          ],
        },
      ],
      tools: [
        'Next.js 16 (App Router)',
        'React 19',
        'TypeScript',
        'CSS Modules',
        'CSS custom properties',
        'next/font',
        'ESLint 9',
        'Vercel',
        'Git & GitHub',
        'Claude Code',
      ],
      skills: [
        'Front-end development',
        'Web design',
        'Responsive design',
        'Accessibility',
        'Content modelling',
        'Maintenance & upgrades',
        'AI-assisted development',
      ],
    },
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description:
      'A conversational AI assistant built for a hospital website, helping patients and visitors find information quickly. Built with Next.js and the Claude API.',
    tags: [
      { label: 'Next.js', variant: 'tool' },
      { label: 'Claude API', variant: 'tool' },
      { label: 'AI Strategy', variant: 'skill' },
      { label: 'Healthcare', variant: 'skill' },
    ],
    status: 'In Progress',
    featured: true,
  },
  {
    id: 'ai-hospital',
    title: 'Driving AI in Healthcare',
    description:
      'Coordinating AI adoption at a hospital across several areas. Coordinated the Microsoft Copilot pilot, arranged courses to build AI knowledge among staff, and am part of the hospital\'s AI council — where we prioritize projects and push initiatives forward. Developed a chatbot for the hospital\'s public-facing website to improve access to information for patients and visitors.',
    tags: [
      { label: 'AI Strategy', variant: 'skill' },
      { label: 'Healthcare', variant: 'skill' },
      { label: 'Microsoft Copilot', variant: 'tool' },
      { label: 'Leadership', variant: 'skill' },
    ],
    status: 'Live',
    featured: true,
  },
  {
    id: 'automation-tools',
    title: 'AI Automation Tools',
    description:
      'A suite of Python scripts and lightweight automation workflows built to reduce manual overhead in reporting, data handling, and internal communication processes.',
    tags: [
      { label: 'Python', variant: 'tool' },
      { label: 'Automation', variant: 'skill' },
      { label: 'AI Strategy', variant: 'skill' },
    ],
    status: 'Coming Soon',
    featured: false,
  },
];
