// ─────────────────────────────────────────────────
// All portfolio content lives here.
// Edit this file to update the website without
// touching any component code.
// ─────────────────────────────────────────────────

export const profile = {
  name: 'Nayeem Hasan',
  role: 'Senior Software Engineer',
  location: 'Dhaka, Bangladesh',
  email: 'nayeem.hasanewu@gmail.com',
  phone: '+880-1516149084',
  github: 'https://github.com/x-slasher',
  linkedin: 'https://linkedin.com/in/nayeem-hasan',
  cvFile: '/Nayeem_Hasan_CV.pdf',
  available: true,
  remote: true,
  bio: [
    `I'm a Senior Software Engineer based in Dhaka, Bangladesh, with 8+ years in backend development, including 2+ years building healthcare platforms that keep patient data inside EU research hospitals.`,
    `At Technovative, working remotely for a UK company, I was part of the team building cloud services and on-premises hospital nodes for FLUTE and TRUMPET, two Horizon Europe federated learning projects. I built HL7 FHIR pipelines and FLUTE's zero-trust mTLS setup.`,
    `At Shajgoj, I rebuilt the e-commerce backend, cut API response time by ~65%, and migrated 2M+ records with zero downtime. I've integrated SSLCOMMERZ, bKash, Nagad, and Stripe payments, and maintained a payment gateway for 85 merchants.`,
    `I mentor junior developers. My main stack is Python (FastAPI, Django), PHP (Laravel), Node.js, PostgreSQL, Azure, and AWS. Open to remote or on-site roles.`,
  ],
  stats: [
    { num: '8', suffix: '+', label: 'Years Exp.' },
    { num: '2', suffix: 'M+', label: 'Records Migrated' },
    { num: '65', suffix: '%', label: 'API Speedup' },
    { num: '85', suffix: '', label: 'Gateway Merchants' },
  ],
  typewriterRoles: [
    'Senior Software Engineer',
    'Distributed Systems Architect',
    'Backend Platform Engineer',
    'Federated Learning Developer',
  ],
  infoRows: [
    { key: 'status',     value: '● open to work',      green: true },
    { key: 'location',   value: 'Dhaka, Bangladesh' },
    { key: 'remote',     value: 'yes',                  green: true },
    { key: 'experience', value: '8+ years' },
    { key: 'education',        value: 'B.Sc CSE' },
    { key: 'university', value: 'East West University' },
    { key: 'graduated',  value: 'Dec 2017' },
    { key: 'languages',  value: 'Bengali · English' },
    { key: 'english',    value: 'Full professional' },
    { key: 'domains',    value: 'Healthcare · Fintech' },
    { key: '',           value: 'E-Commerce · Research' },
  ],
}

