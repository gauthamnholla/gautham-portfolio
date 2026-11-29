/**
 * All portfolio copy lives here so it can be edited without touching components.
 *
 * Sources:
 *  - Profile, experience, education, certifications: Gautham_Regional_IT_Support_Specialist.pdf (CV, Nov 2026)
 *  - Projects: each project's README / DEPLOYMENT docs and package.json, plus the live sites.
 *
 * Anything marked `placeholder: true` (or a `null` link) is NOT verified yet and is
 * rendered with a dashed "to add" style. Replace it before publishing.
 */

export const site = {
  name: 'Gautham N Holla',
  shortName: 'Gautham',
  title: 'Regional IT Support Specialist',
  roles: ['Vibe Coder', 'IT Specialist', 'AI-Powered Builder', 'Web Developer'],
  location: 'Riyadh, Saudi Arabia',
  timezone: 'Asia/Riyadh',
  email: 'gauthamnholla@gmail.com',
  phone: '+966 565 875 631',
  phoneHref: 'tel:+966565875631',
  linkedin: 'https://linkedin.com/in/gauthamnholla',
  github: 'https://github.com/gauthamnholla',
  portfolio: 'https://gauthamnholla-portfolio.vercel.app',
  resume: '/Gautham_N_Holla_CV.pdf',
  availability: 'Available for opportunities',
  headline: ['Building ideas', 'into digital reality.'],
  rotating: [
    'I build digital products.',
    'I automate everyday work.',
    'I experiment with AI.',
    'I turn ideas into applications.',
  ],
  subtitle:
    'IT Specialist, Vibe Coder and Digital Problem Solver based in Riyadh, Saudi Arabia.',
  philosophy:
    'I turn ideas into working digital products. From IT infrastructure and automation to web applications and AI-assisted development, I enjoy building practical solutions that solve real-world problems.',
}

export const about = {
  profile:
    'Computer Science graduate with hands-on IT support experience across office environments, project sites and 25+ client locations. Today I keep users and sites running for a Riyadh-based contracting company — and in between, I build the software the business actually needs.',
  interest:
    'I am most interested in the space where infrastructure meets product: taking a real operational problem, prototyping it fast with AI-assisted development, and shipping something people use every day.',
  facts: [
    { value: '25+', label: 'client locations supported' },
    { value: '2 yrs', label: 'hands-on IT support' },
    { value: '04', label: 'products built & shipped' },
  ],
  focus: [
    'IT support & troubleshooting',
    'Hardware & software configuration',
    'Networking & infrastructure',
    'Active Directory',
    'Windows installation',
    'IT documentation',
    'Web development',
    'WordPress & Shopify',
    'Python & SQL',
    'AI-assisted development',
    'Automation & reporting',
  ],
  education: [
    { degree: 'B.E., Computer Science', school: 'NMAM Institute of Technology, Nitte', years: '2021 – 2024' },
    { degree: 'Diploma, Computer Science Engineering', school: 'P A College of Engineering, Mangalore', years: '2018 – 2021' },
  ],
  certifications: [
    'Google Cybersecurity Professional Certificate (2025)',
    'Learning ITIL Foundations',
    'Tata Group — Cybersecurity Analyst Job Simulation',
    'NextLeap Product Management Fellowship — Top Fellow (2024)',
  ],
  languages: 'English (fluent) · Arabic (basic) · Hindi · Malayalam · Kannada',
}

export type Link = { href: string | null; note?: string }

export type Project = {
  id: string
  index: string
  title: string
  client: string
  category: 'Business app' | 'Website' | 'Data platform'
  status: { label: string; tone: 'live' | 'ongoing' | 'pending' }
  summary: string
  problem: string
  features: string[]
  stack: string[]
  highlight?: { value: string; label: string; source: string }
  visual:
    | { kind: 'screens'; desktop: string; desktopAlt: string; secondary?: string; secondaryAlt?: string; phone?: boolean }
  /** live = public demo, manual = user-manual PDF served from /public/manuals. Omit to hide the button. */
  links: { live?: Link; manual?: Link; github: Link }
  accent: string
}

