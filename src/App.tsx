import React, { useState } from 'react';
import { Explorer } from './pages/Explorer';
import { AnalysisPage } from './pages/AnalysisPage';
import { AiPage } from './pages/AiPage';
import { AboutPage } from './pages/AboutPage';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState('explorer');

  if (activePage === 'analysis') {
    return <AnalysisPage activePage={activePage} onPageChange={setActivePage} />;
  }

  if (activePage === 'ai') {
    return <AiPage activePage={activePage} onPageChange={setActivePage} />;
  }

  if (activePage === 'about') {
    return <AboutPage activePage={activePage} onPageChange={setActivePage} />;
  }

  return <Explorer activePage={activePage} onPageChange={setActivePage} />;
};

export default App;
