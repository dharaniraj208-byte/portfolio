export type ProjectCategory = 'all' | 'systems' | 'data' | 'concept';

export interface ComparisonRow {
  criterion: string;
  optionA: string;
  optionB: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  technologies: string;
  year: string;
  summary: string;
  details: string[];
  outcome: string;
  featuredWide?: boolean;
  comparison?: {
    title: string;
    headers: [string, string, string];
    rows: ComparisonRow[];
  };
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  status?: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string;
  description: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Dharani_Raj_M_Amazon_Resume_853f7c55.pdf';

export const PROFILE = {
  name: 'Dharani Raj M',
  initials: 'DR',
  role: 'Computer Science & Engineering Student (AI & ML)',
  focus: 'Aspiring Software Development Engineer',
  location: 'Tiruchirappalli, India',
  email: 'dharaniraj208@gmail.com',
  phone: '+91 9080479935',
  phoneHref: 'tel:+919080479935',
  linkedinLabel: 'linkedin.com/in/m-dharani-raj-0560933b2',
  linkedinUrl: 'https://www.linkedin.com/in/m-dharani-raj-0560933b2',
  institution: 'SRM TRP Engineering College, Trichy',
  degreeShort: 'B.E. CSE (AI & ML)',
  academicWindow: '2025 – 2029',
  summary:
    'Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with hands-on experience building C-based applications and data-mining projects. Strong foundation in data structures, problem-solving, and operating systems, with a bias for ownership and fast learning. Seeking a Software Development Engineer internship to build scalable, customer-focused solutions.',
};

export const HERO_METRICS = [
  { value: '2025–2029', label: 'B.E. CSE (AI & ML) Track' },
  { value: '4', label: 'Featured Projects' },
  { value: '4', label: 'Core Programming Languages' },
  { value: '3', label: 'Spoken Languages' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-cart',
    index: '01',
    title: 'E-Commerce Cart System',
    subtitle: 'Modular Retail Transaction Engine',
    category: 'systems',
    categoryLabel: 'Systems & C',
    technologies: 'C · Modular Functions · Inventory Logic',
    year: 'Academic Project',
    summary:
      'Built a shopping cart application in C handling item quantities, stock validation, discounts, taxes, and an itemised order summary.',
    details: [
      'Engineered real-time stock validation to prevent over-ordering and maintain accurate inventory counts across cart operations.',
      'Implemented layered pricing rules covering quantity updates, promotional discount thresholds, and tax calculations.',
      'Generated a structured, itemised order summary with clear line-item totals for customer readability.',
      'Organised core logic into cohesive modular functions to simplify debugging and prepare the codebase for future extension into a full web storefront.',
    ],
    outcome:
      'Maintainable modular C codebase designed as a clean foundation for a full-stack web commerce application.',
    featuredWide: true,
    comparison: {
      title: 'Core Functional Pipeline',
      headers: ['Stage', 'Input / Trigger', 'Validation & Output'],
      rows: [
        {
          criterion: 'Cart Selection',
          optionA: 'Item ID & requested quantity',
          optionB: 'Checked against live stock count',
        },
        {
          criterion: 'Pricing Engine',
          optionA: 'Subtotal & discount rules',
          optionB: 'Applies discounts before tax calculation',
        },
        {
          criterion: 'Order Summary',
          optionA: 'Validated cart state',
          optionB: 'Outputs itemised bill & final total',
        },
      ],
    },
  },
  {
    id: 'market-basket',
    index: '02',
    title: 'Market Basket Analysis for Retail',
    subtitle: 'Association Rule Mining & Bundling Insights',
    category: 'data',
    categoryLabel: 'Data & AI',
    technologies: 'Apriori · FP-Growth · Association Rule Mining',
    year: 'Data Mining Project',
    summary:
      'Applied association rule mining to retail transactions, evaluating rules by support, confidence, and lift to identify product bundling opportunities.',
    details: [
      'Processed transactional retail datasets to discover co-occurring item patterns across shopper baskets.',
      'Evaluated candidate association rules quantitatively using support, confidence, and lift thresholds to separate meaningful bundles from noise.',
      'Compared Apriori and FP-Growth algorithms for frequent itemset discovery, analysing candidate generation overhead and traversal trade-offs.',
    ],
    outcome:
      'Actionable product bundling methodology backed by measurable rule quality metrics and algorithmic comparison.',
    comparison: {
      title: 'Algorithm Comparison',
      headers: ['Dimension', 'Apriori', 'FP-Growth'],
      rows: [
        {
          criterion: 'Discovery Strategy',
          optionA: 'Level-wise candidate generation',
          optionB: 'Compressed FP-tree traversal',
        },
        {
          criterion: 'Database Scans',
          optionA: 'Multiple passes per itemset size',
          optionB: 'Minimal passes to build tree',
        },
        {
          criterion: 'Key Trade-off',
          optionA: 'Conceptually direct, higher scan cost',
          optionB: 'Avoids explicit candidate explosion',
        },
      ],
    },
  },
  {
    id: 'video-rendering-scheduler',
    index: '03',
    title: 'Video Rendering Task Manager',
    subtitle: 'CPU Scheduling Comparison for Render Queues',
    category: 'systems',
    categoryLabel: 'Systems & C',
    technologies: 'Operating Systems · FCFS · Priority Scheduling',
    year: 'OS Case Study',
    summary:
      'Implemented and compared FCFS and non-preemptive priority CPU scheduling for video rendering tasks, accompanied by a written report and presentation.',
    details: [
      'Modeled heterogeneous video rendering jobs with distinct burst times and priority weights to mirror real media-pipeline queues.',
      'Implemented First-Come, First-Served (FCFS) and non-preemptive Priority CPU scheduling policies to evaluate turnaround and waiting behavior.',
      'Documented methodology, scheduling traces, and comparative takeaways in a formal written report and technical presentation.',
    ],
    outcome:
      'Clear empirical demonstration of how non-preemptive priority reduces delay for urgent jobs compared to FIFO queues.',
    comparison: {
      title: 'Scheduling Policy Comparison',
      headers: ['Metric / Trait', 'FCFS', 'Non-Preemptive Priority'],
      rows: [
        {
          criterion: 'Execution Order',
          optionA: 'Strict arrival order',
          optionB: 'Highest assigned priority first',
        },
        {
          criterion: 'Short Urgent Tasks',
          optionA: 'Can suffer convoy delay',
          optionB: 'Dispatched ahead of low-priority jobs',
        },
        {
          criterion: 'Fairness Consideration',
          optionA: 'No starvation by design',
          optionB: 'Requires care for low-priority queues',
        },
      ],
    },
  },
  {
    id: 'safenet-campus',
    index: '04',
    title: 'SafeNet Campus',
    subtitle: 'Student Safety & Evidence Vault Concept',
    category: 'concept',
    categoryLabel: 'Product Concept',
    technologies: 'System Design · Student Safety · Evidence Vault',
    year: 'Concept Design',
    summary:
      'Designed a platform concept for reporting cyberbullying, fake accounts, and scams, featuring a secure evidence vault for students.',
    details: [
      'Mapped core student safety workflows covering incident reporting for cyberbullying, impersonation / fake accounts, and online scams.',
      'Conceived a structured, secure evidence vault allowing students to preserve screenshots, links, and timestamps with clear integrity.',
      'Prioritised low-friction, privacy-conscious reporting flows centered on student trust and rapid response.',
    ],
    outcome:
      'Comprehensive product concept balancing approachable reporting UX with defensible evidence preservation.',
  },
];

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: 'Languages',
    items: 'C · C++ · Java · Python',
    description: 'Procedural foundations, object-oriented design, and scripting for data analysis.',
  },
  {
    category: 'Core Computer Science',
    items: 'Data Structures · Operating Systems · Algorithms',
    description: 'Problem decomposition, CPU scheduling, complexity trade-offs, and modular logic.',
  },
  {
    category: 'Databases',
    items: 'MySQL',
    description: 'Relational data modeling, structured querying, and schema fundamentals.',
  },
  {
    category: 'Data & AI',
    items: 'Association Rule Mining · Machine Learning basics',
    description: 'Frequent itemset discovery (Apriori, FP-Growth), support/confidence/lift evaluation.',
  },
];

