import React from 'react';
import { Layers, Globe, Cpu, BarChart3, Info, Sparkles } from 'lucide-react';

interface NavbarProps {
  activePage?: string;
  onPageChange?: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage = 'explorer',
  onPageChange,
}) => {
  const navItems = [
    { id: 'explorer', label: 'Explorer', icon: Globe },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'ai', label: 'AI Assistant', icon: Cpu },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <header className="h-14 bg-surface border-b border-surface-elevated flex items-center justify-between px-4 select-none z-30 shrink-0">
      {/* Brand & Project Info */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center text-white shadow-md shadow-primary-500/20">
          <Layers className="w-5 h-5" />
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-bold text-base tracking-wide text-slate-100">
            ISRO EO Vision LLM
          </span>
          <span className="hidden md:inline-block text-[11px] font-medium tracking-wider uppercase px-2 py-0.5 rounded bg-primary-600/20 text-accent-cyan border border-primary-500/30">
            Geospatial Intel
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex items-center space-x-1 bg-background/60 p-1 rounded-lg border border-surface-elevated/50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange?.(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? 'bg-primary-600 text-white shadow-sm shadow-primary-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-surface-elevated/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* System Status / Badge */}
      <div className="flex items-center space-x-3">
        <div className="hidden sm:flex items-center space-x-2 px-2.5 py-1 rounded-full bg-surface-elevated/80 border border-slate-700/60 text-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-300 font-mono text-[11px]">System Ready</span>
        </div>

        <button className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-xs hover:bg-accent-cyan/20 transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="font-medium hidden sm:inline">Vision Engine</span>
        </button>
      </div>
    </header>
  );
};
