import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@/components/desktop/ThemeProvider';
import { WindowManagerProvider } from '@/components/desktop/WindowManagerProvider';
import '@/styles/globals.css';
import '@/styles/desktop.css';
import '@/styles/workstation.css';

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Manikanta Juttu — Full Stack & Blockchain Developer',
  description:
    'Portfolio of Manikanta Juttu, a full stack and blockchain developer building production web applications, RAG systems and on-chain tools.',
  openGraph: {
    title: 'Manikanta Juttu — Full Stack & Blockchain Developer',
    description:
      'Portfolio of Manikanta Juttu, a full stack and blockchain developer building production web applications, RAG systems and on-chain tools.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070a10',
};

const themeBootScript = `(function(){try{var t=localStorage.getItem('mj-workstation:theme:v1');if(['midnight','amber','crimson','rust'].indexOf(t)>-1){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" data-theme="midnight" suppressHydrationWarning>
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} bg-background text-text antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <ThemeProvider>
          <WindowManagerProvider>{children}</WindowManagerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
