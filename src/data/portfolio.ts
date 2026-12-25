export type ProjectCategory = 'All' | 'Data Analytics & AI' | 'Full-Stack & QA'

export interface MetricItem {
  label: string
  value: string
}

export interface ProjectLink {
  label: string
  href: string
  type: 'github' | 'live'
}

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'All'>
  tags: string[]
  summary: string
  metrics: MetricItem[]
  caseStudyDetails: string[]
  github?: string
  links: ProjectLink[]
  featuredSpan?: 'lg:col-span-7' | 'lg:col-span-5'
}

export interface AdditionalBuild {
  id: string
  title: string
  tags: string[]
  description: string
  href?: string
  linkLabel?: string
}

export interface StackColumn {
  id: string
  index: string
  title: string
  skills: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  type: string
  summary: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
}

export const PROFILE = {
  name: 'KRISHNA DHAMDHERE',
  monogram: 'KD.',
  role: 'Data Analyst & Full-Stack Developer',
  taglinePill: 'CS ENGINEERING @ DES PUNE UNIVERSITY',
  bio: 'Computer Science and Engineering student at DES Pune University focused on Data Science and Full-Stack Development. I build predictive ML models, BI dashboards, and scalable web apps using Python, SQL, pandas, TensorFlow, React, and Node.js.',
  availability: 'Immediate for Data Analyst, SDE & Intern roles',
  location: 'Pune, Maharashtra',
  coords: '18.5204° N, 73.8567° E',
  focus: 'DATA ANALYTICS & FULL-STACK',
  email: 'krishnadhamdhere.despu.cse@gmail.com',
  phone: '+91 9322872997',
  phoneHref: 'tel:+919322872997',
  // Drop your resume PDF at: public/Krishna_Dhamdhere_Resume.pdf
  resumeUrl: '/Krishna_Dhamdhere_Resume.pdf',
  githubUrl: 'https://github.com/20-Krishna-04',
  linkedinUrl: 'https://www.linkedin.com/in/krishna-dhamdhere-73a993272',
  coreStack: ['Python', 'SQL', 'Power BI', 'React', 'Node.js', 'TensorFlow'],
  navLinks: [
    { label: '01 / WORK', href: '#work' },
    { label: '02 / STACK', href: '#stack' },
    { label: '03 / EXPERIENCE', href: '#experience' },
    { label: '04 / CONTACT', href: '#contact' },
  ],
  marqueeItems: [
    'DATA ANALYTICS & BI',
    'FULL-STACK DEVELOPMENT',
    'PYTHON & SQL',
    'REACT & NODE.JS',
    'MACHINE LEARNING & NLP',
    'AUTOMATED QA TESTING',
  ],
}

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'smart-dash',
    index: '01',
    title: 'Smart Dash — Business Intelligence Platform',
    subtitle: 'Featured Data + Full-Stack Build',
    category: 'Data Analytics & AI',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'Firebase', 'BI Analytics'],
    summary:
      'No-code Business Intelligence platform that transforms raw CSV and Excel uploads into interactive charts and custom analytics dashboards without writing SQL.',
    metrics: [
      { label: 'Visualization', value: 'Zero-SQL' },
      { label: 'Data Ingestion', value: 'CSV & Excel' },
      { label: 'Collaboration', value: '4-Member Team' },
    ],
    caseStudyDetails: [
      'Built the React frontend for dynamic chart rendering and custom dashboard layouts.',
      'Developed Express.js REST APIs and integrated MySQL storage for structured dataset management.',
      'Configured Firebase Authentication for secure user access in a 4-member agile team.',
    ],
    github: 'https://github.com/20-Krishna-04/Smart-BI',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/20-Krishna-04/Smart-BI', type: 'github' },
    ],
    featuredSpan: 'lg:col-span-7',
  },
  {
    id: 'eminence',
    index: '02',
    title: 'Eminence — Tempo Transport & Fleet Logistics System',
    subtitle: 'Featured Full-Stack + QA Build',
    category: 'Full-Stack & QA',
    tags: ['Full-Stack', 'React', 'Node.js', 'QA Automation', 'TypeScript', '2026'],
    summary:
      'End-to-end commercial transport booking platform connecting customers, drivers, and fleet admins with real-time tracking and automated test coverage.',
    metrics: [
      { label: 'Backend Tests Passing', value: '160' },
      { label: 'Test Suites', value: '15' },
      { label: 'Web App Tests', value: '25' },
    ],
    caseStudyDetails: [
      'Validated the backend across 15 test suites (160 passing tests) and web app across 8 files (25 passing tests).',
      'Completed mobile TypeScript type checking to prevent cross-client contract mismatches.',
      'Fixed security flaws and AI voice booking bugs; added rate limiting, request validation, and an admin fleet panel.',
    ],
    github: 'https://github.com/20-Krishna-04/Eminence',
    links: [
      { label: 'Live Demo', href: 'https://eminence-five.vercel.app', type: 'live' },
      { label: 'GitHub Repository', href: 'https://github.com/20-Krishna-04/Eminence', type: 'github' },
    ],
    featuredSpan: 'lg:col-span-5',
  },
  {
    id: 'tomato-leaf-cv',
    index: '03',
    title: 'Tomato Leaf Disease Detection',
    subtitle: 'Computer Vision & Deep Learning',
    category: 'Data Analytics & AI',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'MobileNetV2'],
    summary:
      'Deep learning classifier identifying 10 tomato leaf categories (9 diseases + 1 healthy class) from static images or live video feeds.',
    metrics: [
      { label: 'Classification', value: '10-Class' },
      { label: 'Pipeline', value: 'Live Video' },
      { label: 'Strategy', value: '2-Phase TL' },
    ],
    caseStudyDetails: [
      'Implemented two-phase transfer learning with MobileNetV2 and custom data augmentation.',
      'Added HSV-based leaf presence pre-checks to reject non-leaf frames before inference.',
      'Applied Test-Time Augmentation (TTA) for stable, low-noise real-time predictions.',
    ],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/20-Krishna-04', type: 'github' },
    ],
    featuredSpan: 'lg:col-span-5',
  },
  {
    id: 'sentiment-nlp',
    index: '04',
    title: 'Sentiment Analysis & NLP Trend Pipeline',
    subtitle: 'Automated Polarity & Subjectivity Reporting',
    category: 'Data Analytics & AI',
    tags: ['Python', 'NLP', 'TextBlob', 'Pandas', 'EDA'],
    summary:
      'Automated NLP analytics pipeline computing polarity and subjectivity scores with visual trend reporting.',
    metrics: [
      { label: 'Metric', value: 'Polarity' },
      { label: 'Scoring', value: 'Subjectivity' },
      { label: 'Output', value: 'Trend Reports' },
    ],
    caseStudyDetails: [
      'Built an automated ingestion, cleaning, and exploratory text analysis pipeline with Pandas.',
      'Computed per-record polarity and subjectivity scores using TextBlob.',
      'Generated visual trend reports summarizing sentiment shifts across time.',
    ],
    github: 'https://github.com/20-Krishna-04/Sentiment-Analysis',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/20-Krishna-04/Sentiment-Analysis', type: 'github' },
    ],
    featuredSpan: 'lg:col-span-7',
  },
  {
    id: 'shree-food',
    index: '05',
    title: 'Shree Food — Full-Stack Cloud Kitchen & Live Ordering Platform',
    subtitle: 'Commercial Full-Stack Build · Live Deployment',
    category: 'Full-Stack & QA',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Razorpay', 'UPI', 'Analytics'],
    summary:
      'Custom commercial web application for a local vegetarian cloud kitchen digitizing direct-to-customer orders, server-validated UPI/Razorpay payments, real-time order tracking, and a live Kanban kitchen dashboard with sales analytics.',
    metrics: [
      { label: 'Payments', value: 'UPI / Razorpay' },
      { label: 'Tracking', value: 'Real-Time' },
      { label: 'Admin Ops', value: 'Kanban + BI' },
    ],
    caseStudyDetails: [
      'Designed and deployed a commercial ordering platform for a local vegetarian cloud kitchen using Next.js, TypeScript, and Supabase.',
      'Implemented server-validated UPI/Razorpay payment flows for reliable, tamper-resistant checkout.',
      'Built real-time order status tracking for customers paired with a live Kanban kitchen dashboard and sales analytics for the business owner.',
    ],
    github: 'https://github.com/20-Krishna-04/shree-food',
    links: [
      { label: 'Live Demo', href: 'https://shree-food.onrender.com', type: 'live' },
      { label: 'GitHub Repository', href: 'https://github.com/20-Krishna-04/shree-food', type: 'github' },
    ],
    featuredSpan: 'lg:col-span-12' as 'lg:col-span-7',
  },
]

