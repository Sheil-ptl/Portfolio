// Projects for the Projects page ("launch manifest").
//
// - rank decides order and flagship status. 1 = most important.
//     rank.all      → position in the 'All' view (and Home "Recent launches")
//     rank.<filter> → position when that filter is active; give one for every
//                     category the project is in
//   The top ALL_FLAGSHIP_COUNT / FILTERED_FLAGSHIP_COUNT in a view get the big
//   case-study panel; the rest become small cards. File order doesn't matter.
// - categories drive the filter buttons; a project can be in several.
// - highlights follow the XYZ formula:
//     "Accomplished [X], as measured by [Y], by doing [Z]"
// - image is optional; flagship projects without one show a placeholder.
//   Put images in src/assets/ and import them at the top of this file.

export type ProjectCategory = 'ml' | 'backend' | 'frontend' | 'space'
export type ProjectView = 'all' | ProjectCategory

// How many top-ranked projects get the big panel in each view
export const ALL_FLAGSHIP_COUNT = 3
export const FILTERED_FLAGSHIP_COUNT = 2

export interface Project {
  id: string
  title: string
  tagline: string
  // short result shown on the Home page, e.g. '90% accuracy' (falls back to tags)
  headline?: string
  period: string
  rank: { all: number } & Partial<Record<ProjectCategory, number>>
  categories: ProjectCategory[]
  highlights: string[]
  learned?: string
  tags: string[]
  links?: {
    github?: string
    demo?: string
    paper?: string
  }
  image?: {
    src: string
    alt: string
  }
}