export const experience = [
  {
    id: 'technovative',
    company: 'Technovative Solutions Limited',
    role: 'Senior Software Engineer',
    dates: 'May 2024 — Jul 2026',
    location: { code: 'bd gb', label: 'Remote' },
    current: false,
    stack: ['Python', 'FastAPI', 'Django REST Framework', 'Celery', 'PostgreSQL', 'Docker', 'SPIRE', 'Envoy', 'Azure', 'GitHub Actions'],
    bullets: [
      'Built backend services for FLUTE and TRUMPET as part of the Technovative team. Both are Horizon Europe federated learning projects that train AI models without raw patient data leaving the hospital.',
      'Built the REST APIs behind role-based dashboards for 4 user roles, with study approval workflows, audit logs of study and dataset status changes, and Celery for background tasks. Fixed several of the issues found by an independent penetration test. The project also completed a GDPR impact assessment (DPIA).',
    ],
    extraBullets: [
      'Created HL7 FHIR and DICOM (Orthanc) data pipelines that standardize clinical records and medical images from hospital partners in both projects.',
      "Secured FLUTE's services on Azure with zero-trust mTLS, using SPIRE to issue each service a short-lived identity and Envoy proxies to enforce mutual authentication on service-to-service calls.",
      'Mentored 2 junior developers by splitting features into small tasks, reviewing their code, and explaining the reasoning behind requested changes.',
    ],
  },
  {
    id: 'shajgoj',
    company: 'Shajgoj Limited',
    role: 'Senior Software Engineer',
    dates: 'Mar 2022 — Apr 2024',
    location: { code: 'bd', label: 'Dhaka' },
    current: false,
    stack: ['PHP', 'Laravel', 'Next.js', 'Node.js', 'MySQL', 'Redis', 'MongoDB', 'Apache Solr', 'Neo4j', 'DigitalOcean'],
    bullets: [
      "Rebuilt the core e-commerce backend for Shajgoj, Bangladesh's leading beauty e-commerce platform, serving 400K+ customers and ~180K orders a month across 10K+ products from 400+ brands, and cut average API response time by ~65%.",
      'Migrated 2M+ orders, user records, and transactional data with zero downtime. Built Node.js microservices for search (Apache Solr) and recommendations (Neo4j) that talk to the Laravel backend, plus a MongoDB logging service with an admin dashboard for log analysis.',
    ],
    extraBullets: [
      'Implemented the cart and order logic for the Next.js web store, mobile app, and CRM, with per-product eligibility checks that apply the right discount in the cart.',
      "Integrated SSLCOMMERZ, bKash, and Nagad payments. Automated parcel dispatch through the Pathao, REDX, Steadfast, and eCourier APIs by matching each customer's address to courier warehouse locations.",
      'Configured Nginx and Supervisor on DigitalOcean servers, and moved heavy processing to Laravel Queues with Redis, which cut server load during sale peaks.',
    ],
  },
  {
    id: 'walletmix',
    company: 'Walletmix Limited',
    role: 'Full Stack Developer',
    dates: 'Feb 2021 — Feb 2022',
    location: { code: 'bd', label: 'Dhaka' },
    current: false,
    stack: ['PHP', 'Laravel', 'PostgreSQL', 'Redis', 'Vue.js', 'Docker', 'MySQL'],
    bullets: [
      "Led backend development of Shobar Dhaka, Dhaka North City Corporation's citizen platform with 241K+ citizen records, including bilingual complaint APIs and escalation logic that routes GPS-tagged reports to city officials.",
      'Developed Laravel backend APIs for the Cholbe Robi recharge apps (50K+ downloads), handling Robi and Airtel recharges through the Walletmix gateway. The APIs also managed bonuses and repeat recharge limits, and refunded failed recharges.',
    ],
    extraBullets: [
      "Started development of the mobile APIs for Robi Alpha, Robi Axiata's recharge and rewards app, covering recharges and MFS bundle purchases, plus reward points. The app later passed 500K+ installs.",
      "Maintained and extended Walletmix's payment gateway for 85 merchants and 20 banks. Its API worked with any merchant stack and offered hosted checkout, callback verification, EMI plans, and multi-currency payments.",
    ],
  },
  {
    id: 'japan',
    company: 'Japan Marketing and Consultancy Limited',
    role: 'Full Stack Developer',
    dates: 'Jul 2019 — Jan 2021',
    location: { code: 'bd jp', label: 'Remote' },
    current: false,
    stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'Docker', 'AWS', 'Stripe', 'GitHub Actions'],
    bullets: [
      'Delivered a hotel booking platform for the Japanese market, similar to Booking.com, with a 6-person team split between Japan and Bangladesh. The team worked in agile sprints with TDD and pair programming.',
      'Wrote the server-side logic and REST APIs that desktop and mobile clients use for hotel registration, search, and booking, including a custom booking algorithm and Stripe payments.',
    ],
    extraBullets: [
      'Containerized the application with Docker and deployed it on AWS (EC2, RDS, S3, Route 53, IAM). It launched with 15 hotels onboard.',
    ],
  },
  {
    id: 'orange',
    company: 'Orange Business Development Limited',
    role: 'Junior Software Engineer',
    dates: 'Oct 2018 — Jun 2019',
    location: { code: 'bd', label: 'Dhaka' },
    current: false,
    stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL'],
    bullets: [
      "Worked under senior developers on the Bangladesh National Portal, a2i's government web platform connecting 45K+ public offices, and implemented assigned backend features in Laravel and MySQL.",
      "Created bilingual onboarding forms in Laravel and Vue.js that collected each office's details and site information before its website went live.",
    ],
    extraBullets: [],
  },
  {
    id: 'dream71',
    company: 'Dream 71 Bangladesh Limited',
    role: 'Junior Software Engineer',
    dates: 'Jan 2018 — Sep 2018',
    location: { code: 'bd', label: 'Dhaka' },
    current: false,
    stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL'],
    bullets: [
      'Delivered features assigned by senior developers for O1 Bazaar, a web and mobile classifieds marketplace for Afghanistan, including the listings and search, plus parts of messaging and the admin panel.',
      "Contributed small backend features and APIs to Dhaka WASA's field operations app, which staff used to report water supply and sewerage issues with photos and GPS locations, on a 12-member Scrum team.",
    ],
    extraBullets: [],
  },
]

