import React from 'react';
import {
  Search,
  Database,
  Calendar,
  Layers,
  MapPin,
  RotateCcw,
  Play,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const {
    region,
    setRegion,
    selectedDataset,
    setSelectedDataset,
    dateA,
    setDateA,
    dateB,
    setDateB,
    layers,
    toggleLayer,
    setLayerOpacity,
    runAnalysis,
    resetControls,
    isAnalyzing,
  } = useAppStore();

  if (isCollapsed) {
    return (
      <aside className="w-12 bg-surface border-r border-surface-elevated flex flex-col items-center py-4 space-y-4 shrink-0 select-none">
        <button
          onClick={onToggleCollapse}
          title="Expand Controls"
          className="p-2 text-slate-400 hover:text-white bg-surface-elevated/50 hover:bg-surface-elevated rounded-lg transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <div className="w-px h-8 bg-surface-elevated my-2" />
        <button title="Dataset" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <Database className="w-4 h-4" />
        </button>
        <button title="Location" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <MapPin className="w-4 h-4" />
        </button>
        <button title="Dates" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <Calendar className="w-4 h-4" />
        </button>
        <button title="Layers" className="p-2 text-slate-400 hover:text-accent-cyan transition-colors">
          <Layers className="w-4 h-4" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-surface border-r border-surface-elevated flex flex-col h-full shrink-0 select-none text-slate-200 overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-3.5 border-b border-surface-elevated flex items-center justify-between bg-surface/90">
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-primary-500" />
          <span className="font-semibold text-xs tracking-wider uppercase text-slate-300">
            Control Panel
          </span>
        </div>
        <button
          onClick={onToggleCollapse}
          title="Collapse Panel"
          className="p-1 text-slate-400 hover:text-white rounded hover:bg-surface-elevated transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Controls Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar text-xs">
        {/* 1. Location Selector */}
        <section className="space-y-2.5">
          <label className="flex items-center space-x-1.5 font-medium text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Region / Location</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={region.name}
              onChange={(e) => setRegion({ name: e.target.value })}
              placeholder="Search region, city, or coordinates..."
              className="w-full bg-background border border-surface-elevated rounded-lg px-3 py-2 pl-8 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">
                Latitude
              </span>
              <input
                type="text"
                value={region.lat}
                onChange={(e) => setRegion({ lat: parseFloat(e.target.value) || 0 })}
                className="w-full bg-background/60 border border-surface-elevated rounded px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
              />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">
                Longitude
              </span>
              <input
                type="text"
                value={region.lng}
                onChange={(e) => setRegion({ lng: parseFloat(e.target.value) || 0 })}
                className="w-full bg-background/60 border border-surface-elevated rounded px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
              />
            </div>
          </div>
        </section>

        {/* 2. Dataset Selector */}
        <section className="space-y-2.5">
          <label className="flex items-center space-x-1.5 font-medium text-slate-300">
            <Database className="w-3.5 h-3.5 text-accent-cyan" />
            <span>ISRO / EO Dataset</span>
          </label>
          <select
            value={selectedDataset}
            onChange={(e) => setSelectedDataset(e.target.value)}
            className="w-full bg-background border border-surface-elevated rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-primary-500 cursor-pointer"
          >
            <option value="resourcesat-liss4">Resourcesat-2A (LISS-4 Multi-Spectral 5.8m)</option>
            <option value="cartosat-3">Cartosat-3 (High Resolution Panchromatic 0.28m)</option>
            <option value="sentinel-2">Sentinel-2 (Optical Multi-Band 10m)</option>
            <option value="oceansat-3">Oceansat-3 (Ocean Color Monitor)</option>
          </select>
        </section>

        {/* 3. Temporal Date Selectors */}
        <section className="space-y-2.5">
          <label className="flex items-center space-x-1.5 font-medium text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Temporal Comparison Dates</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-background/60 p-2 rounded-lg border border-surface-elevated">
              <span className="text-[10px] text-primary-400 font-semibold uppercase tracking-wider block mb-1">
                Date A (Baseline)
              </span>
              <input
                type="date"
                value={dateA}
                onChange={(e) => setDateA(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
              />
            </div>
            <div className="bg-background/60 p-2 rounded-lg border border-surface-elevated">
              <span className="text-[10px] text-accent-cyan font-semibold uppercase tracking-wider block mb-1">
                Date B (Comparison)
              </span>
              <input
                type="date"
                value={dateB}
                onChange={(e) => setDateB(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* 4. Layer Controls */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-1.5 font-medium text-slate-300">
              <Layers className="w-3.5 h-3.5 text-accent-cyan" />
              <span>Layer Controls</span>
            </label>
            <span className="text-[10px] text-slate-500">{layers.length} Layers</span>
          </div>

          <div className="space-y-2 bg-background/40 p-2 rounded-lg border border-surface-elevated">
            {layers.map((layer) => (
              <div
                key={layer.id}
                className="p-2 rounded bg-surface border border-surface-elevated/80 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleLayer(layer.id)}
                      className={`p-1 rounded transition-colors ${
                        layer.visible
                          ? 'text-accent-cyan bg-accent-cyan/10'
                          : 'text-slate-500 bg-surface-elevated'
                      }`}
                    >
                      {layer.visible ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <EyeOff className="w-3 h-3" />
                      )}
                    </button>
                    <span
                      className={`text-[11px] font-medium ${
                        layer.visible ? 'text-slate-200' : 'text-slate-500 line-through'
                      }`}
                    >
                      {layer.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {layer.opacity}%
                  </span>
                </div>

                {layer.visible && (
                  <div className="pl-6 pr-1">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={layer.opacity}
                      onChange={(e) =>
                        setLayerOpacity(layer.id, parseInt(e.target.value))
                      }
                      className="w-full h-1 bg-surface-elevated rounded-lg appearance-none cursor-pointer accent-accent-cyan"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Action Buttons */}
      <div className="p-3 border-t border-surface-elevated bg-surface/90 space-y-2">
        <button
          onClick={() => runAnalysis()}
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 disabled:opacity-50 text-white rounded-lg font-medium text-xs shadow-md shadow-primary-900/30 transition-all active:scale-[0.98] cursor-pointer"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Analyzing EO Data...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Run Analysis</span>
            </>
          )}
        </button>
        <button
          onClick={() => resetControls()}
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center space-x-2 py-1.5 px-3 bg-surface-elevated hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Controls</span>
        </button>
      </div>
    </aside>
  );
};
