import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { MobileBottomNav } from './MobileBottomNav';
import { useApp } from '../../context/AppContext';
import { QrCode, Plus, ExternalLink, Compass, ShoppingBag, ChevronDown, Check, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { QRCodeModal } from '../common/QRCodeModal';
import { getUI, translateCategory } from '../../utils/i18n';
import { getLocalizedStore } from '../../utils/localizedCatalog';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    stores,
    currentStoreId,
    setCurrentStoreId,
    currentStore,
    userRole,
    setUserRole,
    userLanguage,
    shgGroup,
    cartCount
  } = useApp();
  const [showQR, setShowQR] = React.useState(false);
  const [storeSwitcherOpen, setStoreSwitcherOpen] = React.useState(false);
  const location = useLocation();
  const ui = getUI(userLanguage);
  const locStore = getLocalizedStore(currentStore, userLanguage);

  useEffect(() => {
    setStoreSwitcherOpen(false);
    if (location.pathname === '/customer' && userRole !== 'customer') {
      setUserRole('customer');
    } else if (location.pathname === '/shg' && userRole !== 'shg_member') {
      setUserRole('shg_member');
    } else if (
      ['/dashboard', '/inventory', '/pricing', '/sales', '/reviews', '/credit', '/guidance', '/generator'].includes(location.pathname) &&
      userRole === 'customer'
    ) {
      setUserRole('vendor');
    }
  }, [location.pathname]);

  const topTitle =
    userRole === 'customer'
      ? ui.nav.customerDashboard
      : userRole === 'shg_member'
      ? shgGroup.name
      : locStore.name;

  const topBadge =
    userRole === 'customer'
      ? ui.roles.customerDesc
      : userRole === 'shg_member'
      ? ui.roles.shgDesc
      : translateCategory(currentStore.category, userLanguage);

  return (
    <div className="min-h-[calc(100vh-5rem)] khadi-blur-bg flex flex-col">
      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 min-w-0 pb-20 md:pb-8">
          {/* Top Bar inside Dashboard */}
          <div className="bg-[#FFFCF6]/92 backdrop-blur-md border-b border-sand-300 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-16 sm:top-20 z-30 shadow-xs">
            <div className="flex items-center gap-2.5 relative">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <h1 className="text-sm sm:text-base font-bold text-forest-900 truncate max-w-[200px] sm:max-w-xs">
                {topTitle}
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-sand-200 text-charcoal-700 hidden sm:inline-block">
                {topBadge}
              </span>

              {userRole !== 'customer' && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setStoreSwitcherOpen(!storeSwitcherOpen)}
                    className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-sand-100 hover:bg-sand-200 text-forest-900 rounded-lg border border-sand-300 transition"
                    title={ui.nav.switchStore}
                  >
                    <span className="hidden md:inline">{ui.nav.switchStore}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-charcoal-500" />
                  </button>

                  {storeSwitcherOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-sand-200 py-2 z-50 animate-fade-in">
                      <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-charcoal-400 tracking-wider">
                        {ui.nav.switchStore}
                      </div>
                      {stores.map(store => {
                        const sLoc = getLocalizedStore(store, userLanguage);
                        return (
                          <button
                            key={store.id}
                            type="button"
                            onClick={() => {
                              setCurrentStoreId(store.id);
                              setStoreSwitcherOpen(false);
                            }}
                            className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-sand-100 transition ${
                              currentStoreId === store.id ? 'bg-forest-50 font-bold text-forest-800' : 'text-charcoal-700'
                            }`}
                          >
                            <div className="min-w-0 pr-2">
                              <div className="truncate">{sLoc.name}</div>
                              <div className="text-[10px] text-charcoal-400 truncate">
                                {translateCategory(store.category, userLanguage)} • {sLoc.city}
                              </div>
                            </div>
                            {currentStoreId === store.id && <Check className="w-3.5 h-3.5 text-forest-800 shrink-0" />}
                          </button>
                        );
                      })}
                      <div className="border-t border-sand-200 mt-2 pt-2 px-2">
                        <Link
                          to="/generator"
                          onClick={() => setStoreSwitcherOpen(false)}
                          className="w-full py-1.5 px-2 text-xs text-center font-bold text-forest-800 bg-sand-100 hover:bg-forest-100 rounded-lg flex items-center justify-center gap-1.5 transition"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                          <span>{ui.nav.generateNewStore}</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {userRole === 'customer' ? (
                <>
                  <Link
                    to="/explore"
                    className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
                  >
                    <Compass className="w-3.5 h-3.5 text-gold-300" />
                    <span>{ui.nav.browseSellers}</span>
                  </Link>
                  <Link
                    to={`/store/${currentStore.id}`}
                    className="px-3 py-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-forest-200 transition"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-terracotta-500" />
                    <span>{ui.nav.activeCart} ({cartCount})</span>
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowQR(true)}
                    className="px-3 py-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-forest-200 transition"
                  >
                    <QrCode className="w-3.5 h-3.5 text-gold-500" />
                    <span>{ui.common.storeQR}</span>
                  </button>

                  <Link
                    to="/inventory"
                    className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{ui.common.addProduct}</span>
                  </Link>

                  <Link
                    to={`/store/${currentStore.id}`}
                    target="_blank"
                    className="p-1.5 text-charcoal-500 hover:text-forest-800 rounded-lg hover:bg-sand-100 transition hidden sm:inline-block"
                    title={ui.common.openStorefront}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Child Page Content */}
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <MobileBottomNav />

      {/* QR Code Modal */}
      <QRCodeModal
        store={currentStore}
        isOpen={showQR}
        onClose={() => setShowQR(false)}
      />
    </div>
  );
};
