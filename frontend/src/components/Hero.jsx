import React from 'react';
import { Download, ArrowRight, Calendar } from 'lucide-react';
import { personalInfo } from '../data/mock';
import useTypewriter from '../hooks/useTypewriter';
import profilePhoto from '../assets/profile.webp';

const ROLES = [
  'GenAI & RAG Systems',
  'Multi-Step LLM Agents',
  'Full-Stack Next.js & Node.js',
  'Forward Deployed Engineering',
];

const HERO_STACK = [
  { code: 'AI', label: 'OpenAI · LangChain · RAG' },
  { code: 'Py', label: 'Python · FastAPI' },
  { code: 'NX', label: 'Next.js · React · TS' },
  { code: 'ND', label: 'Node.js · NestJS' },
];

const Hero = () => {
  const typedRole = useTypewriter(ROLES);

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto w-full overflow-hidden"
    >
      {/* Ambient AI glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-green/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[380px] h-[380px] rounded-full bg-violet-500/15 blur-[130px]"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-green/35 bg-green/5 text-green font-mono text-xs mb-6 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
            {personalInfo.availability}
          </div>

          <h1
            className="text-4xl sm:text-6xl font-extrabold text-off-white tracking-tight leading-[1.08] mb-3 animate-fade-in-up"
            style={{ animationDelay: '0.08s' }}
          >
            {personalInfo.name}
          </h1>

          <h2
            className="text-3xl sm:text-5xl font-bold leading-[1.12] mb-6 ai-gradient-text animate-fade-in-up"
            style={{ animationDelay: '0.16s' }}
          >
            builds systems that retrieve, reason, and scale.
          </h2>

          <p
            className="font-mono text-sm sm:text-base text-slate-lightest mb-5 h-6 animate-fade-in-up"
            style={{ animationDelay: '0.22s' }}
          >
            <span className="text-green mr-2">&gt;</span>
            {typedRole}
            <span className="inline-block w-2 h-4 bg-green ml-1 align-middle animate-pulse" />
          </p>

          <p
            className="text-slate text-base sm:text-lg max-w-xl mb-8 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.28s' }}
          >
            Forward Deployed &amp; GenAI Full Stack Engineer with 4+ years shipping production
            RAG pipelines, tool-calling LLM agents, and Next.js / Node.js products across fintech,
            telecom, and e-learning.
          </p>

          <div
            className="flex flex-wrap items-center gap-3.5 animate-fade-in-up"
            style={{ animationDelay: '0.35s' }}
          >
            <button
              onClick={() => scrollToSection('#projects')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-off-white text-navy font-semibold text-sm transition-all duration-300 hover:bg-green hover:-translate-y-0.5 shadow-lg"
            >
              View projects
              <ArrowRight size={15} />
            </button>

            <a
              href={personalInfo.bookingUrl}
              target={personalInfo.bookingUrl.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-green/60 text-green font-mono text-xs sm:text-sm transition-all duration-300 hover:bg-green/10 hover:-translate-y-0.5"
            >
              <Calendar size={14} />
              Book a call
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-navy-lightest bg-navy-light/60 text-slate-lightest font-mono text-xs sm:text-sm transition-all duration-300 hover:border-slate hover:-translate-y-0.5"
            >
              <Download size={14} />
              Resume
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate animate-fade-in-up"
            style={{ animationDelay: '0.42s' }}
          >
            <span>● {personalInfo.location}</span>
            <span>4+ Years Production Experience</span>
            <a
              href="https://github.com/parimaldhruv7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-light hover:text-green transition-colors"
            >
              github.com/parimaldhruv7
            </a>
          </div>
        </div>

        {/* Right column: Portrait + floating AI cards */}
        <div
          className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-in-up"
          style={{ animationDelay: '0.25s' }}
        >
          <div className="relative w-72 sm:w-80">
            {/* Floating availability badge */}
            <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 z-20 px-3.5 py-2 rounded-xl border border-navy-lightest bg-navy/90 backdrop-blur-md shadow-xl font-mono text-[11px] text-slate-lightest">
              <span className="w-2 h-2 rounded-full bg-green" />
              Open to US / UK / Remote
            </div>

            {/* Circular glowing portrait */}
            <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-green via-sky-400 to-violet-500 shadow-[0_0_60px_-15px_rgba(100,255,218,0.45)]">
              <div className="rounded-full overflow-hidden bg-navy aspect-square">
                <img
                  src={profilePhoto}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Floating Tech Stack card */}
            <div className="animate-float relative sm:absolute sm:-bottom-6 sm:-left-10 mt-5 sm:mt-0 z-20 rounded-xl border border-navy-lightest bg-navy/90 backdrop-blur-md p-4 shadow-2xl w-full sm:w-60">
              <p className="font-mono text-[10px] tracking-widest uppercase text-slate mb-2.5">
                Core AI Stack
              </p>
              <ul className="space-y-1.5 m-0 p-0 list-none font-mono text-xs">
                {HERO_STACK.map((item) => (
                  <li key={item.code} className="flex items-center gap-2.5 text-slate-lightest">
                    <span className="w-6 text-green font-semibold">{item.code}</span>
                    <span className="text-slate-light">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
