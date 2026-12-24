import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Store as StoreIcon,
  Menu,
  X,
  Sparkles,
  Globe,
  ChevronDown,
  Search,
  Check,
  LayoutDashboard,
  ShoppingBag,
  Users2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole, Language } from '../../types';
import { getDashboardPathForRole, getUI, translateCategory } from '../../utils/i18n';
import { getExtraUI, getLocalizedStore } from '../../utils/localizedCatalog';

export const Navbar: React.FC = () => {
  const {
    currentStoreId,
    currentStore,
    userRole,
    setUserRole,
    userLanguage,
    setUserLanguage
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [dashboardsMenuOpen, setDashboardsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);

  const isDashboardArea = [
    '/dashboard',
    '/customer',
    '/generator',
    '/inventory',
    '/pricing',
    '/sales',
    '/shg',
    '/reviews',
    '/credit',
    '/guidance'
  ].some(path => location.pathname.startsWith(path));

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'hinglish', label: 'Hinglish', native: 'Hinglish' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' }
  ];

  const closeAllDropdowns = () => {
    setLangDropdownOpen(false);
    setDashboardsMenuOpen(false);
  };

  const handleRoleSwitch = (role: UserRole, closeMobile = false) => {
    setUserRole(role);
    closeAllDropdowns();
    if (closeMobile) setMobileMenuOpen(false);
    navigate(getDashboardPathForRole(role));
  };

  const activeDashboardPath = getDashboardPathForRole(userRole);
  const activeDashboardLabel =
    userRole === 'customer'
      ? ui.nav.customerDashboard
      : userRole === 'shg_member'
      ? ui.nav.shgDashboard
      : ui.nav.vendorDashboard;

  const dashboardLinks = [
    {
      role: 'vendor' as UserRole,
      path: '/dashboard',
      label: ui.nav.vendorDashboard,
      desc: ui.roles.vendorDesc,
      icon: LayoutDashboard,
    },
    {
      role: 'customer' as UserRole,
      path: '/customer',
      label: ui.nav.customerDashboard,
      desc: ui.roles.customerDesc,
      icon: ShoppingBag,
    },
    {
      role: 'shg_member' as UserRole,
      path: '/shg',
      label: ui.nav.shgDashboard,
      desc: ui.roles.shgDesc,
      icon: Users2,
    },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-sand-100/95 backdrop-blur-md border-b border-sand-300 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link to="/" onClick={closeAllDropdowns} className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center text-gold-300 font-extrabold shadow-sm group-hover:scale-105 transition-transform shrink-0">
                <StoreIcon className="w-5 h-5 text-gold-300" />
              </div>
              <div className="flex flex-col whitespace-nowrap">
                <span className="font-editorial font-bold text-lg xl:text-xl tracking-tight text-forest-800 leading-none">
                  {ui.common.brandNameFirst} <span className="text-terracotta-500 font-bold">{ui.common.brandNameSecond}</span>
                </span>
                <span className="text-[10px] text-charcoal-500 font-medium tracking-wide">
                  {ui.common.tagline}
                </span>
              </div>
            </Link>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap">
            <Link
              to="/"
              onClick={closeAllDropdowns}
              className={`text-xs xl:text-sm font-medium transition ${
                location.pathname === '/' ? 'text-forest-800 font-bold underline underline-offset-8 decoration-terracotta-500 decoration-2' : 'text-charcoal-600 hover:text-forest-800'
              }`}
            >
              {ui.nav.home}
            </Link>
            <Link
              to="/explore"
              onClick={closeAllDropdowns}
              className={`text-xs xl:text-sm font-medium transition flex items-center gap-1.5 ${
                location.pathname === '/explore' ? 'text-forest-800 font-bold underline underline-offset-8 decoration-terracotta-500 decoration-2' : 'text-charcoal-600 hover:text-forest-800'
              }`}
            >
              <Search className="w-3.5 h-3.5 text-gold-500" />
              <span>{ui.nav.explore}</span>
            </Link>

            {/* Dashboards Split Link + Dropdown: Direct click goes straight to Vendor Dashboard (/dashboard), chevron lists all 3 dashboards */}
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => handleRoleSwitch('vendor')}
                className={`text-xs xl:text-sm font-medium transition flex items-center gap-1.5 pr-1 ${
                  isDashboardArea
                    ? 'text-forest-800 font-bold underline underline-offset-8 decoration-terracotta-500 decoration-2'
                    : 'text-charcoal-600 hover:text-forest-800'
                }`}
                title={ui.nav.vendorDashboard}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-terracotta-500" />
                <span>{extraUi.dashboardsMenuLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !dashboardsMenuOpen;
                  closeAllDropdowns();
                  setDashboardsMenuOpen(next);
                }}
                className="p-1 rounded-lg text-charcoal-500 hover:text-forest-800 hover:bg-sand-200 transition"
                aria-label="Open dashboards menu"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {dashboardsMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-xl border border-sand-200 p-2 z-50 animate-fade-in space-y-1">
                  {dashboardLinks.map(item => {
                    const Icon = item.icon;
                    const isCurrent = isDashboardArea && userRole === item.role;
                    return (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() => handleRoleSwitch(item.role)}
                        className={`w-full p-2.5 rounded-xl text-left flex items-start gap-3 transition ${
                          isCurrent ? 'bg-forest-50 border border-forest-200' : 'hover:bg-sand-100'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isCurrent ? 'bg-forest-800 text-gold-300' : 'bg-sand-200 text-forest-800'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-forest-950 flex items-center justify-between">
                            <span>{item.label}</span>
                            {isCurrent && <Check className="w-3.5 h-3.5 text-forest-800" />}
                          </div>
                          <div className="text-[11px] text-charcoal-500 truncate mt-0.5">{item.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Tools & Role Controls */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  const next = !langDropdownOpen;
                  closeAllDropdowns();
                  setLangDropdownOpen(next);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-sand-300 text-xs font-semibold text-charcoal-700 hover:bg-sand-100 transition"
                title={ui.nav.changeLanguage}
              >
                <Globe className="w-3.5 h-3.5 text-forest-700" />
                <span>{languages.find(l => l.code === userLanguage)?.native || 'English'}</span>
                <ChevronDown className="w-3 h-3 text-charcoal-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-sand-200 py-1.5 z-50 animate-fade-in">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setUserLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-sand-100 transition ${
                        userLanguage === lang.code ? 'font-bold text-forest-800 bg-forest-50' : 'text-charcoal-700'
                      }`}
                    >
                      <span>{lang.native}</span>
                      <span className="text-[10px] text-charcoal-400">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3-Dashboard Quick Switcher Pill (Desktop) */}
            <div className="hidden sm:flex items-center p-1 bg-sand-200 rounded-full text-xs font-medium text-charcoal-600 border border-forest-800/10">
              {(['vendor', 'customer', 'shg_member'] as UserRole[]).map(role => {
                const isPillActive = isDashboardArea && userRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleRoleSwitch(role)}
                    className={`px-3 py-1 rounded-full transition ${
                      isPillActive
                        ? 'bg-forest-800 text-sand-100 font-semibold shadow-sm'
                        : 'hover:bg-white/70 hover:text-forest-800'
                    }`}
                  >
                    {ui.roles[role]}
                  </button>
                );
              })}
            </div>

            {/* Main CTA */}
            {isDashboardArea ? (
              <Link
                to={userRole === 'customer' ? '/explore' : `/store/${currentStoreId}`}
                target={userRole === 'customer' ? undefined : '_blank'}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-forest-800 hover:bg-forest-900 text-sand-100 rounded-full text-xs font-semibold shadow-soft transition"
              >
                <StoreIcon className="w-3.5 h-3.5 text-gold-300" />
                <span>{userRole === 'customer' ? ui.nav.browseSellers : ui.nav.viewStorefront}</span>
              </Link>
            ) : (
              <Link
                to="/generator"
                onClick={closeAllDropdowns}
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 bg-forest-800 hover:bg-terracotta-500 text-sand-100 rounded-xl text-xs sm:text-sm font-semibold shadow-soft transition group"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-200 group-hover:rotate-12 transition-transform" />
                <span>{ui.nav.createStoreCta}</span>
              </Link>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-charcoal-600 hover:text-forest-800 hover:bg-sand-100 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-sand-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-xl">
          <div className="flex items-center justify-between p-2 bg-sand-100 rounded-xl">
            <span className="text-xs font-semibold text-charcoal-600">{extraUi.dashboardsMenuLabel}</span>
            <div className="flex gap-1 text-xs">
              {(['vendor', 'customer', 'shg_member'] as UserRole[]).map(role => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSwitch(role, true)}
                  className={`px-2 py-1 rounded-md ${
                    isDashboardArea && userRole === role ? 'bg-forest-800 text-white font-bold' : 'text-charcoal-700'
                  }`}
                >
                  {ui.roles[role]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              to="/generator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-forest-800 text-white rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-300" />
              <span>{ui.nav.aiStoreGenerator}</span>
            </Link>
            <Link
              to={activeDashboardPath}
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-sand-200 text-forest-900 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5"
            >
              <StoreIcon className="w-3.5 h-3.5 text-forest-800" />
              <span>{activeDashboardLabel}</span>
            </Link>
          </div>

          <div className="divide-y divide-sand-100 text-sm font-medium pt-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-charcoal-800 hover:text-forest-800">
              {ui.nav.home}
            </Link>
            <Link to="/explore" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-charcoal-800 hover:text-forest-800">
              {ui.nav.explore}
            </Link>
            <button
              type="button"
              onClick={() => handleRoleSwitch('vendor', true)}
              className="w-full text-left block py-2.5 text-charcoal-800 hover:text-forest-800"
            >
              {ui.nav.vendorDashboard}
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch('customer', true)}
              className="w-full text-left block py-2.5 text-charcoal-800 hover:text-forest-800"
            >
              {ui.nav.customerDashboard}
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch('shg_member', true)}
              className="w-full text-left block py-2.5 text-charcoal-800 hover:text-forest-800"
            >
              {ui.nav.shgDashboard}
            </button>
            <Link to={`/store/${currentStoreId}`} onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-charcoal-800 hover:text-forest-800">
              {ui.nav.viewStorefront} ({getLocalizedStore(currentStore, userLanguage).name})
            </Link>
            <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-charcoal-800 hover:text-forest-800">
              {ui.nav.loginSwitchAccount}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
