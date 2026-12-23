import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mic,
  QrCode,
  ShoppingBag,
  TrendingUp,
  Users2,
  Calculator,
  Star,
  ArrowRight,
  ShieldCheck,
  Store,
  ChevronRight,
  Heart
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BusinessCategory } from '../types';
import { getUI, translateCategory } from '../utils/i18n';

export const LandingPage: React.FC = () => {
  const { userLanguage, setUserRole } = useApp();
  const ui = getUI(userLanguage);

  const allCategories: Array<{
    name: BusinessCategory;
    img: string;
    fallback: string;
  }> = [
    { name: 'Traditional Clothing', img: '/images/clothing.jpg', fallback: '/images/clothing-arch.jpg' },
    { name: 'Handicrafts & Art', img: '/images/pottery.jpg', fallback: '/images/pottery.jpg' },
    { name: 'Pickles & Spices', img: '/images/spices.jpg', fallback: '/images/spices.jpg' },
    { name: 'Home Kitchen', img: '/images/kitchen.jpg', fallback: '/images/kitchen.jpg' },
    { name: 'Street Food', img: '/images/street.jpg', fallback: '/images/street.jpg' },
    { name: 'Bakery & Sweets', img: '/images/sweets.jpg', fallback: '/images/sweets.jpg' },
  ];

  const stepIcons = [ShoppingBag, Mic, Sparkles, QrCode];
  const featureConfig = [
    { icon: Sparkles, link: '/generator' },
    { icon: Mic, link: '/generator' },
    { icon: ShoppingBag, link: '/inventory' },
    { icon: Calculator, link: '/pricing' },
    { icon: TrendingUp, link: '/sales' },
    { icon: Users2, link: '/shg' },
    { icon: Star, link: '/reviews' },
    { icon: ShieldCheck, link: '/guidance' },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-sand-100 border-b border-sand-300">
        <div className="absolute inset-0 pointer-events-none opacity-65">
          <svg
            viewBox="0 0 1440 540"
            className="w-full h-full object-cover"
            preserveAspectRatio="none"
          >
            <g fill="#EFE2C8" stroke="#D4B486" strokeWidth="1.2">
              <path d="M40 540 V210 Q140 60 240 210 V540 Z" />
              <path d="M270 540 V210 Q370 60 470 210 V540 Z" />
              <path d="M500 540 V210 Q600 60 700 210 V540 Z" />
              <path d="M730 540 V210 Q830 60 930 210 V540 Z" />
              <path d="M960 540 V210 Q1060 60 1160 210 V540 Z" />
              <path d="M1190 540 V210 Q1290 60 1390 210 V540 Z" />
            </g>
            <g transform="translate(310,275)" fill="none" stroke="#B84A2D" strokeOpacity="0.16" strokeWidth="1.5">
              <circle r="215" />
              <circle r="170" />
              <circle r="125" />
              <circle r="80" />
              <polygon points="0,-195 45,-45 195,0 45,45 0,195 -45,45 -195,0 -45,-45" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-terracotta-500 text-sand-100 text-xs font-bold tracking-wide shadow-sm">
                <Sparkles className="w-4 h-4 text-gold-200" />
                <span>{ui.landing.heroBadge}</span>
              </div>

              <h1 className="font-editorial font-bold text-4xl sm:text-5xl lg:text-6xl text-forest-800 tracking-tight leading-[1.08]">
                {ui.landing.heroTitleStart} <br className="hidden sm:inline" />
                <span className="text-terracotta-500">
                  {ui.landing.heroTitleHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {ui.landing.heroSub}
                <span className="font-semibold text-forest-800 ml-1.5">
                  &ldquo;{ui.common.tagline}&rdquo;
                </span>
              </p>

              {/* CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/generator"
                  className="w-full sm:w-auto px-7 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-sand-100 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-glow transition-all transform hover:-translate-y-0.5 group"
                >
                  <Sparkles className="w-5 h-5 text-gold-200 group-hover:rotate-12 transition-transform" />
                  <span>{ui.landing.heroCtaPrimary}</span>
                  <ArrowRight className="w-4 h-4 text-gold-200" />
                </Link>

                <Link
                  to="/explore"
                  className="w-full sm:w-auto px-6 py-4 bg-[#FFFCF6] hover:bg-sand-200 text-forest-800 border-2 border-forest-800 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition shadow-soft"
                >
                  <Store className="w-5 h-5 text-terracotta-500" />
                  <span>{ui.landing.heroCtaSecondary}</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-5 grid grid-cols-3 gap-4 border-t border-sand-300 text-left max-w-xl mx-auto lg:mx-0">
                <div>
                  <div className="font-black text-xl sm:text-2xl text-terracotta-500">{ui.landing.stat1Val}</div>
                  <div className="text-xs text-charcoal-600 font-medium">{ui.landing.stat1Label}</div>
                </div>
                <div>
                  <div className="font-black text-xl sm:text-2xl text-terracotta-500">{ui.landing.stat2Val}</div>
                  <div className="text-xs text-charcoal-600 font-medium">{ui.landing.stat2Label}</div>
                </div>
                <div>
                  <div className="font-black text-xl sm:text-2xl text-terracotta-500">{ui.landing.stat3Val}</div>
                  <div className="text-xs text-charcoal-600 font-medium">{ui.landing.stat3Label}</div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
              <Link
                to="/explore?category=Traditional+Clothing"
                className="col-span-12 sm:col-span-7 group relative rounded-t-full rounded-b-2xl overflow-hidden border-[3px] border-terracotta-500 shadow-2xl bg-forest-800 h-72 sm:h-[370px]"
              >
                <img
                  src="/images/clothing-arch.jpg"
                  alt={ui.landing.showcaseClothing}
                  className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-forest-800/85 backdrop-blur-xs text-sand-100 text-xs font-bold flex items-center justify-between">
                  <span>{ui.landing.showcaseClothing}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
                </span>
              </Link>

              <div className="col-span-12 sm:col-span-5 flex flex-row sm:flex-col gap-4">
                <Link
                  to="/explore?category=Handicrafts+%26+Art"
                  className="flex-1 group relative rounded-2xl overflow-hidden border-2 border-gold-300 shadow-lg h-40 sm:h-[177px] bg-sand-200"
                >
                  <img
                    src="/images/pottery.jpg"
                    alt={ui.landing.showcasePottery}
                    className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-forest-800/85 text-sand-100 text-[11px] font-bold truncate">
                    {ui.landing.showcasePottery}
                  </span>
                </Link>

                <Link
                  to="/explore?category=Home+Kitchen"
                  className="flex-1 group relative rounded-2xl overflow-hidden border-2 border-forest-800 shadow-lg h-40 sm:h-[177px] bg-sand-200"
                >
                  <img
                    src="/images/kitchen.jpg"
                    alt={ui.landing.showcaseKitchen}
                    className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-forest-800/85 text-sand-100 text-[11px] font-bold truncate">
                    {ui.landing.showcaseKitchen}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="ajrakh-haldi h-3.5 w-full relative z-10" />

        {/* All 6 Categories Quick Showcase Bar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {allCategories.map((cat) => (
              <Link
                key={cat.name}
                to={`/explore?category=${encodeURIComponent(cat.name)}`}
                className="bg-[#FFFCF6] rounded-2xl p-2.5 border border-sand-300 shadow-soft hover:shadow-premium hover:border-terracotta-500 transition group"
              >
                <div className="h-24 w-full rounded-xl overflow-hidden bg-sand-200">
                  <img
                    src={cat.img}
                    alt={translateCategory(cat.name, userLanguage)}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = cat.fallback; }}
                    className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-2 px-0.5">
                  <div className="text-xs font-bold text-terracotta-600 truncate">
                    {translateCategory(cat.name, userLanguage)}
                  </div>
                  <div className="text-[11px] text-charcoal-600 truncate">
                    {ui.landing.catSubtitles[cat.name]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800 bg-[#FFFCF6]/95 px-3 py-1 rounded-full border border-sand-300 shadow-soft">
            {ui.landing.howItWorksBadge}
          </span>
          <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
            {ui.landing.howItWorksTitle}
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600">
            {ui.landing.howItWorksSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ui.landing.steps.map((item, idx) => {
            const Icon = stepIcons[idx] || Sparkles;
            return (
              <div
                key={idx}
                className="bg-[#FFFCF6]/92 backdrop-blur-sm p-6 rounded-3xl border border-sand-300 shadow-soft hover:shadow-premium transition-all relative group"
              >
                <div className="text-3xl font-black text-sand-300 group-hover:text-terracotta-500 transition-colors mb-4">
                  0{idx + 1}
                </div>
                <div className="w-12 h-12 rounded-2xl bg-sand-200 text-forest-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-terracotta-500" />
                </div>
                <h3 className="font-bold text-lg text-forest-800 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PLATFORM CORE FEATURES */}
      <section className="py-16 border-y border-sand-300 bg-[#FAF3E3]/55 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800 bg-[#FFFCF6]/95 px-3 py-1 rounded-full border border-sand-300">
              {ui.landing.ecosystemBadge}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
              {ui.landing.ecosystemTitle}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              {ui.landing.ecosystemSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ui.landing.features.map((feature, idx) => {
              const cfg = featureConfig[idx] || { icon: Sparkles, link: '/generator' };
              const Icon = cfg.icon;
              return (
                <Link
                  key={idx}
                  to={cfg.link}
                  onClick={() => {
                    if (cfg.link === '/shg') setUserRole('shg_member');
                  }}
                  className="bg-[#FFFCF6]/92 backdrop-blur-sm p-6 rounded-3xl border border-sand-300 shadow-soft hover:shadow-premium transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-forest-800 text-gold-300 flex items-center justify-center mb-4 group-hover:bg-terracotta-500 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-forest-800 mb-2 group-hover:text-terracotta-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-sand-200 flex items-center text-xs font-bold text-forest-800 gap-1 group-hover:gap-2 transition-all">
                    <span>{ui.landing.tryFeature}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-terracotta-500" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REAL IMPACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-800 rounded-3xl sm:rounded-[40px] text-sand-100 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="px-3 py-1 bg-white/10 text-gold-300 rounded-full text-xs font-bold border border-white/15 inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-terracotta-500 text-terracotta-500" /> {ui.landing.impactBadge}
              </span>

              <h2 className="font-editorial font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                {ui.landing.impactTitle}
              </h2>

              <p className="text-sm sm:text-base text-sand-200/85 leading-relaxed font-normal">
                {ui.landing.impactDesc}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-forest-900/90 rounded-2xl border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gold-300">72%</div>
                  <div className="text-xs text-sand-200/80 mt-1">{ui.landing.impactStat1Desc}</div>
                </div>
                <div className="p-4 bg-forest-900/90 rounded-2xl border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gold-300">+48%</div>
                  <div className="text-xs text-sand-200/80 mt-1">{ui.landing.impactStat2Desc}</div>
                </div>
              </div>
            </div>

            {/* Testimonial / Story Card */}
            <div className="bg-sand-100 text-charcoal rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 border border-sand-300">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/chef.jpg"
                  alt="Anjali Sharma"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-gold-300 opacity-100"
                />
                <div>
                  <h4 className="font-bold text-base text-forest-800">Anjali Sharma</h4>
                  <p className="text-xs text-charcoal-500">{ui.landing.testimonialRole}</p>
                  <div className="flex items-center gap-0.5 text-gold-400 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold-300" />
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm text-charcoal-700 italic leading-relaxed border-l-4 border-terracotta-500 pl-3">
                &ldquo;{ui.landing.testimonialQuote}&rdquo;
              </blockquote>

              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-forest-800 border-t border-sand-300">
                <span>{ui.landing.verifiedVendor}</span>
                <Link to="/store/maa-ki-rasoi" className="text-terracotta-600 underline flex items-center gap-1">
                  {ui.landing.viewSampleStore} <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
          {ui.landing.ctaTitle}
        </h2>
        <p className="text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto">
          {ui.landing.ctaSub}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/generator"
            className="w-full sm:w-auto px-8 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-white rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-glow transition"
          >
            <Sparkles className="w-5 h-5 text-gold-200" />
            <span>{ui.landing.ctaLaunch}</span>
          </Link>

          <Link
            to="/dashboard"
            onClick={() => setUserRole('vendor')}
            className="w-full sm:w-auto px-6 py-4 bg-[#FFFCF6] hover:bg-sand-200 border-2 border-forest-800 text-forest-800 rounded-full font-bold text-sm sm:text-base transition"
          >
            <span>{ui.landing.ctaDemo}</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