export const projects = [
  {
    id: 'flute',
    icon: '🧬',
    name: 'FLUTE',
    type: 'EU Research',
    typeStyle: 'eu',
    subtitle: 'Federated Learning & Multi-Party Computation for Prostate Cancer',
    description:
      "Helped extend the TRUMPET platform into FLUTE for a 12-partner consortium. Built backend APIs for the Data Hub and Innovator dashboards, where researchers build cohorts and run studies on data that stays at hospitals in Italy, Belgium, and Spain. Integrated the partners' FL Core so models train inside each hospital's Data Hub, and implemented HL7 FHIR and DICOM (Orthanc) APIs aligned with HL7 Europe's FLUTE implementation guide, linking prostate MRI studies to clinical records.",
    tags: ['Python', 'FastAPI', 'HL7 FHIR', 'DICOM', 'SPIRE', 'Envoy', 'Azure'],
    link: 'https://www.fluteproject.eu',
  },
  {
    id: 'trumpet',
    icon: '🔬',
    name: 'TRUMPET',
    type: 'EU Research',
    typeStyle: 'eu',
    subtitle: 'TRUstworthy Multi-site Privacy Enhancing Technologies',
    description:
      "Developed FastAPI and PostgreSQL services for TRUMPET's cloud platform, built for a 10-partner consortium using Domain-Driven Design and hexagonal architecture. Connected Gradiant's FL Core aggregator so hospitals send back only model updates. Co-developed the Data Owner Node, an on-premises, privacy-by-design component that maps hospital data to FHIR, checks each training request against local policy, and publishes only metadata and statistics to the cloud. Ran the two-round pilot on 3 oncology use cases (NSCLC, HNC, SBRT) with real data at hospitals in Italy and Belgium.",
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'HL7 FHIR', 'Federated ML', 'DDD'],
    link: 'https://trumpetproject.eu',
  },
  {
    id: 'shajgoj',
    icon: '🛍️',
    name: 'Shajgoj Platform',
    type: 'E-Commerce',
    typeStyle: 'ecommerce',
    subtitle: "Bangladesh's Leading Beauty E-Commerce",
    description:
      'Rebuilt the core backend for a platform serving 400K+ customers and ~180K orders a month across 10K+ products from 400+ brands, cutting average API response time by ~65% and migrating 2M+ records with zero downtime. Built Node.js microservices for Solr search and Neo4j recommendations, integrated SSLCOMMERZ, bKash, and Nagad payments, and automated courier dispatch via Pathao, REDX, Steadfast, and eCourier.',
    tags: ['Laravel', 'Next.js', 'Node.js', 'Redis', 'Neo4j', 'Apache Solr', 'MySQL'],
    link: 'https://shop.shajgoj.com',
  },
  {
    id: 'bangladesh-national-portal',
    icon: '🏛️',
    name: 'Bangladesh National Portal',
    type: 'Gov · a2i',
    typeStyle: 'gov',
    subtitle: 'National e-Governance Digital Platform',
    description:
      "Worked under senior developers on a2i's government web platform connecting 45K+ public offices across all divisions, districts, upazilas and unions under a single portal framework. Implemented assigned backend features in Laravel and MySQL, and built bilingual onboarding forms in Laravel and Vue.js that collected each office's details and site information before its website went live.",
    tags: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'e-Governance'],
    link: 'https://bangladesh.gov.bd',
  },
  {
    id: 'shobar-dhaka',
    icon: '🏙️',
    name: 'Shobar Dhaka',
    type: 'Civic Tech',
    typeStyle: 'civic',
    subtitle: 'Dhaka North City Corporation — Citizen App',
    description:
      "Led backend development of Dhaka North City Corporation's citizen platform with 241K+ citizen records. Built bilingual complaint APIs and escalation logic that routes GPS-tagged reports to city officials, so citizens can report issues in their area and track resolutions.",
    tags: ['PHP', 'Laravel', 'PostgreSQL', 'Redis', 'Mobile API', 'Vue.js'],
    link: 'https://www.shobardhaka.online',
  },
  {
    id: 'cholbe-robi',
    icon: '📱',
    name: 'Cholbe Robi',
    type: 'Fintech · Telecom',
    typeStyle: 'fintech',
    subtitle: 'Robi Axiata Recharge Platform',
    description:
      'Developed Laravel backend APIs for the Cholbe Robi recharge apps (50K+ downloads), handling Robi and Airtel recharges through the Walletmix gateway. The APIs also managed bonuses and repeat recharge limits, and refunded failed recharges.',
    tags: ['PHP', 'Laravel', 'MySQL', 'Payment Gateway', 'Redis', 'Mobile API'],
    link: null,
  },
  {
    id: 'walletmix-gateway',
    icon: '💳',
    name: 'Walletmix Payment Gateway',
    type: 'Fintech',
    typeStyle: 'payment',
    subtitle: 'Payment Gateway for 85 Merchants & 20 Banks',
    description:
      "Maintained and extended Walletmix's payment gateway serving 85 merchants and 20 banks. Its API worked with any merchant stack and offered hosted checkout, callback verification, EMI plans, and multi-currency payments.",
    tags: ['PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'Docker', 'Redis'],
    link: null,
  },
  {
    id: 'jobradar',
    icon: '📡',
    name: 'JobRadar',
    type: 'Open Source',
    typeStyle: 'opensource',
    subtitle: 'Self-Hosted AI Job Aggregator',
    description:
      'Built a self-hosted job aggregator that automatically fetches listings daily from 8 platforms (We Work Remotely, Himalayas, Arc.dev, RemoteOK, Remotive, and more), deduplicates across sources, pre-filters by role and tech stack, and scores each job against the active CV using a keyword + tech-stack matching algorithm. Runs fully automated on a VPS via Celery Beat with a React dashboard for tracking applications.',
    tags: ['Python', 'FastAPI', 'Celery', 'Redis', 'SQLite', 'React', 'Docker'],
    link: 'https://github.com/x-slasher/jobradar',
  },
]

