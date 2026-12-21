import React, { useState } from 'react';
import { Sparkles, Send, X, ExternalLink, Info, MessageSquare } from 'lucide-react';
import { MICRO_AI_ENTRIES, answerMicroAiQuestion, type AiKnowledgeEntry } from '../data/microAiKnowledge';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  entry?: AiKnowledgeEntry;
  fallback?: boolean;
}

export const MicroAiWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to Ask MicroAI (Local Curated MVP). Select a starter question or ask about competition, nutrient cycling, diversity, mutualism vs. commensalism, or oxygen gradients.',
    },
  ]);

  const ask = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const match = answerMicroAiQuestion(trimmed);
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const botMsg: ChatMessage = match
      ? {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          text: match.answer,
          entry: match,
        }
      : {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          fallback: true,
          text: 'No live LLM API is connected in this local MVP build, so MicroAI searches a curated, citation-verified educational knowledge base rather than generating unverified claims. Try one of the curated topics below, or connect a backend LLM API endpoint to activate open-ended Q&A.',
        };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      {/* Floating trigger button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#A98AE8]/50 bg-[#101F2A]/95 px-4 py-2.5 text-sm font-medium text-[#E7F2F2] shadow-[0_12px_40px_-10px_rgba(169,138,232,0.5)] backdrop-blur-md transition hover:scale-[1.03] hover:border-[#65DFBD]/60"
        >
          <Sparkles className="h-4 w-4 text-[#A98AE8]" />
          Ask MicroAI
        </button>
      )}

      {/* Drawer Panel */}
      {open && (
        <div className="fixed right-4 bottom-4 z-50 flex h-[540px] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-[#A98AE8]/35 bg-[#0A1722]/98 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#101F2A]/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A98AE8]/18 text-[#A98AE8]">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#E7F2F2]">
                  Ask MicroAI
                  <span className="rounded-full bg-[#A98AE8]/18 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-[#A98AE8]">
                    Curated Preview
                  </span>
                </div>
                <div className="text-[11px] text-[#91A9B1]">Citation-backed educational guide</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-[#91A9B1] transition hover:bg-white/5 hover:text-[#E7F2F2]"
              aria-label="Close Ask MicroAI"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 border-b border-white/5 bg-[#07121C]/70 px-3.5 py-2 text-[10px] text-[#91A9B1]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#65DFBD]" />
            <span>
              Local curated knowledge base (no external AI API key configured). Never fabricates citations.
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl p-3 text-xs leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-8 border border-[#65DFBD]/25 bg-[#65DFBD]/12 text-[#E7F2F2]'
                    : 'mr-4 border border-white/10 bg-[#101F2A]/90 text-[#E7F2F2]'
                }`}
              >
                <p>{m.text}</p>

                {m.entry && (
                  <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5 text-[11px]">
                    <div>
                      <span className="font-semibold text-[#65DFBD]">Established facts:</span>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#91A9B1]">
                        {m.entry.establishedFacts.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-[#E9B872]/20 bg-[#E9B872]/8 p-2 text-[#E9B872]">
                      <strong>Uncertainty &amp; Scope:</strong> {m.entry.uncertaintyNote}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {m.entry.references.map((r) => (
                        <a
                          key={r.url}
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#07121C]/70 px-2 py-1 text-[10px] text-[#65DFBD] hover:border-[#65DFBD]/40"
                        >
                          {r.title}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Starter suggestions */}
            <div className="pt-1">
              <div className="mb-1.5 text-[10px] font-mono uppercase tracking-wider text-[#91A9B1]">
                Try a verified topic
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MICRO_AI_ENTRIES.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => ask(entry.question)}
                    className="rounded-full border border-white/10 bg-[#101F2A] px-2.5 py-1 text-left text-[11px] text-[#91A9B1] transition hover:border-[#65DFBD]/40 hover:text-[#65DFBD]"
                  >
                    {entry.question}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#07121C] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about nutrient cycling, oxygen, symbiosis..."
              className="flex-1 rounded-xl border border-white/10 bg-[#101F2A] px-3 py-2 text-xs text-[#E7F2F2] placeholder-[#91A9B1]/60 outline-none focus:border-[#65DFBD]/50"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#65DFBD] text-[#07121C] transition hover:bg-[#7ee8ca]"
              aria-label="Send question"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
