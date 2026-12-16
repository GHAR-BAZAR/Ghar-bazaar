import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Package,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  BadgeIndianRupee,
  ExternalLink,
  Check,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const STORAGE_KEY = 'gharbazaar_guidance_checklist_v1';

interface ChecklistItem {
  id: string;
  title: string;
  hindi: string;
  detail: string;
}

const FSSAI_CHECKLIST: ChecklistItem[] = [
  {
    id: 'fssai-1',
    title: 'Verify Annual Turnover Category (Below ₹12 Lakh)',
    hindi: 'सालाना टर्नओवर ₹12 लाख से कम की पुष्टि करें',
    detail: 'Petty food makers, home kitchens & thelas qualify for Basic FSSAI Registration (Form A) at ₹100/year.',
  },
  {
    id: 'fssai-2',
    title: 'Keep Aadhaar Card + Passport Photo Ready',
    hindi: 'आधार कार्ड और पासपोर्ट फोटो तैयार रखें',
    detail: 'Only ID proof, address proof (electricity/rent bill), and kitchen photo are needed.',
  },
  {
    id: 'fssai-3',
    title: 'Apply on FoSCoS Official Portal (foscos.fssai.gov.in)',
    hindi: 'केवल आधिकारिक FoSCoS वेबसाइट से ही आवेदन करें',
    detail: 'Avoid middlemen charging ₹2,000–₹5,000. Official government fee is only ₹100/year.',
  },
  {
    id: 'fssai-4',
    title: 'Print 14-Digit FSSAI Number on Tiffin & Pickle Labels',
    hindi: 'अपने पैकेट और टिफिन पर 14 अंकों का FSSAI नंबर लगाएं',
    detail: 'Boosts neighbor trust and unlocks corporate office tiffin and ONDC listings.',
  },
];

const PACKAGING_OPTIONS = [
  {
    item: 'Food-Grade Kraft Containers (500ml)',
    cost: '₹4.50 – ₹6.50 / pc',
    bestFor: 'Home Kitchens & Thalis',
    tip: 'Use leak-proof paper lids for gravies instead of thin plastic polybags.',
  },
  {
    item: 'Butter Paper & Corrugated Snack Sleeves',
    cost: '₹1.20 – ₹2.00 / pc',
    bestFor: 'Street Food (Samosa, Kachori)',
    tip: 'Avoid printed newspaper wrapping — food-grade butter paper preserves crispness.',
  },
  {
    item: 'Glass Jars with Tamper-Seal Shrink Band',
    cost: '₹14 – ₹22 / jar',
    bestFor: 'Pickles, Spices & Chutneys',
    tip: 'Add batch date + QR sticker generated from Ghar Bazaar to trigger repeat orders.',
  },
  {
    item: 'Stamped Cotton Potli / Kraft Gift Box',
    cost: '₹8 – ₹18 / unit',
    bestFor: 'SHG Handicrafts & Festival Mithai',
    tip: 'Pool bulk purchases with your SHG cluster to cut unit packaging cost by 35%.',
  },
];

const FRAUD_QUIZ = [
  {
    id: 'q1',
    scenario: 'A caller says: "I sent ₹500 for 3 thalis on PhonePe — enter your UPI PIN to receive the money."',
    safeAction: 'Decline immediately. You NEVER enter a UPI PIN to receive money — PIN is only for sending money out.',
  },
  {
    id: 'q2',
    scenario: 'A buyer shows a screenshot of ₹1,200 paid, but no SMS or soundbox alert arrived on your phone.',
    safeAction: 'Open your own UPI app (GPay/Paytm/BHIM) and check Transaction History before handing over the order.',
  },
  {
    id: 'q3',
    scenario: 'An unknown caller offers "Instant FSSAI + PM SVANidhi approval" if you pay ₹1,500 processing fee.',
    safeAction: 'Hang up. PM SVANidhi is collateral-free via official portal/banks; never pay agents upfront fees.',
  },
];