export const skills = {
  groups: [
    {
      label: 'Backend Languages',
      items: [
        { name: 'Python',              level: 'Expert',     pct: 90 },
        { name: 'PHP (Laravel)',        level: 'Expert',     pct: 92 },
        { name: 'JavaScript / Node.js', level: 'Proficient', pct: 78 },
      ],
    },
    {
      label: 'Frameworks & APIs',
      items: [
        { name: 'FastAPI',      level: 'Expert',     pct: 84 },
        { name: 'Django + DRF', level: 'Expert',     pct: 75 },
        { name: 'Express.js',   level: 'Proficient', pct: 80 },
      ],
    },
    {
      label: 'Databases & Caching',
      items: [
        { name: 'PostgreSQL',      level: 'Expert',     pct: 91 },
        { name: 'Redis',           level: 'Proficient', pct: 85 },
        { name: 'MongoDB + Neo4j', level: 'Proficient', pct: 78 },
      ],
    },
    {
      label: 'Cloud & Infrastructure',
      items: [
        { name: 'Azure',  level: 'Proficient', pct: 82 },
        { name: 'AWS',    level: 'Proficient', pct: 76 },
        { name: 'Docker', level: 'Expert',     pct: 88 },
      ],
    },
  ],
  extras: [
    'Federated Learning', 'HL7 FHIR', 'HAPI FHIR', 'DICOM / Orthanc',
    'Zero-Trust Architecture', 'mTLS / SPIRE / Envoy', 'OAuth 2.0', 'JWT', 'RBAC',
    'Microservices', 'Domain-Driven Design', 'Hexagonal Architecture',
    'REST API Design', 'Celery', 'SQLAlchemy', 'TypeScript',
    'Next.js', 'React.js', 'Vue.js', 'MySQL', 'Apache Solr',
    'Kubernetes', 'Traefik', 'DigitalOcean', 'GitHub Actions (CI/CD)',
    'pytest', 'PHPUnit', 'Apache JMeter', 'Git',
  ],
}

// ─── Certifications & Courses ───────────────────
// kind: 'cert' | 'course'
export const certifications = [
  {
    id: 'supervised-ml',
    kind: 'course',
    name: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online',
    issuerShort: 'DL',
    date: 'Sep 2026',
    credentialId: '9JSA33UD817T',
    link: 'https://www.coursera.org/account/accomplishments/verify/9JSA33UD817T',
    skills: ['Machine Learning', 'Python', 'NumPy', 'Scikit-learn', 'Regression', 'Classification'],
  },
  {
    id: 'intro-genai',
    kind: 'course',
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    issuerShort: 'GC',
    date: 'Sep 2026',
    credentialId: 'XG2B2EO2HZXC',
    link: 'https://www.coursera.org/account/accomplishments/verify/XG2B2EO2HZXC',
    skills: ['Generative AI', 'Deep Learning', 'AI Literacy'],
  },
]