export const ADDITIONAL_BUILDS: AdditionalBuild[] = [
  {
    id: 'crm-dashboard',
    title: 'CRM Dashboard',
    tags: ['Python', 'SQL', 'Data Visualization'],
    description: 'SQL-based KPI and customer trend analytics dashboard.',
  },
  {
    id: 'ecommerce-recsys',
    title: 'E-Commerce Recommendation System',
    tags: ['Python', 'Scikit-learn'],
    description: 'Machine learning product recommendations driven by user behavior.',
  },
  {
    id: 'proctor-flow',
    title: 'PROCTOR FLOW',
    tags: ['Python', 'NLP'],
    description:
      'Comprehensive exam and mock interview portal facilitating structured MCQ assessments, intelligent question banks, timing evaluation, and candidate performance review.',
    href: 'https://mcq-and-interview-preparation-exam.vercel.app/',
    linkLabel: 'Live Demo',
  },
  {
    id: '3d-game-suite',
    title: '3D Game Development Suite — Retro Run',
    tags: ['Unity', 'C#'],
    description: 'Built and playtested Retro Run and three multi-level 3D games with full gameplay debugging.',
    href: 'https://drive.google.com/drive/folders/1aWYz8VwmwAbiVmU_dEsuV-Pl6dknMK43?usp=sharing',
    linkLabel: 'Play / Download on Drive',
  },
]

