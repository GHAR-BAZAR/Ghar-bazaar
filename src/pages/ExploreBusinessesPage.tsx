import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Store,
  Map as MapIcon,
  LayoutGrid,
  ArrowRight,
  Navigation,
  Heart
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BusinessCategory, Store as StoreType } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI, translateCategory } from '../utils/i18n';
import { getCategoryFallbackImage } from '../utils/categoryMedia';
import { getLocalizedStore } from '../utils/localizedCatalog';

export const ExploreBusinessesPage: React.FC = () => {
  const { stores, userLanguage, favoriteStoreIds, toggleFavoriteStore } = useApp();
  const ui = getUI(userLanguage);

  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [maxDistanceKm, setMaxDistanceKm] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [selectedPinStore, setSelectedPinStore] = useState<StoreType | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setSelectedCategory(paramCat);
  }, [searchParams]);

  const categories: Array<'All' | BusinessCategory> = [
    'All',
    'Street Food',
    'Home Kitchen',
    'Pickles & Spices',
    'Handicrafts & Art',
    'Bakery & Sweets',
    'Traditional Clothing'
  ];

  const simulatedCoordinates: Record<string, { x: number; y: number; district: string; distanceKm: number }> = {
    'maa-ki-rasoi': { x: 62, y: 38, district: 'Indirapuram (Ghaziabad)', distanceKm: 1.2 },
    'sharma-ji-snacks': { x: 42, y: 32, district: 'Chandni Chowk (Old Delhi)', distanceKm: 2.6 },
    'ghar-ka-achaar': { x: 78, y: 55, district: 'Boring Road (Patna)', distanceKm: 4.1 },
    'sakhi-crafts': { x: 30, y: 48, district: 'Sanganer (Jaipur)', distanceKm: 2.4 },
    'kumbhar-studio': { x: 24, y: 34, district: 'Hope Circus (Alwar)', distanceKm: 3.1 },
    'brijwasi-mithai': { x: 56, y: 66, district: 'Dampier Nagar (Mathura)', distanceKm: 1.8 }
  };

  const getStoreGeo = (store: StoreType, idx: number) => {
    if (simulatedCoordinates[store.id]) return simulatedCoordinates[store.id];
    const hash = store.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return {
      x: 20 + ((hash + idx * 19) % 62),
      y: 22 + ((hash * 3 + idx * 17) % 52),
      district: store.city || store.location,
      distanceKm: store.distanceKm ?? 1.5,
    };
  };

  const filteredStores = stores.filter((s, idx) => {
    const q = searchQuery.toLowerCase();
    const loc = getLocalizedStore(s, userLanguage);
    const matchesSearch = s.name.toLowerCase().includes(q) ||
      loc.name.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      loc.tagline.toLowerCase().includes(q) ||
      s.ownerName.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const dist = getStoreGeo(s, idx).distanceKm;
    const matchesDist = maxDistanceKm === 'all' || dist <= maxDistanceKm;
    return matchesSearch && matchesCategory && matchesDist;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200">
          <Store className="w-3.5 h-3.5 text-gold-500" />
          <span>{ui.explore.badge}</span>
        </div>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-forest-950">
          {ui.explore.title}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600">
          {ui.explore.subtitle}
        </p>
      </div>

      <DisclaimerBanner
        featureName={ui.explore.simulatedMapTitle}
        backendNeeded="Maps Geocoding & GPS APIs"
      />

      {/* Search & Category Filter Bar */}
      <div className="bg-[#FFFCF6]/92 backdrop-blur-sm rounded-3xl p-4 sm:p-5 border border-sand-300 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder={ui.explore.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-sand-50 rounded-2xl border border-sand-200 text-xs sm:text-sm font-medium focus:outline-none focus:border-forest-600"
            />
          </div>

          <div className="flex items-center bg-sand-100 p-1 rounded-2xl border border-sand-200 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{ui.explore.gridView}</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'map'
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{ui.explore.mapView}</span>
            </button>
          </div>
        </div>

        {/* Categories & Hyperlocal Radius Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-forest-800 text-gold-300 shadow-sm'
                    : 'bg-sand-50 text-charcoal-700 hover:bg-sand-100 border border-sand-200'
                }`}
              >
                {cat === 'All' ? ui.common.all : translateCategory(cat, userLanguage)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold">
            {[
              { label: ui.explore.allDistances, value: 'all' as const },
              { label: ui.explore.within2km, value: 2 as const },
              { label: ui.explore.within5km, value: 5 as const },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                onClick={() => setMaxDistanceKm(opt.value)}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  maxDistanceKm === opt.value
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-sand-50 text-charcoal-700 border-sand-200 hover:bg-sand-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SIMULATED MAP VIEW */}
      {viewMode === 'map' ? (
        <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-forest-950 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-forest-700" />
                <span>{ui.explore.simulatedMapTitle}</span>
              </h3>
              <p className="text-xs text-charcoal-500">{ui.explore.simulatedMapSub}</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-1 bg-amber-100 text-amber-900 rounded-lg">
              {ui.explore.simulatedRadarBadge}
            </span>
          </div>

          <div className="relative h-96 sm:h-[450px] w-full rounded-2xl bg-sand-200/70 border border-sand-300 overflow-hidden flex items-center justify-center shadow-inner">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#174B38_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
              <div className="w-4 h-4 rounded-full bg-blue-600 ring-8 ring-blue-400/30 animate-pulse" />
              <span className="text-[10px] font-bold bg-white/90 text-blue-900 px-2 py-0.5 rounded-md shadow mt-1">
                {ui.explore.youAreHere}
              </span>
            </div>

            {filteredStores.map((store, idx) => {
              const coords = getStoreGeo(store, idx);
              const isSelected = selectedPinStore?.id === store.id;
              const fallback = getCategoryFallbackImage(store.category);

              return (
                <div
                  key={store.id}
                  style={{ top: `${coords.y}%`, left: `${coords.x}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                  onClick={() => setSelectedPinStore(store)}
                >
                  <div className={`p-2 rounded-2xl flex items-center gap-1.5 shadow-lg transition-all ${
                    isSelected
                      ? 'bg-forest-800 text-white scale-110 ring-4 ring-gold-400'
                      : 'bg-white text-forest-950 hover:bg-forest-50 hover:scale-105 border border-sand-300'
                  }`}>
                    <img
                      src={store.logoUrl || fallback}
                      alt={getLocalizedStore(store, userLanguage).name}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback; }}
                      className="w-7 h-7 rounded-lg object-cover"
                    />
                    <div className="text-left hidden sm:block">
                      <div className="font-bold text-[11px] truncate max-w-[110px]">{getLocalizedStore(store, userLanguage).name}</div>
                      <div className="text-[9px] opacity-75">{coords.distanceKm} {ui.explore.awaySuffix}</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {selectedPinStore && (
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 bg-white p-4 rounded-2xl shadow-2xl border border-sand-300 z-30 animate-fade-in">
                <div className="flex items-start gap-3">
                  <img
                    src={selectedPinStore.logoUrl || getCategoryFallbackImage(selectedPinStore.category)}
                    alt={getLocalizedStore(selectedPinStore, userLanguage).name}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = getCategoryFallbackImage(selectedPinStore.category); }}
                    className="w-12 h-12 rounded-xl object-cover border border-sand-200"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-xs text-forest-950 truncate">{getLocalizedStore(selectedPinStore, userLanguage).name}</h4>
                    <p className="text-[10px] text-charcoal-500 truncate">{getLocalizedStore(selectedPinStore, userLanguage).location}</p>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-forest-900 mt-1">
                      <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
                      <span>{selectedPinStore.rating} ({selectedPinStore.reviewCount})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-sand-200 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-700">
                    {translateCategory(selectedPinStore.category, userLanguage)}
                  </span>
                  <Link
                    to={`/store/${selectedPinStore.id}`}
                    className="px-3 py-1 bg-forest-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <span>{ui.explore.visitStore}</span>
                    <ArrowRight className="w-3 h-3 text-gold-300" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : filteredStores.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-sand-200 space-y-3">
          <Store className="w-10 h-10 text-charcoal-300 mx-auto" />
          <p className="text-sm font-bold text-charcoal-700">{ui.explore.noStoresFound}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setMaxDistanceKm('all');
            }}
            className="px-4 py-2 bg-forest-800 text-white rounded-xl text-xs font-bold"
          >
            {ui.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredStores.map((store, idx) => {
            const fallback = getCategoryFallbackImage(store.category);
            const isFav = favoriteStoreIds.includes(store.id);
            const geo = getStoreGeo(store, idx);
            const locStore = getLocalizedStore(store, userLanguage);

            return (
              <div
                key={store.id}
                className="bg-[#FFFCF6]/95 backdrop-blur-sm rounded-3xl border border-sand-300 shadow-soft overflow-hidden hover:shadow-premium transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-sand-200">
                    <img
                      src={store.bannerUrl || fallback}
                      alt={locStore.name}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback; }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-100"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 bg-forest-900/90 text-white text-[10px] font-bold rounded-lg backdrop-blur-xs">
                        {translateCategory(store.category, userLanguage)}
                      </span>
                      {store.isSHG && (
                        <span className="px-2 py-1 bg-gold-400 text-forest-950 text-[10px] font-extrabold rounded-lg">
                          {ui.explore.shgBadge}
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {store.hygieneCertified && (
                        <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-md flex items-center gap-1 shadow">
                          <ShieldCheck className="w-3 h-3" />
                          <span>{ui.common.verified}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleFavoriteStore(store.id)}
                        className={`p-1.5 rounded-lg shadow transition ${
                          isFav ? 'bg-rose-600 text-white' : 'bg-white/90 text-charcoal-600 hover:text-rose-600'
                        }`}
                        title={isFav ? ui.explore.savedStore : ui.explore.saveStore}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-3 -mt-10 mb-2 relative z-10">
                      <img
                        src={store.logoUrl || fallback}
                        alt={locStore.name}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback; }}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md bg-white"
                      />
                      <div className="min-w-0 flex-1 pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-gold-500 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                          <span>{store.rating} ({store.reviewCount})</span>
                        </div>
                        <span className="text-[10px] font-semibold text-charcoal-500">
                          {geo.distanceKm} {ui.explore.awaySuffix}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-800 transition-colors leading-tight">
                      {locStore.name}
                    </h3>

                    <p className="text-xs text-charcoal-600 line-clamp-2">
                      {locStore.tagline}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs text-charcoal-500 pt-1">
                      <MapPin className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span className="truncate">{locStore.location}, {locStore.city}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-sand-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-charcoal-400 block">{store.ownerName}</span>
                    {store.ondcEnabled && (
                      <span className="text-[10px] font-bold text-emerald-700">{ui.explore.ondcLive}</span>
                    )}
                  </div>

                  <Link
                    to={`/store/${store.id}`}
                    className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                  >
                    <span>{ui.explore.visitStore}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
