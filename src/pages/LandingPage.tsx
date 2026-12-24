import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Users2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Compass
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { getUI } from '../utils/i18n';
import { getExtraUI } from '../utils/localizedCatalog';

export const LandingPage: React.FC = () => {
  const { userLanguage, setUserRole } = useApp();
  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);

  const dashboards: Array<{
    role: UserRole;
    path: string;
    title: string;
    badge: string;
    summary: string;
    points: [string, string, string];
    icon: React.ComponentType<{ className?: string }>;
    accentBg: string;
    hoverBorder: string;
    ctaColor: string;
  }> = [
    {
      role: 'vendor',
      path: '/dashboard',
      title: ui.nav.vendorDashboard,
      badge: ui.roles.vendor,
      summary: extraUi.vendorDashSummary,
      points: extraUi.vendorPoints,
      icon: LayoutDashboard,
      accentBg: 'bg-forest-800 text-gold-300',
      hoverBorder: 'hover:border-forest-800',
      ctaColor: 'bg-forest-800 hover:bg-forest-900 text-white',
    },
    {
      role: 'customer',
      path: '/customer',
      title: ui.nav.customerDashboard,
      badge: ui.roles.customer,
      summary: extraUi.customerDashSummary,
      points: extraUi.customerPoints,
      icon: ShoppingBag,
      accentBg: 'bg-terracotta-500 text-white',
      hoverBorder: 'hover:border-terracotta-500',
      ctaColor: 'bg-terracotta-500 hover:bg-terracotta-600 text-white',
    },
    {
      role: 'shg_member',
      path: '/shg',
      title: ui.nav.shgDashboard,
      badge: ui.roles.shg_member,
      summary: extraUi.shgDashSummary,
      points: extraUi.shgPoints,
      icon: Users2,
      accentBg: 'bg-gold-400 text-forest-950',
      hoverBorder: 'hover:border-gold-500',
      ctaColor: 'bg-forest-900 hover:bg-forest-950 text-gold-300',
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-8.5rem)] flex flex-col justify-between overflow-hidden bg-sand-100">
      {/* Top Ajrakh Ornamental Trim */}
      <div className="ajrakh-border h-3 w-full relative z-10 shrink-0" />

      {/* Warm Jharokha Courtyard Arches & Mandala SVG Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-35 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/khadi-texture-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-100/80 via-sand-100/65 to-sand-200/85" />
        <svg
          viewBox="0 0 1440 720"
          className="w-full h-full object-cover opacity-75"
          preserveAspectRatio="none"
        >
          <g fill="#EFE2C8" fillOpacity="0.65" stroke="#D4B486" strokeWidth="1.2">
            <path d="M40 720 V260 Q140 100 240 260 V720 Z" />
            <path d="M270 720 V260 Q370 100 470 260 V720 Z" />
            <path d="M500 720 V260 Q600 100 700 260 V720 Z" />
            <path d="M730 720 V260 Q830 100 930 260 V720 Z" />
            <path d="M960 720 V260 Q1060 100 1160 260 V720 Z" />
            <path d="M1190 720 V260 Q1290 100 1390 260 V720 Z" />
          </g>
          <g transform="translate(720,250)" fill="none" stroke="#B84A2D" strokeOpacity="0.14" strokeWidth="1.4">
            <circle r="290" />
            <circle r="230" />
            <circle r="170" />
            <circle r="110" />
            <polygon points="0,-260 55,-55 260,0 55,55 0,260 -55,55 -260,0 -55,-55" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="max-w-6xl w-full mx-auto space-y-8">
          {/* Clean Minimal Welcome Details */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFCF6]/95 border border-sand-300 shadow-soft text-xs font-bold text-forest-800">
              <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
              <span>{extraUi.dashboardsHubBadge}</span>
            </div>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-forest-950 tracking-tight leading-tight">
              {extraUi.firstPageTitle}
            </h1>

            <p className="font-editorial italic text-base sm:text-lg text-terracotta-600 font-semibold">
              &ldquo;{ui.landing.heroTitleStart} {ui.landing.heroTitleHighlight}&rdquo; — {ui.common.tagline}
            </p>

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              {extraUi.firstPageDesc}
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-forest-800">
              <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/90 border border-sand-300 shadow-xs">{ui.landing.stat1Val} • {ui.landing.stat1Label}</span>
              <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/90 border border-sand-300 shadow-xs">{ui.landing.stat2Val} {ui.landing.stat2Label}</span>
              <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/90 border border-sand-300 shadow-xs">{ui.landing.stat3Val} {ui.landing.stat3Label}</span>
            </div>
          </div>

          {/* Three Main Dashboard Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dashboards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.role}
                  to={card.path}
                  onClick={() => setUserRole(card.role)}
                  className={`bg-[#FFFCF6]/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border-2 border-sand-300 ${card.hoverBorder} shadow-premium transition-all flex flex-col justify-between group`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${card.accentBg} group-hover:scale-105 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-sand-200 text-forest-900 text-xs font-bold">
                        {card.badge}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display font-black text-xl text-forest-950 group-hover:text-terracotta-600 transition-colors">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mt-1.5">
                        {card.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-1 text-xs text-forest-900 font-medium">
                      {card.points.map((pt, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`mt-6 w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-between shadow-sm transition ${card.ctaColor}`}>
                    <span>{extraUi.openDashboardCta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Minimal Quick Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/generator"
              onClick={() => setUserRole('vendor')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFCF6] hover:bg-sand-200 text-forest-900 border border-sand-300 text-xs font-bold shadow-soft transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
              <span>{ui.landing.heroCtaPrimary}</span>
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFCF6] hover:bg-sand-200 text-forest-900 border border-sand-300 text-xs font-bold shadow-soft transition"
            >
              <Compass className="w-3.5 h-3.5 text-forest-700" />
              <span>{ui.landing.heroCtaSecondary}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Haldi Ornamental Trim */}
      <div className="ajrakh-haldi h-3 w-full relative z-10 shrink-0" />
    </div>
  );
};
