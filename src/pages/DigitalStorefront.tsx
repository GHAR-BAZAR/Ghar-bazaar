import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Plus,
  Minus,
  Share2,
  QrCode,
  Search,
  Heart,
  Check,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  Flag,
  CalendarClock,
  X,
  Edit3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CartDrawer } from '../components/common/CartDrawer';
import { QRCodeModal } from '../components/common/QRCodeModal';
import { getUI, translateCategory, translateProductStatus } from '../utils/i18n';
import { getCategoryFallbackImage } from '../utils/categoryMedia';
import {
  getExtraUI,
  getLocalizedProduct,
  getLocalizedStore,
  translateMenuCategory,
  translateRiceOption
} from '../utils/localizedCatalog';

export const DigitalStorefront: React.FC = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const {
    stores,
    products,
    reviews,
    cart,
    addToCart,
    updateCartQuantity,
    cartCount,
    cartTotal,
    addReview,
    addReport,
    favoriteStoreIds,
    toggleFavoriteStore,
    updateStore,
    userRole,
    userLanguage
  } = useApp();

  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Hygiene or Quality Concern');
  const [reportDetails, setReportDetails] = useState('');
  const [selectedRiceMap, setSelectedRiceMap] = useState<Record<string, string>>({});
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editStoreName, setEditStoreName] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editStory, setEditStory] = useState('');

  const store = stores.find(s => s.id === storeId) || stores[0];
  const locStore = getLocalizedStore(store, userLanguage);
  const storeProducts = products.filter(p => p.storeId === store.id);
  const storeReviews = reviews.filter(r => r.storeId === store.id);
  const fallbackImg = getCategoryFallbackImage(store.category);
  const isFav = favoriteStoreIds.includes(store.id);

  const categories = ['All', ...new Set(storeProducts.map(p => p.category))];

  const filteredProducts = storeProducts.filter(p => {
    const locProd = getLocalizedProduct(p, userLanguage);
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(q) ||
      locProd.name.toLowerCase().includes(q) ||
      locProd.description.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.hindiName && p.hindiName.includes(searchQuery));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesVeg = !vegOnly || p.isVeg;
    return matchesSearch && matchesCategory && matchesVeg;
  });

  const getChosenRice = (productId: string, riceOptions?: string[], defaultRice?: string) => {
    if (!riceOptions || riceOptions.length === 0) return undefined;
    return selectedRiceMap[productId] || defaultRice || riceOptions[0];
  };

  const getProductCartQuantity = (productId: string, selectedRice?: string) => {
    const item = cart.find(
      i => i.product.id === productId && (i.selectedRice || '') === (selectedRice || '')
    );
    return item ? item.quantity : 0;
  };

  const openEditStoreModal = () => {
    setEditStoreName(locStore.name);
    setEditTagline(locStore.tagline);
    setEditStory(locStore.story);
    setShowEditProfile(true);
  };

  const handleSaveStoreProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editStoreName.trim()) return;
    updateStore(store.id, {
      name: editStoreName.trim(),
      tagline: editTagline.trim() || store.tagline,
      story: editStory.trim() || store.story,
    });
    setShowEditProfile(false);
    setToastText(extraUi.profileUpdatedToast);
    setTimeout(() => setToastText(null), 2500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: store.name,
        text: store.tagline,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setToastText(ui.storefront.linkCopied);
      setTimeout(() => setToastText(null), 2500);
    }
  };

  const handleToggleFav = () => {
    toggleFavoriteStore(store.id);
    setToastText(isFav ? ui.storefront.removedToast : ui.storefront.savedToast);
    setTimeout(() => setToastText(null), 2000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview({
      storeId: store.id,
      customerName: revName,
      rating: revRating,
      comment: revComment,
      verifiedOrder: true,
    });
    setRevName('');
    setRevComment('');
    setShowReviewModal(false);
    setToastText(ui.storefront.reviewPosted);
    setTimeout(() => setToastText(null), 2500);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    addReport({
      storeId: store.id,
      reason: reportReason,
      details: reportDetails.trim() || reportReason,
    });
    setReportDetails('');
    setShowReportModal(false);
    setToastText(ui.storefront.reportSubmitted);
    setTimeout(() => setToastText(null), 3000);
  };

  return (
    <div className="min-h-screen bg-sand-100 pb-24">
      {toastText && (
        <div className="fixed top-6 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold border border-gold-400 animate-fade-in flex items-center gap-2">
          <Check className="w-4 h-4 text-gold-300" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Top Banner Navigation */}
      <div className="bg-forest-900 text-white py-2 px-4 text-xs flex items-center justify-between">
        <Link to="/explore" className="text-sage-200 hover:text-white flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{ui.storefront.browseOthers}</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleFav}
            className="flex items-center gap-1 text-sage-200 hover:text-white font-semibold"
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-400 text-rose-400' : ''}`} />
            <span>{isFav ? ui.explore.savedStore : ui.explore.saveStore}</span>
          </button>
          <button
            onClick={() => setIsQROpen(true)}
            className="flex items-center gap-1 text-gold-300 hover:text-gold-200 font-semibold"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{ui.common.storeQR}</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-1 text-sage-200 hover:text-white"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{ui.common.share}</span>
          </button>
        </div>
      </div>

      {/* Store Banner Hero */}
      <div className="relative h-48 sm:h-64 lg:h-72 w-full overflow-hidden bg-forest-950">
        <img
          src={store.bannerUrl || fallbackImg}
          alt={locStore.name}
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
          className="w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Store Header Info Card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-10">
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-sand-200 shadow-premium">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <img
                src={store.logoUrl || fallbackImg}
                alt={locStore.name}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-forest-600 shadow-md shrink-0 bg-sand-100"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display font-black text-xl sm:text-2xl text-forest-950 leading-tight">
                    {locStore.name}
                  </h1>
                  <span className="px-2 py-0.5 bg-sand-100 text-forest-800 border border-sand-300 rounded-md text-[10px] font-bold">
                    {translateCategory(store.category, userLanguage)}
                  </span>
                  {store.hygieneCertified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md text-[10px] font-bold">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>{ui.storefront.hygieneVerified}</span>
                    </span>
                  )}
                  {store.isSHG && (
                    <span className="px-2 py-0.5 bg-forest-50 text-forest-800 border border-forest-200 rounded-md text-[10px] font-extrabold">
                      {ui.storefront.shgCollective}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-charcoal-600 font-medium">
                  {locStore.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-500 pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-forest-700" />
                    <span>{locStore.location}, {locStore.city}</span>
                  </span>
                  <span className="flex items-center gap-1 font-bold text-forest-900">
                    <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                    <span>{store.rating} ({store.reviewCount} {ui.storefront.reviewsSuffix})</span>
                  </span>
                  <span className="text-[11px] text-charcoal-400">
                    {ui.storefront.estPrefix} {store.establishedYear}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col gap-2 shrink-0">
              <a
                href={`https://wa.me/${store.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Namaste ${locStore.name}!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{ui.storefront.chatWhatsApp}</span>
              </a>

              <button
                onClick={() => setIsQROpen(true)}
                className="flex-1 sm:flex-none px-4 py-2 bg-sand-100 hover:bg-sand-200 text-charcoal-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-sand-300 transition"
              >
                <QrCode className="w-4 h-4 text-forest-800" />
                <span>{ui.storefront.scanQrUpi}</span>
              </button>

              {userRole !== 'customer' && (
                <button
                  type="button"
                  onClick={openEditStoreModal}
                  className="flex-1 sm:flex-none px-4 py-1.5 bg-forest-50 hover:bg-forest-100 text-forest-900 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 border border-forest-200 transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{extraUi.editRestaurantBtn}</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-sand-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-1">
                {ui.storefront.aboutVendor}
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                {locStore.story}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-forest-50 text-forest-800 border border-forest-200 rounded-xl text-[11px] font-semibold">
                <CalendarClock className="w-3.5 h-3.5 text-forest-700" />
                <span>{ui.storefront.preOrderReady}</span>
              </span>
              <button
                type="button"
                onClick={() => setShowReportModal(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] text-charcoal-500 hover:text-red-700 rounded-xl border border-sand-200 hover:border-red-200 transition"
                title={ui.storefront.reportStore}
              >
                <Flag className="w-3 h-3" />
                <span>{ui.storefront.reportStore}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        <div className="bg-[#FFFCF6]/95 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-sand-300 shadow-soft space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder={ui.storefront.searchMenuPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-sand-50 rounded-xl border border-sand-200 text-xs sm:text-sm focus:outline-none focus:border-forest-600"
              />
            </div>

            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition shrink-0 ${
                vegOnly
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                  : 'bg-sand-50 border-sand-300 text-charcoal-600'
              }`}
            >
              <span className={`w-3 h-3 rounded-full ${vegOnly ? 'bg-emerald-600 ring-2 ring-emerald-200' : 'bg-emerald-700'}`} />
              <span>{ui.common.vegOnly}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-forest-800 text-white shadow-xs'
                    : 'bg-sand-100 hover:bg-sand-200 text-charcoal-700'
                }`}
              >
                {cat === 'All' ? ui.common.all : translateMenuCategory(cat, userLanguage)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-forest-950">
              {selectedCategory === 'All' ? ui.common.all : translateMenuCategory(selectedCategory, userLanguage)}
            </h3>
            <span className="text-xs text-charcoal-500 font-medium">
              {filteredProducts.length} {ui.storefront.itemsShowing}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-sand-200">
              <ShoppingBag className="w-12 h-12 text-charcoal-300 mx-auto mb-3" />
              <h4 className="font-bold text-charcoal-700">{ui.common.noResults}</h4>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map(product => {
                const locProd = getLocalizedProduct(product, userLanguage);
                const chosenRice = getChosenRice(product.id, product.riceOptions, product.defaultRiceOption);
                const qty = getProductCartQuantity(product.id, chosenRice);
                const isAvailable = product.status === 'available';

                return (
                  <div
                    key={product.id}
                    className="bg-[#FFFCF6]/95 backdrop-blur-sm rounded-3xl border border-sand-300 shadow-soft overflow-hidden flex flex-col justify-between hover:shadow-premium transition group"
                  >
                    <div>
                      <div className="relative h-44 w-full bg-sand-200 overflow-hidden">
                        <img
                          src={product.imageUrl || fallbackImg}
                          alt={locProd.name}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-100"
                        />
                        <div className="absolute top-2.5 left-2.5 p-1 bg-white/95 rounded-md shadow-sm">
                          <div className={`w-3 h-3 rounded-full ${product.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                        </div>
                        <div className="absolute top-2.5 right-2.5">
                          <span className={`px-2 py-0.5 text-white text-[10px] font-extrabold rounded-md shadow ${
                            product.status === 'available'
                              ? 'bg-emerald-600'
                              : product.status === 'sold_out'
                              ? 'bg-red-600'
                              : 'bg-amber-600'
                          }`}>
                            {translateProductStatus(product.status, userLanguage)}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm sm:text-base text-forest-950 leading-snug">
                            {locProd.name}
                          </h4>
                          {locProd.subtitle && (
                            <p className="text-xs font-semibold text-forest-800">{locProd.subtitle}</p>
                          )}
                          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed">
                            {locProd.description}
                          </p>
                        </div>

                        {/* Preferred Rice Option Selector on Food Dishes */}
                        {product.riceOptions && product.riceOptions.length > 0 && (
                          <div className="pt-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-forest-800 block mb-1">
                              {extraUi.chooseRiceLabel}:
                            </label>
                            <select
                              value={chosenRice || ''}
                              onChange={(e) =>
                                setSelectedRiceMap(prev => ({ ...prev, [product.id]: e.target.value }))
                              }
                              className="w-full px-2.5 py-1.5 bg-white rounded-xl border border-sand-300 text-xs font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
                            >
                              {product.riceOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {translateRiceOption(opt, userLanguage)}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 pt-2 border-t border-sand-100 flex items-center justify-between">
                      <div>
                        <div className="text-base sm:text-lg font-black text-forest-950">₹{product.price}</div>
                        <div className="text-[10px] text-charcoal-400">/ {locProd.unit}</div>
                      </div>

                      {!isAvailable ? (
                        <span className="text-xs text-charcoal-400 font-semibold italic">
                          {translateProductStatus(product.status, userLanguage)}
                        </span>
                      ) : qty > 0 ? (
                        <div className="flex items-center bg-forest-800 text-white rounded-xl p-1 shadow-sm">
                          <button onClick={() => updateCartQuantity(product.id, qty - 1, chosenRice)} className="p-1 hover:bg-forest-700 rounded-lg transition">
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold">{qty}</span>
                          <button onClick={() => updateCartQuantity(product.id, qty + 1, chosenRice)} className="p-1 hover:bg-forest-700 rounded-lg transition">
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(product, chosenRice)}
                          className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm transition transform active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5 text-gold-300" />
                          <span>{ui.storefront.addToCart}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Customer Reviews Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-lg text-forest-950">{ui.storefront.reviewsTitle}</h3>
              <p className="text-xs text-charcoal-500">
                {store.rating} / 5.0 • {storeReviews.length} {ui.storefront.reviewsSuffix}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewModal(true)}
              className="px-3.5 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold transition self-start"
            >
              + {ui.storefront.writeReview}
            </button>
          </div>

          <div className="divide-y divide-sand-200">
            {storeReviews.map(rev => (
              <div key={rev.id} className="py-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-xs text-forest-950">{rev.customerName}</h5>
                    <div className="flex items-center gap-1 text-gold-400 text-xs">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-gold-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-charcoal-400">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {rev.vendorReply && (
                  <div className="p-2.5 bg-forest-50 rounded-xl border border-forest-200 text-xs text-forest-900 font-medium ml-3">
                    <span className="font-bold block text-[10px] uppercase text-forest-800">{ui.storefront.vendorReplyLabel}</span>
                    {rev.vendorReply}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Bottom Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-lg mx-auto animate-fade-in">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:p-4 rounded-2xl shadow-2xl flex items-center justify-between transition-all transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 flex items-center justify-center font-bold text-sm">
                {cartCount}
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-emerald-100">{cartCount} {ui.storefront.itemsLabel}</div>
                <div className="text-sm font-extrabold">₹{cartTotal}</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm bg-white/20 px-3 py-1.5 rounded-xl">
              <span>{ui.storefront.viewCart}</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}

      <CartDrawer store={store} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <QRCodeModal store={store} isOpen={isQROpen} onClose={() => setIsQROpen(false)} />

      {/* Write Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200 space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <h4 className="font-bold text-base text-forest-950">{ui.storefront.submitReviewTitle}</h4>
              <button onClick={() => setShowReviewModal(false)} className="text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder={ui.storefront.yourName}
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
              />
              <select
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-semibold"
              >
                <option value={5}>5 ★</option>
                <option value={4}>4 ★</option>
                <option value={3}>3 ★</option>
                <option value={2}>2 ★</option>
              </select>
              <textarea
                rows={3}
                required
                placeholder={ui.storefront.yourReview}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
              />
              <button type="submit" className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-bold">
                {ui.storefront.submitReviewBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200 space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <h4 className="font-bold text-base text-forest-950">{ui.storefront.reportTitle}</h4>
              <button onClick={() => setShowReportModal(false)} className="text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-semibold"
              >
                <option value="Hygiene or Quality Concern">Hygiene / Quality</option>
                <option value="Pricing Mismatch">Pricing Mismatch</option>
                <option value="UPI / Payment Dispute">UPI / Payment</option>
              </select>
              <textarea
                rows={3}
                placeholder={ui.storefront.reportDetails}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
              />
              <button type="submit" className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold">
                {ui.storefront.submitReportBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Quick Edit Restaurant / Store Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-sand-200 space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <h4 className="font-bold text-base text-forest-950">{extraUi.editRestaurantTitle}</h4>
              <button onClick={() => setShowEditProfile(false)} className="text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveStoreProfile} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.restaurantNameField}</label>
                <input
                  type="text"
                  required
                  value={editStoreName}
                  onChange={(e) => setEditStoreName(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-bold text-forest-950"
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
                <label className="font-bold text-charcoal-800 block mb-1">{extraUi.storyField}</label>
                <textarea
                  rows={3}
                  value={editStory}
                  onChange={(e) => setEditStory(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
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
    </div>
  );
};