export const PROJECTS: Project[] = [
  {
    id: 'ham10000',
    title: 'Deep Learning Analysis of HAM10000',
    tagline: 'Teaching neural networks to spot skin cancer in dermatology images.',
    headline: '90% accuracy · 0.83 macro F1',
    period: 'Jan – Apr 2026',
    rank: { all: 1, ml: 1 },
    categories: ['ml'],
    highlights: [
      'Achieved 90% accuracy and 0.83 macro F1 classifying skin lesions from class-imbalanced data by fine-tuning ImageNet-pretrained transfer learning models in PyTorch',
      'Established a benchmark for the pretrained models by adapting a custom CNN baseline and tuning it with a two-stage grid search over hidden-layer size and learning rate',
      'Traced weak melanoma recall to class imbalance rather than model capacity by diagnosing overfitting through learning curves and confusion matrices, presented in a co-authored research paper',
    ],
    tags: ['PyTorch', 'TorchVision', 'Scikit-learn', 'Transfer Learning', 'CNNs'],
  },
  {
    id: 'pyxis',
    title: 'Pyxis',
    tagline: "A stargazing companion app that tells you when it's worth looking up.",
    period: 'Sep 2026 – Present',
    rank: { all: 4, frontend: 1, backend: 2, space: 2 },
    categories: ['frontend', 'backend', 'space'],
    highlights: [
      'Led a 5-person team from concept to a working MVP demo by planning the project, splitting work into GitLab feature branches, and integrating auth, location, calendar, and navigation into main through merge requests',
      "Told users when it's worth looking up with a 0–100 visibility score by designing a model that combines cloud cover, precipitation chance, light pollution (Bortle scale), and time of day",
      'Helped users plan around upcoming sightings by using Julian dates and astronomical calculations to work out which events are visible each night, surfaced on an in-app calendar',
      'Laid the authentication foundation by configuring Firebase for the Flutter app and writing the core Firebase Auth service',
    ],
    tags: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Open-Meteo', 'GitLab CI/CD'],
  },
  {
    id: 'nyc-opendata-heatmap',
    title: 'NYC OpenData Heatmap',
    tagline: 'A geospatial heatmap of New York City 311 requests, built for civic analysts.',
    period: 'Jan – Apr 2026',
    rank: { all: 3, backend: 1, frontend: 3, space: 3 },
    categories: ['backend', 'frontend', 'space'],
    highlights: [
      'Kept heatmap data no more than 3 hours stale by building a scheduled job that fetches NYC OpenData records and stores them with Spring Data JPA',
      'Gave civic analysts a geospatial heatmap of New York City data by developing RESTful API endpoints in Java and Spring Boot',
      'Replaced a manual QA process with automated testing and Docker deployment on every change by setting up a GitLab CI/CD pipeline',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'React', 'Docker', 'GitLab CI/CD'],
  },
  {
    id: 'socis-incubator',
    title: 'SOCIS Incubator Platform',
    tagline: 'The home base for a program connecting students with recruiters, researchers, and faculty.',
    period: '2026 – Present',
    rank: { all: 5, frontend: 2 },
    categories: ['frontend'],
    highlights: [
      "Helped lay the groundwork for SOCIS's upcoming Incubator Program, bringing recruiters, researchers, and faculty together with students, by working on the frontend and CI/CD of a Next.js, TypeScript, and Supabase platform",
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'CI/CD'],
  },
  {
    id: 'aurora-tracker',
    title: 'Aurora Tracker',
    tagline: 'Ranks 20 dark-sky sites around Guelph for aurora viewing tonight.',
    headline: '20 sites · live space-weather data',
    period: 'Oct 2026 – Present',
    rank: { all: 2, space: 1, backend: 4 },
    categories: ['space', 'backend'],
    highlights: [
      'Ranked 20 dark-sky sites by darkness and road access by combining VIIRS satellite nighttime-light data with 10,352 OpenStreetMap road segments in ArcGIS Pro',
      'Scored each site for the night ahead by pulling the NOAA Kp index, the Ovation aurora forecast, and hourly cloud cover in Python, with cached fallbacks for when an API is down',
      'Put the rankings on a map by publishing an ArcGIS Online layer and dashboard, refreshed with a single command',
    ],
    learned:
      'ArcGIS, which is why I started it. Also, satellites looking down miss the skyglow from nearby towns, so darkness data has blind spots.',
    tags: ['Python', 'ArcGIS Pro', 'ArcGIS Online', 'VIIRS', 'NOAA SWPC', 'OpenStreetMap'],
    links: {
      github: 'https://github.com/Sheil-ptl/aurora-tracker',
    },
  },
  {
    id: 'algebro',
    title: 'Algebro',
    tagline: 'An algebra tutor for high-school classes, with one side for teachers and one for students.',
    period: 'Sep – Dec 2025',
    rank: { all: 6, backend: 3, frontend: 4 },
    categories: ['backend', 'frontend'],
    highlights: [
      'Let teachers manage classes and problem sets while students work through them by writing most of the backend and a dual Tkinter interface, then integrating the two',
      'Cut down grading work and gave teachers real-time statistics on student mastery and class improvement inside the tool',
      'Acted as technical lead on a 7-person team by delegating tasks and setting up the Git workflow, CI, and deployment',
    ],
    tags: ['Python', 'Tkinter', 'CI', 'Git'],
    links: {
      github: 'https://github.com/Sheil-ptl/Algebro',
    },
  },
  {
    id: 'job-search-pipeline',
    title: 'Job-Search Pipeline',
    tagline: 'Finds job postings, grades them against my profile, and drafts tailored applications.',
    period: 'Dec 2026 – Present',
    rank: { all: 7, backend: 5 },
    categories: ['backend'],
    highlights: [
      'Pulled postings from Greenhouse, Lever, Ashby, and Workday into one deduplicated tracker with a scheduled daily scan by directing Claude Code, an AI coding agent, to build it in Python',
      'Kept the output honest by writing the specs and rules the agent works under: never state anything missing from my profile, never submit an application, and respect site terms',
      'Caught missing Mastercard, Intel, and Cisco postings by reviewing the output, which led to a fix in the Workday location filter',
    ],
    tags: ['Python', 'Claude Code', 'REST APIs', 'Specification Writing'],
  },
  {
    id: 'breast-cancer-wdbc',
    title: 'Breast Cancer Tumour Classification',
    tagline: 'Can the shape of a cell nucleus tell you if a tumour is malignant? Mostly, yes.',
    headline: 'Up to 96.5% accuracy',
    period: 'Fall 2025',
    rank: { all: 8, ml: 2 },
    categories: ['ml'],
    highlights: [
      'Reached up to 96.5% accuracy classifying tumours as benign or malignant by building and comparing 8 supervised classifiers in scikit-learn on the 569-sample WDBC dataset',
      'Compared LDA, SVM, decision tree, random forest, KNN, and logistic regression using 5-fold cross-validation, confusion matrices, and AIC/BIC model selection',
      "Checked that the random forest's feature importance agreed with the team's mutual-information and SHAP rankings",
    ],
    tags: ['Python', 'Scikit-learn', 'pandas', 'NumPy'],
  },
  /*
  {
    id: 'portfolio',
    title: 'This Portfolio',
    tagline: "The site you're on right now — space-themed, hand-built, and still growing.",
    period: '2026 – Present',
    rank: { all: 5, frontend: 4 },
    categories: ['frontend'],
    highlights: [
      'Built a recruiter-friendly personal site with a filterable experience timeline and an interactive canvas starfield using React, TypeScript, Tailwind CSS, and Framer Motion, with lint and build checks on every push via GitHub Actions',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GitHub Actions'],
    links: {
      github: 'https://github.com/Sheil-ptl/Portfolio',
    },
  },
  */
]

function matches(project: Project, view: ProjectView): boolean {
  return view === 'all' || project.categories.includes(view)
}

// A project missing a rank for this filter falls back to its overall rank,
// sorted after the explicitly ranked ones.
function rankIn(project: Project, view: ProjectView): number {
  if (view === 'all') return project.rank.all
  return project.rank[view] ?? 1000 + project.rank.all
}

// Projects in a view, most important first, split into flagship panels and cards
export function projectsFor(view: ProjectView): { flagship: Project[]; others: Project[] } {
  const ranked = PROJECTS.filter((p) => matches(p, view)).sort(
    (a, b) => rankIn(a, view) - rankIn(b, view),
  )
  const count = view === 'all' ? ALL_FLAGSHIP_COUNT : FILTERED_FLAGSHIP_COUNT
  return { flagship: ranked.slice(0, count), others: ranked.slice(count) }
}

export function countFor(view: ProjectView): number {
  return PROJECTS.filter((p) => matches(p, view)).length
}
