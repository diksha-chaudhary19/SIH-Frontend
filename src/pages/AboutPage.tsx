import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import {
  Globe,
  Cpu,
  Satellite,
  Layers,
  Sparkles,
  Workflow,
  BarChart3,
  CheckCircle2,
  TreePine,
  ShieldAlert,
  Building2,
  Waves,
} from 'lucide-react';

interface AboutPageProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  activePage,
  onPageChange,
}) => {
  const pipelineSteps = [
    {
      step: '01',
      title: 'Satellite Ingestion & Calibration',
      desc: 'Ingests radiometrically corrected, orthorectified multi-spectral tiles from ISRO sensors (Resourcesat-2A, Cartosat-3) and Sentinel-2.',
      icon: Satellite,
    },
    {
      step: '02',
      title: 'Temporal Change Detection',
      desc: 'Calculates normalized spectral indices (NDVI, NDWI, NBR) and computes multi-temporal delta between Date A and Date B.',
      icon: Workflow,
    },
    {
      step: '03',
      title: 'Vision LLM & Grounded RAG',
      desc: 'Multimodal Vision-Language Model processes spatio-temporal embeddings to answer queries with cited spectral evidence.',
      icon: Cpu,
    },
    {
      step: '04',
      title: '3D Geospatial Intelligence',
      desc: 'Streams high-resolution 3D terrain, tile overlays, time-lapse animations, and analytical ECharts trends in real time.',
      icon: Globe,
    },
  ];

  const sensors = [
    {
      name: 'Resourcesat-2A (LISS-4)',
      agency: 'ISRO',
      resolution: '5.8 m',
      bands: 'Green, Red, NIR',
      useCase: 'Crop health monitoring, agricultural parcels, vegetation stress detection.',
      badge: 'Multi-Spectral',
    },
    {
      name: 'Cartosat-3',
      agency: 'ISRO',
      resolution: '0.28 m',
      bands: 'Panchromatic / High-Res Optical',
      useCase: 'Cadastral mapping, urban infrastructure, terrain 3D elevation modeling.',
      badge: 'High-Resolution',
    },
    {
      name: 'Oceansat-3 (OCM-3)',
      agency: 'ISRO',
      resolution: '360 m / 1 km',
      bands: '13 Spectral Bands (VNIR/SWIR)',
      useCase: 'Ocean color monitoring, chlorophyll dynamics, coastal zone management.',
      badge: 'Ocean & Atmosphere',
    },
    {
      name: 'Sentinel-2 (MSI)',
      agency: 'ESA / Copernicus',
      resolution: '10 m - 20 m',
      bands: '12 Optical Spectral Bands',
      useCase: 'High-revisit global baseline, surface reflectance, multi-temporal comparison.',
      badge: 'Optical Baseline',
    },
  ];

  const domains = [
    {
      title: 'Agricultural Monitoring',
      icon: TreePine,
      desc: 'Track crop phenology, estimate harvest timelines, and detect drought stress across multi-hectare farm parcels.',
      metric: 'NDVI & NDRE Indices',
    },
    {
      title: 'Disaster Impact Assessment',
      icon: ShieldAlert,
      desc: 'Rapid damage mapping for flood inundations, cyclone impact zones, landslides, and forest fire burn scars.',
      metric: 'NDWI & NBR Deltas',
    },
    {
      title: 'Urban Expansion Tracking',
      icon: Building2,
      desc: 'Detect land-use/land-cover (LULC) conversions, infrastructure progress, and urban heat island variations.',
      metric: 'NDBI & Built-up Shift',
    },
    {
      title: 'Hydrological Analytics',
      icon: Waves,
      desc: 'Monitor seasonal surface water body dynamics, reservoir capacities, and river basin shrinkage.',
      metric: 'MNDWI Water Extraction',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col font-sans">
      <Navbar activePage={activePage} onPageChange={onPageChange} />

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 space-y-10 pb-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3 pt-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-600/20 text-accent-cyan border border-primary-500/30 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="font-semibold tracking-wide">ISRO Geospatial Intelligence & Vision AI</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            Extending Vision LLM for ISRO Earth Observation Data
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto">
            An advanced Earth Observation intelligence platform combining multi-spectral ISRO satellite data, high-performance 3D geospatial visualization, and explainable Vision LLM reasoning.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3 hover:border-primary-500/40 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-primary-600/20 text-primary-400 flex items-center justify-center border border-primary-500/30">
              <Satellite className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">Multi-Spectral EO Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ingests calibrated imagery from Resourcesat-2A (LISS-4), Cartosat-3, and Sentinel-2 to compute precise spectral reflectance indices and biophysical variables.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3 hover:border-accent-cyan/40 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-accent-cyan/20 text-accent-cyan flex items-center justify-center border border-accent-cyan/30">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">3D Geospatial Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Browser-based 3D Earth powered by CesiumJS, featuring terrain streaming, dynamic multi-spectral overlays, and interactive multi-temporal timelines.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface border border-surface-elevated space-y-3 hover:border-emerald-500/40 transition-colors shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-slate-100">Grounded Vision LLM</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Multimodal Vision-Language Model grounded in real Earth Observation data, delivering explainable answers with verifiable spectral evidence and citations.
            </p>
          </div>
        </div>

        {/* Technical Architecture & Pipeline */}
        <section className="p-6 rounded-xl bg-surface border border-surface-elevated space-y-6 shadow-xl">
          <div className="flex items-center space-x-2 border-b border-surface-elevated pb-4">
            <Workflow className="w-5 h-5 text-accent-cyan" />
            <div>
              <h2 className="font-bold text-base text-slate-100">End-to-End System Architecture</h2>
              <p className="text-xs text-slate-400">Automated processing flow from satellite ingestion to conversational reasoning</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pipelineSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="p-4 rounded-lg bg-background border border-surface-elevated space-y-2.5 relative group hover:border-accent-cyan/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
                      STEP {step.step}
                    </span>
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-accent-cyan transition-colors" />
                  </div>
                  <h4 className="font-semibold text-xs text-slate-200">{step.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Supported ISRO Sensors & Specs */}
        <section className="p-6 rounded-xl bg-surface border border-surface-elevated space-y-6 shadow-xl">
          <div className="flex items-center space-x-2 border-b border-surface-elevated pb-4">
            <Layers className="w-5 h-5 text-primary-400" />
            <div>
              <h2 className="font-bold text-base text-slate-100">Supported Earth Observation Payloads</h2>
              <p className="text-xs text-slate-400">Multi-resolution ISRO and complementary global satellite constellations</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sensors.map((sensor, i) => (
              <div
                key={i}
                className="p-4 rounded-lg bg-background border border-surface-elevated space-y-3 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Satellite className="w-4 h-4 text-accent-cyan" />
                    <span className="font-bold text-sm text-slate-100">{sensor.name}</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-elevated text-slate-300 border border-slate-700">
                    {sensor.badge}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] bg-surface p-2.5 rounded border border-surface-elevated/60 font-mono">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Spatial Resolution</span>
                    <span className="text-slate-200 font-semibold">{sensor.resolution}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Spectral Bands</span>
                    <span className="text-slate-200 font-semibold truncate block">{sensor.bands}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  <span className="text-slate-300 font-medium">Primary Application: </span>
                  {sensor.useCase}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Real-World Operational Impact */}
        <section className="p-6 rounded-xl bg-surface border border-surface-elevated space-y-6 shadow-xl">
          <div className="flex items-center space-x-2 border-b border-surface-elevated pb-4">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="font-bold text-base text-slate-100">Operational Intelligence Domains</h2>
              <p className="text-xs text-slate-400">Actionable geospatial insights generated across key national sectors</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {domains.map((domain, i) => {
              const Icon = domain.icon;
              return (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-background border border-surface-elevated space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 rounded-md bg-surface-elevated text-emerald-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-xs text-slate-200">{domain.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {domain.metric}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{domain.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Verification Footer Note */}
        <div className="p-4 rounded-xl bg-surface-elevated/40 border border-surface-elevated flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>ISRO Earth Observation Vision LLM Platform — Multi-Temporal Spatio-Temporal Intelligence</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500 hidden sm:inline">v0.1.0 • Standalone Intel</span>
        </div>
      </main>
    </div>
  );
};
