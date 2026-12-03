export type ProjectStatusTone = 'complete' | 'live' | 'hackathon' | 'progress' | 'project';

export interface VerifiedProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  stack: string[];
  contribution: string[];
  implementation: string[];
  status: string;
  statusTone: ProjectStatusTone;
  github: string;
  live?: string;
  achievement?: string;
  note?: string;
}

/**
 * Content below is derived from the public repository READMEs and package
 * metadata for each project. It intentionally avoids unverified metrics,
 * dates, prizes and production-readiness claims.
 */
export const verifiedProjects: VerifiedProject[] = [
  {
    id: 'mindvault',
    name: 'MindVault',
    category: 'AI / RAG',
    tagline: 'Personal knowledge base with source-cited retrieval.',
    description:
      'A full-stack knowledge application for saving notes and URLs, indexing them semantically, and asking questions with citations back to the original material.',
    problem:
      'Notes and links become difficult to search and trust at scale. MindVault keeps the original content authoritative while adding semantic retrieval and grounded answers.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'SQLAlchemy',
      'SQLite',
      'ChromaDB',
      'all-MiniLM-L6-v2',
      'Groq',
      'Pytest',
    ],
    contribution: [
      'Built the documented full-stack implementation: three-panel workspace, note and URL ingestion, tokenizer-aware chunking, semantic indexing and source-cited answers.',
      'Kept SQLite as the source of truth and validated every ChromaDB hit against stored chunk metadata before it could reach the language model.',
      'Added backend tests with offline fake embedders and fake language-model providers so ingestion and retrieval can be verified without live credentials.',
    ],
    implementation: [
      'POST /ingest validates and stores an item, then indexes it in a separate transaction so an indexing failure never deletes successfully saved content.',
      'Chunks use a 256-token budget with 60-token overlap, SHA-256 hashes and stable vector IDs; re-indexing unchanged content avoids duplicate vectors.',
      'Retrieval discards vectors whose SQL row is missing, stale, or not marked INDEXED, then builds a bounded context with [1], [2] citations.',
      'Indexing status is reported separately from item status, including indexing_error_code values for embedding or vector-store failures.',
    ],
    status: 'Complete full-stack implementation',
    statusTone: 'complete',
    github: 'https://github.com/manikanta9090/Mindvault',
    live: 'https://mindvault-teal.vercel.app',
    note: 'The README documents a working backend suite and manually verified live queries with a real Groq key. No key is included here.',
  },
  {
    id: 'agent-x',
    name: 'Agent X',
    category: 'Graph / DeFi',
    tagline: 'Automated DeFi risk investigation with graph reasoning.',
    description:
      'A DeFi risk agent that traces wallet transfers, compares current cycles with historical investigations, and produces explainable reports with a deterministic action outcome.',
    problem:
      'Manual wallet investigations are slow and difficult to explain. Agent X turns transfer graphs and prior cases into reproducible evidence for fraud detection and security triage.',
    stack: [
      'Rust',
      'Axum',
      'FalkorDB',
      'MCP',
      'Next.js',
      'TypeScript',
      'Graph algorithms',
    ],
    contribution: [
      'Team project built for WeMakeDevs Graph Hacks. This portfolio does not claim sole authorship of the combined backend and frontend.',
      'The public repository documents the Rust/Axum risk-agent backend and the Next.js graph visualization frontend as one hackathon submission.',
    ],
    implementation: [
      'The agent follows a trace, context-enrichment and comparison pipeline using MCP tools for wallet tracing, related cases and investigation comparison.',
      'Canonical cycle normalization makes circular-transfer paths comparable across different traversal lengths.',
      'A deterministic rule flags a wallet only when the requested data source contains at least one circular-transfer path of 3–6 hops; the language model explains the evidence but does not decide the action.',
      'Reports separate persisted transfer edges from cycle paths so normal on-chain activity is not mistaken for missing evidence.',
    ],
    status: 'Hackathon project · 12th place',
    statusTone: 'hackathon',
    github: 'https://github.com/manikanta9090/wemakedevs',
    achievement: '12th place at WeMakeDevs Graph Hacks',
    note: 'An earlier public README exposed a database connection URL. It is not reproduced in this portfolio. Treat that credential as compromised, rotate it, and remove it from Git history.',
  },
  {
    id: 'striver-vault',
    name: 'Striver Vault',
    category: 'Web3 / Stellar',
    tagline: 'Stellar Testnet wallet with Freighter signing.',
    description:
      'A focused Stellar Testnet wallet that connects to Freighter, displays an XLM balance, and sends XLM to another Stellar account.',
    problem:
      'Learning Stellar transactions is easier with a small, complete wallet flow that keeps signing credentials inside the wallet extension.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Stellar SDK',
      'Freighter Wallet',
      'Stellar Horizon',
    ],
    contribution: [
      'Implemented wallet connection, public-address display, Horizon balance retrieval and the XLM payment flow.',
      'Built transaction construction, Freighter approval, Testnet submission, hash display, balance refresh and wallet error handling.',
      'Kept private and secret keys out of the application; Freighter signs every transaction.',
    ],
    implementation: [
      'The payment flow loads the sender account, builds a payment transaction, requests approval through Freighter and submits the signed transaction to Stellar Testnet.',
      'The application never requests or stores a Stellar secret key.',
      'Current scope is wallet connection, account information, XLM balance and Testnet payments; transaction history and Soroban features are listed as future work.',
    ],
    status: 'Stellar Testnet application',
    statusTone: 'live',
    github: 'https://github.com/manikanta9090/Stellar-Striver-Vault',
    achievement: 'Stellar Web3 Hackathon · 1st place',
  },
  {
    id: 'haqms',
    name: 'HAQMS',
    category: 'Full-stack / Audit',
    tagline: 'Hospital appointment and queue management, hardened.',
    description:
      'A hospital appointment and queue management system covering patients, physicians, reception, doctor worklists and administrative reporting.',
    problem:
      'Hospital workflows need appointment booking, queue tokens, role-based access and reporting without double-booking or duplicate queue numbers under concurrent check-ins.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker Compose'],
    contribution: [
      'Hardened and extended an existing evaluation codebase rather than building the platform from scratch.',
      'Security work: parameterized the vulnerable search query, corrected JWT signing and verification, and enforced role authorization on admin actions.',
      'Backend work: removed N+1 queries, parallelised sequential async database calls, replaced in-memory pagination with SQL pagination and fixed the slow reporting path.',
      'Concurrency and data work: fixed duplicate queue tokens with transaction-safe assignment, added a constraint against double-booking a physician slot, and added indices for foreign keys and status filters.',
      'Frontend work: fixed the public queue-board memory leak, reduced unnecessary list re-renders, made blank medical histories render safely, and completed the missing patient history-records page.',
    ],
    implementation: [
      'The project includes seeded administrator, receptionist and doctor accounts for end-to-end workflow testing.',
      'Queue tokens are assigned atomically so concurrent direct check-ins cannot produce duplicates.',
      'Database constraints and indices protect appointment integrity and keep list and status queries responsive under load.',
    ],
    status: 'Engineering evaluation project · live demo',
    statusTone: 'live',
    github: 'https://github.com/manikanta9090/HAQMS',
    live: 'https://haqms-mocha.vercel.app',
    note: 'The README describes the repository as a deliberately imperfect evaluation application, not a production hospital deployment.',
  },
  {
    id: 'centralized-exchange',
    name: 'Centralized Exchange',
    category: 'Backend / Fintech',
    tagline: 'Exchange backend foundations in Bun and PostgreSQL.',
    description:
      'An early-stage centralized cryptocurrency exchange backend following a real-world service architecture, built with Bun, TypeScript, Express, PostgreSQL and Prisma.',
    problem:
      'Exchange systems need a reliable service foundation before matching, order books, streaming and settlement can be added safely.',
    stack: ['Bun', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Docker'],
    contribution: [
      'Initialised the Bun project, configured the Express server and connected PostgreSQL through Docker and Prisma.',
      'Implemented the health-check endpoint and the repository structure for the next backend layers.',
    ],
    implementation: [
      'Current progress is the service foundation and health endpoint; authentication, JWT authorization, matching engine, order book, trade execution, Redis pub/sub, WebSocket streaming and the frontend dashboard remain on the roadmap.',
      'The repository documents the intended architecture instead of claiming completed trading functionality.',
    ],
    status: 'In progress · backend foundation',
    statusTone: 'progress',
    github: 'https://github.com/manikanta9090/Centralized-exchange',
  },
  {
    id: 'face-voting',
    name: 'AI Face Recognition Voting',
    category: 'Full-stack / ML',
    tagline: 'University voting with face-based voter verification.',
    description:
      'A university-level voting application that authenticates voters with face recognition and a university ID before allowing one vote per election.',
    problem:
      'Student elections need a more accountable identity check than a shared link, while still giving administrators a clear way to manage candidates, elections and results.',
    stack: [
      'React',
      'Firebase Auth',
      'Firestore',
      'Firebase Storage',
      'face-api.js',
      'react-webcam',
      'Leaflet',
      'jsPDF',
      'EmailJS',
    ],
    contribution: [
      'Implemented the documented voter and candidate registration flows with webcam face capture.',
      'Built face-recognition login, one-time vote tracking, candidate profiles, admin election management and PDF result export.',
      'Added the complaint and idea submission module, voting-location map integration and election rules screens.',
    ],
    implementation: [
      'face-api.js models power browser-side face recognition after voter registration.',
      'Firebase handles authentication, Firestore records and image storage.',
      'The admin flow controls candidate registration, election start and result review; voters are identified before the ballot is shown.',
    ],
    status: 'University project',
    statusTone: 'project',
    github: 'https://github.com/manikanta9090/FACE-RECOGNITION-VOTING-WEB-APPLICATION',
  },
  {
    id: 'chatgpt-clone',
    name: 'ChatGPT Clone',
    category: 'AI / Full-stack',
    tagline: 'Multi-provider AI chat with persistent history.',
    description:
      'A full-stack AI chatbot with Firebase authentication, persistent chat history and a multi-provider backend that can fall back between AI services.',
    problem:
      'A chat product needs identity, conversation memory and resilience when one model provider is unavailable.',
    stack: [
      'React',
      'Tailwind CSS',
      'Framer Motion',
      'Firebase Auth',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Gemini',
      'Groq',
      'OpenRouter',
    ],
    contribution: [
      'Built email/password and Google authentication, the chat interface, conversation history and chat deletion.',
      'Implemented context-aware conversations and the multi-provider architecture with Gemini, Groq fallback and OpenRouter support.',
      'Added the profile and settings surfaces, file-upload UI, voice-input UI and responsive SaaS layout.',
    ],
    implementation: [
      'Firebase handles authentication while MongoDB Atlas stores chat history.',
      'The backend selects an AI provider and falls back when the primary provider is unavailable.',
      'The interface is deployed on Vercel with the backend on Render, as documented in the repository.',
    ],
    status: 'Live demo · learning-focused build',
    statusTone: 'live',
    github: 'https://github.com/manikanta9090/Chat-gpt-clone',
    live: 'https://chat-gpt-clone-dchy.vercel.app',
  },
  {
    id: 'paytm-wallet',
    name: 'Paytm Fintech Wallet',
    category: 'Fintech / Full-stack',
    tagline: 'Wallet flows, P2P transfers and live market data.',
    description:
      'A fintech wallet application built with Next.js, Prisma and PostgreSQL, covering balances, bank top-ups, peer-to-peer transfers, transaction history and a live market dashboard.',
    problem:
      'A wallet experience has to make money movement understandable: balance state, transfer confirmation, transaction history and market context all need to agree.',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL', 'NextAuth', 'React Icons'],
    contribution: [
      'Implemented wallet balance management, add-money-via-bank, peer-to-peer transfers and transaction history.',
      'Built the live market dashboard for USD, EUR, BTC, NIFTY and SENSEX alongside the Paytm-style interface.',
      'Modelled the data layer with Prisma and PostgreSQL and added authentication with NextAuth.',
    ],
    implementation: [
      'Prisma and PostgreSQL back the wallet and transaction records.',
      'The dashboard combines wallet actions with a market widget so users can move between account state and market context.',
      'No public deployment is listed in the repository README.',
    ],
    status: 'Personal full-stack project',
    statusTone: 'project',
    github: 'https://github.com/manikanta9090/Paytm',
  },
];

export const projectById = Object.fromEntries(
  verifiedProjects.map((project) => [project.id, project]),
) as Record<string, VerifiedProject>;
