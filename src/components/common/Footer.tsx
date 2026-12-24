import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Store, ShieldCheck, Heart, Sparkles, Phone, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getUI } from '../../utils/i18n';

export const Footer: React.FC = () => {
  const { userLanguage, setUserRole } = useApp();
  const ui = getUI(userLanguage);
  const location = useLocation();

  // Keep the very first homepage (/) minimal and clean without a heavy multi-column footer
  if (location.pathname === '/') {
    return (
      <footer className="border-t border-sand-300 bg-sand-100/90 py-4 px-4 text-center text-xs text-charcoal-500">
        © {new Date().getFullYear()} {ui.footer.copyright}
      </footer>
    );
  }

  return (
    <footer className="bg-forest-800 text-sand-200 mt-16">
      <div className="ajrakh-border h-3.5 w-full" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-forest-700 flex items-center justify-center text-gold-300 font-extrabold shadow">
                <Store className="w-5 h-5 text-gold-300" />
              </div>
              <span className="font-editorial font-bold text-xl tracking-tight text-sand-100">
                {ui.common.brandNameFirst}{' '}
                <span className="text-terracotta-400 font-bold">{ui.common.brandNameSecond}</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-sand-200/80 leading-relaxed max-w-sm">
              {ui.footer.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="px-2.5 py-1 bg-forest-900/80 text-gold-300 rounded-lg border border-forest-800/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> {ui.footer.voiceBadge}
              </span>
              <span className="px-2.5 py-1 bg-forest-900/80 text-emerald-300 rounded-lg border border-forest-800/80 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> {ui.footer.ondcBadge}
              </span>
              <span className="px-2.5 py-1 bg-forest-900/80 text-sage-300 rounded-lg border border-forest-800/80">
                {ui.footer.svanidhiBadge}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              {ui.footer.platformHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-sage-200">
              <li>
                <Link to="/generator" className="hover:text-white transition flex items-center gap-1">
                  {ui.footer.links.generator}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" onClick={() => setUserRole('vendor')} className="hover:text-white transition">
                  {ui.footer.links.vendorDashboard}
                </Link>
              </li>
              <li>
                <Link to="/customer" onClick={() => setUserRole('customer')} className="hover:text-white transition">
                  {ui.footer.links.customerDashboard}
                </Link>
              </li>
              <li>
                <Link to="/inventory" className="hover:text-white transition">
                  {ui.footer.links.inventory}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition">
                  {ui.footer.links.pricing}
                </Link>
              </li>
              <li>
                <Link to="/sales" className="hover:text-white transition">
                  {ui.footer.links.sales}
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & SHG */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              {ui.footer.cooperativeHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-sage-200">
              <li>
                <Link to="/shg" onClick={() => setUserRole('shg_member')} className="hover:text-white transition">
                  {ui.footer.links.shg}
                </Link>
              </li>
              <li>
                <Link to="/credit" className="hover:text-white transition">
                  {ui.footer.links.credit}
                </Link>
              </li>
              <li>
                <Link to="/guidance" className="hover:text-white transition">
                  {ui.footer.links.guidance}
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition">
                  {ui.footer.links.reviews}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-white transition">
                  {ui.footer.links.explore}
                </Link>
              </li>
              <li>
                <Link to="/store/maa-ki-rasoi" className="hover:text-white transition flex items-center gap-1">
                  {ui.footer.links.sampleStore} <ArrowUpRight className="w-3 h-3 text-gold-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Vernacular & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              {ui.footer.supportHeading}
            </h4>
            <p className="text-xs text-sage-300/80">
              {ui.footer.supportDesc}
            </p>
            <div className="pt-2 text-xs text-sage-200 space-y-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>{ui.footer.helpline}</span>
              </div>
              <p className="text-[11px] text-sage-400">{ui.footer.helplineSub}</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sage-300/70 gap-4">
          <p>© {new Date().getFullYear()} {ui.footer.copyright}</p>
          <div className="flex items-center gap-1 text-gold-400/90 font-medium">
            <span>{ui.footer.madeWith}</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>{ui.footer.madeFor}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
