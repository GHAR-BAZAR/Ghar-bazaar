import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, ArrowRight, MessageCircle, QrCode, CheckCircle2, CalendarClock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Store, OrderMode } from '../../types';
import { QRCodeSVG } from 'qrcode.react';
import { getUI } from '../../utils/i18n';
import {
  getExtraUI,
  getLocalizedProduct,
  getLocalizedStore,
  translateRiceOption
} from '../../utils/localizedCatalog';

interface Props {
  store: Store;
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<Props> = ({ store, isOpen, onClose }) => {
  const { cart, updateCartQuantity, clearCart, cartTotal, recordSale, userLanguage } = useApp();
  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);
  const locStore = getLocalizedStore(store, userLanguage);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Pickup' | 'Home Delivery'>('Pickup');
  const [orderMode, setOrderMode] = useState<OrderMode>('Instant');
  const [scheduledSlot, setScheduledSlot] = useState('Tomorrow 8:00 AM – 10:00 AM');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [showUPIScreen, setShowUPIScreen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  const scheduleSummary = orderMode === 'Instant' ? ui.cart.instant : `${orderMode} (${scheduledSlot})`;

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    const itemsSummary = cart
      .map(item => {
        const lp = getLocalizedProduct(item.product, userLanguage);
        const riceTxt = item.selectedRice && item.selectedRice !== 'No Rice'
          ? ` [${translateRiceOption(item.selectedRice, userLanguage)}]`
          : '';
        return `• ${item.quantity}x ${lp.name}${riceTxt} (₹${item.product.price * item.quantity})`;
      })
      .join('\n');

    const cleanVendorPhone = store.phone.replace(/[^0-9]/g, '');
    const message =
`*New Order via Ghar Bazaar* 🛍️
*Store:* ${locStore.name}
-----------------------------
*Items Ordered:*
${itemsSummary}
-----------------------------
*Total Amount:* ₹${cartTotal}
*Order Mode:* ${scheduleSummary}
*Fulfillment:* ${deliveryType}${deliveryAddress ? ` (${deliveryAddress})` : ''}
*Customer Name:* ${customerName || 'Customer'}
*Customer Contact:* ${customerPhone || 'Not provided'}`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${cleanVendorPhone || '919811245890'}?text=${encoded}`;

    recordSale({
      storeId: store.id,
      amount: cartTotal,
      type: 'UPI',
      customerName: customerName || 'WhatsApp Customer',
      customerPhone: customerPhone,
      note: `WhatsApp ${orderMode} (${deliveryType})`,
      deliveryType,
      orderMode,
      scheduledSlot: orderMode === 'Instant' ? undefined : scheduledSlot,
      status: 'Received',
      items: cart.map(i => ({
        productId: i.product.id,
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
        selectedRice: i.selectedRice,
      }))
    });

    window.open(waUrl, '_blank');
    setOrderSuccess(true);
    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      onClose();
    }, 2000);
  };

  const handleSimulateUPIPayment = () => {
    recordSale({
      storeId: store.id,
      amount: cartTotal,
      type: 'UPI',
      customerName: customerName || 'Storefront Customer',
      customerPhone: customerPhone,
      note: `Online ${orderMode} (${deliveryType})`,
      deliveryType,
      orderMode,
      scheduledSlot: orderMode === 'Instant' ? undefined : scheduledSlot,
      status: 'Received',
      items: cart.map(i => ({
        productId: i.product.id,
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
        selectedRice: i.selectedRice,
      }))
    });

    setOrderSuccess(true);
    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      setShowUPIScreen(false);
      onClose();
    }, 2500);
  };

  const modeLabels: Record<OrderMode, string> = {
    Instant: ui.cart.instant,
    'Pre-Order': ui.cart.preOrder,
    'Weekly Subscription': ui.cart.weeklySub,
    'Monthly Tiffin': ui.cart.monthlyTiffin,
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-sand-200 bg-forest-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-gold-300" />
              <div>
                <h3 className="font-bold text-base sm:text-lg">{ui.cart.title}</h3>
                <p className="text-xs text-sage-200">{locStore.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-forest-700 text-sage-200 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {orderSuccess ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h4 className="text-xl font-bold text-forest-900">{ui.cart.orderPlacedTitle}</h4>
                <p className="text-xs text-charcoal-600 max-w-xs mx-auto">
                  {ui.cart.orderPlacedSub}
                </p>
              </div>
            ) : showUPIScreen ? (
              <div className="text-center py-4 space-y-4">
                <div className="p-4 bg-sand-50 rounded-2xl border border-sand-300 inline-block">
                  <QRCodeSVG
                    value={`upi://pay?pa=${store.upiId}&pn=${encodeURIComponent(store.name)}&am=${cartTotal}&cu=INR`}
                    size={180}
                  />
                  <p className="text-xs font-mono font-bold text-forest-900 mt-2">
                    {store.upiId}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-forest-900 text-lg">{ui.cart.scanPayTitle} ₹{cartTotal}</h4>
                  <p className="text-xs text-charcoal-500 mt-1">
                    {ui.cart.scanPaySub}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSimulateUPIPayment}
                    className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition"
                  >
                    <span>{ui.cart.simulatePaidBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowUPIScreen(false)}
                    className="w-full mt-2 py-2 text-xs text-charcoal-500 hover:text-charcoal-800 font-medium"
                  >
                    {ui.cart.backToSummary}
                  </button>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-sand-200 text-charcoal-400 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-semibold text-charcoal-700">{ui.cart.emptyTitle}</h4>
                <p className="text-xs text-charcoal-400 max-w-xs mx-auto">
                  {ui.cart.emptySub}
                </p>
              </div>
            ) : (
              <>
                <div className="divide-y divide-sand-200">
                  {cart.map(item => {
                    const lp = getLocalizedProduct(item.product, userLanguage);
                    return (
                    <div key={`${item.product.id}-${item.selectedRice || 'default'}`} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${item.product.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                          <h4 className="text-sm font-semibold text-charcoal-900 truncate">
                            {lp.name}
                          </h4>
                        </div>
                        {item.selectedRice && item.selectedRice !== 'No Rice' && (
                          <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                            {extraUi.withRicePrefix}: {translateRiceOption(item.selectedRice, userLanguage)}
                          </p>
                        )}
                        <p className="text-xs text-charcoal-500 font-medium mt-0.5">
                          ₹{item.product.price} / {lp.unit}
                        </p>
                      </div>

                      <div className="flex items-center bg-sand-100 rounded-lg border border-sand-300 p-0.5">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedRice)}
                          className="p-1 rounded text-charcoal-600 hover:bg-white transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-forest-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedRice)}
                          className="p-1 rounded text-charcoal-600 hover:bg-white transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[50px]">
                        <p className="text-sm font-bold text-forest-900">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    </div>
                    );
                  })}
                </div>

                {/* Order Mode */}
                <div className="bg-forest-50/70 p-3.5 rounded-2xl border border-forest-200 space-y-2.5 mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-900">
                    <CalendarClock className="w-3.5 h-3.5 text-forest-700" />
                    <span>{ui.cart.orderModeLabel}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                    {(['Instant', 'Pre-Order', 'Weekly Subscription', 'Monthly Tiffin'] as OrderMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderMode(mode)}
                        className={`py-1.5 px-2 rounded-lg font-semibold border text-center transition ${
                          orderMode === mode
                            ? 'bg-forest-800 text-white border-forest-800'
                            : 'bg-white text-charcoal-700 border-sand-300'
                        }`}
                      >
                        {modeLabels[mode]}
                      </button>
                    ))}
                  </div>

                  {orderMode !== 'Instant' && (
                    <select
                      value={scheduledSlot}
                      onChange={(e) => setScheduledSlot(e.target.value)}
                      className="w-full text-xs p-2 bg-white rounded-lg border border-sand-300 font-medium text-forest-950 focus:outline-none focus:border-forest-600"
                    >
                      <option value="Today Evening 6:00 PM – 8:00 PM">6:00 PM – 8:00 PM</option>
                      <option value="Tomorrow 8:00 AM – 10:00 AM">8:00 AM – 10:00 AM</option>
                      <option value="Tomorrow Lunch 12:30 PM – 2:00 PM">12:30 PM – 2:00 PM</option>
                      <option value="Mon–Fri Daily Slot">Mon–Fri</option>
                    </select>
                  )}
                </div>

                {/* Customer Details Form */}
                <div className="bg-sand-50 p-3.5 rounded-2xl border border-sand-200 space-y-3 mt-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                    {ui.cart.contactDeliveryHeading}
                  </h5>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('Pickup')}
                      className={`py-2 px-3 rounded-lg font-medium border text-center transition ${
                        deliveryType === 'Pickup'
                          ? 'bg-forest-800 text-white border-forest-800'
                          : 'bg-white text-charcoal-700 border-sand-300'
                      }`}
                    >
                      {ui.common.pickup}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('Home Delivery')}
                      className={`py-2 px-3 rounded-lg font-medium border text-center transition ${
                        deliveryType === 'Home Delivery'
                          ? 'bg-forest-800 text-white border-forest-800'
                          : 'bg-white text-charcoal-700 border-sand-300'
                      }`}
                    >
                      {ui.common.homeDelivery}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder={ui.cart.yourNamePlaceholder}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs p-2 bg-white rounded-lg border border-sand-300 focus:outline-none focus:border-forest-600"
                    />
                    <input
                      type="tel"
                      placeholder={ui.cart.phonePlaceholder}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full text-xs p-2 bg-white rounded-lg border border-sand-300 focus:outline-none focus:border-forest-600"
                    />
                    {deliveryType === 'Home Delivery' && (
                      <input
                        type="text"
                        placeholder={ui.cart.addressPlaceholder}
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full text-xs p-2 bg-white rounded-lg border border-sand-300 focus:outline-none focus:border-forest-600"
                      />
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {cart.length > 0 && !orderSuccess && !showUPIScreen && (
            <div className="p-4 sm:p-5 border-t border-sand-200 bg-sand-50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-charcoal-600">{ui.cart.totalPayable}:</span>
                <span className="text-xl font-extrabold text-forest-900">₹{cartTotal}</span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{ui.cart.orderWhatsAppBtn}</span>
                </button>

                <button
                  onClick={() => setShowUPIScreen(true)}
                  className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <QrCode className="w-4 h-4 text-gold-300" />
                  <span>{ui.cart.payUpiBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
