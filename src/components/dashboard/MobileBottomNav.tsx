import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  IndianRupee,
  Calculator,
  Store,
  ShoppingBag,
  Compass,
  Users2,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getUI } from '../../utils/i18n';

interface BottomNavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
}

export const MobileBottomNav: React.FC = () => {
  const { currentStore, userRole, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const items: BottomNavItem[] =
    userRole === 'customer'
      ? [
          { to: '/customer', label: ui.sidebar.customerHome, icon: ShoppingBag, exact: true },
          { to: '/explore', label: ui.nav.browseSellers, icon: Compass },
          { to: `/store/${currentStore.id}`, label: ui.common.openStorefront, icon: Store },
          { to: '/auth', label: ui.roles.customer, icon: UserCheck },
        ]
      : userRole === 'shg_member'
      ? [
          { to: '/shg', label: ui.roles.shg_member, icon: Users2, exact: true },
          { to: '/inventory', label: ui.sidebar.shgCatalog, icon: Package },
          { to: '/sales', label: ui.sidebar.shgSales, icon: IndianRupee },
          { to: '/credit', label: ui.sidebar.credit, icon: TrendingUp },
          { to: `/store/${currentStore.id}`, label: ui.common.openStorefront, icon: Store },
        ]
      : [
          { to: '/dashboard', label: ui.sidebar.overview, icon: LayoutDashboard, exact: true },
          { to: '/inventory', label: ui.sidebar.inventory, icon: Package },
          { to: '/sales', label: ui.sidebar.sales, icon: IndianRupee },
          { to: '/pricing', label: ui.sidebar.pricing, icon: Calculator },
          { to: `/store/${currentStore.id}`, label: ui.common.openStorefront, icon: Store },
        ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-sand-300 py-1.5 px-2 flex items-center justify-around shadow-lg">
      {items.map(item => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={Boolean(item.exact)}
            className={({ isActive }) => `
              flex flex-col items-center justify-center p-1.5 rounded-lg text-[10px] font-medium transition max-w-[78px] ${
                isActive ? 'text-forest-800 font-bold' : 'text-charcoal-500'
              }
            `}
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="truncate w-full text-center">{item.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
};
