import React, { useState } from 'react';
import { NAVIGATION_ITEMS } from './data/dashboardData';
import LoginPage from './features/auth/LoginPage';
import ComingSoonPage from './features/comingSoon/ComingSoonPage';
import DashboardPage from './features/dashboard/dashboard/DashboardPage';
import ProductionPage from './features/dashboard/production/ProductionPage';
import MachineStatusPage from './features/dashboard/machine-status/MachineStatusPage';
import QualityPage from './features/dashboard/quality/QualityPage';
import MaintenancePage from './features/dashboard/maintenance/MaintenancePage';
import LiveDataPage from './features/dashboard/live-data/LiveDataPage';
import AppShell from './features/layout/AppShell';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');

  if (!user) {
    return (
      <LoginPage
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          setActivePage('live-data');
        }}
      />
    );
  }

  const currentNavItem = NAVIGATION_ITEMS.find((item) => item.id === activePage);

  return (
    <AppShell
      activePage={activePage}
      onSelectPage={(pageId) => setActivePage(pageId)}
      onLogout={() => setUser(null)}
    >
      {activePage === 'dashboard' ? (
        <DashboardPage />
      ) : activePage === 'production' ? (
        <ProductionPage />
      ) : activePage === 'machine-status' ? (
        <MachineStatusPage />
      ) : activePage === 'live-data' ? (
        <LiveDataPage />
      ) : activePage === 'quality' ? (
        <QualityPage />
      ) : activePage === 'maintenance' ? (
        <MaintenancePage />
      ) : (
        <ComingSoonPage
          moduleTitle={currentNavItem ? currentNavItem.label : 'Module'}
          onBackToDashboard={() => setActivePage('dashboard')}
        />
      )}
    </AppShell>
  );
}
