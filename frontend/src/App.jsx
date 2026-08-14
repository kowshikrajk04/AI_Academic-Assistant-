import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ClassifyWaste from './pages/ClassifyWaste.jsx';
import IndustryMatch from './pages/IndustryMatch.jsx';
import DumpingReports from './pages/DumpingReports.jsx';
import Marketplace from './pages/Marketplace.jsx';
import Rewards from './pages/Rewards.jsx';
import Forecast from './pages/Forecast.jsx';
import RouteOptimizer from './pages/RouteOptimizer.jsx';

const PAGES = {
  dashboard: Dashboard,
  classify: ClassifyWaste,
  industry: IndustryMatch,
  dumping: DumpingReports,
  marketplace: Marketplace,
  rewards: Rewards,
  forecast: Forecast,
  routes: RouteOptimizer
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [lang, setLang] = useState('en');
  const PageComponent = PAGES[activePage] || Dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar activePage={activePage} setActivePage={setActivePage} lang={lang} setLang={setLang} />
      <main className="flex-1 overflow-y-auto">
        <PageComponent lang={lang} setActivePage={setActivePage} />
      </main>
    </div>
  );
}
