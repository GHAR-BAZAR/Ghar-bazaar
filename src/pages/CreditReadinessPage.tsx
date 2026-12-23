import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Award,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GOV_LOAN_SCHEMES } from '../data/mockData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { LoanScheme } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI } from '../utils/i18n';

export const CreditReadinessPage: React.FC = () => {
  const { currentStoreTransactions, currentStoreReviews, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [selectedScheme, setSelectedScheme] = useState<LoanScheme | null>(null);
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);

  const consistencyData = [
    { week: 'W1', sales: 9400 },
    { week: 'W2', sales: 11200 },
    { week: 'W3', sales: 13500 },
    { week: 'W4', sales: 15800 + currentStoreTransactions.reduce((s, t) => s + t.amount, 0) },
  ];

  const totalRecorded = currentStoreTransactions.reduce((acc, t) => acc + t.amount, 0);
  const upiCount = currentStoreTransactions.filter(t => t.type === 'UPI').length;
  const upiShare = currentStoreTransactions.length > 0
    ? Math.round((upiCount / currentStoreTransactions.length) * 100)
    : 75;
  const computedScore = Math.min(890, 720 + currentStoreTransactions.length * 8 + currentStoreReviews.length * 6);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-forest-700" />
            <span>{ui.credit.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.credit.title}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
            {ui.credit.subtitle}
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedScheme(null);
            setShowEligibilityModal(true);
          }}
          className="px-6 py-3.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-premium hover:shadow-glow transition transform active:scale-95 shrink-0"
        >
          <Award className="w-4 h-4 text-gold-300" />
          <span>{ui.credit.checkEligibilityBtn}</span>
        </button>
      </div>

      <DisclaimerBanner
        featureName={ui.credit.title}
        backendNeeded="MSME credit bureaus & PM SVANidhi APIs"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-gradient-to-br from-forest-900 to-forest-950 text-white rounded-3xl p-6 sm:p-7 shadow-premium flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-forest-800 px-2.5 py-0.5 rounded-md">
              {ui.credit.scoreLabel}
            </span>

            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-5xl font-black text-gold-300">{computedScore}</span>
              <span className="text-xs text-sage-300 font-bold">/ 900</span>
            </div>

            <div className="mt-2 text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{ui.credit.gradeLabel}</span>
            </div>

            <p className="text-xs text-sage-200/80 mt-2 leading-relaxed">{ui.credit.scoreDesc}</p>
          </div>

          <div className="p-3.5 bg-forest-800/80 rounded-2xl border border-forest-700/60 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-sage-300">{ui.credit.estCapacity}</span>
              <span className="font-bold text-white">₹50,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sage-300">{ui.credit.eligStatus}</span>
              <span className="font-bold text-emerald-400">{ui.credit.preQualified}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4">
          <h3 className="font-bold text-base text-forest-950">{ui.credit.indicatorsTitle}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-forest-950">
                <span>{ui.sales.totalRevenue}</span>
                <span className="text-emerald-700">₹{totalRecorded.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-forest-950">
                <span>{ui.sales.upiCollection}</span>
                <span className="text-emerald-700">{upiShare}% {ui.common.upi}</span>
              </div>
            </div>

            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-forest-950">
                <span>{ui.reviews.title}</span>
                <span className="text-emerald-700">{currentStoreReviews.length} {ui.common.verified}</span>
              </div>
            </div>

            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-forest-950">
                <span>{ui.storefront.hygieneVerified}</span>
                <span className="text-emerald-700">100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4">
        <h3 className="font-bold text-base text-forest-950">{ui.credit.chartTitle}</h3>
        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={consistencyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSalesProof" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#174B38" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#174B38" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBEBE4" />
              <XAxis dataKey="week" stroke="#75837A" fontSize={11} tickLine={false} />
              <YAxis stroke="#75837A" fontSize={11} tickLine={false} tickFormatter={(val) => `₹${val}`} />
              <Tooltip formatter={(val: any) => [`₹${val}`, '']} />
              <Area type="monotone" dataKey="sales" stroke="#174B38" fillOpacity={1} fill="url(#colorSalesProof)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg text-forest-950">{ui.credit.schemesTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GOV_LOAN_SCHEMES.map(scheme => (
            <div key={scheme.id} className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200 inline-block">
                  {scheme.subsidy}
                </span>
                <h4 className="font-bold text-base text-forest-950">{scheme.title}</h4>
                <div className="text-xl font-black text-forest-900">
                  {ui.credit.maxLimit} ₹{scheme.maxAmount.toLocaleString('en-IN')}
                </div>
                <div className="text-xs font-semibold text-emerald-700">
                  {ui.credit.interestRate} {scheme.interestRate}
                </div>
                <p className="text-xs text-charcoal-600 leading-relaxed">{scheme.description}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedScheme(scheme);
                  setShowEligibilityModal(true);
                }}
                className="w-full py-2.5 bg-sand-100 hover:bg-forest-800 hover:text-white text-forest-900 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <span>{ui.credit.applyScheme}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {showEligibilityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-sand-200 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-sand-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-500" />
                <h3 className="font-bold text-lg text-forest-950">{ui.credit.modalTitle}</h3>
              </div>
              <button onClick={() => setShowEligibilityModal(false)} className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
              <div className="font-black text-emerald-900 text-sm">
                {selectedScheme ? selectedScheme.title : ui.credit.preQualified}
              </div>
              <div className="text-2xl font-black text-forest-950">
                ₹{(selectedScheme ? selectedScheme.maxAmount : 50000).toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-charcoal-600">
                {computedScore} / 900 • ₹{totalRecorded.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={() => setShowEligibilityModal(false)} className="px-5 py-2.5 bg-forest-800 text-white rounded-xl text-xs font-bold">
                {ui.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
