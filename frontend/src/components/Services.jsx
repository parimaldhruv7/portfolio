import React from 'react';
import { Bot, Rocket, Plug, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/mock';
import useScrollReveal from '../hooks/useScrollReveal';

const OFFERS = [
  {
    number: '01',
    icon: Bot,
    title: 'Production RAG & LLM Agents',
    tagline: 'Grounded AI that actually ships',
    description:
      'Document-grounded RAG pipelines, multi-step tool-calling agents, prompt guardrails, and streaming UIs built with OpenAI / Claude, LangChain, Python, and vector databases.',
    bullets: ['Citations & grounded answers', 'Tool-calling & workflow automation', 'Latency & token optimization'],
  },
  {
    number: '02',
    icon: Rocket,
    title: 'Next.js & Node.js MVPs',
    tagline: 'Fixed-scope v1 for funded startups',
    description:
      'End-to-end React, Next.js, TypeScript, and Node.js / NestJS web apps—auth, RBAC, dashboards, database design, and cloud deployment in 4–6 week sprints.',
    bullets: ['Clean TypeScript architecture', 'JWT / OAuth2 & role-based access', 'AWS / Azure / Vercel CI/CD'],
  },
  {
    number: '03',
    icon: Plug,
    title: 'AI + Payment & Telecom Integrations',
    tagline: 'Connect AI to live business data',
    description:
      'Integrate live payment, billing, CRM, and telecom APIs with real-time WebSocket/GraphQL dashboards and AI assistants that answer live customer & ops queries.',
    bullets: ['REST, GraphQL & WebSockets', 'Live usage & billing assistants', 'AES-256 & production security'],
  },
];

const Services = () => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section id="services" className="py-24 px-6 sm:px-10 lg:px-24 xl:px-32 max-w-6xl mx-auto">
      <div ref={ref} className={`reveal-on-scroll ${isRevealed ? 'is-revealed' : ''}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-green mb-3">
          ● Services
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-lightest mb-3">
              How I can <span className="ai-gradient-text">help you ship</span>
            </h2>
            <p className="text-slate max-w-xl text-base">
              Honest scoping upfront. Focused on measurable outcomes for founders, CTOs, and engineering teams.
            </p>
          </div>
          <a
            href={personalInfo.bookingUrl}
            target={personalInfo.bookingUrl.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-green hover:underline shrink-0"
          >
            Book a 20-min intro call <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFERS.map((offer) => {
            const Icon = offer.icon;
            return (
              <article
                key={offer.number}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                }}
                className="spotlight-card group rounded-xl border border-navy-lightest bg-navy-light/70 backdrop-blur-sm p-6 flex flex-col transition-all duration-300 hover:border-green/50 hover:-translate-y-1.5 shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="p-2.5 rounded-lg bg-navy border border-navy-lightest text-green group-hover:border-green/50 transition-colors">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-xs text-slate">{offer.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-lightest mb-1 group-hover:text-green transition-colors">
                  {offer.title}
                </h3>
                <p className="font-mono text-xs text-green/80 mb-3">{offer.tagline}</p>
                <p className="text-slate text-sm leading-relaxed mb-5">{offer.description}</p>
                <ul className="mt-auto pt-4 border-t border-navy-lightest/70 space-y-2 m-0 p-0 list-none font-mono text-xs text-slate-light">
                  {offer.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="text-green">▹</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
