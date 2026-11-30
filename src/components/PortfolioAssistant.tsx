import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
// Type definitions for assistant actions and messages
interface AssistantAction {
  label: string;
  href: string;
  external: boolean;
}
interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { contactLinks } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { timelineTabs } from '../data/timeline';

const starterPrompts = [
  'Show me featured projects',
  'What is his tech stack?',
  'How can I contact him?',
  'View his resume',
];

// Enhanced keyword matching with simple fuzzy logic and synonym support
function includesAny(text: string, keywords: string[]): boolean {
  const normalized = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Simple Levenshtein distance for fuzzy matching
  const levenshtein = (a: string, b: string) => {
    const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
    return matrix[a.length][b.length];
  };

  return keywords.some((keyword: string) => {
    const cleanedKeyword = keyword.toLowerCase().trim();
    if (!cleanedKeyword) return false;
    if (cleanedKeyword.includes(' ')) {
      return normalized.includes(cleanedKeyword);
    }
    // Exact word boundary match
    if (new RegExp(`\\b${escapeRegExp(cleanedKeyword)}\\b`).test(normalized)) {
      return true;
    }
    // Fuzzy match with threshold 1 for single word
    const words = normalized.split(' ');
    return words.some((w: string) => levenshtein(w, cleanedKeyword) <= 1);
  });
}

function getTopExperienceItems() {
  const experienceTab = timelineTabs.find((tab) => tab.id === 'experience');

  if (!experienceTab) {
    return [];
  }

  return experienceTab.items.slice(0, 2);
}

function buildAssistantReply(rawInput: string) {
  const input = rawInput.toLowerCase().trim();
  const normalizedInput = input
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = normalizedInput ? normalizedInput.split(' ').length : 0;

  if (!input) {
    return {
      text: 'Ask me anything about Himansh: projects, skills, experience, or how to work together.',
    };
  }

  if (wordCount <= 4 && includesAny(normalizedInput, ['hello', 'hi', 'hey'])) {
    return {
      text: 'Hi! I am Himansh\'s portfolio assistant. I can help you explore projects, skills, experience, and contact options.',
    };
  }

  if (includesAny(input, ['service', 'hire', 'work with', 'collaboration', 'freelance'])) {
    return {
      text: 'Himansh is open to relocation and remote opportunities. Contact him to discuss a role or collaboration.',
      actions: [
        { label: 'Contact Himansh', href: '#contact', external: false },
      ],
    };
  }

  if (includesAny(input, ['project', 'portfolio', 'case study'])) {
    const topProjects = projects.map((project) => `- ${project.title}: ${project.subtitle}`).join('\n');

    return {
      text: `Here are featured projects:\n${topProjects}`,
      actions: [
        { label: 'Go To Projects', href: '#projects', external: false },
        { label: 'GitHub Profile', href: contactLinks.github, external: true },
      ],
    };
  }

  // Check for specific project query
  const projectMatch = projects.find((p) => includesAny(input, [p.title]));
  if (projectMatch) {
    const actions: AssistantAction[] = [];
    if (projectMatch.githubUrl) {
      actions.push({ label: 'GitHub', href: projectMatch.githubUrl, external: true });
    }
    if (projectMatch.demoUrl && projectMatch.demoUrl !== '#') {
      actions.unshift({ label: 'View Demo', href: projectMatch.demoUrl, external: true });
    }
    return {
      text: `${projectMatch.title}\n${projectMatch.description}\n\nStack: ${projectMatch.stack.join(', ')}`,
      actions,
    };
  }

  if (includesAny(input, ['skill', 'stack', 'technology', 'tech'])) {
    const topGroups = skillGroups
      .slice(0, 3)
      .map((group) => `${group.title}: ${group.items.slice(0, 4).join(', ')}`)
      .join('\n');

    return {
      text: `Core stack overview:\n${topGroups}`,
      actions: [{ label: 'Open Skills', href: '#skills', external: false }],
    };
  }

  if (includesAny(input, ['experience', 'journey', 'education', 'timeline', 'background'])) {
    const highlights = getTopExperienceItems().map((item) => `- ${item.year}: ${item.title} at ${item.company}`).join('\n');

    return {
      text: highlights
        ? `Quick background highlights:\n${highlights}`
        : 'You can find work and education details in the Experience section.',
      actions: [{ label: 'View Experience', href: '#experience', external: false }],
    };
  }

  if (includesAny(input, ['resume', 'cv'])) {
    return {
      text: 'You can view or download Himansh\'s latest resume here.',
      actions: [{ label: 'Open Resume', href: '/Resume.pdf', external: true }],
    };
  }

  if (includesAny(input, ['contact', 'email', 'whatsapp', 'linkedin', 'reach'])) {
    return {
        text: `Best ways to reach Himansh:\n- Email: ${contactLinks.email}\n- LinkedIn for professional outreach\n- GitHub for code & projects`,
      actions: [
          { label: 'Email', href: `mailto:${contactLinks.email}`, external: true },
        { label: 'LinkedIn', href: contactLinks.linkedin, external: true },
          { label: 'GitHub', href: contactLinks.github, external: true },
        { label: 'Contact Section', href: '#contact', external: false },
      ],
    };
  }

  return {
      text: 'I can help with projects, skills, experience, resume, and contact details. Try asking: "Show me featured projects"',
  };
}

