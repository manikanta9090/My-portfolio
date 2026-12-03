'use client';

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import {
  achievements,
  experience,
  profile,
  skillGroups,
} from '@/data/site';
import { verifiedProjects } from '@/data/verified-projects';
import { useWindowManager } from '../WindowManagerProvider';

type LineKind = 'system' | 'command' | 'output' | 'accent' | 'error';

interface Line {
  id: number;
  kind: LineKind;
  text: string;
}

const HELP = [
  'help          list available commands',
  'whoami        identity and location',
  'about         open the About window',
  'projects      open the project explorer',
  'skills        list skill groups',
  'experience    list professional experience',
  'achievements  list placements',
  'github        open GitHub activity',
  'contact       open contact details',
  'date          current local date and time',
  'clear         clear the terminal',
];

function createBanner(): Line[] {
  return [
    { id: 1, kind: 'system', text: 'MANIKANTA JUTTU / PORTFOLIO SHELL' },
    { id: 2, kind: 'output', text: 'Type "help" to explore. This is a portfolio interface, not an operating-system shell.' },
    { id: 3, kind: 'output', text: '' },
  ];
}

export function TerminalApp() {
  const { openWindow } = useWindowManager();
  const [lines, setLines] = useState<Line[]>(createBanner);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const idRef = useRef(4);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const node = outputRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  const push = (kind: LineKind, text: string) => {
    setLines((current) => [
      ...current,
      ...text.split('\n').map((entry) => ({ id: idRef.current++, kind, text: entry })),
    ]);
  };

  const run = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);

    if (command.toLowerCase() === 'clear') {
      setLines([]);
      return;
    }

    push('command', `manikanta@workstation:~$ ${command}`);

    const [name] = command.toLowerCase().split(/\s+/);

    switch (name) {
      case 'help':
        push('output', HELP.join('\n'));
        break;
      case 'whoami':
        push('accent', profile.name);
        push('output', `${profile.title}\n${profile.location}`);
        break;
      case 'about':
        openWindow('about');
        push('output', `${profile.name} — ${profile.title}\nOpening the About window.`);
        break;
      case 'projects':
        openWindow('projects');
        push(
          'output',
          [
            'Opening the project explorer.',
            ...verifiedProjects.map((project) => `• ${project.name} — ${project.category}`),
          ].join('\n'),
        );
        break;
      case 'skills':
        push(
          'output',
          skillGroups.map((group) => `${group.category}: ${group.skills.join(', ')}`).join('\n'),
        );
        break;
      case 'experience':
        push(
          'output',
          experience
            .map((item) => `${item.role} — ${item.company} (${item.period})`)
            .join('\n'),
        );
        break;
      case 'achievements':
        push(
          'output',
          achievements.map((item) => `${item.title} — ${item.placement}`).join('\n'),
        );
        break;
      case 'github':
        openWindow('github');
        push('output', `Opening GitHub activity.\n${profile.github}`);
        break;
      case 'contact':
        openWindow('contact');
        push(
          'output',
          `Opening contact details.\nEmail: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`,
        );
        break;
      case 'date':
        push(
          'output',
          new Date().toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'medium' }),
        );
        break;
      default:
        push('error', `Command not found: ${command}. Type "help" for available commands.`);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(input);
    setInput('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? '');
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (history.length === 0) return;
      if (historyIndex < 0) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(next);
        setInput(history[next] ?? '');
      }
    }
  };

  return (
    <section
      className="mj-term"
      aria-label="Portfolio terminal"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="mj-term__output" ref={outputRef} aria-live="polite">
        {lines.map((line) => (
          <p key={line.id} className={`mj-term__line mj-term__line--${line.kind}`}>
            {line.text || '\u00a0'}
          </p>
        ))}
      </div>

      <form className="mj-term__form" onSubmit={onSubmit} aria-label="Terminal command input">
        <label htmlFor="mj-terminal-input" className="mj-term__prompt">
          manikanta@workstation:~$
        </label>
        <input
          ref={inputRef}
          id="mj-terminal-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type a command…"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal command"
        />
        <button type="submit" aria-label="Run command">
          ↵
        </button>
      </form>

      <p className="mj-term__hint">Enter runs · ↑ / ↓ history · help</p>
    </section>
  );
}
