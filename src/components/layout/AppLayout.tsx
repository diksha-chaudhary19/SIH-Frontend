import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { RightInfoPanel } from './RightInfoPanel';
import { BottomPanel } from './BottomPanel';

interface AppLayoutProps {
  activePage?: string;
  onPageChange?: (page: string) => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  activePage = 'explorer',
  onPageChange,
}) => {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-slate-100 overflow-hidden font-sans">
      {/* 1. Top Navigation Bar */}
      <Navbar activePage={activePage} onPageChange={onPageChange} />

      {/* 2. Main Workspace: Left Controls + Center Map + Right Info */}
      <div className="flex-1 flex flex-row overflow-hidden min-h-0 relative">
        {/* Left Sidebar Control Panel */}
        <Sidebar
          isCollapsed={leftCollapsed}
          onToggleCollapse={() => setLeftCollapsed(!leftCollapsed)}
        />

        {/* Center Visualization Slot (CesiumJS 3D Earth) */}
        <main className="flex-1 flex flex-col min-w-0 h-full relative overflow-hidden">
          <MapPlaceholder />
        </main>

        {/* Right Information & Results Panel */}
        <RightInfoPanel
          isCollapsed={rightCollapsed}
          onToggleCollapse={() => setRightCollapsed(!rightCollapsed)}
        />
      </div>

      {/* 3. Bottom Analysis / Timeline / AI Panel */}
      <BottomPanel />
    </div>
  );
};
