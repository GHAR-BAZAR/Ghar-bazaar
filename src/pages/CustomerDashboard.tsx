import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Clock,
  CheckCircle2,
  MapPin,
  MessageCircle,
  RotateCcw,
  Store as StoreIcon,
  Star,
  ArrowRight,
  Compass,
  PackageCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getUI, translateCategory, translateOrderStatus } from '../utils/i18n';
import { getCategoryFallbackImage } from '../utils/categoryMedia';
import {
  getExtraUI,
  getLocalizedProduct,
  getLocalizedStore,
  translateRiceOption
} from '../utils/localizedCatalog';

export const CustomerDashboard: React.FC = () => {
  const {
    stores,
    products,
    orders,
    favoriteStoreIds,
    toggleFavoriteStore,
    cartCount,
    currentStore,
    addToCart,
    setCurrentStoreId,
    userLanguage
  } = useApp();

  const navigate = useNavigate();
  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeOrders = orders.filter(o => o.status !== 'Delivered');
  const favoriteStores = stores.filter(s => favoriteStoreIds.includes(s.id));

  const handleReorder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    let added = 0;
    order.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod && prod.status === 'available') {
        for (let i = 0; i < item.quantity; i++) {
          addToCart(prod, item.selectedRice);
        }
        added += item.quantity;
      }
    });

    setCurrentStoreId(order.storeId);
    if (added > 0) {
      setToastMessage(ui.customerDashboard.reorderedToast);
      setTimeout(() => {
        setToastMessage(null);
        navigate(`/store/${order.storeId}`);
      }, 900);
    } else {
      navigate(`/store/${order.storeId}`);
    }
  };

  const getOrderProgressStep = (status: string) => {
    if (status === 'Received') return 1;
    if (status === 'Preparing') return 2;
    if (status === 'Ready') return 3;
    return 4;
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Customer Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200">
            <ShoppingBag className="w-3.5 h-3.5 text-terracotta-500" />
            <span>{ui.customerDashboard.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.customerDashboard.title}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
            {ui.customerDashboard.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            to="/explore"
            className="px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
          >
            <Compass className="w-4 h-4 text-gold-300" />
            <span>{ui.customerDashboard.exploreCta}</span>
          </Link>
          <Link
            to={`/store/${currentStore.id}`}
            className="px-4 py-2.5 bg-sand-100 hover:bg-sand-200 text-forest-900 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border border-sand-300 transition"
          >
            <StoreIcon className="w-4 h-4 text-terracotta-500" />
            <span>{ui.customerDashboard.openCartCta}</span>
          </Link>
        </div>
      </div>

      {/* Customer Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.customerDashboard.totalOrders}</span>
            <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center">
              <PackageCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-3">{orders.length}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.customerDashboard.activeOrders}</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-700 mt-3">{activeOrders.length}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.customerDashboard.savedStores}</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-3">{favoriteStores.length}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-charcoal-500">{ui.customerDashboard.cartItems}</span>
            <div className="w-8 h-8 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-3">{cartCount}</div>
        </div>
      </div>

      {/* Main Content Split: Orders Tracker + Saved Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Order Tracking (7 cols) */}
        <div id="orders" className="lg:col-span-7 bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4">
          <div className="border-b border-sand-200 pb-3">
            <h2 className="font-bold text-base text-forest-950">{ui.customerDashboard.liveOrdersTitle}</h2>
            <p className="text-xs text-charcoal-500">{ui.customerDashboard.liveOrdersSub}</p>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-10 h-10 text-charcoal-300 mx-auto" />
              <h3 className="font-bold text-sm text-forest-950">{ui.customerDashboard.noOrdersTitle}</h3>
              <p className="text-xs text-charcoal-500 max-w-sm mx-auto">{ui.customerDashboard.noOrdersSub}</p>
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest-800 text-white rounded-xl text-xs font-bold"
              >
                <span>{ui.customerDashboard.browseNearbyBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => {
                const store = stores.find(s => s.id === order.storeId);
                const locOrderStore = store ? getLocalizedStore(store, userLanguage) : null;
                const step = getOrderProgressStep(order.status);
                const storeFallback = getCategoryFallbackImage(store?.category || 'Home Kitchen');

                return (
                  <div key={order.id} className="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={store?.logoUrl || storeFallback}
                          alt={locOrderStore?.name || 'Store'}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = storeFallback; }}
                          className="w-11 h-11 rounded-xl object-cover border border-sand-300"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-forest-950">{locOrderStore?.name || order.storeId}</span>
                            <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-sand-300 text-charcoal-500">
                              {order.id}
                            </span>
                          </div>
                          <div className="text-[11px] text-charcoal-500 mt-0.5">
                            {order.createdAt} • {ui.customerDashboard.fulfillmentLabel}: {order.deliveryType === 'Home Delivery' ? ui.common.homeDelivery : ui.common.pickup}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-base font-black text-forest-900">₹{order.totalAmount}</div>
                        <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}>
                          {translateOrderStatus(order.status, userLanguage)}
                        </span>
                      </div>
                    </div>

                    {/* Visual 4-Step Progress Bar */}
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {(['Received', 'Preparing', 'Ready', 'Delivered'] as const).map((st, idx) => (
                        <div key={st} className="space-y-1">
                          <div className={`h-1.5 rounded-full ${idx + 1 <= step ? 'bg-emerald-600' : 'bg-sand-300'}`} />
                          <div className={`text-[10px] truncate ${idx + 1 <= step ? 'text-forest-900 font-bold' : 'text-charcoal-400'}`}>
                            {translateOrderStatus(st, userLanguage)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Items & Quick Metadata */}
                    <div className="text-xs text-charcoal-700 bg-white p-2.5 rounded-xl border border-sand-200 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        {order.items.map((item, idx) => {
                          const prod = products.find(p => p.id === item.productId);
                          const dispName = prod ? getLocalizedProduct(prod, userLanguage).name : item.name;
                          return (
                            <span key={idx} className="mr-3 font-medium">
                              {item.quantity}x {dispName}
                              {item.selectedRice && item.selectedRice !== 'No Rice' && (
                                <span className="text-emerald-700 ml-1">
                                  ({extraUi.withRicePrefix}: {translateRiceOption(item.selectedRice, userLanguage)})
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                      <span className="text-[11px] font-semibold text-forest-800">
                        {ui.customerDashboard.paymentLabel}: {order.paymentMethod === 'UPI' ? ui.common.upi : ui.common.cash}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleReorder(order.id)}
                        className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-gold-300" />
                        <span>{ui.customerDashboard.reorderBtn}</span>
                      </button>

                      <Link
                        to={`/store/${order.storeId}`}
                        className="px-3 py-1.5 bg-white hover:bg-sand-100 text-forest-900 border border-sand-300 rounded-xl text-xs font-semibold transition"
                      >
                        {ui.customerDashboard.visitStoreBtn}
                      </Link>

                      {store && (
                        <a
                          href={`https://wa.me/${store.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Namaste ${store.name}! Checking on order ${order.id}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{ui.customerDashboard.chatVendorBtn}</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Saved Sellers & Nearby Recommendations (5 cols) */}
        <div id="favorites" className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4">
            <div className="border-b border-sand-200 pb-3">
              <h2 className="font-bold text-base text-forest-950">{ui.customerDashboard.savedStoresTitle}</h2>
              <p className="text-xs text-charcoal-500">{ui.customerDashboard.savedStoresSub}</p>
            </div>

            {favoriteStores.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <Heart className="w-8 h-8 text-charcoal-300 mx-auto" />
                <h3 className="font-bold text-sm text-forest-950">{ui.customerDashboard.noSavedTitle}</h3>
                <p className="text-xs text-charcoal-500">{ui.customerDashboard.noSavedSub}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {favoriteStores.map(store => {
                  const fallback = getCategoryFallbackImage(store.category);
                  const locStore = getLocalizedStore(store, userLanguage);
                  return (
                    <div key={store.id} className="p-3.5 bg-sand-50 rounded-2xl border border-sand-200 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={store.logoUrl || fallback}
                          alt={locStore.name}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback; }}
                          className="w-12 h-12 rounded-xl object-cover border border-sand-300 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm text-forest-950 truncate">{locStore.name}</h4>
                          <div className="text-[11px] text-charcoal-500 truncate flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-forest-700 shrink-0" />
                            <span>{locStore.city}</span>
                            <span>•</span>
                            <Star className="w-3 h-3 fill-gold-400 text-gold-400 shrink-0" />
                            <span>{store.rating}</span>
                          </div>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-white rounded-md border border-sand-200 text-[10px] font-semibold text-forest-800">
                            {translateCategory(store.category, userLanguage)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleFavoriteStore(store.id)}
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition"
                          title={ui.customerDashboard.removeSaved}
                        >
                          <Heart className="w-3.5 h-3.5 fill-rose-600" />
                        </button>
                        <Link
                          to={`/store/${store.id}`}
                          className="px-2.5 py-1 bg-forest-800 hover:bg-forest-900 text-white rounded-lg text-[11px] font-bold"
                        >
                          {ui.customerDashboard.visitStoreBtn}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Nearby Discovery */}
          <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <div>
                <h2 className="font-bold text-base text-forest-950">{ui.customerDashboard.discoverStoresTitle}</h2>
                <p className="text-xs text-charcoal-500">{ui.customerDashboard.discoverStoresSub}</p>
              </div>
              <Link to="/explore" className="text-xs font-bold text-forest-800 hover:underline">
                {ui.common.viewAll}
              </Link>
            </div>

            <div className="space-y-2.5">
              {stores.slice(0, 3).map(store => {
                const isFav = favoriteStoreIds.includes(store.id);
                const fallback = getCategoryFallbackImage(store.category);
                const locStore = getLocalizedStore(store, userLanguage);
                return (
                  <div key={store.id} className="p-3 rounded-2xl border border-sand-200 hover:bg-sand-50 transition flex items-center justify-between gap-2">
                    <Link to={`/store/${store.id}`} className="flex items-center gap-2.5 min-w-0 flex-1">
                      <img
                        src={store.logoUrl || fallback}
                        alt={locStore.name}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback; }}
                        className="w-10 h-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-xs text-forest-950 truncate">{locStore.name}</div>
                        <div className="text-[10px] text-charcoal-500 truncate">
                          {translateCategory(store.category, userLanguage)} • {locStore.city}
                        </div>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleFavoriteStore(store.id)}
                      className={`p-1.5 rounded-lg border transition shrink-0 ${
                        isFav
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'bg-white border-sand-300 text-charcoal-400 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-600' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
