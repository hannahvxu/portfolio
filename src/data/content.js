// ─────────────────────────────────────────────────────────────
//  content.js: everything written ON the site lives here.
//  To change your bio, add a project or a job, edit this file only.
//  The components in src/components read from it, so you never
//  need to touch layout code just to update your info.
//
//  Anything in [square brackets] is a placeholder for you to replace.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Hannah [Last name]',
  // Short line under your name in the big header.
  tagline: 'Economics student turning data into stories.',
  intro:
    "I'm studying economics at [University], and I like questions you can answer with data: " +
    'what moves prices, who benefits from a policy, and why. This site collects what I build while I learn.',
  location: '[City, State]',
  email: '[you@example.com]',
  links: [
    { label: 'GitHub', href: 'https://github.com/hannahvxu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/[your-handle]' },
    { label: 'Résumé (PDF)', href: './resume.pdf' },
  ],
}

export const about = [
  'I came to economics through [what got you interested: a class, a job, a news story]. ' +
    "What keeps me here is that the questions are real: they're about rent, wages, and the price of groceries.",
  "Right now I'm building hard skills to match: Python for data analysis, Git for version control, " +
    'and the web basics that power this site. Every project below taught me something specific, and I say what.',
]

// Each project is one card. `status` can be 'done', 'in progress' or 'planned'.
// `learned` is the most important field: recruiters love seeing what you got out of it.
export const projects = [
  {
    title: 'This website',
    year: '2026',
    status: 'in progress',
    summary:
      'A personal portfolio built from scratch with React and Vite, deployed automatically with GitHub Actions.',
    learned: ['React components', 'CSS layout & animation', 'Git & GitHub', 'CI/CD'],
    links: [{ label: 'Code', href: 'https://github.com/hannahvxu/portfolio' }],
  },
  {
    title: 'Inflation, close to home',
    year: '2027',
    status: 'planned',
    summary:
      'Pulling CPI data from the FRED API with Python to compare how prices for rent, food and energy changed in my city versus the U.S.',
    learned: ['Python', 'pandas', 'APIs', 'Data visualization'],
    links: [],
  },
  {
    title: '[Your next project]',
    year: '2027',
    status: 'planned',
    summary: '[One or two sentences: the question, the data, and what you found.]',
    learned: ['[Skill]', '[Skill]'],
    links: [],
  },
]

export const experience = [
  {
    role: '[Role]',
    org: '[Organization]',
    when: '[Month Year] – Present',
    detail: '[One line on what you did and, ideally, a number that shows the result.]',
  },
  {
    role: '[Role]',
    org: '[Organization]',
    when: '[Month Year] – [Month Year]',
    detail: '[One line on what you did.]',
  },
]

// level: 'using' = comfortable, 'learning' = in progress.
export const skills = [
  { name: 'Excel', level: 'using' },
  { name: 'Python', level: 'learning' },
  { name: 'pandas', level: 'learning' },
  { name: 'Git & GitHub', level: 'learning' },
  { name: 'React', level: 'learning' },
  { name: 'HTML & CSS', level: 'learning' },
  { name: 'SQL', level: 'learning' },
  { name: 'Stata / R', level: 'learning' },
]
