import React from 'react';
import { highlightSkills, personalInfo } from '../data/mock';
import Logo from './Logo';
import useScrollReveal from '../hooks/useScrollReveal';

// This file renders the About section (id="about").
const About = () => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section id="about" className="py-24 px-6 sm:px-10 lg:px-24 xl:px-32 max-w-4xl mx-auto">
      <h2 className="numbered-heading" data-number="1">
        About Me
      </h2>

      <div
        ref={ref}
        className={`reveal-on-scroll ${isRevealed ? 'is-revealed' : ''} grid grid-cols-1 md:grid-cols-5 gap-10`}
      >
        <div className="md:col-span-3 space-y-4 text-slate leading-relaxed">
          <p>
            Hello! I'm <span className="text-slate-lightest font-medium">{personalInfo.name}</span>, a{' '}
            {personalInfo.title.toLowerCase()} based in {personalInfo.location}. I build production
            RAG systems and LLM agents, and the React.js, Next.js, and Node.js products around them,
            so AI features work for real users, not just in demos.
          </p>
          <p>
            Over 4+ years I've shipped fintech, telecom, and e-learning platforms. My recent work
            includes <span className="text-slate-lightest">SkillGenix</span>, an AI learning platform with
            multi-step tool-calling agents, and GenAI assistants on live telecom usage and payment data.
            I care about grounded answers, secure architecture, and interfaces that feel effortless to use.
          </p>
          <p>Here are the tools I use most right now:</p>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 p-0 list-none font-mono text-sm">
            {highlightSkills.map((skill) => (
              <li
                key={skill}
                className="group relative pl-5 text-slate transition-colors duration-200 hover:text-slate-lightest"
              >
                <span className="absolute left-0 transition-transform duration-200 text-green group-hover:translate-x-1">
                  ▹
                </span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 flex items-start justify-center md:justify-end">
          <div className="relative w-full max-w-[260px] group">
            <div className="absolute inset-0 border-2 border-green rounded translate-x-3.5 translate-y-3.5 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            <div className="relative bg-green/10 border border-green/30 rounded aspect-square flex flex-col items-center justify-center text-center p-6">
              <Logo size={96} />
              <span className="mt-4 text-xs font-mono text-slate">
                {personalInfo.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
