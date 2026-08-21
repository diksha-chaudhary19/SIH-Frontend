import React, { useState } from 'react';
import {
  Clock,
  Sparkles,
  BarChart3,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Send,
  ChevronDown,
  ChevronUp,
  Bot,
  User,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const BottomPanel: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    dateA,
    dateB,
    chatMessages,
    isAsking,
    sendAiMessage,
    analysisResult,
  } = useAppStore();

  const [isMinimized, setIsMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!prompt.trim() || isAsking) return;
    sendAiMessage(prompt);
    setPrompt('');
  };

  if (isMinimized) {
    return (
      <div className="h-9 bg-surface border-t border-surface-elevated flex items-center justify-between px-4 text-xs select-none shrink-0">
        <div className="flex items-center space-x-2 text-slate-400">
          <span className="font-medium text-slate-200">Analysis & Intelligence Dock</span>
          <span className="text-[10px] bg-surface-elevated px-2 py-0.5 rounded text-slate-400 uppercase font-mono">
            {activeTab} active
          </span>
        </div>
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center space-x-1 text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-surface-elevated transition-colors"
        >
          <span>Expand</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-60 bg-surface border-t border-surface-elevated flex flex-col shrink-0 select-none text-slate-200">
      {/* Tab Navigation Header */}
      <div className="h-9 border-b border-surface-elevated flex items-center justify-between px-4 bg-surface/90">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium border-b-2 transition-all ${
              activeTab === 'timeline'
                ? 'border-primary-500 text-primary-400 bg-primary-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Temporal Timeline</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium border-b-2 transition-all ${
              activeTab === 'ai'
                ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>EO AI Assistant</span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium border-b-2 transition-all ${
              activeTab === 'metrics'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Scientific Charts</span>
          </button>
        </div>

        <button
          onClick={() => setIsMinimized(true)}
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-surface-elevated transition-colors"
          title="Minimize Dock"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 p-3 overflow-hidden">
        {/* Tab 1: Temporal Timeline */}
        {activeTab === 'timeline' && (
          <div className="h-full flex flex-col justify-between max-w-4xl mx-auto space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono bg-background px-2 py-0.5 rounded border border-surface-elevated">
                Date A: {dateA}
              </span>
              <span className="text-[11px] text-accent-cyan font-semibold">
                Multi-Temporal EO Interpolation Track
              </span>
              <span className="font-mono bg-background px-2 py-0.5 rounded border border-surface-elevated">
                Date B: {dateB}
              </span>
            </div>

            {/* Slider track */}
            <div className="relative py-2">
              <div className="w-full h-2 bg-surface-elevated rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-gradient-to-r from-primary-500 to-accent-cyan" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1.5">
                <span>{dateA}</span>
                <span className="text-accent-cyan font-bold">Interpolating ({dateA} ➔ {dateB})</span>
                <span>{dateB}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center space-x-3 pb-1">
              <button className="p-1.5 text-slate-400 hover:text-white bg-surface-elevated rounded">
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 text-white bg-primary-600 hover:bg-primary-500 rounded-full shadow-md shadow-primary-600/30 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white bg-surface-elevated rounded">
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] text-slate-400 font-mono pl-3">Playback: 1x</span>
            </div>
          </div>
        )}

        {/* Tab 2: AI Assistant */}
        {activeTab === 'ai' && (
          <div className="h-full flex flex-col justify-between max-w-3xl mx-auto space-y-2">
            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 text-xs custom-scrollbar">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="flex items-start space-x-2">
                  {msg.sender === 'user' ? (
                    <>
                      <div className="w-6 h-6 rounded-full bg-surface-elevated flex items-center justify-center text-slate-400 shrink-0">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div className="bg-surface-elevated/70 p-2 rounded-lg text-slate-200">
                        {msg.text}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-6 h-6 rounded-full bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shrink-0">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                      <div className="bg-surface-elevated/40 border border-surface-elevated p-2.5 rounded-lg text-slate-300 space-y-1.5 max-w-2xl">
                        <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                        {msg.evidence && msg.evidence.length > 0 && (
                          <div className="pt-1.5 border-t border-surface-elevated/60 space-y-1">
                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
                              Grounded EO Citations:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {msg.evidence.map((ev, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center space-x-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20"
                                >
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                  <span>{ev}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}

              {isAsking && (
                <div className="flex items-center space-x-2 text-xs text-accent-cyan bg-accent-cyan/10 p-2 rounded-lg border border-accent-cyan/20">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Vision LLM is analyzing multi-spectral observation and synthesizing grounded answer...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="flex items-center space-x-2 pt-1">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask Vision LLM (e.g., 'What caused the spectral change?', 'Is this harvest or drought?')..."
                className="flex-1 bg-background border border-surface-elevated rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-accent-cyan"
              />
              <button
                type="submit"
                disabled={isAsking || !prompt.trim()}
                className="px-3.5 py-1.5 bg-accent-cyan text-slate-950 font-medium rounded-lg text-xs flex items-center space-x-1 hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Scientific Charts */}
        {activeTab === 'metrics' && (
          <div className="h-full flex items-center justify-center text-center p-4">
            <div className="text-slate-400 space-y-1">
              <BarChart3 className="w-8 h-8 text-emerald-400/60 mx-auto" />
              <p className="text-xs font-semibold text-slate-200">
                Interactive ECharts Visualizer Slot
              </p>
              <p className="text-[11px] text-slate-500">
                {analysisResult
                  ? `Displaying comparison curve for ${analysisResult.metrics.metricName} (${analysisResult.metrics.valueA} ➔ ${analysisResult.metrics.valueB})`
                  : 'Run an analysis in the sidebar to generate spectral time-series and comparison curves.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
