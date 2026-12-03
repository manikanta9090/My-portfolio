export const profile = {
  name: 'Manikanta Juttu',
  shortName: 'Manikanta',
  initials: 'MJ',
  title: 'Full-Stack Developer | Blockchain & Backend Engineering Enthusiast',
  location: 'Hyderabad, India',
  email: 'juttumanikanta52@gmail.com',
  github: 'https://github.com/manikanta9090',
  githubHandle: 'manikanta9090',
  linkedin: 'https://www.linkedin.com/in/juttu-manikanta-767462311/',
  photo: '/images/manikanta-profile.webp',
  photoPosition: 'center 28%',
  availability: 'Open to full-time opportunities and collaborations.',
  introduction:
    'I am a full-stack developer focused on backend engineering, blockchain systems and AI-powered applications. I completed a B.Tech in Computer Science and Engineering with specialisations in Cybersecurity and Blockchain at Centurion University of Technology and Management, and I build projects that connect clean interfaces to reliable systems.',
  background:
    'My work sits between product and infrastructure: React and Next.js interfaces, Node.js, Express and FastAPI services, PostgreSQL and MongoDB data layers, and on-chain flows built with Stellar, Soroban and Solidity. I care about systems that are understandable, testable and honest about their limits.',
  philosophy:
    'Build the smallest complete system, verify it end to end, then improve what the evidence points to. Prefer clear boundaries over clever coupling.',
  interests: [
    'Backend architecture and API design',
    'Retrieval-augmented generation and AI agents',
    'Distributed systems and data modelling',
    'Blockchain infrastructure and smart contracts',
  ],
  learning: [
    'Java and Spring Boot',
    'System design for backend services',
    'Distributed systems fundamentals',
  ],
};

export const education = {
  degree: 'B.Tech Computer Science and Engineering',
  specialisation: 'Cybersecurity & Blockchain',
  institution: 'Centurion University of Technology and Management',
  period: '2022–2026',
  location: 'India',
};

export const focus = {
  building: 'Full-stack and backend engineering projects.',
  learning: 'Java, Spring Boot, system design and backend engineering.',
  exploring: 'Blockchain, AI agents and distributed systems.',
  availability: profile.availability,
};

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  kind: 'Professional' | 'Brand' | 'Internship';
  description: string;
  note?: string;
}

export const experience: ExperienceItem[] = [
  {
    company: 'Square Yards',
    role: 'Graduate Associate',
    period: '2026–Present',
    kind: 'Professional',
    description: 'Current professional role at Square Yards.',
    note: 'Business-side role; software engineering work is documented under Projects.',
  },
  {
    company: 'Young Compete',
    role: 'Brand Executive / Campus Ambassador',
    period: '2025',
    kind: 'Brand',
    description: 'Brand representation and campus engagement.',
  },
  {
    company: 'AECC Global',
    role: 'Marketing Intern',
    period: '2025',
    kind: 'Internship',
    description: 'Marketing internship.',
  },
];

export interface AchievementItem {
  title: string;
  placement: string;
  context: string;
  project?: string;
}

export const achievements: AchievementItem[] = [
  {
    title: 'Stellar Web3 Hackathon',
    placement: '1st place',
    context: 'First place in a Stellar-focused Web3 hackathon.',
  },
  {
    title: 'WeMakeDevs Graph Hacks',
    placement: '12th place',
    context: 'Placed 12th with Agent X, a graph-based DeFi risk investigation project.',
    project: 'Agent X',
  },
  {
    title: 'Colleseum',
    placement: '22nd place',
    context: 'Placed 22nd with a hosteller-focused project.',
  },
  {
    title: 'Superteam',
    placement: '21st place',
    context: 'Placed 21st in a Superteam challenge.',
  },
];

export interface SkillGroup {
  category: string;
  summary: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    summary: 'Languages used across backend services, scripts and smart contracts.',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'Rust', 'SQL'],
  },
  {
    category: 'Frontend',
    summary: 'Interface engineering with a focus on responsive product surfaces.',
    skills: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    summary: 'APIs, services and server-side application logic.',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Rust Axum'],
  },
  {
    category: 'Databases',
    summary: 'Relational, document, embedded and vector data stores.',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'SQLite',
      'Firebase',
      'Supabase',
      'FalkorDB',
      'ChromaDB',
    ],
  },
  {
    category: 'Tools',
    summary: 'Development, testing and delivery workflow.',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Playwright'],
  },
  {
    category: 'Web3',
    summary: 'On-chain application development and wallet flows.',
    skills: ['Solidity', 'Ethereum', 'IPFS', 'Stellar', 'Soroban'],
  },
];

