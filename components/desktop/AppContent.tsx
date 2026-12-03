'use client';

import type { AppId } from '@/lib/desktop/types';
import { AboutApp } from './apps/AboutApp';
import { AchievementsApp } from './apps/AchievementsApp';
import { ContactApp } from './apps/ContactApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { GithubApp } from './apps/GithubApp';
import { LinkedInApp } from './apps/LinkedInApp';
import { NotesApp } from './apps/NotesApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ReadingApp } from './apps/ReadingApp';
import { ResumeApp } from './apps/ResumeApp';
import { SkillsApp } from './apps/SkillsApp';
import { SocialsApp } from './apps/SocialsApp';
import { TerminalApp } from './apps/TerminalApp';

export function AppContent({ id }: { id: AppId }) {
  switch (id) {
    case 'about':
      return <AboutApp />;
    case 'projects':
      return <ProjectsApp />;
    case 'experience':
      return <ExperienceApp />;
    case 'achievements':
      return <AchievementsApp />;
    case 'skills':
      return <SkillsApp />;
    case 'resume':
      return <ResumeApp />;
    case 'notes':
      return <NotesApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'reading':
      return <ReadingApp />;
    case 'github':
      return <GithubApp />;
    case 'contact':
      return <ContactApp />;
    case 'socials':
      return <SocialsApp />;
    case 'linkedin':
      return <LinkedInApp />;
    default:
      return null;
  }
}
