import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Copy, Check } from 'lucide-react';
import axios from 'axios';
import { personalInfo } from '../data/mock';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const SUGGESTIONS = [
  "What's your RAG & LLM Agent experience?",
  'Tell me about SkillGenix',
  'What tech stack do you use?',
  'How can we work together?',
];

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Parimal's AI assistant. Ask me about his GenAI projects, RAG pipelines, full-stack experience, or availability.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setShowHint(false);
    };
    window.addEventListener('open-ai-chat', onOpen);
    const hideTimer = setTimeout(() => setShowHint(false), 7000);
    return () => {
      window.removeEventListener('open-ai-chat', onOpen);
      clearTimeout(hideTimer);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  useEffect(() => {
    if (open && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    if (!BACKEND_URL) {
      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          text: `The AI assistant is offline right now. You can reach Parimal directly at ${personalInfo.email} or use the Contact form below.`,
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(`${BACKEND_URL}/api/chat`, {
        message: trimmed,
        history: nextMessages.slice(-6).map((m) => ({ role: m.role, content: m.text })),
      });
      setMessages([
        ...nextMessages,
        { role: 'assistant', text: res.data.reply || 'No response received.' },
      ]);
    } catch (err) {
      const detail =
        err.response?.data?.detail ||
        `Assistant is currently offline. Email ${personalInfo.email} directly!`;
      setMessages([...nextMessages, { role: 'assistant', text: detail }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] rounded-2xl border border-navy-lightest bg-navy/95 backdrop-blur-xl shadow-[0_20px_60px_-15px_rgba(2,12,27,0.95)] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-navy-lightest bg-navy-light/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-green/15 border border-green/40 flex items-center justify-center text-green">
                <Sparkles size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-lightest leading-tight">
                  Ask Parimal's AI
                </p>
                <p className="text-[11px] font-mono text-green">Powered by Claude · Resume-grounded</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={copyEmail}
                title="Copy Parimal's email"
                aria-label="Copy email"
                className="p-1.5 rounded-lg text-slate hover:text-green hover:bg-navy-lightest/50 transition-colors"
              >
                {copied ? <Check size={15} className="text-green" /> : <Copy size={15} />}
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="p-1.5 rounded-lg text-slate hover:text-slate-lightest hover:bg-navy-lightest/50 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="p-4 h-72 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-green text-navy font-medium'
                      : 'bg-navy-light border border-navy-lightest text-slate-lightest'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl px-3.5 py-2.5 bg-navy-light border border-navy-lightest flex items-center gap-1.5">
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-green" />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-green" />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-green" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-navy-lightest bg-navy-light/70 text-slate-light hover:border-green/60 hover:text-green transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-navy-lightest bg-navy-light/60 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, availability…"
              className="flex-1 bg-navy border border-navy-lightest rounded-lg px-3 py-2 text-xs text-slate-lightest placeholder-slate/60 focus:outline-none focus:border-green"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2 rounded-lg bg-green text-navy hover:opacity-90 disabled:opacity-40 transition-opacity"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {!open && showHint && (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setShowHint(false);
          }}
          className="mb-2.5 ml-auto block px-3 py-1.5 rounded-xl bg-navy-light/95 border border-green/40 text-[11px] font-mono text-slate-lightest shadow-lg hover:border-green transition-colors"
        >
          Ask about my RAG &amp; Next.js work →
        </button>
      )}

      <button
        onClick={() => {
          setOpen((v) => !v);
          setShowHint(false);
        }}
        aria-label="Toggle AI Assistant"
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-navy-light border border-green/50 text-slate-lightest shadow-[0_10px_30px_-10px_rgba(100,255,218,0.35)] hover:border-green hover:-translate-y-0.5 transition-all duration-300"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green" />
        </span>
        <MessageSquare size={16} className="text-green" />
        <span className="font-mono text-xs font-medium">Ask my AI</span>
      </button>
    </div>
  );
};

export default ChatWidget;
