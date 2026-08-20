import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Sidebar, NavPage } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { CsvUploadModal } from './components/common/CsvUploadModal';
import { LandingOverview } from './components/pages/LandingOverview';
import { AnalyticsDashboard } from './components/pages/AnalyticsDashboard';
import { PredictionSimulator } from './components/pages/PredictionSimulator';
import { DatasetExplorer } from './components/pages/DatasetExplorer';

const MainContent: React.FC = () => {
  const [activePage, setActivePage] = useState<NavPage>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const { isLoading } = useData();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4 text-slate-300">
        <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
        <div className="text-sm font-semibold tracking-wide">Loading Social Engagement Dataset & ML Models...</div>
      </div>
    );
  }

  const renderActivePage = () => {
    switch (activePage) {
      case 'overview':
        return <LandingOverview setActivePage={setActivePage} onOpenUpload={() => setUploadModalOpen(true)} />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'simulator':
        return <PredictionSimulator />;
      case 'explorer':
        return <DatasetExplorer />;
      default:
        return <LandingOverview setActivePage={setActivePage} onOpenUpload={() => setUploadModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Header */}
        <Header
          activePage={activePage}
          setMobileOpen={setMobileSidebarOpen}
          onOpenUploadModal={() => setUploadModalOpen(true)}
        />

        {/* Dynamic Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActivePage()}
        </main>

        {/* Global Footer */}
        <footer className="border-t border-slate-800/80 py-6 px-8 bg-slate-900/40 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              <span className="font-semibold text-slate-300">The Data-Driven Social Engagement Initiative</span> • Student DS/ML Viva Showcase
            </div>
            <div>
              Built for Google Colab Tasks 3–10 Results Ingestion
            </div>
          </div>
        </footer>
      </div>

      {/* In-App CSV Upload Modal */}
      <CsvUploadModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <MainContent />
    </DataProvider>
  );
}

export default App;
