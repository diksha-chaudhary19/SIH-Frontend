import React from 'react';
import { Globe, Compass, ZoomIn, ZoomOut, RotateCw, Crosshair, Box, Layers } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const MapPlaceholder: React.FC = () => {
  const { region, layers, selectedDataset } = useAppStore();

  const activeLayerCount = layers.filter((l) => l.visible).length;

  return (
    <div
      id="cesium-container-slot"
      className="relative flex-1 h-full w-full bg-background overflow-hidden flex items-center justify-center select-none"
      style={{
        backgroundImage: `
          radial-gradient(circle at center, rgba(37, 99, 235, 0.06) 0%, transparent 70%),
          linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
      }}
    >
      {/* Central Target / Grid Marker */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-48 h-48 rounded-full border border-primary-500/20 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border border-dashed border-accent-cyan/30 animate-[spin_30s_linear_infinite]" />
        </div>
      </div>

      {/* Center Informational Card (Module Placeholder) */}
      <div className="relative z-10 max-w-sm w-full mx-4 p-6 bg-surface/90 backdrop-blur-md border border-surface-elevated rounded-xl shadow-2xl text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary-600/30 to-accent-cyan/30 border border-accent-cyan/40 mx-auto flex items-center justify-center text-accent-cyan shadow-lg">
          <Globe className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            3D Globe & Map Viewport
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            CesiumJS 3D Earth Engine Slot
          </p>
        </div>
        <div className="p-2.5 rounded bg-background/80 border border-surface-elevated/80 text-[11px] text-slate-400 space-y-1 font-mono">
          <div className="flex items-center justify-center space-x-1.5 text-accent-cyan">
            <Box className="w-3.5 h-3.5" />
            <span>Target: #{region.name || 'Selected Region'}</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Assigned to: Srishti Maurya (CesiumJS / 3D)
          </p>
        </div>
      </div>

      {/* Top Left Viewport HUD */}
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-surface/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-surface-elevated text-[11px] font-mono text-slate-300 shadow-md">
        <Crosshair className="w-3.5 h-3.5 text-accent-cyan" />
        <span>ROI: {region.name} [{region.lng.toFixed(2)}°E, {region.lat.toFixed(2)}°N]</span>
      </div>

      {/* Top Right Map Controls HUD */}
      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-1.5 bg-surface/80 backdrop-blur-md p-1.5 rounded-lg border border-surface-elevated shadow-md">
        <button title="Zoom In" className="p-1.5 text-slate-400 hover:text-white hover:bg-surface-elevated rounded transition-colors">
          <ZoomIn className="w-4 h-4" />
        </button>
        <button title="Zoom Out" className="p-1.5 text-slate-400 hover:text-white hover:bg-surface-elevated rounded transition-colors">
          <ZoomOut className="w-4 h-4" />
        </button>
        <button title="Reset Orientation" className="p-1.5 text-slate-400 hover:text-white hover:bg-surface-elevated rounded transition-colors">
          <RotateCw className="w-4 h-4" />
        </button>
        <button title="North Orientation" className="p-1.5 text-slate-400 hover:text-accent-cyan hover:bg-surface-elevated rounded transition-colors">
          <Compass className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Left Active Dataset Indicator */}
      <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-2 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-md border border-surface-elevated text-[10px] font-mono text-slate-400 shadow">
        <Layers className="w-3 h-3 text-accent-cyan" />
        <span>Dataset: {selectedDataset} | Active Layers: {activeLayerCount}</span>
      </div>

      {/* Bottom Right Scale / Coordinate Badge */}
      <div className="absolute bottom-4 right-4 z-10 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-md border border-surface-elevated text-[10px] font-mono text-slate-400 shadow">
        Scale: 1 : 50,000 | WGS84
      </div>
    </div>
  );
};
