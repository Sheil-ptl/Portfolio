// Experience entries for the Experience page ("mission log").
//
// To add a role, copy an entry below and fill it in:
//   start: 'YYYY-MM' | 'YYYY'     e.g. '2024-05' (year only hides the duration)
//   end:   'YYYY-MM' | 'current'  use 'current' if you still hold the role
//   category: 'cs'     → shows under the CS filter
//             'beyond' → non-CS roles (sport, retail, volunteering, ...)
// Order doesn't matter — the timeline sorts entries automatically
// (upcoming and current roles first, then most recent). Upcoming / Active /
// Complete is worked out from the dates, so future roles update themselves.

export type ExperienceCategory = 'cs' | 'beyond'

export const CURRENT = 'current'

// Terminal-style bar, e.g. [######----]. filled is out of PROGRESS_BAR_LENGTH
// and is just for looks, so no percentage is shown.
export const PROGRESS_BAR_LENGTH = 20

export interface ExperienceProgress {
  label: string
  status: string
  filled: number
}

export interface Experience {
  id: string
  role: string
  org: string
  // short name for tight spaces like the Home page, e.g. 'SOCIS'
  orgShort?: string
  orgUrl?: string
  location?: string
  start: string
  end: string
  category: ExperienceCategory
  summary: string
  highlights?: string[]
  tags?: string[]
  progress?: ExperienceProgress
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'socis-vp-internal',
    role: 'VP of Internal Affairs',
    org: 'Society of Computing and Information Science (SOCIS)',
    orgShort: 'SOCIS',
    orgUrl: 'https://socis.ca',
    location: 'Guelph, ON',
    start: '2026-05',
    end: CURRENT,
    category: 'cs',
    summary:
      'I keep the society running behind the scenes: overseeing 5 computing subclubs and helping put on events for students and faculty.',
    highlights: [
      'Oversee administrative operations for 5 computing subclubs, co-organizing machine learning workshops and coding competitions',
      'Helped run university-wide gaming tournaments (one drew ~85 players), hackathons, and research mixers with faculty',
      "Helped build the frontend and CI/CD for the society's upcoming Incubator Program platform (Next.js, TypeScript, Supabase), an initiative that brings recruiters, researchers, and faculty together with students",
      'Partnered with Guelph Rocketry, the Canadian Space Agency (CSA), and NASA to host an in-person NASA Space Apps Challenge 2026 event at the University of Guelph',
    ],
    tags: ['Leadership', 'Event Planning', 'Next.js', 'TypeScript', 'CI/CD'],
  },
  {
    id: 'rocketry-cubesat',
    role: 'Payload Operator & Software Developer',
    org: 'University of Guelph Rocketry — CubeSat Team',
    orgShort: 'Guelph Rocketry',
    location: 'Guelph, ON',
    start: '2026-01',
    end: CURRENT,
    category: 'cs',
    summary:
      "I write firmware that helps a payload talk to the ground. We're developing a CubeSat, and building high-altitude balloon missions while we wait to hear back from the Canadian Space Agency's CUBICS program.",
    highlights: [
      "Writing payload communications firmware in bare-metal C and STM32 HAL, so the payload can send data back to the university's ground station",
      "Developing firmware for the balloon's LoRa coprocessor: an STM32F411 driving an SX1276 radio over SPI, with sleep/wake signalling and a command interface to the on-board computer",
      'Writing staging code for the hydrogen balloon and its onboard systems',
      'One of 3 payload operators on the team',
    ],
    tags: ['C', 'STM32', 'Embedded', 'LoRa', 'SPI', 'Telemetry'],
    progress: {
      label: 'CUBICS application',
      status: 'Awaiting results',
      filled: 14,
    },
  },
  {
    id: 'uog-research-assistant',
    role: 'Undergraduate Research Assistant',
    org: 'University of Guelph — Biomimetic Research Project',
    location: 'Guelph, ON',
    start: '2026-05',
    end: '2026-08',
    category: 'cs',
    summary:
      'I helped replace a lab’s manual Excel workflows with a proper database-backed research platform.',
    highlights: [
      'Collaborated on a PostgreSQL-backed research platform with automated ingestion, classification, and versioned storage of biomimetic research literature',
      'Evaluated PostgreSQL, MySQL, and MongoDB on query speed, efficiency, and storage, selecting PostgreSQL and designing the relational schemas',
      'Met with researchers to learn what they needed, then turned that into platform features',
      'Developed a generalizable data storage framework for other research labs, presented at the University of Guelph Undergraduate Research Poster Session',
    ],
    tags: ['Research', 'PostgreSQL', 'MySQL', 'MongoDB', 'Database Design'],
  },
  {
    id: 'igem-web-team',
    role: 'Web Design Team',
    org: 'University of Guelph iGEM',
    location: 'Guelph, ON',
    start: '2025-08',
    end: '2025-10',
    category: 'cs',
    summary:
      'Our team engineered a living microbial system to detect and trap lead contamination. I helped build the wiki that explains it, and the team won gold.',
    highlights: [
      'Built 4 wiki pages with HTML, CSS, JavaScript, and Flask, and helped write and review several others',
      'Worked with the wet lab and dry lab sub-teams to gather and integrate their technical documentation under tight competition deadlines',
      'Contributed web documentation to a project that earned a Gold Medal at iGEM 2025',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Technical Writing'],
  },
  {
    id: 'uog-teaching-assistant-2027',
    role: 'Teaching Assistant — Intro to Programming',
    org: 'University of Guelph',
    location: 'Guelph, ON',
    start: '2027-01',
    end: '2027-04',
    category: 'cs',
    summary: 'Back for round two with the same intro Python course.',
    tags: ['Python', 'Teaching'],
  },
  {
    id: 'uog-teaching-assistant',
    role: 'Teaching Assistant — Intro to Programming',
    org: 'University of Guelph',
    location: 'Guelph, ON',
    start: '2025-09',
    end: '2025-12',
    category: 'cs',
    summary: 'I helped 350+ students write their first lines of Python.',
    highlights: [
      'Supported a 350+ student introductory Python course as part of the teaching team',
      'Led two 40-student lab sections and held office hours, guiding students through algorithm design, problem-solving, and optimization fundamentals',
      'Refined exam content with the teaching team and resolved student concerns through a Redmine ticketing system',
    ],
    tags: ['Python', 'Teaching', 'Redmine'],
  },
  {
    id: 'outline-program-facilitator',
    role: 'Program Facilitator',
    org: 'OUTline, University of Guelph',
    orgShort: 'OUTline',
    location: 'Guelph, ON',
    start: '2025-08',
    end: CURRENT,
    category: 'beyond',
    summary:
      'I run events that help students connect with their community and find out what support is out there for them.',
    highlights: [
      'Run events for 10–30 people each, together with support systems at the university and around Guelph',
      'Help students learn about the options and resources available to them',
    ],
    tags: ['Event Planning', 'Facilitation', 'Community'],
  },
  {
    id: 'return-of-the-dragon',
    role: 'Coaching Staff',
    org: 'Return of the Dragon Martial Arts',
    orgShort: 'Return of the Dragon',
    location: 'Kitchener, ON',
    start: '2018-08',
    end: CURRENT,
    category: 'beyond',
    summary:
      "I teach martial arts to anyone from 5 to 50, and coach the school's demonstration and competition teams.",
    highlights: [
      'Developed and taught the martial arts curriculum for 200+ students at all skill levels',
      'Led initiatives to build demonstration and competition teams',
      'Coached teams to 1 gold, 1 silver, and 1 bronze at the WKC World Championships (Ireland, 2022)',
      'Coached teams to 2 gold, 6 silver, and 5 bronze at the 4th Kung Fu Pan-American Championships (Canada, 2023)',
      'Coached teams to 3 gold, 4 silver, and 8 bronze at the National Team Selection / Nationals (Canada, 2025)',
      'Coached teams to 4 gold and 1 silver at the US Wushu Presidential Cup (USA, 2025)',
    ],
    tags: ['Coaching', 'Curriculum Design', 'Leadership'],
  },
  {
    id: 'wushu-canada-coach-official',
    role: 'Coach & Sanda Official',
    org: 'WushuCanada',
    orgUrl: 'https://fitofan.com/u911056872',
    start: '2026-04',
    end: CURRENT,
    category: 'beyond',
    summary:
      "Sanda is wushu's full-contact combat discipline. I coach at events, and I'm certified to judge matches up to the national level.",
    highlights: [
      'Coached at the 2026 Provincials and the 2026 Ontario Summer Games / Nationals',
      'Coached, officiated, and competed at the same Nationals',
    ],
    tags: ['Coaching', 'Officiating', 'Sanda'],
  },
  {
    id: 'wushu-canada',
    role: 'National Team Athlete',
    org: 'WushuCanada',
    orgUrl: 'https://fitofan.com/u911056872',
    start: '2015-02',
    end: CURRENT,
    category: 'beyond',
    summary: "I've been a national team athlete since 2015, competing at home and abroad.",
    highlights: [
      'Won 2 gold and 1 silver at the 2026 Provincials, then did it again at the 2026 Nationals',
      'Competed at the WKC World Championships (Ireland, 2022), the Pan-American Championships (Canada, 2023), the 2025 Nationals, and the US Wushu Presidential Cup (USA, 2025)',
    ],
    tags: ['Wushu', 'Competition'],
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// This month as 'YYYY-MM', which compares correctly as a plain string
function thisMonth(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function isUpcoming(exp: Experience): boolean {
  return exp.start > thisMonth()
}

export function isCurrent(exp: Experience): boolean {
  return !isUpcoming(exp) && (exp.end === CURRENT || exp.end >= thisMonth())
}

function parseYearMonth(value: string): { year: number; month: number } {
  if (value === CURRENT) {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() + 1 }
  }
  const [year = 0, month = 1] = value.split('-').map(Number)
  return { year, month }
}

export function formatYearMonth(value: string): string {
  if (value === CURRENT) return 'Present'
  if (!value.includes('-')) return value
  const { year, month } = parseYearMonth(value)
  return `${MONTHS[month - 1] ?? ''} ${year}`
}

// Inclusive month count, e.g. May–Aug 2024 = 4 mo. Empty if the start month is unknown.
export function formatDuration(exp: Experience): string {
  if (!exp.start.includes('-')) return ''
  const start = parseYearMonth(exp.start)
  const end = parseYearMonth(exp.end)
  const months = Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1)
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years && `${years} yr`, rest && `${rest} mo`].filter(Boolean).join(' ')
}

// Upcoming and current roles first, then by end date, then by start date (newest first).
// 'YYYY-MM' strings sort correctly as plain strings.
export function sortByRecent(list: Experience[]): Experience[] {
  const endKey = (e: Experience) => (isUpcoming(e) || isCurrent(e) ? '9999-99' : e.end)
  return [...list].sort(
    (a, b) => endKey(b).localeCompare(endKey(a)) || b.start.localeCompare(a.start)
  )
}
