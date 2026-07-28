import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/layout/ToastContainer';

// Modals & Previews
import { UploadModal } from './components/common/UploadModal';
import { ShareModal } from './components/common/ShareModal';
import { FilePreviewModal } from './components/previews/FilePreviewModal';

// Page Views
import { LandingView } from './views/LandingView';
import { DashboardView } from './views/DashboardView';
import { FilesView } from './views/FilesView';
import { AISuiteView } from './views/AISuiteView';
import { SecurityView } from './views/SecurityView';
import { AdminView } from './views/AdminView';
import { APIPlaygroundView } from './views/APIPlaygroundView';
import { PricingView } from './views/PricingView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingView />;
      case 'dashboard':
        return <DashboardView />;
      case 'files':
      case 'shared':
      case 'recent':
      case 'favorites':
      case 'trash':
        return <FilesView />;
      case 'ai_suite':
        return <AISuiteView />;
      case 'security':
        return <SecurityView />;
      case 'admin':
        return <AdminView />;
      case 'api_playground':
        return <APIPlaygroundView />;
      case 'pricing':
        return <PricingView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex flex-1 max-w-7xl w-full mx-auto">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto max-w-full">
          {renderView()}
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <ToastContainer />
      <UploadModal />
      <ShareModal />
      <FilePreviewModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
};

export default App;
