import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { AiHealthConciergeFAB } from './components/AiHealthConciergeFAB';

import { LandingView } from './views/LandingView';
import { AuthView } from './views/AuthView';
import { HomeView } from './views/HomeView';
import { SearchView } from './views/SearchView';
import { DrugDetailView } from './views/DrugDetailView';
import { CartView } from './views/CartView';
import { TrackingView } from './views/TrackingView';
import { PharmacyView } from './views/PharmacyView';
import { RiderView } from './views/RiderView';

const MainContent: React.FC = () => {
  const { currentView, user } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingView />;
      case 'auth':
        return <AuthView />;
      case 'home':
        if (user.role === 'pharmacy') return <PharmacyView />;
        if (user.role === 'rider') return <RiderView />;
        return <HomeView />;
      case 'pharmacy':
      case 'pharmacy-dashboard':
        return <PharmacyView />;
      case 'rider':
      case 'rider-dashboard':
        return <RiderView />;
      case 'search':
        return <SearchView />;
      case 'drug-detail':
        return <DrugDetailView />;
      case 'cart':
        return <CartView />;
      case 'track':
      case 'tracking':
        return <TrackingView />;
      default:
        if (user.role === 'pharmacy') return <PharmacyView />;
        if (user.role === 'rider') return <RiderView />;
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080810] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      <Toast />
      <Navbar />
      <main className="flex-1 max-w-md mx-auto w-full">
        {renderView()}
      </main>
      <AiHealthConciergeFAB />
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