export const SOFT_SKILLS = [
  'Problem-solving',
  'Logical thinking',
  'Team collaboration',
  'Communication',
  'Adaptability',
  'Time management',
  'Continuous learning',
];

export const SPOKEN_LANGUAGES = [
  { name: 'English', note: 'Professional' },
  { name: 'Tamil', note: 'Native' },
  { name: 'German', note: 'Basics' },
];

export const LEADERSHIP_PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Customer Obsession',
    description: 'Designing for real student and shopper needs — from clear order summaries to safe campus reporting.',
  },
  {
    index: '02',
    title: 'Ownership',
    description: 'Taking projects end-to-end from initial idea and modeling to a working, documented prototype.',
  },
  {
    index: '03',
    title: 'Learn and Be Curious',
    description: 'Quickly picking up new programming languages, CS concepts, and data-mining techniques.',
  },
  {
    index: '04',
    title: 'Dive Deep',
    description: 'Comparing algorithms and scheduling policies using measurable metrics rather than guesswork.',
  },
  {
    index: '05',
    title: 'Bias for Action',
    description: 'Building working solutions and testing hypotheses through consistent hands-on practice.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2025 – 2029',
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'SRM TRP Engineering College',
    location: 'Trichy',
    status: 'Currently pursuing',
  },
  {
    period: '2023 – 2025',
    degree: 'Higher Secondary (HSC)',
    institution: 'HRS-CEOA Matric Higher Secondary School',
    location: 'Madurai',
  },
  {
    period: '2022 – 2023',
    degree: 'Secondary School (SSLC)',
    institution: 'Ramsuns Matric Higher Secondary School',
    location: 'Natham',
  },
];
