import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { useApp } from '../context/AppContext';
import { getUI } from '../utils/i18n';

export const PricingAssistant: React.FC = () => {
  const { userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [dishName, setDishName] = useState('Special Dal Makhani & Jeera Rice Thali');
  const [ingredientsCost, setIngredientsCost] = useState<number>(1200);
  const [labourHours, setLabourHours] = useState<number>(3);
  const [hourlyLabourRate, setHourlyLabourRate] = useState<number>(100);
  const [packagingCost, setPackagingCost] = useState<number>(250);
  const [fuelAndOverhead, setFuelAndOverhead] = useState<number>(200);
  const [unitsProduced, setUnitsProduced] = useState<number>(25);
  const [targetMarginPercent, setTargetMarginPercent] = useState<number>(35);

  const totalLabourCost = labourHours * hourlyLabourRate;
  const totalProductionCost = ingredientsCost + totalLabourCost + packagingCost + fuelAndOverhead;
  const costPerUnit = unitsProduced > 0 ? Math.round(totalProductionCost / unitsProduced) : 0;
  const suggestedPrice = costPerUnit > 0 ? Math.round(costPerUnit / (1 - targetMarginPercent / 100)) : 0;
  const profitPerUnit = suggestedPrice - costPerUnit;
  const totalEstimatedProfit = profitPerUnit * unitsProduced;

  const costBreakdownData = [
    { name: ui.pricing.ingredientsCostLabel.replace(/\s*\(₹\)\*?/, ''), value: ingredientsCost, color: '#174B38' },
    { name: ui.pricing.labourHeading.split('(')[0].trim(), value: totalLabourCost, color: '#A8C6A0' },
    { name: ui.pricing.packagingLabel.replace(/\s*\(₹\)/, ''), value: packagingCost, color: '#E6B85C' },
    { name: ui.pricing.fuelLabel.replace(/\s*\(₹\)/, ''), value: fuelAndOverhead, color: '#252A27' },
  ];

  const presets = [25, 35, 45];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
          <Calculator className="w-3.5 h-3.5 text-forest-700" />
          <span>{ui.pricing.badge}</span>
        </div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
          {ui.pricing.title}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
          {ui.pricing.subtitle}
        </p>
      </div>

      <DisclaimerBanner
        featureName={ui.pricing.title}
        backendNeeded="APMC mandi rates & local price benchmarks"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-sand-200 shadow-soft space-y-5">
          <div className="border-b border-sand-200 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-base text-forest-950">{ui.pricing.section1Title}</h3>
            <span className="text-xs text-charcoal-400 font-medium">
              {ui.pricing.batchSizePrefix} {unitsProduced} {ui.pricing.unitsSuffix}
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-charcoal-800 block mb-1">{ui.pricing.productNameLabel}</label>
              <input
                type="text"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.pricing.batchOutputLabel}</label>
                <input
                  type="number"
                  min="1"
                  value={unitsProduced}
                  onChange={(e) => setUnitsProduced(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 font-bold text-forest-900 focus:outline-none focus:border-forest-600"
                />
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.pricing.ingredientsCostLabel}</label>
                <input
                  type="number"
                  value={ingredientsCost}
                  onChange={(e) => setIngredientsCost(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 font-bold text-forest-900 focus:outline-none focus:border-forest-600"
                />
              </div>
            </div>

            <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-3">
              <div className="font-bold text-forest-950 flex items-center justify-between">
                <span>{ui.pricing.labourHeading}</span>
                <span className="text-forest-800 font-extrabold">₹{totalLabourCost}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-charcoal-600 block mb-1">{ui.pricing.timeSpentLabel}</label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={labourHours}
                    onChange={(e) => setLabourHours(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-sand-300 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-charcoal-600 block mb-1">{ui.pricing.hourlyWageLabel}</label>
                  <input
                    type="number"
                    value={hourlyLabourRate}
                    onChange={(e) => setHourlyLabourRate(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-sand-300 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.pricing.packagingLabel}</label>
                <input
                  type="number"
                  value={packagingCost}
                  onChange={(e) => setPackagingCost(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.pricing.fuelLabel}</label>
                <input
                  type="number"
                  value={fuelAndOverhead}
                  onChange={(e) => setFuelAndOverhead(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-bold text-charcoal-800">
                  {ui.pricing.marginHeading}: <span className="text-forest-800 text-sm font-extrabold">{targetMarginPercent}%</span>
                </label>
                <div className="flex gap-1.5">
                  {presets.map((margin) => (
                    <button
                      key={margin}
                      type="button"
                      onClick={() => setTargetMarginPercent(margin)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition ${
                        targetMarginPercent === margin
                          ? 'bg-forest-800 text-white border-forest-800'
                          : 'bg-sand-100 text-charcoal-600 border-sand-200'
                      }`}
                    >
                      {margin}%
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={targetMarginPercent}
                onChange={(e) => setTargetMarginPercent(Number(e.target.value))}
                className="w-full accent-forest-800 cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-forest-900 to-forest-950 text-white rounded-3xl p-6 sm:p-7 shadow-premium space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 bg-gold-400 text-forest-950 rounded-md">
              {ui.pricing.suggestedPriceTitle}
            </span>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black text-gold-300">₹{suggestedPrice}</span>
              <span className="text-xs text-sage-200 font-semibold">/ {ui.pricing.perUnitSuffix}</span>
            </div>

            <div className="pt-4 border-t border-forest-800 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-forest-800/80 rounded-2xl border border-forest-700/60">
                <span className="text-[10px] text-sage-300 block">{ui.pricing.costPerUnit}</span>
                <span className="text-lg font-bold text-white">₹{costPerUnit}</span>
              </div>
              <div className="p-3 bg-forest-800/80 rounded-2xl border border-forest-700/60">
                <span className="text-[10px] text-sage-300 block">{ui.pricing.profitPerUnit}</span>
                <span className="text-lg font-bold text-emerald-400">+₹{profitPerUnit}</span>
              </div>
            </div>

            <div className="pt-1 text-center">
              <span className="text-xs font-semibold text-gold-300">
                {ui.pricing.batchProfit}: ₹{totalEstimatedProfit.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-sand-200 shadow-soft space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-forest-950">
              {ui.pricing.breakdownTitle} (₹{totalProductionCost})
            </h4>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costBreakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {costBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`₹${val}`, '']}
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #dceee3', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              {costBreakdownData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-charcoal-600 truncate">{item.name}:</span>
                  <span className="font-bold text-forest-950 ml-auto">₹{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
