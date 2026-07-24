import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Search, ShoppingBag, Sparkles, Navigation, Store, PackageCheck, ShieldCheck, Bike, MapPin } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { currentView, navigate, viewParams, cartCount, activeOrderId, user } = useApp();

  if (currentView === 'landing' || currentView === 'auth') {
    return null;
  }

  const getNavItems = () => {
    if (user.role === 'pharmacy') {
      return [
        { id: 'pharmacy-dashboard', label: 'Dispense', icon: Store },
        { id: 'interaction-checker', label: 'Clinical AI', icon: Sparkles, highlight: true },
        { id: 'search', label: 'Catalog', icon: Search },
      ];
    }

    if (user.role === 'rider') {
      return [
        { id: 'rider-dashboard', label: 'Deliveries', icon: Bike },
        { id: 'tracking', label: 'GPS Telemetry', icon: Navigation, activeOrder: activeOrderId || 'ORD-98231' },
      ];
    }

    return [
      { id: 'home', label: 'Explore', icon: Home },
      { id: 'search', label: 'Search', icon: Search },
      { id: 'interaction-checker', label: 'Safety AI', icon: Sparkles, highlight: true },
      { id: 'cart', label: 'Cart', icon: ShoppingBag, badge: cartCount },
      { id: 'tracking', label: 'Live Track', icon: Navigation, activeOrder: activeOrderId },
    ];
  };

  const navItems = getNavItems();

  return (
    <nav className="fixed bottom-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto bg-[#12121e]/80 backdrop-blur-2xl border border-white/10 rounded-3xl py-2 px-3 shadow-2xl shadow-black/80 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentView === item.id ||
            (item.id === 'tracking' && (currentView === 'track' || currentView === 'tracking')) ||
            (item.id === 'pharmacy-dashboard' && (currentView === 'pharmacy' || currentView === 'pharmacy-dashboard') && viewParams.tab !== 'clinical') ||
            (item.id === 'rider-dashboard' && (currentView === 'rider' || currentView === 'rider-dashboard')) ||
            (item.id === 'interaction-checker' && (
              (user.role === 'pharmacy' && (currentView === 'pharmacy-dashboard' || currentView === 'pharmacy') && viewParams.tab === 'clinical') ||
              (user.role !== 'pharmacy' && currentView === 'drug-detail' && viewParams.openChecker)
            ));

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'tracking') {
                  navigate('track', { orderId: activeOrderId || 'ORD-98231' });
                } else if (item.id === 'interaction-checker') {
                  if (user.role === 'pharmacy') {
                    navigate('pharmacy-dashboard', { tab: 'clinical' });
                  } else {
                    navigate('drug-detail', { id: 'drug_amoxicillin_500', openChecker: true });
                  }
                } else if (item.id === 'pharmacy-dashboard') {
                  navigate('pharmacy-dashboard', { tab: 'orders' });
                } else {
                  navigate(item.id);
                }
              }}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-300 active:scale-90 ${
                isActive
                  ? 'text-[#00D37F]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110 text-[#00D37F]' : item.highlight ? 'text-emerald-400' : ''}`} />
                
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-[#00D37F] text-black font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-md shadow-[#00D37F]/30 border border-slate-900">
                    {item.badge}
                  </span>
                )}
                
                {item.id === 'tracking' && item.activeOrder && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00D37F] rounded-full animate-ping" />
                )}
              </div>
              
              <span className={`text-[10px] tracking-tight font-medium mt-1 transition-colors ${isActive ? 'text-white font-bold' : 'text-slate-400'}`}>
                {item.label}
              </span>

              {isActive && (
                <div className="absolute -bottom-1 w-1.5 h-1.5 bg-[#00D37F] rounded-full shadow-[0_0_8px_#00D37F]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
