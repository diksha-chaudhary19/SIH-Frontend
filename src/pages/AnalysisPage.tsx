import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { useAppStore } from '../store/useAppStore';
import {
  TrendingDown,
  TrendingUp,
  FileCheck,
  Satellite,
  Calendar,
  Layers,
  ArrowRight,
  Download,
  Share2,
} from 'lucide-react';

interface AnalysisPageProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export const AnalysisPage: React.FC<AnalysisPageProps> = ({
  activePage,
  onPageChange,
}) => {
  const { region, dateA, dateB, selectedDataset, analysisResult } = useAppStore();

  const metrics = analysisResult?.metrics || {
    metricName: 'Vegetation Index (NDVI)',
    valueA: 0.62,
    valueB: 0.51,
    change: -0.11,
    percentageChange: -17.74,
  };

  const evidence = analysisResult?.evidence || [
    'Chlorophyll absorption decreased by 17.74% across agricultural zones.',
    'Surface moisture reduction observed across eastern sector.',
    'Spectral change detected in Band 4 (NIR) and Band 3 (Red).',
  ];

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col font-sans">
      <Navbar activePage={activePage} onPageChange={onPageChange} />

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-elevated pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center space-x-2">
              <span>Temporal Earth Observation Analysis</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary-600/20 text-accent-cyan border border-primary-500/30">
                Multi-Spectral
              </span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Automated spectral diffing, change detection metrics, and grounded evidence extraction.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1.5 px-3 py-1.5 bg-surface border border-surface-elevated rounded-lg text-xs hover:bg-surface-elevated transition-colors text-slate-300">
              <Download className="w-3.5 h-3.5" />
              <span>Export GeoTIFF / JSON</span>
            </button>
            <button className="flex items-center space-x-1.5 px-3 py-1.5 bg-primary-600 hover:bg-primary-500 rounded-lg text-xs font-medium text-white transition-colors">
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Report</span>
            </button>
          </div>
        </div>

        {/* Top Summary Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-surface border border-surface-elevated space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Layers className="w-4 h-4 text-accent-cyan" />
              <span>Target Region & Dataset</span>
            </div>
            <div className="text-base font-semibold text-slate-100">{region.name}</div>
            <div className="text-[11px] text-slate-400 font-mono">
              Dataset: {selectedDataset}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-elevated space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Calendar className="w-4 h-4 text-primary-400" />
              <span>Comparison Timeframe</span>
            </div>
            <div className="flex items-center space-x-2 text-sm font-semibold font-mono text-slate-200">
              <span>{dateA}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span>{dateB}</span>
            </div>
            <div className="text-[11px] text-slate-400">
              Pass Delta: 30 Days interval
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-elevated space-y-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Satellite className="w-4 h-4 text-emerald-400" />
              <span>Sensor Calibration</span>
            </div>
            <div className="text-sm font-semibold text-slate-100">ISRO High-Res Multispectral</div>
            <div className="text-[11px] text-slate-400">
              Radiometrically corrected & orthorectified
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Quantitative Change */}
          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-4">
            <div className="flex items-center justify-between border-b border-surface-elevated pb-3">
              <h3 className="font-semibold text-sm text-slate-100">
                Primary Spectral Metric ({metrics.metricName})
              </h3>
              <span className="text-xs px-2 py-0.5 rounded bg-surface-elevated font-mono text-slate-300">
                Normalized Ratio
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-background rounded-lg border border-surface-elevated space-y-1">
                <span className="text-xs text-slate-400">Baseline ({dateA})</span>
                <div className="text-2xl font-bold font-mono text-slate-100">
                  {metrics.valueA.toFixed(2)}
                </div>
              </div>
              <div className="p-3 bg-background rounded-lg border border-surface-elevated space-y-1">
                <span className="text-xs text-slate-400">Comparison ({dateB})</span>
                <div className="text-2xl font-bold font-mono text-slate-100">
                  {metrics.valueB.toFixed(2)}
                </div>
              </div>
            </div>

            <div
              className={`p-3 rounded-lg border flex items-center justify-between ${
                metrics.change < 0
                  ? 'bg-rose-950/30 border-rose-800/40 text-rose-300'
                  : 'bg-emerald-950/30 border-emerald-800/40 text-emerald-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                {metrics.change < 0 ? (
                  <TrendingDown className="w-5 h-5 text-rose-400" />
                ) : (
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                )}
                <div>
                  <div className="font-semibold text-xs">Absolute Change</div>
                  <div className="font-mono text-sm">{metrics.change > 0 ? `+${metrics.change}` : metrics.change}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">Percentage Shift</div>
                <div className="font-mono text-base font-bold">
                  {metrics.percentageChange > 0 ? `+${metrics.percentageChange}%` : `${metrics.percentageChange}%`}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Grounded Evidence & Hypotheses */}
          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-4">
            <div className="flex items-center space-x-2 border-b border-surface-elevated pb-3">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="font-semibold text-sm text-slate-100">
                Grounded EO Scientific Observations
              </h3>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300">
              {evidence.map((point, index) => (
                <li key={index} className="flex items-start space-x-2 p-2.5 rounded-lg bg-background border border-surface-elevated/80">
                  <span className="w-5 h-5 rounded-full bg-primary-600/20 text-accent-cyan flex items-center justify-center font-mono text-[10px] shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};
