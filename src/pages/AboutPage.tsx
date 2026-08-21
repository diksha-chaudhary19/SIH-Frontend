import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Globe, Cpu, Users, Award, Satellite } from 'lucide-react';

interface AboutPageProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  activePage,
  onPageChange,
}) => {
  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col font-sans">
      <Navbar activePage={activePage} onPageChange={onPageChange} />

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 space-y-8">
        {/* Header Hero */}
        <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-600/20 text-accent-cyan border border-primary-500/30 text-xs">
            <Award className="w-3.5 h-3.5" />
            <span>Smart India Hackathon (SIH)</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-100">
            Extending Vision LLM for ISRO Earth Observation Data
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            An interactive Earth Observation intelligence platform integrating multi-spectral ISRO satellite data, Cesium 3D geospatial visualization, and grounded Vision LLM reasoning.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary-600/20 text-primary-400 flex items-center justify-center">
              <Satellite className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">Multi-Spectral EO Data</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ingests Resourcesat-2A (LISS-4), Cartosat-3, and Sentinel-2 data to compute vegetation, moisture, and urban indices.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3">
            <div className="w-10 h-10 rounded-lg bg-accent-cyan/20 text-accent-cyan flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">3D Geospatial Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Interactive 3D Earth powered by CesiumJS, with high-resolution terrain streaming, ROI boundary rendering, and temporal timelines.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">Grounded Vision LLM</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Natural language queries answered with cited evidence from spatio-temporal data and spectral signature analysis.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="p-6 rounded-xl bg-surface border border-surface-elevated space-y-4">
          <div className="flex items-center space-x-2 border-b border-surface-elevated pb-3">
            <Users className="w-5 h-5 text-accent-cyan" />
            <h2 className="font-bold text-base text-slate-100">Frontend Engineering Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-background border border-surface-elevated space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100 text-sm">Diksha</span>
                <span className="px-2 py-0.5 rounded bg-primary-600/20 text-primary-400 text-[10px] font-mono">
                  Core Frontend Lead
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Frontend architecture, state management (Zustand), API integration (FastAPI), main UI controls, and AI chat assistant.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-background border border-surface-elevated space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100 text-sm">Srishti Maurya</span>
                <span className="px-2 py-0.5 rounded bg-accent-cyan/20 text-accent-cyan text-[10px] font-mono">
                  3D & Graphics Lead
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                CesiumJS 3D Earth globe, 3D terrain elevation, satellite/EO layer overlay, camera animations, and ECharts visualization.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
