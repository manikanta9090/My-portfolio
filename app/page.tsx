import type { Metadata } from 'next';
import { Desktop } from '@/components/desktop/Desktop';

export const metadata: Metadata = {
  title: 'Manikanta Juttu — Full-Stack Developer',
  description:
    'An interactive workstation portfolio for Manikanta Juttu: full-stack projects, backend engineering, blockchain work, reading list and verified experience.',
};

export default function Home() {
  return <Desktop />;
}
