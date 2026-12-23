import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  Package,
  Calculator,
  IndianRupee,
  Users2,
  Star,
  TrendingUp,
  ExternalLink,
  Store,
  Compass,
  ArrowLeft,
  BookOpen,
  ShoppingBag,
  Heart,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getUI, translateCategory } from '../../utils/i18n';
import { getCategoryFallbackImage } from '../../utils/categoryMedia';
import { getLocalizedStore } from '../../utils/localizedCatalog';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const { currentStore, userRole, userLanguage, shgGroup, userPhone } = useApp();
  const ui = getUI(userLanguage);

  const vendorNavItems: NavItem[] = [
    { to: '/dashboard', label: ui.sidebar.overview, icon: LayoutDashboard, exact: true },
    { to: '/generator', label: ui.sidebar.aiGenerator, icon: Sparkles, badge: ui.sidebar.voiceBadge },
    { to: '/inventory', label: ui.sidebar.inventory, icon: Package },
    { to: '/pricing', label: ui.sidebar.pricing, icon: Calculator },
    { to: '/sales', label: ui.sidebar.sales, icon: IndianRupee },
    { to: '/reviews', label: ui.sidebar.reviews, icon: Star },
    { to: '/credit', label: ui.sidebar.credit, icon: TrendingUp },
    { to: '/guidance', label: ui.sidebar.guidance, icon: BookOpen, badge: ui.sidebar.guideBadge },
  ];

  const customerNavItems: NavItem[] = [
    { to: '/customer', label: ui.sidebar.customerHome, icon: ShoppingBag, exact: true },
    { to: '/explore', label: ui.sidebar.exploreSellers, icon: Compass },
    { to: `/store/${currentStore.id}`, label: ui.sidebar.featuredStore, icon: Store },
    { to: '/auth', label: ui.sidebar.switchAccount, icon: UserCheck },
  ];

  const shgNavItems: NavItem[] = [
    { to: '/shg', label: ui.sidebar.shgOverview, icon: Users2, exact: true, badge: ui.sidebar.shgBadge },
    { to: '/inventory', label: ui.sidebar.shgCatalog, icon: Package },
    { to: '/sales', label: ui.sidebar.shgSales, icon: IndianRupee },
    { to: '/credit', label: ui.sidebar.shgCredit, icon: TrendingUp },
    { to: '/guidance', label: ui.sidebar.shgGuidance, icon: BookOpen, badge: ui.sidebar.guideBadge },
    { to: '/generator', label: ui.sidebar.aiGenerator, icon: Sparkles, badge: ui.sidebar.voiceBadge },
  ];

  const navItems: NavItem[] =
    userRole === 'customer'
      ? customerNavItems
      : userRole === 'shg_member'
      ? shgNavItems
      : vendorNavItems;

  const sectionTitle =
    userRole === 'customer'
      ? ui.sidebar.customerSection
      : userRole === 'shg_member'
      ? ui.sidebar.shgSection
      : ui.sidebar.vendorSection;

  const fallbackImg = getCategoryFallbackImage(currentStore.category);

  return (
    <aside className="w-64 bg-forest-900 text-white shrink-0 hidden md:flex flex-col justify-between border-r border-forest-950 min-h-[calc(100vh-4rem)]">
      {/* Top Section */}
      <div className="p-4 space-y-6">
        {/* Role-Specific Context Card */}
        {userRole === 'customer' ? (
          <div className="p-3 bg-forest-800/80 rounded-2xl border border-forest-700/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-terracotta-500 text-white flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-sm text-sand-50 truncate leading-tight">
                {ui.roles.customer}
              </h4>
              <span className="text-[11px] text-sage-300 truncate block mt-0.5">
                {userPhone}
              </span>
            </div>
          </div>
        ) : userRole === 'shg_member' ? (
          <div className="p-3 bg-forest-800/80 rounded-2xl border border-forest-700/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-400 text-forest-950 flex items-center justify-center shrink-0">
              <Users2 className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-sm text-sand-50 truncate leading-tight">
                {shgGroup.name}
              </h4>
              <span className="text-[11px] text-sage-300 truncate block mt-0.5">
                {shgGroup.villageOrCity}
              </span>
            </div>
          </div>
        ) : (
          <div className="p-3 bg-forest-800/80 rounded-2xl border border-forest-700/60 flex items-center gap-3">
            <img
              src={currentStore.logoUrl || fallbackImg}
              alt={getLocalizedStore(currentStore, userLanguage).name}
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
              className="w-10 h-10 rounded-xl object-cover border border-forest-600 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-sm text-sand-50 truncate leading-tight">
                {getLocalizedStore(currentStore, userLanguage).name}
              </h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-sage-300 truncate">
                  {translateCategory(currentStore.category, userLanguage)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-sage-400">
            {sectionTitle}
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={Boolean(item.exact)}
                className={({ isActive }) => `
                  flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition group ${
                    isActive
                      ? 'bg-forest-800 text-gold-300 shadow-sm border-l-4 border-gold-400'
                      : 'text-sage-200 hover:bg-forest-800/50 hover:text-white'
                  }
                `}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] uppercase font-extrabold bg-gold-400 text-forest-950 rounded-md">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Storefront & Explore links */}
      <div className="p-4 border-t border-forest-800/60 space-y-2">
        {userRole !== 'customer' && (
          <Link
            to={`/store/${currentStore.id}`}
            target="_blank"
            className="w-full py-2.5 px-3 bg-gold-400 hover:bg-gold-500 text-forest-950 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow transition"
          >
            <Store className="w-4 h-4" />
            <span>{ui.sidebar.openLiveStorefront}</span>
            <ExternalLink className="w-3.5 h-3.5 ml-auto" />
          </Link>
        )}

        <Link
          to="/explore"
          className="w-full py-2 px-3 bg-forest-800/60 hover:bg-forest-800 text-sage-200 hover:text-white rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>{ui.sidebar.exploreSellers}</span>
        </Link>

        <Link
          to="/"
          className="w-full py-1 text-center text-[11px] text-sage-400 hover:text-sage-200 transition flex items-center justify-center gap-1"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>{ui.common.backToLanding}</span>
        </Link>
      </div>
    </aside>
  );
};
