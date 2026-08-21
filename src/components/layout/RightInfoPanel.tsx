import React from 'react';
import {
  TrendingDown,
  TrendingUp,
  FileCheck,
  Satellite,
  Info,
  ChevronRight,
  ChevronLeft,
  Loader2,
  AlertCircle,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface RightInfoPanelProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const RightInfoPanel: React.FC<RightInfoPanelProps> = ({
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const {
    region,
    dateA,
    dateB,
    analysisResult,
    isAnalyzing,
    analysisError,
    runAnalysis,
  } = useAppStore();

  if (isCollapsed) {
    return (
      <aside className="w-12 bg-surface border-l border-surface-elevated flex flex-col items-center py-4 space-y-4 shrink-0 select-none">
        <button
          onClick={onToggleCollapse}
          title="Expand Info Panel"
          className="p-2 text-slate-400 hover:text-white bg-surface-elevated/50 hover:bg-surface-elevated rounded-lg transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="w-px h-8 bg-surface-elevated my-2" />
        <button title="Analysis Summary" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <TrendingDown className="w-4 h-4" />
        </button>
        <button title="Evidence" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <FileCheck className="w-4 h-4" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-surface border-l border-surface-elevated flex flex-col h-full shrink-0 select-none text-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-3.5 border-b border-surface-elevated flex items-center justify-between bg-surface/90">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-accent-cyan" />
          <span className="font-semibold text-xs tracking-wider uppercase text-slate-300">
            Analysis Overview
          </span>
        </div>
        <button
          onClick={onToggleCollapse}
          title="Collapse Panel"
          className="p-1 text-slate-400 hover:text-white rounded hover:bg-surface-elevated transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs custom-scrollbar">
        {/* Region Badge */}
        <div className="p-3 rounded-lg bg-background border border-surface-elevated space-y-1">
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
            Target Region of Interest (ROI)
          </span>
          <div className="text-sm font-semibold text-slate-100">{region.name || 'Unnamed Region'}</div>
          <p className="text-[11px] text-slate-400 font-mono">
            Lat: {region.lat.toFixed(4)}°N | Lng: {region.lng.toFixed(4)}°E
          </p>
        </div>

        {/* Loading State */}
        {isAnalyzing && (
          <div className="p-6 rounded-lg bg-background border border-surface-elevated text-center space-y-3">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin mx-auto" />
            <div>
              <p className="text-xs font-semibold text-slate-200">Processing EO Pipeline</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Calculating multi-spectral indices across {dateA} & {dateB}...
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {analysisError && !isAnalyzing && (
          <div className="p-3.5 rounded-lg bg-rose-950/30 border border-rose-800/40 space-y-2 text-rose-300">
            <div className="flex items-center space-x-2 font-medium">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Analysis Error</span>
            </div>
            <p className="text-[11px] text-slate-300">{analysisError}</p>
            <button
              onClick={() => runAnalysis()}
              className="mt-1 flex items-center space-x-1 px-2.5 py-1 bg-rose-900/50 hover:bg-rose-900 border border-rose-700/50 rounded text-xs text-white"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Empty State (Before Run Analysis) */}
        {!analysisResult && !isAnalyzing && !analysisError && (
          <div className="p-6 rounded-lg bg-background/50 border border-dashed border-surface-elevated text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-surface-elevated/60 mx-auto flex items-center justify-center text-slate-400">
              <Play className="w-4 h-4 ml-0.5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-300">Ready for Analysis</p>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                Click <span className="text-primary-400 font-semibold">"Run Analysis"</span> in the sidebar to compute spectral changes between {dateA} and {dateB}.
              </p>
            </div>
          </div>
        )}

        {/* Active Analysis Results */}
        {analysisResult && !isAnalyzing && (
          <>
            {/* Temporal Metric Card */}
            <div className="p-3.5 rounded-lg bg-background border border-surface-elevated space-y-3">
              <div className="flex items-center justify-between border-b border-surface-elevated pb-2">
                <span className="font-semibold text-slate-200">
                  {analysisResult.metrics.metricName}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-500/20 text-accent-amber border border-amber-500/30">
                  Calculated
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-surface p-2 rounded border border-surface-elevated">
                  <span className="text-slate-400 block text-[10px]">Date A ({analysisResult.dates.dateA})</span>
                  <span className="text-base font-bold font-mono text-slate-100">
                    {analysisResult.metrics.valueA.toFixed(2)}
                  </span>
                </div>
                <div className="bg-surface p-2 rounded border border-surface-elevated">
                  <span className="text-slate-400 block text-[10px]">Date B ({analysisResult.dates.dateB})</span>
                  <span className="text-base font-bold font-mono text-slate-100">
                    {analysisResult.metrics.valueB.toFixed(2)}
                  </span>
                </div>
              </div>

              <div
                className={`p-2.5 rounded border flex items-center justify-between ${
                  analysisResult.metrics.change < 0
                    ? 'bg-rose-950/30 border-rose-800/40 text-rose-400'
                    : 'bg-emerald-950/30 border-emerald-800/40 text-emerald-400'
                }`}
              >
                <div className="flex items-center space-x-1.5 font-medium">
                  {analysisResult.metrics.change < 0 ? (
                    <TrendingDown className="w-4 h-4" />
                  ) : (
                    <TrendingUp className="w-4 h-4" />
                  )}
                  <span>Net Change: {analysisResult.metrics.change > 0 ? `+${analysisResult.metrics.change}` : analysisResult.metrics.change}</span>
                </div>
                <span className="font-mono font-bold">
                  {analysisResult.metrics.percentageChange > 0
                    ? `+${analysisResult.metrics.percentageChange}%`
                    : `${analysisResult.metrics.percentageChange}%`}
                </span>
              </div>
            </div>

            {/* Evidence Card */}
            <div className="p-3.5 rounded-lg bg-background border border-surface-elevated space-y-2.5">
              <div className="flex items-center space-x-2 text-slate-300 font-semibold">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Grounded EO Evidence</span>
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-400 list-disc list-inside leading-relaxed">
                {analysisResult.evidence.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Data Source Badge */}
            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-surface-elevated flex items-center space-x-2.5 text-[11px] text-slate-400">
              <Satellite className="w-4 h-4 text-primary-400 shrink-0" />
              <span>Source: {analysisResult.source}</span>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
