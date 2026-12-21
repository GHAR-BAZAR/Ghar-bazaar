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
import { getUI } from '../utils/i18n';

export const LandingPage: React.FC = () => {
  const { currentStore, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  return (
    <div className="space-y-20 pb-16 bg-sand-100">

      {/* 1. HERO SECTION — Wallpaper 3 Kitchen Documentary Backdrop + Exact Original Elements */}
      <section
        className="relative overflow-hidden bg-[#260E15] text-sand-100 pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-20"
        style={{
          backgroundImage: "url('/hero-kitchen-wallpaper.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content — Original Copy, CTAs & Trust Indicators */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/75 border border-gold-300/40 text-gold-300 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-gold-300" />
                <span>{ui.heroBadge}</span>
              </div>

              <h1 className="font-editorial font-bold text-4xl sm:text-5xl lg:text-6xl text-sand-100 tracking-tight leading-[1.08]">
                {ui.heroTitleStart} <br className="hidden sm:inline" />
                <span className="text-terracotta-500">
                  {ui.heroTitleHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-sand-200/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {ui.heroSub}
                <span className="font-semibold text-gold-300 ml-1">
                  &ldquo;{ui.tagline}&rdquo;
                </span>
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/generator"
                  className="w-full sm:w-auto px-7 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-white rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-glow transition-all transform hover:-translate-y-0.5 group"
                >
                  <Sparkles className="w-5 h-5 text-gold-200 group-hover:rotate-12 transition-transform" />
                  <span>{ui.heroCtaPrimary}</span>
                  <ArrowRight className="w-4 h-4 text-gold-200" />
                </Link>

                <Link
                  to="/explore"
                  className="w-full sm:w-auto px-6 py-4 bg-sand-100 hover:bg-sand-200 text-forest-800 border border-sand-300 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition shadow-soft"
                >
                  <Store className="w-5 h-5 text-forest-800" />
                  <span>{ui.heroCtaSecondary}</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/15 text-left max-w-xl mx-auto lg:mx-0">
                <div>
                  <div className="font-black text-xl sm:text-2xl text-gold-300">3 Mins</div>
                  <div className="text-xs text-sand-200/80 font-medium">From Voice to Storefront</div>
                </div>
                <div>
                  <div className="font-black text-xl sm:text-2xl text-gold-300">0%</div>
                  <div className="text-xs text-sand-200/80 font-medium">Platform Commission</div>
                </div>
                <div>
                  <div className="font-black text-xl sm:text-2xl text-gold-300">₹0</div>
                  <div className="text-xs text-sand-200/80 font-medium">Setup Cost for Vendors</div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Original Smartphone Mockup Styled in Burgundy & Beige */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[340px] sm:rotate-2 transition-transform hover:rotate-0">
                {/* Smartphone Device Frame */}
                <div className="relative bg-[#1C1618] p-3.5 rounded-[44px] shadow-2xl border-4 border-[#3a2a2e]">
                  {/* Speaker notch */}
                  <div className="w-24 h-4 bg-[#120C0E] rounded-full mx-auto mb-2" />

                  {/* Screen Content */}
                  <div className="bg-sand-100 rounded-[32px] overflow-hidden border border-sand-300 shadow-inner">
                    {/* Header Image */}
                    <div className="relative h-28 overflow-hidden">
                      <img
                        src={currentStore.bannerUrl}
                        alt={currentStore.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1618]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-3 text-white">
                        <span className="text-[10px] uppercase font-bold bg-sage-500 text-sand-100 px-2 py-0.5 rounded-md">
                          Verified Local
                        </span>
                        <h4 className="text-sm font-bold truncate drop-shadow mt-0.5">{currentStore.name}</h4>
                      </div>
                    </div>

                    {/* Catalog Teaser */}
                    <div className="p-3 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-charcoal-500 font-medium">
                        <span>⭐ {currentStore.rating} ({currentStore.reviewCount} reviews)</span>
                        <span className="text-sage-600 font-bold">Open Now</span>
                      </div>

                      {/* Sample Product item 1 */}
                      <div className="p-2 bg-white rounded-xl border border-sand-300 flex items-center justify-between gap-2 shadow-soft">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-forest-800 truncate">Dal Makhani Thali</p>
                          <p className="text-[10px] text-charcoal-500">Fresh homemade pure desi ghee</p>
                          <p className="text-xs font-black text-forest-800 mt-0.5">₹180</p>
                        </div>
                        <Link
                          to={`/store/${currentStore.id}`}
                          className="px-2.5 py-1 bg-terracotta-500 hover:bg-terracotta-600 text-white rounded-lg text-[11px] font-bold shrink-0 transition"
                        >
                          Add +
                        </Link>
                      </div>

                      {/* Sample Product item 2 */}
                      <div className="p-2 bg-white rounded-xl border border-sand-300 flex items-center justify-between gap-2 shadow-soft">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-forest-800 truncate">Tawa Phulka (Pack of 5)</p>
                          <p className="text-[10px] text-charcoal-500">100% whole wheat chakki atta</p>
                          <p className="text-xs font-black text-forest-800 mt-0.5">₹60</p>
                        </div>
                        <Link
                          to={`/store/${currentStore.id}`}
                          className="px-2.5 py-1 bg-terracotta-500 hover:bg-terracotta-600 text-white rounded-lg text-[11px] font-bold shrink-0 transition"
                        >
                          Add +
                        </Link>
                      </div>

                      {/* CTA bar inside phone */}
                      <div className="pt-1">
                        <Link
                          to={`/store/${currentStore.id}`}
                          className="w-full py-2 bg-forest-800 hover:bg-forest-900 text-sand-100 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-gold-300" />
                          <span>Order on WhatsApp (Instant)</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Home indicator bar */}
                  <div className="w-24 h-1 bg-[#3a2a2e] rounded-full mx-auto mt-2" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800 bg-sand-200 px-3 py-1 rounded-full border border-sand-300">
            Frictionless Onboarding
          </span>
          <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
            How It Works in 4 Simple Steps
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600">
            Designed for first-time digital vendors, hawkers, and women self-help groups. No coding, no complicated forms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Upload Product Photos',
              desc: 'Take 3–5 quick photos from your mobile camera of your dishes, snacks, jars, or handicrafts.',
              icon: ShoppingBag,
            },
            {
              step: '02',
              title: 'Speak in Your Language',
              desc: 'Press the mic and record a 60-second voice note in Hindi or English describing what you make and sell.',
              icon: Mic,
            },
            {
              step: '03',
              title: 'Generate Digital Store',
              desc: 'AI instantly crafts your brand name, punchy tagline, English/Hindi descriptions, and smart pricing.',
              icon: Sparkles,
            },
            {
              step: '04',
              title: 'Share QR & Start Selling',
              desc: 'Print your QR standee for your thela, share on WhatsApp, and receive direct customer orders and UPI.',
              icon: QrCode,
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-sand-300 shadow-soft hover:shadow-premium transition-all relative group"
              >
                <div className="text-3xl font-black text-sand-300 group-hover:text-terracotta-500 transition-colors mb-4">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-forest-800" />
                </div>
                <h3 className="font-bold text-lg text-forest-800 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PLATFORM CORE FEATURES */}
      <section className="bg-sand-200/60 py-16 border-y border-sand-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800 bg-white px-3 py-1 rounded-full border border-sand-300">
              Complete Ecosystem
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
              Everything an Offline Vendor Needs to Scale
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Purpose-built tools designed for street commerce, home kitchens, and rural artisanal clusters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'AI-Powered Branding',
                desc: 'Generate logos, catchy taglines, bilingual product labels, and packaging concepts automatically.',
                icon: Sparkles,
                link: '/generator'
              },
              {
                title: 'Voice-First Management',
                desc: 'Speak updates like "Kachori khatam ho gayi" to update inventory without typing.',
                icon: Mic,
                link: '/generator'
              },
              {
                title: 'Smart Inventory',
                desc: 'One-click toggles for Available, Sold Out, or Tomorrow Only. Syncs instantly to customer storefronts.',
                icon: ShoppingBag,
                link: '/inventory'
              },
              {
                title: 'Fair Pricing Assistant',
                desc: 'Input ingredient, labour, and packaging costs. Calculate real profit margins and competitive prices.',
                icon: Calculator,
                link: '/pricing'
              },
              {
                title: 'Digital Payments & Tracking',
                desc: 'Record cash and UPI sales seamlessly. Real-time daily ledger and revenue breakdown charts.',
                icon: TrendingUp,
                link: '/sales'
              },
              {
                title: 'SHG Cooperative Hub',
                desc: 'Manage women collective members, shared inventory, pooled orders, and transparent member payouts.',
                icon: Users2,
                link: '/shg'
              },
              {
                title: 'Customer Reviews',
                desc: 'Build trust with verified star ratings and customer praise. Reply with AI polite responses in Hindi.',
                icon: Star,
                link: '/reviews'
              },
              {
                title: 'Credit Readiness & FSSAI',
                desc: 'Turn daily digital sales logs into PM SVANidhi & MUDRA eligibility, plus FSSAI & UPI fraud guidance.',
                icon: ShieldCheck,
                link: '/guidance'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={idx}
                  to={feature.link}
                  className="bg-white p-6 rounded-3xl border border-sand-300 shadow-soft hover:shadow-premium transition-all flex flex-col justify-between group"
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
                    <span>Try Feature</span>
                    <ChevronRight className="w-3.5 h-3.5 text-terracotta-500" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REAL IMPACT SECTION (Women Entrepreneurs & Micro-Sellers) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-800 rounded-3xl sm:rounded-[40px] text-sand-100 p-8 sm:p-12 lg:p-16 relative overflow-hidden">

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="px-3 py-1 bg-white/10 text-gold-300 rounded-full text-xs font-bold border border-white/15 inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-terracotta-500 text-terracotta-500" /> Real Grassroots Impact
              </span>

              <h2 className="font-editorial font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Empowering India&apos;s Unsung Entrepreneurs
              </h2>

              <p className="text-sm sm:text-base text-sand-200/85 leading-relaxed font-normal">
                Over 63 million micro-enterprises drive India&apos;s economy, yet 90% remain unsearchable online. Ghar Bazaar bridges this digital divide with voice-first identity, zero-commission storefronts, and formal credit readiness.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-forest-900/90 rounded-2xl border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gold-300">72%</div>
                  <div className="text-xs text-sand-200/80 mt-1">Women-led home kitchens &amp; SHG artisan sellers</div>
                </div>
                <div className="p-4 bg-forest-900/90 rounded-2xl border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gold-300">+48%</div>
                  <div className="text-xs text-sand-200/80 mt-1">Average monthly sales increase after QR ordering</div>
                </div>
              </div>
            </div>

            {/* Testimonial / Story Card */}
            <div className="bg-sand-100 text-charcoal rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 border border-sand-300">
              <div className="flex items-center gap-3.5">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200&auto=format&fit=crop&q=80"
                  alt="Anjali Sharma"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-gold-300"
                />
                <div>
                  <h4 className="font-bold text-base text-forest-800">Anjali Sharma</h4>
                  <p className="text-xs text-charcoal-500">Founder, Maa Ki Rasoi (Ghaziabad)</p>
                  <div className="flex items-center gap-0.5 text-gold-400 mt-0.5">
                    <Star className="w-3.5 h-3.5 fill-gold-300" />
                    <Star className="w-3.5 h-3.5 fill-gold-300" />
                    <Star className="w-3.5 h-3.5 fill-gold-300" />
                    <Star className="w-3.5 h-3.5 fill-gold-300" />
                    <Star className="w-3.5 h-3.5 fill-gold-300" />
                  </div>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm text-charcoal-700 italic leading-relaxed border-l-4 border-terracotta-500 pl-3">
                &ldquo;Pehle sirf aas-paas ke 4 padosi jante the. Ghar Bazaar par sirf 2 minute voice note bolkar mera storefront aur QR ban gaya. Aaj daily 35+ office workers WhatsApp par thali order karte hain!&rdquo;
              </blockquote>

              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-forest-800 border-t border-sand-300">
                <span>Verified Vendor on Ghar Bazaar</span>
                <Link to="/store/maa-ki-rasoi" className="text-terracotta-600 underline flex items-center gap-1">
                  View Anjali&apos;s Store <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-forest-800">
          Ready to Turn Your Business Digital?
        </h2>
        <p className="text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto">
          No credit card, no app download required. Just your phone and voice.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/generator"
            className="w-full sm:w-auto px-8 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-white rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-glow transition"
          >
            <Sparkles className="w-5 h-5 text-gold-200" />
            <span>Launch My Store Now</span>
          </Link>

          <Link
            to="/dashboard"
            className="w-full sm:w-auto px-6 py-4 bg-sand-200 hover:bg-sand-300 text-forest-800 rounded-xl font-bold text-sm sm:text-base transition"
          >
            <span>Open Vendor Demo Console</span>
          </Link>
        </div>
      </section>

    </div>
  );
};
