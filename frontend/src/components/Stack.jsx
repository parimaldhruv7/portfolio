import React from 'react';
import { Cpu, Layers, Server, ShieldCheck, Cloud } from 'lucide-react';
import { skills } from '../data/mock';
import useScrollReveal from '../hooks/useScrollReveal';

const GROUPS = [
  {
    key: 'GenAI & Agents',
    title: 'AGENTIC AI & LLMS',
    icon: Cpu,
    accent: 'from-green/20 to-sky-400/10',
    categories: ['GenAI & Agents'],
  },
  {
    key: 'Frontend',
    title: 'FRONTEND',
    icon: Layers,
    accent: 'from-sky-400/15 to-violet-400/10',
    categories: ['Frontend'],
  },
  {
    key: 'Backend',
    title: 'BACKEND & APIS',
    icon: Server,
    accent: 'from-violet-400/15 to-green/10',
    categories: ['Backend'],
  },
  {
    key: 'DataSecurity',
    title: 'DATABASE & SECURITY',
    icon: ShieldCheck,
    accent: 'from-emerald-400/15 to-cyan-400/10',
    categories: ['Database', 'Security'],
  },
  {
    key: 'Cloud',
    title: 'CLOUD & DEVOPS',
    icon: Cloud,
    accent: 'from-cyan-400/15 to-indigo-400/10',
    categories: ['Cloud & DevOps'],
  },
];

const Stack = () => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section id="stack" className="py-24 px-6 sm:px-10 lg:px-24 xl:px-32 max-w-6xl mx-auto">
      <div ref={ref} className={`reveal-on-scroll ${isRevealed ? 'is-revealed' : ''}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-green mb-3">
          ● The Stack
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold text-slate-lightest mb-4">
          Tools I <span className="ai-gradient-text">work with</span>
        </h2>
        <p className="text-slate max-w-xl mb-12 text-base leading-relaxed">
          Production-tested across GenAI assistants, RAG pipelines, fintech dashboards, and
          real-time telecom platforms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GROUPS.map((group) => {
            const Icon = group.icon;
            const items = skills.filter((s) => group.categories.includes(s.category));
            return (
              <div
                key={group.key}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                }}
                className={`spotlight-card rounded-xl border border-navy-lightest bg-gradient-to-br ${group.accent} bg-navy-light/70 backdrop-blur-sm p-6 transition-all duration-300 hover:border-green/50 hover:-translate-y-1`}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="p-2 rounded-lg bg-navy border border-navy-lightest text-green">
                    <Icon size={16} />
                  </span>
                  <h3 className="font-mono text-xs tracking-wider text-slate-lightest">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg bg-navy/80 border border-navy-lightest text-xs font-mono text-slate-light transition-colors duration-200 hover:border-green/60 hover:text-green"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stack;