export const STACK_COLUMNS: StackColumn[] = [
  {
    id: 'data-bi',
    index: '01',
    title: 'Data Analytics & BI',
    skills: [
      'SQL',
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Power BI',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization',
    ],
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI & Machine Learning',
    skills: [
      'Machine Learning',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'CNN',
      'Computer Vision',
      'Natural Language Processing (NLP)',
    ],
  },
  {
    id: 'fullstack',
    index: '03',
    title: 'Full-Stack Engineering',
    skills: [
      'React',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Express.js',
      'REST API Development',
      'MySQL',
      'Firebase Authentication',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'testing-tools',
    index: '04',
    title: 'Testing & Tools',
    skills: [
      'Manual & Automation Testing',
      'Performance Testing (k6)',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'Unity',
      'Java',
      'C#',
    ],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'uptoskills',
    role: 'Data Mining and Analytics Intern',
    company: 'UpToSkills (Remote)',
    period: 'June 2026 – September 2026',
    type: 'Internship',
    summary: 'Data extraction, data cleaning, EDA, and visual insight reporting.',
  },
  {
    id: 'art-therapy-office',
    role: 'Office Manager',
    company: 'The Art Therapy, Pune',
    period: 'November 2025 – April 2026',
    type: 'Operations',
    summary: 'Studio coordination, client communication, and daily operations management.',
  },
  {
    id: 'art-therapy-inventory',
    role: 'Inventory Manager',
    company: 'The Art Therapy, Pune',
    period: 'July 2025 – August 2025',
    type: 'Operations',
    summary: 'Inventory tracking, replenishment logs, and stock reconciliation.',
  },
  {
    id: 'ardur',
    role: 'Java and Web Development Intern',
    company: 'Ardur Business Solutions LLP',
    period: 'June 2023 – July 2023',
    type: 'Internship',
    summary: 'Built foundational Java and web application modules in an industry setting.',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'despu',
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'DES Pune University, Pune',
    period: '2024 – 2027 (Expected)',
  },
  {
    id: 'eklavya',
    degree: 'Diploma in Computer Technology',
    institution: 'Eklavya Polytechnics',
    period: '2022 – 2024',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
  },
  {
    id: 'tata-genai',
    title: 'Tata GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
  },
  {
    id: 'aws-sa',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
  },
  {
    id: 'hpe-swe',
    title: 'Hewlett Packard Enterprise Software Engineering Job Simulation',
    issuer: 'Forage',
  },
]
