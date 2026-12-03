import type { IconType } from 'react-icons';
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiFileText,
  FiFolder,
  FiGithub,
  FiGlobe,
  FiGrid,
  FiLinkedin,
  FiMail,
  FiTerminal,
  FiUser,
} from 'react-icons/fi';
import type { AppId } from '@/lib/desktop/types';

export const APP_ICONS: Record<AppId, IconType> = {
  about: FiUser,
  experience: FiBriefcase,
  projects: FiFolder,
  skills: FiCode,
  achievements: FiAward,
  reading: FiBookOpen,
  resume: FiFileText,
  terminal: FiTerminal,
  contact: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
  notes: FiGrid,
  socials: FiGlobe,
};

export const DOCK_APP_IDS: AppId[] = [
  'about',
  'experience',
  'projects',
  'skills',
  'achievements',
  'reading',
  'resume',
  'terminal',
  'contact',
  'github',
  'linkedin',
];

export const LAUNCHER_APP_IDS: AppId[] = [...DOCK_APP_IDS, 'notes'];
