import type { AppId, Size } from './types';

export interface AppMeta {
  id: AppId;
  title: string;
  code: string;
  glyph: string;
  defaultSize: Size;
  minSize: Size;
  description: string;
  defaultPlacement?: 'center';
}

export const APP_META: Record<AppId, AppMeta> = {
  about: {
    id: 'about',
    title: 'About Me',
    code: 'ABT',
    glyph: 'MJ',
    defaultSize: { w: 640, h: 560 },
    minSize: { w: 360, h: 320 },
    description: 'Profile, background and current focus.',
    defaultPlacement: 'center',
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    code: 'PRJ',
    glyph: 'PR',
    defaultSize: { w: 860, h: 610 },
    minSize: { w: 460, h: 340 },
    description: 'Verified engineering work and repositories.',
    defaultPlacement: 'center',
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    code: 'EXP',
    glyph: 'EX',
    defaultSize: { w: 700, h: 540 },
    minSize: { w: 400, h: 300 },
    description: 'Professional experience timeline.',
    defaultPlacement: 'center',
  },
  achievements: {
    id: 'achievements',
    title: 'Achievements',
    code: 'ACH',
    glyph: 'AC',
    defaultSize: { w: 760, h: 560 },
    minSize: { w: 420, h: 320 },
    description: 'Hackathon placements and recognition.',
    defaultPlacement: 'center',
  },
  skills: {
    id: 'skills',
    title: 'Technical Skills',
    code: 'SKL',
    glyph: 'SK',
    defaultSize: { w: 740, h: 570 },
    minSize: { w: 400, h: 320 },
    description: 'Technologies grouped by discipline.',
    defaultPlacement: 'center',
  },
  resume: {
    id: 'resume',
    title: 'Resume',
    code: 'RES',
    glyph: 'CV',
    defaultSize: { w: 660, h: 530 },
    minSize: { w: 400, h: 300 },
    description: 'Resume status and current PDF availability.',
    defaultPlacement: 'center',
  },
  notes: {
    id: 'notes',
    title: 'Build Notes',
    code: 'NTS',
    glyph: 'NT',
    defaultSize: { w: 700, h: 540 },
    minSize: { w: 400, h: 300 },
    description: 'Engineering decisions derived from project documentation.',
    defaultPlacement: 'center',
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    code: 'TRM',
    glyph: '>_',
    defaultSize: { w: 760, h: 480 },
    minSize: { w: 440, h: 300 },
    description: 'Command-driven desktop navigation.',
    defaultPlacement: 'center',
  },
  reading: {
    id: 'reading',
    title: 'Reading List',
    code: 'RDL',
    glyph: 'RD',
    defaultSize: { w: 700, h: 570 },
    minSize: { w: 400, h: 320 },
    description: 'Verified technical references.',
    defaultPlacement: 'center',
  },
  github: {
    id: 'github',
    title: 'GitHub',
    code: 'GIT',
    glyph: 'GH',
    defaultSize: { w: 880, h: 630 },
    minSize: { w: 480, h: 340 },
    description: 'Contribution heatmap and repository links.',
    defaultPlacement: 'center',
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    code: 'CTC',
    glyph: '@',
    defaultSize: { w: 600, h: 530 },
    minSize: { w: 360, h: 300 },
    description: 'Email and direct professional links.',
    defaultPlacement: 'center',
  },
  socials: {
    id: 'socials',
    title: 'Social Links',
    code: 'SOC',
    glyph: 'LN',
    defaultSize: { w: 620, h: 530 },
    minSize: { w: 360, h: 300 },
    description: 'Verified public profiles.',
    defaultPlacement: 'center',
  },
  linkedin: {
    id: 'linkedin',
    title: 'LinkedIn',
    code: 'LIN',
    glyph: 'in',
    defaultSize: { w: 620, h: 500 },
    minSize: { w: 360, h: 300 },
    description: 'Professional profile and experience.',
    defaultPlacement: 'center',
  },
};

export const APP_IDS = Object.keys(APP_META) as AppId[];
