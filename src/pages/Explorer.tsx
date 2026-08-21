import React from 'react';
import { AppLayout } from '../components/layout/AppLayout';

interface ExplorerPageProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export const Explorer: React.FC<ExplorerPageProps> = ({
  activePage,
  onPageChange,
}) => {
  return <AppLayout activePage={activePage} onPageChange={onPageChange} />;
};

export default Explorer;