export default function PortfolioAssistant() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi, I am Himansh\'s portfolio assistant. Ask me anything about his work, skills, or availability.',
    },
  ]);
  const messageEndRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const quickPrompts = useMemo(() => starterPrompts, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    messageEndRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'end' });
  }, [messages, isOpen, shouldReduceMotion]);

  const sendMessage = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || isTyping) {
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
    };

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsTyping(true);

    const reply = buildAssistantReply(trimmed);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: reply.text,
          actions: reply.actions,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const closeAssistant = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => toggleButtonRef.current?.focus());
  };

  return (
    <div className="safe-floating-control fixed z-[70]">
      {isOpen ? (
        <div
          id="portfolio-assistant-panel"
          className="glass-surface w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
            <div>
              <p className="font-['Inter'] text-sm font-semibold text-slate-50">Portfolio Assistant</p>
              <p className="font-['Inter'] text-xs text-slate-300">Replies on behalf of Himansh</p>
            </div>
            <button
              type="button"
              onClick={closeAssistant}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-300/40 hover:text-white"
              aria-label="Close assistant"
            >
              <FiX className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="max-h-[55vh] space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div key={message.id}>
                <div
                  className={`w-fit max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                    message.role === 'assistant'
                      ? 'border border-white/10 bg-white/5 text-slate-300'
                      : 'ml-auto bg-sky-400/[0.12] text-slate-50'
                  }`}
                >
                  {message.text}
                </div>

                {message.role === 'assistant' && message.actions?.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {message.actions.map((action) => (
                      <a
                        key={`${message.id}-${action.label}`}
                        href={action.href}
                        target={action.external ? '_blank' : undefined}
                        rel={action.external ? 'noopener noreferrer' : undefined}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-300/40 hover:bg-sky-400/[0.08] hover:text-white"
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {isTyping ? <p className="font-['Inter'] text-xs text-slate-400">Assistant is typing…</p> : null}

            <div ref={messageEndRef} />
          </div>

          <div className="border-t border-white/10 px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="font-['Inter'] rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-300/40 hover:bg-sky-400/[0.08] hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, or contact…"
                autoComplete="off"
                className="input-focus w-full box-border rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 font-['Inter'] text-sm text-slate-50 placeholder:text-slate-400"
                aria-label="Type your message"
              />
              <button
                type="submit"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-300/30 bg-sky-400/[0.1] font-['Inter'] text-white transition hover:bg-sky-400/[0.18]"
                aria-label="Send message"
              >
                <FiSend className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
        ) : null}

      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="glass-surface mt-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-slate-50 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        aria-controls={isOpen ? 'portfolio-assistant-panel' : undefined}
        aria-expanded={isOpen}
      >
        <FiMessageCircle className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
}