import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  Search,
  Sparkles,
  FileText,
  Mail,
  Calendar,
  ArrowRight,
  Check,
  Layers,
  Briefcase,
  FolderKanban,
  User,
  Wrench,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/mock';

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: 'ai-chat',
        label: "Ask Parimal's AI Assistant",
        hint: 'Claude · Resume-grounded',
        group: 'AI & Quick Actions',
        icon: Sparkles,
        run: () => window.dispatchEvent(new CustomEvent('open-ai-chat')),
      },
      {
        id: 'copy-email',
        label: copied ? 'Email copied to clipboard!' : `Copy email (${personalInfo.email})`,
        hint: 'Clipboard',
        group: 'AI & Quick Actions',
        icon: copied ? Check : Mail,
        run: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
        keepOpen: true,
      },
      {
        id: 'resume',
        label: 'Open Resume (PDF)',
        hint: 'New tab',
        group: 'AI & Quick Actions',
        icon: FileText,
        run: () => window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'book-call',
        label: 'Book a 20-min Intro Call',
        hint: 'Schedule',
        group: 'AI & Quick Actions',
        icon: Calendar,
        run: () => {
          if (personalInfo.bookingUrl.startsWith('http')) {
            window.open(personalInfo.bookingUrl, '_blank', 'noopener,noreferrer');
          } else {
            document.querySelector(personalInfo.bookingUrl)?.scrollIntoView({ behavior: 'smooth' });
          }
        },
      },
      {
        id: 'nav-about',
        label: 'Go to About',
        hint: '#about',
        group: 'Navigate',
        icon: User,
        run: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-stack',
        label: 'Go to AI & Tech Stack',
        hint: '#stack',
        group: 'Navigate',
        icon: Layers,
        run: () => document.querySelector('#stack')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-services',
        label: 'Go to Services',
        hint: '#services',
        group: 'Navigate',
        icon: Wrench,
        run: () => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-experience',
        label: 'Go to Experience',
        hint: '#experience',
        group: 'Navigate',
        icon: Briefcase,
        run: () => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-projects',
        label: 'Go to Projects & Live RAG Flow',
        hint: '#projects',
        group: 'Navigate',
        icon: FolderKanban,
        run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-contact',
        label: 'Go to Contact Form',
        hint: '#contact',
        group: 'Navigate',
        icon: Send,
        run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }),
      },
    ],
    [copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  const execute = (action) => {
    if (!action) return;
    action.run();
    if (!action.keepOpen) setOpen(false);
  };

  const handleListKey = (e) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[selected]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-navy/75 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-navy-lightest bg-navy-light/95 shadow-[0_24px_70px_-15px_rgba(2,12,27,0.95)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKey}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-navy-lightest">
          <Search size={16} className="text-green shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to a section…"
            className="flex-1 bg-transparent text-sm text-slate-lightest placeholder-slate/60 focus:outline-none"
          />
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-navy border border-navy-lightest text-slate">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="text-center text-xs font-mono text-slate py-8">
              No matching commands.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => execute(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isActive
                      ? 'bg-green/10 text-slate-lightest border border-green/35'
                      : 'text-slate-light border border-transparent hover:bg-navy/50'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      size={15}
                      className={isActive ? 'text-green shrink-0' : 'text-slate shrink-0'}
                    />
                    <span className="text-sm truncate">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] text-slate">{item.hint}</span>
                    {isActive && <ArrowRight size={13} className="text-green" />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-navy-lightest bg-navy/60 flex items-center justify-between font-mono text-[10px] text-slate">
          <span>↑↓ navigate · ↵ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
