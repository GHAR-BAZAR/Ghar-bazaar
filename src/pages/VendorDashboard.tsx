import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Eye,
  QrCode,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Globe,
  BookOpen,
  Edit3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { QRCodeModal } from '../components/common/QRCodeModal';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI, translateOrderStatus, translateProductStatus } from '../utils/i18n';
import {
  getExtraUI,
  getLocalizedProduct,
  getLocalizedStore,
  translateRiceOption
} from '../utils/localizedCatalog';

export const VendorDashboard: React.FC = () => {
  const {
    currentStore,
    currentStoreProducts,
    currentStoreOrders,
    currentStoreTransactions,
    recordSale,
    updateOrderStatus,
    updateStore,
    toggleStoreONDC,
    userLanguage
  } = useApp();

  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);
  const locStore = getLocalizedStore(currentStore, userLanguage);

  const [showQR, setShowQR] = useState(false);
  const [showRecordSaleModal, setShowRecordSaleModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editName, setEditName] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editStory, setEditStory] = useState('');
  const [saleAmount, setSaleAmount] = useState('');
  const [saleType, setSaleType] = useState<'Cash' | 'UPI'>('Cash');
  const [customerName, setCustomerName] = useState('');
  const [saleNote, setSaleNote] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const totalSales = currentStoreTransactions.reduce((acc, t) => acc + t.amount, 0);
  const todayOrders = currentStoreOrders.length;
  const activeOrdersCount = currentStoreOrders.filter(o => o.status !== 'Delivered').length;
  const deliveredOrdersCount = currentStoreOrders.filter(o => o.status === 'Delivered').length;
  const activeProducts = currentStoreProducts.filter(p => p.status === 'available').length;
  const storeVisits = 482 + currentStoreOrders.length * 14;
  const outOfStockProducts = currentStoreProducts.filter(p => p.status !== 'available');

  const salesData = [
    { day: 'Mon', sales: 1250, upi: 800, cash: 450 },
    { day: 'Tue', sales: 1840, upi: 1200, cash: 640 },
    { day: 'Wed', sales: 1420, upi: 950, cash: 470 },
    { day: 'Thu', sales: 2100, upi: 1600, cash: 500 },
    { day: 'Fri', sales: 2850, upi: 2200, cash: 650 },
    { day: 'Sat', sales: 3400, upi: 2800, cash: 600 },
    { day: 'Sun', sales: 4100, upi: 3400, cash: 700 },
  ];

  const handleRecordDirectSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saleAmount || Number(saleAmount) <= 0) return;

    recordSale({
      amount: Number(saleAmount),
      type: saleType,
      customerName: customerName || 'Walk-in Customer',
      note: saleNote || `Direct Counter Sale (${saleType})`,
    });

    setSaleAmount('');
    setCustomerName('');
    setSaleNote('');
    setShowRecordSaleModal(false);

    setToastMessage(`₹${saleAmount} (${saleType === 'UPI' ? ui.common.upi : ui.common.cash})`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const openEditProfile = () => {
    setEditName(locStore.name);
    setEditTagline(locStore.tagline);
    setEditLocation(locStore.location);
    setEditStory(locStore.story);
    setShowEditProfileModal(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    updateStore(currentStore.id, {
      name: editName.trim(),
      tagline: editTagline.trim() || currentStore.tagline,
      location: editLocation.trim() || currentStore.location,
      story: editStory.trim() || currentStore.story,
    });
    setShowEditProfileModal(false);
    setToastMessage(extraUi.profileUpdatedToast);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{ui.vendorDashboard.onlineBadge}</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.common.greeting}, {currentStore.ownerName}!
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-charcoal-600 max-w-xl">
            <span>{ui.vendorDashboard.welcomeSub}</span>
            <strong className="text-forest-900">{locStore.name}</strong>
            <button
              type="button"
              onClick={openEditProfile}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-sand-100 hover:bg-sand-200 text-forest-900 text-[11px] font-bold border border-sand-300 transition"
            >
              <Edit3 className="w-3 h-3" />
              <span>{extraUi.editRestaurantBtn}</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2.5">
          <button
            onClick={() => setShowRecordSaleModal(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
          >
            <IndianRupee className="w-4 h-4" />
            <span>{ui.vendorDashboard.recordSaleBtn}</span>
          </button>

          <button
            onClick={() => setShowQR(true)}
            className="px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
          >
            <QrCode className="w-4 h-4 text-gold-300" />
            <span>{ui.vendorDashboard.showQrBtn}</span>
          </button>
        </div>
      </div>

      <DisclaimerBanner
        featureName={ui.nav.vendorDashboard}
        backendNeeded="payment gateway webhooks & ONDC network adapters"
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.vendorDashboard.totalSales}</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <IndianRupee className="w-4 h-4 text-forest-800" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-forest-950">₹{totalSales.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-2 text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{ui.vendorDashboard.weeklyGrowth}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.vendorDashboard.todayOrders}</span>
            <div className="w-8 h-8 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-gold-600" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-forest-950">{todayOrders}</span>
          </div>
          <div className="mt-2 text-[11px] text-charcoal-500 font-medium">
            {activeOrdersCount} {ui.vendorDashboard.activeLabel} • {deliveredOrdersCount} {ui.vendorDashboard.deliveredLabel}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.vendorDashboard.activeProducts}</span>
            <div className="w-8 h-8 rounded-xl bg-sage-100 text-forest-800 flex items-center justify-center">
              <Package className="w-4 h-4 text-forest-800" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-forest-950">{activeProducts}</span>
          </div>
          <div className="mt-2 text-[11px] text-charcoal-500 font-medium">
            {outOfStockProducts.length} {ui.vendorDashboard.outOfStockNotice}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.vendorDashboard.storeViews}</span>
            <div className="w-8 h-8 rounded-xl bg-sand-200 text-charcoal-700 flex items-center justify-center">
              <Eye className="w-4 h-4 text-charcoal-700" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-forest-950">{storeVisits}</span>
          </div>
          <div className="mt-2 text-[11px] text-emerald-700 font-semibold">
            {ui.vendorDashboard.qrClicks}
          </div>
        </div>
      </div>

      {/* ONDC Network Toggle Bar */}
      <div className="bg-forest-900 text-white rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5 text-gold-300" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base">{ui.vendorDashboard.ondcTitle}</h3>
            <p className="text-xs text-sage-200 mt-0.5">
              {currentStore.ondcEnabled !== false
                ? ui.vendorDashboard.ondcLiveDesc
                : ui.vendorDashboard.ondcPausedDesc}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleStoreONDC(currentStore.id)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
            currentStore.ondcEnabled !== false
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
              : 'bg-gold-400 hover:bg-gold-500 text-forest-950'
          }`}
        >
          {currentStore.ondcEnabled !== false ? ui.vendorDashboard.ondcLive : ui.vendorDashboard.ondcEnable}
        </button>
      </div>

      {/* Charts + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-3xl border border-sand-200 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-forest-950">{ui.vendorDashboard.revenueChartTitle}</h3>
              <p className="text-xs text-charcoal-500">{ui.vendorDashboard.last7Days}</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-forest-800">
                <span className="w-3 h-3 rounded-sm bg-forest-800" /> {ui.common.upi}
              </span>
              <span className="flex items-center gap-1.5 text-gold-600">
                <span className="w-3 h-3 rounded-sm bg-gold-400" /> {ui.common.cash}
              </span>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUPI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#174B38" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#174B38" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E6B85C" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#E6B85C" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBEBE4" />
                <XAxis dataKey="day" stroke="#75837A" fontSize={11} tickLine={false} />
                <YAxis stroke="#75837A" fontSize={11} tickLine={false} tickFormatter={(val) => `₹${val}`} />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, '']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #dceee3', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="upi" name={ui.common.upi} stroke="#174B38" fillOpacity={1} fill="url(#colorUPI)" strokeWidth={2} />
                <Area type="monotone" dataKey="cash" name={ui.common.cash} stroke="#E6B85C" fillOpacity={1} fill="url(#colorCash)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Alerts */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-sand-200 shadow-soft space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-bold text-base text-forest-950">{ui.vendorDashboard.quickAlertsTitle}</h3>

            {outOfStockProducts.length > 0 ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{ui.vendorDashboard.stockAlertTitle}</span>
                </div>
                <div className="space-y-1.5">
                  {outOfStockProducts.slice(0, 3).map(p => (
                    <div key={p.id} className="text-xs text-charcoal-700 flex items-center justify-between gap-2">
                      <span className="truncate">{getLocalizedProduct(p, userLanguage).name}</span>
                      <span className="text-[10px] font-bold text-amber-800 shrink-0">
                        {translateProductStatus(p.status, userLanguage)}
                      </span>
                    </div>
                  ))}
                </div>
                <Link to="/inventory" className="inline-flex items-center gap-1 text-xs font-bold text-forest-900 underline pt-1">
                  <span>{ui.vendorDashboard.manageInventory}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{ui.vendorDashboard.allStockedTitle}</span>
                </div>
                <p className="text-[11px] text-emerald-800">{ui.vendorDashboard.allStockedSub}</p>
              </div>
            )}

            <div className="p-4 bg-sand-50 border border-sand-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-forest-950 font-bold text-xs">
                <BookOpen className="w-4 h-4 text-forest-700" />
                <span>{ui.vendorDashboard.fssaiChecklistTitle}</span>
              </div>
              <p className="text-[11px] text-charcoal-600">{ui.vendorDashboard.fssaiChecklistSub}</p>
              <Link to="/guidance" className="inline-flex items-center gap-1 text-xs font-bold text-forest-800 hover:underline">
                <span>{ui.vendorDashboard.openGuide}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <Link
            to="/sales"
            className="w-full py-2.5 px-4 bg-sand-100 hover:bg-sand-200 text-forest-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <span>{ui.common.viewAll}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Incoming Customer Orders */}
      <div className="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-sand-200 flex items-center justify-between">
          <h3 className="font-bold text-base text-forest-950">{ui.vendorDashboard.incomingOrdersTitle}</h3>
          <span className="text-xs font-bold px-2.5 py-1 bg-sand-100 rounded-xl text-forest-900">
            {currentStoreOrders.length}
          </span>
        </div>

        <div className="divide-y divide-sand-200">
          {currentStoreOrders.length === 0 ? (
            <div className="p-8 text-center text-xs text-charcoal-500">
              {ui.vendorDashboard.noOrdersYet}
            </div>
          ) : (
            currentStoreOrders.map(order => {
              const nextStatus =
                order.status === 'Received'
                  ? 'Preparing'
                  : order.status === 'Preparing'
                  ? 'Ready'
                  : order.status === 'Ready'
                  ? 'Delivered'
                  : null;

              return (
                <div key={order.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-sand-50/50 transition">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-xs text-forest-900">{order.id}</span>
                      <span className="font-bold text-sm text-charcoal-900">{order.customerName}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-sand-200 text-charcoal-700 font-semibold">
                        {order.deliveryType === 'Home Delivery' ? ui.common.homeDelivery : ui.common.pickup}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-600">
                      {order.items
                        .map(i => {
                          const prod = currentStoreProducts.find(p => p.id === i.productId);
                          const disp = prod ? getLocalizedProduct(prod, userLanguage).name : i.name;
                          const rice = i.selectedRice && i.selectedRice !== 'No Rice'
                            ? ` [${translateRiceOption(i.selectedRice, userLanguage)}]`
                            : '';
                          return `${i.quantity}x ${disp}${rice}`;
                        })
                        .join(', ')}
                    </p>
                    <p className="text-[11px] text-charcoal-400">
                      {order.createdAt} • {order.paymentMethod === 'UPI' ? ui.common.upi : ui.common.cash}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <div className="font-black text-base text-forest-950">₹{order.totalAmount}</div>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}>
                        <Clock className="w-3 h-3" />
                        <span>{translateOrderStatus(order.status, userLanguage)}</span>
                      </span>
                    </div>

                    {nextStatus && (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, nextStatus)}
                        className="px-3 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold transition shrink-0"
                      >
                        {ui.vendorDashboard.markNextPrefix} {translateOrderStatus(nextStatus, userLanguage)}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Record Sale Modal */}
      {showRecordSaleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200">
            <h3 className="font-bold text-lg text-forest-950 mb-4">{ui.vendorDashboard.recordSaleModalTitle}</h3>
            <form onSubmit={handleRecordDirectSale} className="space-y-3 text-xs">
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
                  {(['Cash', 'UPI'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSaleType(type)}
                      className={`py-2 rounded-xl font-bold border ${
                        saleType === type ? 'bg-forest-800 text-white border-forest-800' : 'bg-sand-50 text-charcoal-700 border-sand-300'
                      }`}
                    >
                      {type === 'Cash' ? ui.common.cash : ui.common.upi}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.customerNameLabel}</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.vendorDashboard.notesLabel}</label>
                <input
                  type="text"
                  value={saleNote}
                  onChange={(e) => setSaleNote(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowRecordSaleModal(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600"
                >
                  {ui.common.cancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold"
                >
                  {ui.vendorDashboard.saveSaleBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-sand-200">
            <h3 className="font-bold text-lg text-forest-950 mb-4">{extraUi.editRestaurantTitle}</h3>
            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.restaurantNameField}</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-bold text-sm text-forest-950"
                />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.taglineField}</label>
                <input
                  type="text"
                  value={editTagline}
                  onChange={(e) => setEditTagline(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.locationField}</label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.storyField}</label>
                <textarea
                  rows={2}
                  value={editStory}
                  onChange={(e) => setEditStory(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditProfileModal(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600"
                >
                  {ui.common.cancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold"
                >
                  {extraUi.saveProfileBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <QRCodeModal store={currentStore} isOpen={showQR} onClose={() => setShowQR(false)} />
    </div>
  );
};