export const BusinessGuidancePage: React.FC = () => {
  const { currentStore } = useApp();
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : ['fssai-1'];
  });
  const [revealedQuiz, setRevealedQuiz] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'fssai' | 'packaging' | 'safety'>('fssai');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  }, [completedIds]);

  const toggleItem = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round((completedIds.length / FSSAI_CHECKLIST.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <BookOpen className="w-3.5 h-3.5 text-forest-700" />
            <span>Micro-Vendor Enablement & Safety Hub</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            Business Guidance for {currentStore.name}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
            Step-by-step FSSAI registration, affordable food-grade packaging suppliers, bank linkage tips, and UPI fraud protection in simple terms.
          </p>
        </div>

        <div className="bg-forest-900 text-white px-5 py-3.5 rounded-2xl shrink-0 text-center">
          <div className="text-[10px] uppercase tracking-wider text-gold-300 font-bold">Compliance Score</div>
          <div className="text-2xl font-black mt-0.5">{progressPct}% Ready</div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'fssai', label: '1. FSSAI & Hygiene Guide', icon: ShieldCheck },
          { id: 'packaging', label: '2. Affordable Packaging', icon: Package },
          { id: 'safety', label: '3. Bank & UPI Fraud Safety', icon: AlertTriangle },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition ${
                active
                  ? 'bg-forest-800 text-white border-forest-800 shadow-md'
                  : 'bg-white text-charcoal-700 border-sand-300 hover:bg-sand-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-gold-300' : 'text-forest-700'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: FSSAI */}
      {activeTab === 'fssai' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-200 shadow-soft space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sand-200 pb-4">
            <div>
              <h2 className="font-bold text-lg text-forest-950">
                FSSAI Basic Registration Checklist (₹100/year)
              </h2>
              <p className="text-xs text-charcoal-500">
                Required for all home kitchens, street food carts, and pickle makers to unlock ONDC & corporate orders.
              </p>
            </div>
            <a
              href="https://foscos.fssai.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Official FoSCoS Portal</span>
              <ExternalLink className="w-3.5 h-3.5 text-gold-300" />
            </a>
          </div>

          <div className="space-y-3">
            {FSSAI_CHECKLIST.map((item) => {
              const checked = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-sand-50 border-sand-200 hover:bg-sand-100'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                      checked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-sand-400 text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-forest-950">{item.title}</div>
                    <div className="text-xs font-semibold text-forest-800">{item.hindi}</div>
                    <p className="text-xs text-charcoal-600">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PACKAGING */}
      {activeTab === 'packaging' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">
          {PACKAGING_OPTIONS.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 bg-forest-50 text-forest-800 border border-forest-200 rounded-md text-[10px] font-bold">
                    {pkg.bestFor}
                  </span>
                  <span className="text-xs font-black text-forest-900">{pkg.cost}</span>
                </div>
                <h3 className="font-bold text-base text-forest-950">{pkg.item}</h3>
                <p className="text-xs text-charcoal-600 leading-relaxed">{pkg.tip}</p>
              </div>

              <div className="pt-3 border-t border-sand-200 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                <span>Recommended: Add your Ghar Bazaar QR sticker on every lid!</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: BANK & UPI FRAUD SAFETY */}
      {activeTab === 'safety' && (
        <div className="space-y-5 animate-fade-in">
          <div className="bg-forest-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gold-300 font-bold text-xs uppercase tracking-wider">
                <BadgeIndianRupee className="w-4 h-4" />
                <span>Golden Rule of Digital Payments</span>
              </div>
              <h3 className="font-bold text-lg">
                Paisa Aane Ke Liye Kabhi UPI PIN Nahi Lagta!
              </h3>
              <p className="text-xs text-sage-200 max-w-xl">
                Never enter your UPI PIN, OTP, or scan an unknown QR code to "receive" customer payments or government subsidies.
              </p>
            </div>
            <div className="px-4 py-3 bg-forest-800 rounded-2xl border border-forest-700 text-xs shrink-0">
              <div className="flex items-center gap-1.5 font-bold text-gold-300">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Cyber Fraud Helpline</span>
              </div>
              <div className="text-xl font-black mt-0.5">Dial 1930</div>
            </div>
          </div>

          <div className="space-y-3">
            {FRAUD_QUIZ.map((q) => {
              const revealed = !!revealedQuiz[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl p-5 border border-sand-200 shadow-soft space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-bold text-forest-950">{q.scenario}</p>
                  </div>

                  {revealed ? (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{q.safeAction}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setRevealedQuiz((prev) => ({ ...prev, [q.id]: true }))}
                      className="px-4 py-2 bg-sand-100 hover:bg-forest-800 hover:text-white text-forest-900 rounded-xl text-xs font-bold transition"
                    >
                      Check Safe Action
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
