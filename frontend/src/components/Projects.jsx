import React, { useState, useEffect, useRef } from 'react';
import { Folder, ExternalLink, Zap, Sparkles, ArrowRight, Play, Terminal } from 'lucide-react';
import { projectsData } from '../data/mock';
import useScrollReveal from '../hooks/useScrollReveal';

const PIPELINE_STEPS = [
  { label: 'User Query', sub: 'React.js UI' },
  { label: 'RAG Retrieval', sub: 'Embeddings + Vector DB' },
  { label: 'Tool-Calling Agent', sub: 'OpenAI + LangChain' },
  { label: 'API Orchestration', sub: 'Python + NestJS' },
  { label: 'Grounded Output', sub: 'Content & Progress' },
];

const DEMO_SCENARIOS = [
  {
    id: 'study',
    label: 'Generate RAG Study Plan',
    prompt: '"Build a 2-week LangChain + RAG roadmap for my SkillGenix cohort"',
    traces: [
      'POST /api/agent/query  { user_id: "stu_402", intent: "study_plan" }',
      'vector.search(top_k=4) → matched 4 curriculum chunks (score 0.91)',
      'agent.select_tool("generate_roadmap", { weeks: 2, level: "mid" })',
      'nestjs.syncProgress() → persisted 14 milestones in PostgreSQL',
      'response: Grounded 2-week plan with citations & quiz checkpoints (640ms)',
    ],
  },
  {
    id: 'billing',
    label: 'Check Telecom Bill',
    prompt: '"Why did my March telecom bill increase by $18?"',
    traces: [
      'POST /api/assistant/chat  { acct: "VCR-8841", channel: "web" }',
      'vector.search("roaming_tariff_2026") → retrieved 3 policy clauses',
      'agent.select_tool("get_live_usage", { month: "2026-03" })',
      'billing_api.fetchInvoice() → +4.2 GB international roaming ($18.00)',
      'response: Explained $18 roaming charge + offered $10 travel add-on (510ms)',
    ],
  },
  {
    id: 'payments',
    label: 'Verify Payment Status',
    prompt: '"Did merchant settlement #PP-9021 clear today?"',
    traces: [
      'POST /api/fintech/assist  { merchant: "PP-9021", auth: "JWT+RBAC" }',
      'vector.search("settlement_sla_rules") → T+1 clearing policy',
      'agent.select_tool("query_settlement_ledger", { ref: "PP-9021" })',
      'ledger_api.status() → CLEARED · ₹1,42,500 · UTR #HDFC992817',
      'response: Confirmed cleared settlement with UTR & receipt link (420ms)',
    ],
  },
];

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const ProjectCard = ({ project, index = 0 }) => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
      className={`spotlight-card reveal-on-scroll ${isRevealed ? 'is-revealed' : ''} group relative bg-navy-light/80 backdrop-blur-sm border border-navy-lightest hover:border-green/50 rounded-xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)]`}
    >
      <div className="relative h-44 overflow-hidden bg-navy-lightest">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-lightest via-navy-light to-navy">
            <Folder size={40} className="text-green/60" />
          </div>
        )}
        <div className="absolute inset-0 bg-navy/45 group-hover:bg-navy/10 transition-colors duration-300" />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/85 border border-navy-lightest font-mono text-[10px] text-green">
          {project.domain}
        </span>
        {project.url && project.url !== '#' && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} live site`}
            className="absolute top-3 right-3 p-2 rounded-full bg-navy/80 text-slate-lightest hover:text-green hover:bg-navy transition-all duration-300"
          >
            <ExternalLink size={15} />
          </a>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-slate-lightest text-lg font-semibold mb-2 group-hover:text-green transition-colors duration-300">
          {project.name}
        </h3>
        <p className="text-slate text-sm leading-relaxed mb-4">{project.description}</p>

        <div className="flex items-start gap-2 mb-4 text-xs text-amber-300/90">
          <Zap size={14} className="flex-shrink-0 mt-0.5 text-amber-400" />
          <span>{project.impact}</span>
        </div>

        <ul className="flex flex-wrap gap-x-2.5 gap-y-1.5 mt-auto pt-4 border-t border-navy-lightest/60 m-0 p-0 list-none font-mono text-[11px] text-slate">
          {project.techStack.map((tech) => (
            <li key={tech} className="transition-colors duration-200 hover:text-green">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai', label: 'GenAI & Agents' },
  { id: 'fintech', label: 'Fintech' },
  { id: 'telecom', label: 'Telecom' },
  { id: 'ai_enterprise', label: 'IoT & Enterprise' },
  { id: 'crm', label: 'E-Commerce' },
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);
  const heroProject = projectsData.genai[0];
  const scenario = DEMO_SCENARIOS[scenarioIdx];

  const runSimulation = (idx = scenarioIdx) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setScenarioIdx(idx);
    setActiveStep(0);
    setIsRunning(true);
    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= PIPELINE_STEPS.length) {
        clearInterval(timerRef.current);
        setIsRunning(false);
      } else {
        setActiveStep(step);
      }
    }, 650);
  };

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const allProjects = [
    ...projectsData.genai,
    ...projectsData.fintech,
    ...projectsData.telecom,
    ...projectsData.ai_enterprise,
    ...projectsData.crm,
  ];

  const visibleProjects =
    activeTab === 'all' ? allProjects : projectsData[activeTab] || [];

  return (
    <section id="projects" className="py-24 px-6 sm:px-10 lg:px-24 xl:px-32 max-w-6xl mx-auto">
      <h2 className="numbered-heading" data-number="3">
        Some Things I've Built
      </h2>
      <p className="text-slate max-w-2xl -mt-6 mb-12">
        Production GenAI, RAG, and full-stack applications I've shipped across fintech, telecom,
        e-learning, and enterprise domains—built for scale, speed, and real-world usage.
      </p>

      {/* Featured AI Case Study with Architecture Flow */}
      {heroProject && (
        <div className="mb-14 rounded-2xl border border-green/35 bg-gradient-to-br from-navy-light/95 via-navy-light/80 to-navy p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(2,12,27,0.9)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-green">
              <Sparkles size={14} /> 01 · FEATURED AI SYSTEM
            </span>
            {heroProject.url && heroProject.url !== '#' && (
              <a
                href={heroProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-lightest hover:text-green transition-colors"
              >
                Visit live <ExternalLink size={13} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-6">
            <div className="lg:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-bold text-off-white mb-3">
                {heroProject.name}
              </h3>
              <p className="text-slate text-sm sm:text-base leading-relaxed mb-4">
                {heroProject.description}
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {heroProject.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-navy border border-navy-lightest text-slate-light"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {heroProject.image && (
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-navy-lightest">
                <img
                  src={heroProject.image}
                  alt={heroProject.name}
                  className="w-full h-48 object-cover object-top"
                />
              </div>
            )}
          </div>

          {/* Interactive System Architecture Flow */}
          <div className="pt-5 border-t border-navy-lightest/80">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate">
                Interactive Agent / RAG Flow · Click a prompt or step
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {DEMO_SCENARIOS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => runSimulation(i)}
                    className={`px-2.5 py-1 rounded-full font-mono text-[11px] border transition-colors ${
                      scenarioIdx === i
                        ? 'bg-green/15 border-green/60 text-green'
                        : 'bg-navy border-navy-lightest text-slate hover:border-green/40 hover:text-slate-lightest'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => runSimulation(scenarioIdx)}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] bg-green text-navy font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  <Play size={10} /> {isRunning ? 'Running…' : 'Run'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              {PIPELINE_STEPS.map((step, idx) => {
                const isCurrent = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <React.Fragment key={step.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (timerRef.current) clearInterval(timerRef.current);
                        setIsRunning(false);
                        setActiveStep(idx);
                      }}
                      className={`px-3 py-2 rounded-lg text-left border transition-all duration-300 ${
                        isCurrent
                          ? 'bg-green/15 border-green shadow-[0_0_20px_-4px_rgba(100,255,218,0.5)] scale-[1.02]'
                          : isDone
                          ? 'bg-navy border-green/40'
                          : 'bg-navy border-navy-lightest hover:border-green/40'
                      }`}
                    >
                      <p className="font-mono text-xs text-green font-medium">{step.label}</p>
                      <p className="text-[11px] text-slate">{step.sub}</p>
                    </button>
                    {idx < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight
                        size={14}
                        className={`hidden sm:block transition-colors ${
                          idx < activeStep ? 'text-green' : 'text-slate/50'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Live Trace Preview */}
            <div className="rounded-xl bg-navy/90 border border-navy-lightest px-4 py-3 font-mono text-xs">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-slate-light">
                  <Terminal size={12} className="text-green" />
                  Prompt: {scenario.prompt}
                </span>
                <span className="text-green shrink-0">
                  Step {activeStep + 1}/{PIPELINE_STEPS.length}
                </span>
              </div>
              <p className="text-green/95 leading-relaxed">
                &gt; {scenario.traces[activeStep]}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all duration-200 border ${
                active
                  ? 'bg-green text-navy border-green font-semibold'
                  : 'bg-navy-light/60 text-slate border-navy-lightest hover:border-green/50 hover:text-slate-lightest'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, i) => (
          <ProjectCard key={`${activeTab}-${project.id}`} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
