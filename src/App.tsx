/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DataProvider, useData } from './contexts/DataContext';
import { ToastProvider } from './contexts/ToastContext';
import { useState } from 'react';
import AppLayout from './components/layout/AppLayout';
import OnboardingPage from './pages/OnboardingPage';
import TodayPage from './pages/TodayPage';
import BoardPage from './pages/BoardPage';
import CalendarPage from './pages/CalendarPage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';

function AppContent() {
  const { settings } = useData();
  const [currentPage, setCurrentPage] = useState<'today' | 'board' | 'calendar' | 'stats' | 'settings'>('today');

  if (!settings.isOnboarded) {
    return <OnboardingPage onComplete={() => setCurrentPage('today')} />;
  }

  return (
    <AppLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {currentPage === 'today' && <TodayPage onNavigate={setCurrentPage} />}
      {currentPage === 'board' && <BoardPage />}
      {currentPage === 'calendar' && <CalendarPage />}
      {currentPage === 'stats' && <StatsPage />}
      {currentPage === 'settings' && <SettingsPage />}
    </AppLayout>
  );
}

export default function App() {
  return (
    <DataProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </DataProvider>
  );
}
