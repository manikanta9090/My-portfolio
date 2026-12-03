export type QuoteKind = 'verified' | 'note';

export interface Quote {
  id: string;
  text: string;
  author: string;
  source: string;
  category: string;
  kind: QuoteKind;
}

/**
 * Only quotations with a traceable source are marked as `verified`.
 * Anything written for this portfolio is marked as `note` and attributed to
 * Developer Notes, never to a famous person.
 */
export const quotes: Quote[] = [
  {
    id: 'dijkstra-simplicity',
    text: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
    source: 'EWD498, 1975',
    category: 'Craft',
    kind: 'verified',
  },
  {
    id: 'sicp-readability',
    text: 'Programs must be written for people to read, and only incidentally for machines to execute.',
    author: 'Harold Abelson & Gerald Jay Sussman',
    source: 'Structure and Interpretation of Computer Programs',
    category: 'Craft',
    kind: 'verified',
  },
  {
    id: 'fowler-humans',
    text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    author: 'Martin Fowler',
    source: 'Refactoring: Improving the Design of Existing Code',
    category: 'Craft',
    kind: 'verified',
  },
  {
    id: 'torvalds-code',
    text: 'Talk is cheap. Show me the code.',
    author: 'Linus Torvalds',
    source: 'Linux kernel mailing list, 2000',
    category: 'Engineering',
    kind: 'verified',
  },
  {
    id: 'hoare-intention',
    text: 'The most important property of a program is whether it accomplishes the intention of its user.',
    author: 'C. A. R. Hoare',
    source: 'Structured Programming, 1972',
    category: 'Product',
    kind: 'verified',
  },
  {
    id: 'hoare-simplicity',
    text: 'There are two ways of constructing a software design: One way is to make it so simple that there are obviously no deficiencies, and the other way is to make it so complicated that there are no obvious deficiencies.',
    author: 'C. A. R. Hoare',
    source: 'Turing Award lecture, 1980',
    category: 'Architecture',
    kind: 'verified',
  },
  {
    id: 'lamport-distributed',
    text: 'A distributed system is one in which the failure of a computer you didn’t even know existed can render your own computer unusable.',
    author: 'Leslie Lamport',
    source: 'Notes on distributed systems, 1987',
    category: 'Systems',
    kind: 'verified',
  },
  {
    id: 'note-smallest-testable',
    text: 'Ship the smallest version that can be tested, then let evidence decide what to refine.',
    author: 'Developer Notes',
    source: 'Original build note',
    category: 'Product',
    kind: 'note',
  },
  {
    id: 'note-failure-states',
    text: 'A backend is only as trustworthy as its failure states.',
    author: 'Developer Notes',
    source: 'Original build note',
    category: 'Systems',
    kind: 'note',
  },
  {
    id: 'note-boundaries',
    text: 'Clear boundaries beat clever abstractions.',
    author: 'Developer Notes',
    source: 'Original build note',
    category: 'Architecture',
    kind: 'note',
  },
  {
    id: 'note-edge-case',
    text: 'The bug is usually where the assumptions meet the edge case.',
    author: 'Developer Notes',
    source: 'Original build note',
    category: 'Problem solving',
    kind: 'note',
  },
  {
    id: 'note-learning',
    text: 'Learn the primitives first. Frameworks change faster than the ideas underneath them.',
    author: 'Developer Notes',
    source: 'Original build note',
    category: 'Learning',
    kind: 'note',
  },
];

/**
 * The desktop quote widget rotates through original build notes only, so no
 * famous quotation can be misattributed and no source has to be guessed.
 * Verified quotations remain available in `quotes` for future surfaces.
 */
export const buildNotes: Quote[] = quotes.filter((quote) => quote.kind === 'note');
