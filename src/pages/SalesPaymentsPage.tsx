import React, { useState } from 'react';
import {
  IndianRupee,
  Plus,
  Search,
  Download,
  Smartphone,
  Banknote,
  CheckCircle2,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI } from '../utils/i18n';

export const SalesPaymentsPage: React.FC = () => {
  const { currentStore, currentStoreTransactions, recordSale, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [saleAmount, setSaleAmount] = useState('');
  const [saleType, setSaleType] = useState<'Cash' | 'UPI'>('UPI');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [saleNote, setSaleNote] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const totalRevenue = currentStoreTransactions.reduce((sum, t) => sum + t.amount, 0);
  const upiTransactions = currentStoreTransactions.filter(t => t.type === 'UPI');
  const cashTransactions = currentStoreTransactions.filter(t => t.type === 'Cash');
  const upiTotal = upiTransactions.reduce((sum, t) => sum + t.amount, 0);
  const cashTotal = cashTransactions.reduce((sum, t) => sum + t.amount, 0);
  const upiPercent = totalRevenue > 0 ? Math.round((upiTotal / totalRevenue) * 100) : 0;
  const avgTicket = currentStoreTransactions.length > 0 ? Math.round(totalRevenue / currentStoreTransactions.length) : 0;

  const paymentBreakdownData = [
    { name: ui.common.upi, value: upiTotal, color: '#174B38' },
    { name: ui.common.cash, value: cashTotal, color: '#E6B85C' },
  ];

  const dailyTrendData = [
    { day: 'Mon', UPI: 850, Cash: 400 },
    { day: 'Tue', UPI: 1200, Cash: 640 },
    { day: 'Wed', UPI: 950, Cash: 470 },
    { day: 'Thu', UPI: 1600, Cash: 500 },
    { day: 'Fri', UPI: 2200, Cash: 650 },
    { day: 'Sat', UPI: 2800, Cash: 600 },
    { day: 'Sun', UPI: 3400, Cash: 700 },
  ];

  const filteredTransactions = currentStoreTransactions.filter(t => {
    const matchesSearch = t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleRecordNewSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saleAmount || Number(saleAmount) <= 0) return;

    recordSale({
      amount: Number(saleAmount),
      type: saleType,
      customerName: customerName || 'Counter Customer',
      customerPhone: customerPhone,
      note: saleNote || `Manual Entry (${saleType})`,
    });

    setToastMessage(`₹${saleAmount} (${saleType === 'UPI' ? ui.common.upi : ui.common.cash})`);
    setSaleAmount('');
    setCustomerName('');
    setCustomerPhone('');
    setSaleNote('');
    setIsModalOpen(false);

    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleExportCsv = () => {
    const headers = ['Txn ID', 'Store', 'Customer', 'Phone', 'Mode', 'Amount (INR)', 'Timestamp', 'Note'];
    const rows = filteredTransactions.map((t) => [
      t.id,
      currentStore.name,
      `"${t.customerName.replace(/"/g, '""')}"`,
      t.customerPhone || '',
      t.type,
      String(t.amount),
      `"${t.timestamp}"`,
      `"${t.note.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gharbazaar-${currentStore.id}-ledger.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setToastMessage(`CSV (${filteredTransactions.length})`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <IndianRupee className="w-3.5 h-3.5 text-forest-700" />
            <span>{ui.sales.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.sales.title}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1">{ui.sales.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2.5 bg-sand-100 hover:bg-sand-200 text-charcoal-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-sand-300 transition"
          >
            <Download className="w-3.5 h-3.5 text-forest-800" />
            <span>{ui.sales.exportCsv}</span>
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
          >
            <Plus className="w-4 h-4 text-gold-300" />
            <span>{ui.sales.recordNewSale}</span>
          </button>
        </div>
      </div>

      <DisclaimerBanner
        featureName={ui.sales.title}
        backendNeeded="UPI Switch & Bharat BillPay APIs"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.sales.totalRevenue}</span>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-2">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.sales.upiCollection}</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 text-forest-800">
              {upiPercent}%
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-forest-800 mt-2">
            ₹{upiTotal.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.sales.cashCounter}</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-100 text-gold-800">
              {100 - upiPercent}%
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gold-600 mt-2">
            ₹{cashTotal.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.sales.avgTicket}</span>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-2">₹{avgTicket}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-3xl border border-sand-200 shadow-soft space-y-4">
          <h3 className="font-bold text-base text-forest-950">{ui.sales.weeklyChartTitle}</h3>
          <div className="h-60 sm:h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBEBE4" />
                <XAxis dataKey="day" stroke="#75837A" fontSize={11} tickLine={false} />
                <YAxis stroke="#75837A" fontSize={11} tickLine={false} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, '']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #dceee3', fontSize: '11px' }}
                />
                <Bar dataKey="UPI" name={ui.common.upi} fill="#174B38" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Cash" name={ui.common.cash} fill="#E6B85C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-sand-200 shadow-soft flex flex-col justify-between space-y-4">
          <h3 className="font-bold text-base text-forest-950">{ui.sales.splitChartTitle}</h3>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={paymentBreakdownData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={5} dataKey="value">
                  {paymentBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: any) => [`₹${val}`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 pt-2 border-t border-sand-200 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-semibold text-charcoal-700">
                <span className="w-2.5 h-2.5 rounded-full bg-forest-800" /> {ui.common.upi}
              </span>
              <span className="font-bold text-forest-900">₹{upiTotal} ({upiPercent}%)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-semibold text-charcoal-700">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-400" /> {ui.common.cash}
              </span>
              <span className="font-bold text-charcoal-800">₹{cashTotal} ({100 - upiPercent}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ledger */}
      <div className="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-sand-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={ui.sales.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-sand-50 rounded-xl border border-sand-200 text-xs focus:outline-none focus:border-forest-600"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-sand-50 rounded-xl border border-sand-200 text-xs font-semibold text-charcoal-800 focus:outline-none"
          >
            <option value="all">{ui.sales.allTypes} ({currentStoreTransactions.length})</option>
            <option value="UPI">{ui.common.upi}</option>
            <option value="Cash">{ui.common.cash}</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-sand-50/70 border-b border-sand-200 text-charcoal-500 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-5">{ui.sales.colTxnId}</th>
                <th className="py-3 px-5">{ui.sales.colCustomer}</th>
                <th className="py-3 px-5">{ui.sales.colMethod}</th>
                <th className="py-3 px-5">{ui.sales.colTime}</th>
                <th className="py-3 px-5 text-right">{ui.sales.colAmount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {filteredTransactions.map(txn => (
                <tr key={txn.id} className="hover:bg-sand-50/50 transition">
                  <td className="py-3 px-5 font-mono font-bold text-forest-900">{txn.id}</td>
                  <td className="py-3 px-5">
                    <div className="font-semibold text-charcoal-900">{txn.customerName}</div>
                    <div className="text-[11px] text-charcoal-500">{txn.note}</div>
                  </td>
                  <td className="py-3 px-5">
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] inline-flex items-center gap-1 ${
                      txn.type === 'UPI' ? 'bg-forest-100 text-forest-800' : 'bg-gold-100 text-gold-800'
                    }`}>
                      {txn.type === 'UPI' ? <Smartphone className="w-3 h-3" /> : <Banknote className="w-3 h-3" />}
                      <span>{txn.type === 'UPI' ? ui.common.upi : ui.common.cash}</span>
                    </span>
                  </td>
                  <td className="py-3 px-5 text-charcoal-500 text-[11px]">{txn.timestamp}</td>
                  <td className="py-3 px-5 text-right font-black text-sm text-forest-950">+₹{txn.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200">
            <div className="flex items-center justify-between pb-3 border-b border-sand-200 mb-4">
              <h3 className="font-bold text-base text-forest-950">{ui.vendorDashboard.recordSaleModalTitle}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordNewSale} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.amountLabel}</label>
                <input
                  type="number"
                  required
                  value={saleAmount}
                  onChange={(e) => setSaleAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-bold text-sm"
                />
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.paymentMethodLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['UPI', 'Cash'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSaleType(type)}
                      className={`py-2 rounded-xl font-bold border transition ${
                        saleType === type ? 'bg-forest-800 text-white border-forest-800' : 'bg-white text-charcoal-700 border-sand-300'
                      }`}
                    >
                      {type === 'UPI' ? ui.common.upi : ui.common.cash}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.customerNameLabel}</label>
                <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.notesLabel}</label>
                <input type="text" value={saleNote} onChange={(e) => setSaleNote(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="w-1/2 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600">
                  {ui.common.cancel}
                </button>
                <button type="submit" className="w-1/2 py-2.5 rounded-xl bg-forest-800 text-white font-bold shadow-md">
                  {ui.vendorDashboard.saveSaleBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