export interface ReadingItem {
  title: string;
  author: string;
  topic: string;
  href: string;
  note: string;
}

export const readingList: ReadingItem[] = [
  {
    title: 'The Rust Programming Language',
    author: 'Steve Klabnik & Carol Nichols',
    topic: 'Rust',
    href: 'https://doc.rust-lang.org/book/',
    note: 'Ownership, borrowing and the patterns behind reliable Rust services.',
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    topic: 'System design',
    href: 'https://dataintensive.net/',
    note: 'Storage engines, replication, partitioning and distributed systems trade-offs.',
  },
  {
    title: 'PostgreSQL Documentation',
    author: 'PostgreSQL Global Development Group',
    topic: 'Databases',
    href: 'https://www.postgresql.org/docs/',
    note: 'Reference for schema design, indexing, transactions and query planning.',
  },
  {
    title: 'React Documentation',
    author: 'Meta',
    topic: 'Frontend',
    href: 'https://react.dev/',
    note: 'Component model, state, effects and modern React patterns.',
  },
  {
    title: 'Next.js Documentation',
    author: 'Vercel',
    topic: 'Frontend',
    href: 'https://nextjs.org/docs',
    note: 'App Router, server and client components, rendering and deployment.',
  },
  {
    title: 'Node.js Documentation',
    author: 'OpenJS Foundation',
    topic: 'Backend',
    href: 'https://nodejs.org/docs/latest/api/',
    note: 'Runtime APIs, streams, async behaviour and server-side modules.',
  },
  {
    title: 'System Design Primer',
    author: 'Donne Martin',
    topic: 'System design',
    href: 'https://github.com/donnemartin/system-design-primer',
    note: 'A structured reference for scaling, caching, queues and consistency.',
  },
  {
    title: 'Solidity Documentation',
    author: 'Ethereum Foundation',
    topic: 'Web3',
    href: 'https://docs.soliditylang.org/',
    note: 'Contract language reference, storage model and security considerations.',
  },
  {
    title: 'Stellar Developers',
    author: 'Stellar Development Foundation',
    topic: 'Web3',
    href: 'https://developers.stellar.org/',
    note: 'Stellar network, Horizon, Soroban and wallet integration guides.',
  },
];

export interface BuildNoteEntry {
  title: string;
  body: string;
  tag: string;
}

export const projectNotes: BuildNoteEntry[] = [
  {
    title: 'SQLite stays authoritative',
    body: 'MindVault commits each knowledge item before indexing starts. ChromaDB is a retrieval index, not the source of truth; stale vectors are discarded when they do not match SQLite.',
    tag: 'MindVault',
  },
  {
    title: 'Deterministic rules beat confident guesses',
    body: "Agent X only flags a wallet when graph evidence contains a circular-transfer path. The language model explains the result, but it does not decide the action.",
    tag: 'Agent X',
  },
  {
    title: 'Keep signing credentials in the wallet',
    body: 'Striver Vault never asks for a Stellar secret key. Freighter signs transactions, and the application only handles the public address, balance and submitted hash.',
    tag: 'Striver Vault',
  },
  {
    title: 'Measure the path users take',
    body: 'HAQMS was an audit exercise: N+1 queries, event-loop blocking, duplicate queue tokens, missing constraints and React memory leaks all needed evidence before fixes.',
    tag: 'HAQMS',
  },
  {
    title: 'Rotate exposed credentials immediately',
    body: 'An earlier public Agent X README contained a database connection URL. It is not reproduced anywhere in this portfolio. Treat that credential as compromised, rotate it, and remove it from repository history.',
    tag: 'Security',
  },
];

export const socialLinks = [
  {
    label: 'GitHub',
    value: '@manikanta9090',
    href: profile.github,
    description: 'Code, experiments and project repositories.',
  },
  {
    label: 'LinkedIn',
    value: 'Juttu Manikanta',
    href: profile.linkedin,
    description: 'Professional background and updates.',
  },
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    description: 'Best route for detailed project or role conversations.',
  },
] as const;
