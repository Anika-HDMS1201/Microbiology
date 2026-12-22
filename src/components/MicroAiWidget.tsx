import React, { useState } from 'react';
import { MessageSquare, X, Send, ExternalLink } from 'lucide-react';
import { MICRO_AI_ENTRIES, answerMicroAiQuestion, type AiKnowledgeEntry } from '../data/microAiKnowledge';
import { SIMPLE_AI_ANSWERS } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';

export const MicroAiWidget: React.FC = () => {
  const { aiOpen, setAiOpen, toggleAi, depth } = useApp();
  const [input, setInput] = useState('');
  const [activeEntry, setActiveEntry] = useState<AiKnowledgeEntry | null>(null);
  const [lastQuery, setLastQuery] = useState('');
  const [notFound, setNotFound] = useState(false);

  const askQuestion = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setLastQuery(trimmed);
    const match = answerMicroAiQuestion(trimmed);
    if (match) {
      setActiveEntry(match);
      setNotFound(false);
    } else {
      setActiveEntry(null);
      setNotFound(true);
    }
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!aiOpen ? (
        <button
          type="button"
          onClick={toggleAi}
          aria-label="Open Ask MicroAI"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1B3250]/88 backdrop-blur-md border border-[#B6D6F2]/22 hover:border-[#5CE6C6]/55 px-4 py-2.5 text-xs font-semibold text-[#F1F7FB] transition-colors shadow-[0_12px_30px_-10px_rgba(6,16,30,0.65)]"
        >
          <MessageSquare className="w-4 h-4 text-[#5CE6C6]" />
          Ask MicroAI
        </button>
      ) : (
        <div
          className="w-[min(370px,92vw)] max-h-[520px] flex flex-col rounded-xl bg-[#18304D]/96 backdrop-blur-md border border-[#B6D6F2]/22 shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Ask MicroAI local educational assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#B6D6F2]/18 bg-[#162C47]">
            <div>
              <h2 className="text-sm font-bold text-[#F1F7FB]">Ask MicroAI</h2>
              <p className="text-[11px] text-[#B6CBE0]">
                Local citation-backed preview · Offline Q&amp;A
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAiOpen(false)}
              aria-label="Close Ask MicroAI"
              className="p-1.5 rounded-md text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 overflow-y-auto flex-1">
            {!activeEntry && !notFound && (
              <div className="space-y-2.5">
                <p className="text-xs text-[#B6CBE0] leading-relaxed">
                  Pick a question below or type a keyword like <span className="text-[#F1F7FB]">oxygen</span>, <span className="text-[#F1F7FB]">competition</span>, or <span className="text-[#F1F7FB]">diversity</span>.
                </p>
                <div className="flex flex-col gap-1.5">
                  {MICRO_AI_ENTRIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => askQuestion(item.question)}
                      className="text-left rounded-lg px-3 py-2 text-xs text-[#F1F7FB] bg-[#1B3250]/82 border border-[#B6D6F2]/18 hover:border-[#5CE6C6]/50 transition-colors"
                    >
                      {item.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeEntry && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#5CE6C6]">{activeEntry.question}</p>
                <p className="text-sm text-[#F1F7FB] leading-relaxed">
                  {depth === 'simple' && SIMPLE_AI_ANSWERS[activeEntry.id]
                    ? SIMPLE_AI_ANSWERS[activeEntry.id]
                    : activeEntry.answer}
                </p>

                {depth === 'deep' && (
                  <div className="space-y-1.5 pt-2 border-t border-[#B6D6F2]/16">
                    <p className="text-[11px] font-medium text-[#B6CBE0]">What science knows vs. open questions</p>
                    {activeEntry.establishedFacts.map((fact) => (
                      <p key={fact} className="text-xs text-[#B6CBE0] leading-relaxed">– {fact}</p>
                    ))}
                    <p className="text-xs text-[#F2C572] leading-relaxed pt-1">{activeEntry.uncertaintyNote}</p>
                  </div>
                )}

                <div className="space-y-1.5 pt-2 border-t border-[#B6D6F2]/16">
                  {activeEntry.references.map((ref) => (
                    <a
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#5CE6C6] hover:text-[#F1F7FB]"
                    >
                      <span>{ref.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveEntry(null);
                    setNotFound(false);
                  }}
                  className="text-xs text-[#B6CBE0] hover:text-[#F1F7FB]"
                >
                  ← See all starter questions
                </button>
              </div>
            )}

            {notFound && (
              <div className="space-y-3">
                <p className="text-xs text-[#F2C572]">
                  No built-in verified entry matched “{lastQuery}”.
                </p>
                <p className="text-xs text-[#B6CBE0] leading-relaxed">
                  This local preview only answers curated topics with real PubMed citations so it never invents facts.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNotFound(false);
                    setActiveEntry(null);
                  }}
                  className="text-xs font-medium text-[#5CE6C6] hover:text-[#F1F7FB]"
                >
                  Browse starter questions
                </button>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-[#B6D6F2]/18 bg-[#162C47] flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about microbes..."
              aria-label="Ask a microbiology question"
              className="flex-1 rounded-lg bg-[#122338] border border-[#2E4F73] px-3 py-2 text-xs text-[#F1F7FB] placeholder:text-[#B6CBE0]/65 outline-none focus:border-[#5CE6C6]"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="p-2 rounded-lg bg-[#5CE6C6] text-[#0F2034] hover:bg-[#7CECD2] transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