export const projects: Project[] = [
  {
    id: 'expense',
    index: '01',
    title: 'Speed Falcon Expense Management System',
    client: 'Speed Falcon Company',
    category: 'Business app',
    status: { label: 'Live · deployed', tone: 'live' },
    summary:
      'A custom expense, fund and project-budget application for a contracting company operating from Riyadh and Al-Jubail.',
    problem:
      'Expenses lived in spreadsheets and chat threads. There was no single place to submit, approve, fund and report on spend across two branches.',
    features: [
      'Expense tracking with VAT and invoice attachments',
      'Expense categorisation by department and category',
      'Financial dashboards per branch, month and project',
      'Monthly Excel and PDF reporting',
      'User management with roles and permissions',
      'Firebase integration with tested security rules',
      'Fund, petty-cash and project-wallet data management',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase', 'ExcelJS', 'jsPDF', 'Vitest'],
    visual: {
      kind: 'screens',
      desktop: '/work/expense-form.webp',
      desktopAlt: 'New expense form in the Speed Falcon Expense app, showing VAT calculation and invoice upload',
      secondary: '/work/expense-phone.webp',
      secondaryAlt: 'The same new expense form on a phone',
      phone: true,
    },
    links: {
      manual: { href: '/manuals/speed-falcon-expense-manual.pdf' },
      github: { href: null, note: 'Private repository' },
    },
    accent: '#c8ff3e',
  },
  {
    id: 'attendance',
    index: '02',
    title: 'Speed Falcon Attendance & Timesheet System',
    client: 'Speed Falcon Company',
    category: 'Business app',
    status: { label: 'Live · deployed', tone: 'live' },
    summary:
      'Employee attendance and monthly timesheet management for project sites, with separate admin and supervisor portals.',
    problem:
      'Site attendance was collected on paper and re-typed into monthly timesheets, which made salary runs slow and corrections hard to trace.',
    features: [
      'Daily employee attendance — Present, Absent, Half Day, overtime',
      'Admin and supervisor portals with permission checkboxes',
      'Project management with per-project working hours',
      'Monthly timesheets with versioning and locking',
      'Salary payment tracking',
      'Excel and PDF exports',
      'Dashboard alerts (backups, Iqama expiry, pending pay)',
      'Audit logs',
      'Manual backup and restore',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'ExcelJS', 'jsPDF', 'Vitest'],
    visual: {
      kind: 'screens',
      desktop: '/work/attendance-dashboard.webp',
      desktopAlt: 'Admin dashboard of the attendance system with projects and alerts (demo data)',
      secondary: '/work/attendance-timesheet.webp',
      secondaryAlt: 'Locked monthly timesheet grid with Excel and PDF download buttons (demo data)',
    },
    links: {
      manual: { href: '/manuals/speed-falcon-attendance-manual.pdf' },
      github: { href: null, note: 'Private repository' },
    },
    accent: '#8fd3ff',
  },
  {
    id: 'speedfalcon-web',
    index: '03',
    title: 'Speed Falcon Corporate Website',
    client: 'Speed Falcon Company',
    category: 'Website',
    status: { label: 'Live', tone: 'live' },
    summary:
      'The bilingual (English / Arabic) corporate website for a Saudi contracting company, with a cinematic aerial-video hero.',
    problem:
      'The company needed a credible digital presence that presents its service lines to large industrial clients and makes quotation requests easy.',
    features: [
      'Civil Contracting',
      'Manpower Supply',
      'Equipment Rental',
      'Material Supply',
      'English / Arabic language switch',
      'Brochure download and quotation requests',
    ],
    stack: ['React', 'Vite', 'Responsive design', 'Bilingual EN / AR'],
    visual: {
      kind: 'screens',
      desktop: '/work/speedfalcon-site.webp',
      desktopAlt: 'Speed Falcon Company homepage hero: The Power Behind Every Project',
    },
    links: {
      live: { href: 'https://www.speedxksa.com' },
      github: { href: null, note: 'Private repository' },
    },
    accent: '#ff9a4d',
  },
  {
    id: 'wider-catalog',
    index: '04',
    title: 'Wider Universal Product & Price Management App',
    client: 'Wider Universal Trading Company',
    category: 'Data platform',
    status: { label: 'Live · ongoing development', tone: 'ongoing' },
    summary:
      'An intelligent product catalogue and live price list with a secure admin panel — built from supplier PDFs and spreadsheets.',
    problem:
      'Thousands of products and prices were scattered across supplier PDF price lists. Sales teams needed one searchable, always-current source.',
    features: [
      'Large searchable product catalogue',
      'Product import and export (CSV / spreadsheet)',
      'Price management, including PDF price-list import',
      'Stock management',
      'Product specifications',
      'Downloadable PDF price lists',
      'Secure administration panel',
      'Firebase backend',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Python', 'PapaParse', 'jsPDF'],
    highlight: { value: '2,517', label: 'products across 16 brands', source: 'live site, 28 Nov 2026' },
    visual: {
      kind: 'screens',
      desktop: '/work/wider-catalog.webp',
      desktopAlt: 'Wider Universal live product catalogue and price list homepage',
    },
    links: {
      live: { href: 'https://wider-universal-live-price.web.app' },
      manual: { href: '/manuals/wider-universal-catalog-guide.pdf' },
      github: { href: null, note: 'Private repository' },
    },
    accent: '#5ce1c6',
  },
]

export type SkillGroup = { id: string; name: string; short: string; skills: { name: string; glyph: string }[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'infra',
    name: 'IT & Infrastructure',
    short: 'Infra',
    skills: [
      { name: 'Windows Administration', glyph: 'Win' },
      { name: 'Active Directory', glyph: 'AD' },
      { name: 'TCP/IP', glyph: 'IP' },
      { name: 'DHCP & DNS', glyph: 'DNS' },
      { name: 'VLAN', glyph: 'VL' },
      { name: 'LAN / WAN', glyph: 'WAN' },
      { name: 'Routers & Switches', glyph: '⇄' },
      { name: 'Firewalls', glyph: 'FW' },
      { name: 'VPN', glyph: 'VPN' },
      { name: 'IT Support', glyph: 'L2' },
    ],
  },
  {
    id: 'dev',
    name: 'Development',
    short: 'Dev',
    skills: [
      { name: 'HTML', glyph: '</>' },
      { name: 'CSS', glyph: '{ }' },
      { name: 'JavaScript', glyph: 'JS' },
      { name: 'Python', glyph: 'Py' },
      { name: 'SQL', glyph: 'SQL' },
      { name: 'WordPress', glyph: 'WP' },
      { name: 'Shopify', glyph: 'Sh' },
      { name: 'Firebase', glyph: 'Fb' },
    ],
  },
  {
    id: 'ai',
    name: 'AI & Productivity',
    short: 'AI',
    skills: [
      { name: 'Claude Code', glyph: '✳' },
      { name: 'AI-Assisted Development', glyph: 'AI' },
      { name: 'Prompt Engineering', glyph: '›_' },
      { name: 'Workflow Automation', glyph: '↻' },
      { name: 'Excel Automation', glyph: 'fx' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    short: 'Tools',
    skills: [
      { name: 'GitHub', glyph: 'Git' },
      { name: 'VS Code', glyph: 'VS' },
      { name: 'ServiceNow', glyph: 'SN' },
      { name: 'Jira', glyph: 'Ji' },
      { name: 'Microsoft Office', glyph: 'O' },
    ],
  },
]

export type Role = {
  role: string
  company: string
  type?: string
  period: string
  start: string
  location: string
  current?: boolean
  points: string[]
  tags: string[]
}

export const experience: Role[] = [
  {
    role: 'IT Support & Documentation Specialist',
    company: 'Speed Falcon Company',
    period: 'February 2026 – Present',
    start: '2026',
    location: 'Riyadh, Saudi Arabia',
    current: true,
    points: [
      'Provide daily IT support to users company-wide and at project sites — resolving hardware, software, network and email issues on-site and remotely within SLA.',
      'Visit project sites to set up workstations, install Windows and business software, and configure network connectivity so teams stay operational.',
      'Point of contact for IT issues; manage user access in Active Directory and maintain documentation of configurations and resolutions.',
      'Automate reporting and cost-tracking with Excel templates, macros and AI-assisted scripts.',
    ],
    tags: ['Active Directory', 'Field support', 'Documentation', 'Automation'],
  },
  {
    role: 'Contract IT Technician',
    company: 'Freelance / Contract',
    period: 'June 2025 – January 2026',
    start: '2025',
    location: 'Mumbai, India',
    points: [
      'Delivered hands-on field IT support across 25+ client sites and engagements.',
      'Assembled, installed and configured 10+ PC workstations and devices for office environments.',
      'Supported network configuration and infrastructure setup across large office spaces.',
      'Provided on-site technical support at corporate events.',
    ],
    tags: ['Hardware', 'Networking', 'On-site support'],
  },
  {
    role: 'Web Developer',
    company: 'DigiChakra360',
    period: 'December 2024 – May 2025',
    start: '2024',
    location: 'Mumbai, India',
    points: [
      'Built a company website from scratch and customised WordPress and Shopify themes for multiple clients.',
      'Cut average page load time by 30%; raised an e-commerce client’s Lighthouse score from 54 to 88 via lazy loading, CDN integration and structured data.',
      'Visited client sites to install software, assemble computer systems and support hardware setup.',
    ],
    tags: ['WordPress', 'Shopify', 'Performance'],
  },
  {
    role: 'Product Manager · ML Intern',
    company: 'CogniMuse',
    period: 'January 2024 – August 2024',
    start: '2024',
    location: 'Nitte, India',
    points: [
      'Built and deployed a Python chatbot that reduced customer response time by 20%; created SQL dashboards for executive reporting.',
      'Built and fine-tuned NLP text-classification models (scikit-learn, NLTK), including data cleaning and feature engineering.',
    ],
    tags: ['Python', 'SQL', 'NLP'],
  },
]

/** "Workbench" — what is on the desk right now. Edit freely. */
export const workbench = {
  building: [
    { name: 'Wider Universal Product & Price App', note: 'Brand imports, price-list automation, admin tooling' },
    { name: 'Speed Falcon internal tools', note: 'Ongoing improvements to the expense and attendance apps' },
  ],
  exploring: [
    'Agentic coding workflows with Claude Code',
    'Firebase security-rule testing with emulators',
    'PDF & spreadsheet data extraction pipelines',
    'Automating office reporting end-to-end',
  ],
}

/** Public side projects from github.com/gauthamnholla (descriptions based on each repo's own description). */
export const lab: { name: string; note: string; tags: string[]; live: string | null; github: string }[] = [
  {
    name: 'Phishing Email Detector',
    note: 'Paste an email and get a phishing verdict with a confidence score, plus tips to spot the signs yourself.',
    tags: ['Cybersecurity', 'JavaScript'],
    live: 'https://gauthamnholla.github.io/phishing-email-detector/',
    github: 'https://github.com/gauthamnholla/phishing-email-detector',
  },
  {
    name: 'FortiPass',
    note: 'Real-time password strength analysis with actionable feedback to help people create secure passwords.',
    tags: ['Security', 'Web app'],
    live: 'https://fortipass-password-strength-tester.netlify.app/',
    github: 'https://github.com/gauthamnholla/FortiPass---Password-Strength-Tester',
  },
  {
    name: 'FocusFlow',
    note: 'A daily planner that turns goals into organised time blocks with scheduling and focus tips.',
    tags: ['Productivity', 'Web app'],
    live: 'https://ffocussflow.netlify.app/',
    github: 'https://github.com/gauthamnholla/FocusFlow---Personalized-Daily-Planner',
  },
  {
    name: 'JD Analyzer Pro',
    note: 'Client-side job-description analyser: ATS keywords, hidden expectations and tailored resume snippets, all processed locally in JavaScript.',
    tags: ['Career tool', 'JavaScript'],
    live: null,
    github: 'https://github.com/gauthamnholla/jd-analyzer-pro',
  },
]
