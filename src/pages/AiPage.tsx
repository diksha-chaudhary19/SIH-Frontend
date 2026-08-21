import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { useAppStore } from '../store/useAppStore';
import {
  Sparkles,
  Bot,
  User,
  Loader2,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Layers,
} from 'lucide-react';

interface AiPageProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export const AiPage: React.FC<AiPageProps> = ({
  activePage,
  onPageChange,
}) => {
  const {
    chatMessages,
    isAsking,
    sendAiMessage,
    region,
  } = useAppStore();

  const [prompt, setPrompt] = useState('');

  const samplePrompts = [
    'What caused the vegetation change between Date A and Date B?',
    'Is there any evidence of water body shrinking or drought in this sector?',
    'Summarize the key spectral anomalies found in the ROI.',
  ];

  const handleSubmit = (text: string) => {
    if (!text.trim() || isAsking) return;
    sendAiMessage(text);
    setPrompt('');
  };

  return (
    <div className="h-screen bg-background text-slate-100 flex flex-col font-sans overflow-hidden">
      <Navbar activePage={activePage} onPageChange={onPageChange} />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 flex flex-col min-h-0">
        {/* Header HUD */}
        <div className="p-3.5 bg-surface border border-surface-elevated rounded-xl flex items-center justify-between mb-3 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <span>ISRO Vision LLM Reasoning Engine</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Online
                </span>
              </h1>
              <p className="text-[11px] text-slate-400">
                Grounding queries with ISRO multi-spectral imagery & spatio-temporal embeddings
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-2 text-[11px] text-slate-400 font-mono">
            <Layers className="w-3.5 h-3.5 text-accent-cyan" />
            <span>ROI: {region.name}</span>
          </div>
        </div>

        {/* Chat History Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-surface/50 border border-surface-elevated rounded-xl space-y-4 text-xs custom-scrollbar">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="flex items-start space-x-3">
              {msg.sender === 'user' ? (
                <>
                  <div className="w-7 h-7 rounded-full bg-surface-elevated flex items-center justify-center text-slate-300 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="bg-primary-600/20 border border-primary-500/30 p-3 rounded-xl text-slate-100 max-w-xl">
                    <p>{msg.text}</p>
                    <span className="text-[10px] text-primary-300 block mt-1">{msg.timestamp}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-7 h-7 rounded-full bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-surface border border-surface-elevated p-4 rounded-xl text-slate-200 space-y-3 max-w-2xl shadow-lg">
                    <p className="leading-relaxed whitespace-pre-line text-slate-300">{msg.text}</p>

                    {msg.evidence && msg.evidence.length > 0 && (
                      <div className="pt-2 border-t border-surface-elevated space-y-1.5">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
                          Grounded EO Evidence:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.evidence.map((ev, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center space-x-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{ev}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="text-[10px] text-slate-500 font-mono">
                        Sources: {msg.sources.join(', ')}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}

          {isAsking && (
            <div className="flex items-center space-x-2 text-xs text-accent-cyan bg-accent-cyan/10 p-3 rounded-xl border border-accent-cyan/20">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Vision LLM is analyzing multi-spectral observation and synthesizing grounded answer...</span>
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="py-2 flex items-center space-x-2 overflow-x-auto shrink-0 text-[11px]">
          <span className="text-slate-500 flex items-center space-x-1 shrink-0">
            <HelpCircle className="w-3 h-3" />
            <span>Suggestions:</span>
          </span>
          {samplePrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSubmit(p)}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-surface hover:bg-surface-elevated border border-surface-elevated text-slate-300 transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Prompt Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(prompt);
          }}
          className="flex items-center space-x-2 shrink-0 pt-1"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Vision LLM about EO observations, change patterns, or terrain features..."
            className="flex-1 bg-surface border border-surface-elevated rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
          />
          <button
            type="submit"
            disabled={isAsking || !prompt.trim()}
            className="px-4 py-2.5 bg-accent-cyan text-slate-950 font-semibold rounded-xl text-xs flex items-center space-x-1.5 hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask Vision LLM</span>
          </button>
        </form>
      </main>
    </div>
  );
};
