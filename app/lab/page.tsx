import type { Metadata } from 'next';
import { PreviewLab } from '@/components/desktop/PreviewLab';

export const metadata: Metadata = {
  title: 'Window Manager Lab · Manikanta Juttu',
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return <PreviewLab />;
}
