import React, { useState } from 'react';
import {
  Package,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  ExternalLink,
  X,
  Filter,
  Mic,
  Upload
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, ProductStatus } from '../types';
import { Link } from 'react-router-dom';
import { getUI, translateProductStatus } from '../utils/i18n';
import {
  getCategoryFallbackImage,
  getCategoryPresets,
  getPreviouslySavedImages,
  persistSavedImagesForCategory
} from '../utils/categoryMedia';
import { compressImageFileToDataUrl } from '../utils/imageUpload';
import {
  FOOD_RICE_CHOICES,
  getExtraUI,
  getLocalizedProduct,
  getLocalizedStore,
  translateRiceOption
} from '../utils/localizedCatalog';

export const InventoryPage: React.FC = () => {
  const {
    stores,
    products,
    currentStore,
    currentStoreProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductStatus,
    userLanguage
  } = useApp();

  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);
  const locStore = getLocalizedStore(currentStore, userLanguage);
  const categoryPresets = getCategoryPresets(currentStore.category);
  const savedCategoryPhotos = getPreviouslySavedImages(currentStore.category, stores, products);
  const fallbackImg = getCategoryFallbackImage(currentStore.category);
  const isFoodCategory = currentStore.category === 'Home Kitchen' || currentStore.category === 'Street Food';

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const [voiceCommand, setVoiceCommand] = useState('');
  const [isListeningCmd, setIsListeningCmd] = useState(false);

  // Form states
  const [formName, setFormName] = useState('');
  const [formHindiName, setFormHindiName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCost, setFormCost] = useState('');
  const [formUnit, setFormUnit] = useState('piece');
  const [formCategory, setFormCategory] = useState('Signature Items');
  const [formStock, setFormStock] = useState('25');
  const [formIsVeg, setFormIsVeg] = useState(true);
  const [formImageUrl, setFormImageUrl] = useState(savedCategoryPhotos[0] || categoryPresets[0]?.url || fallbackImg);
  const [formIncludeRice, setFormIncludeRice] = useState<boolean>(isFoodCategory);
  const [formDefaultRice, setFormDefaultRice] = useState<string>('Jeera Rice');

  const filteredProducts = currentStoreProducts.filter(p => {
    const locProd = getLocalizedProduct(p, userLanguage);
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(q) ||
      locProd.name.toLowerCase().includes(q) ||
      (p.hindiName && p.hindiName.includes(searchQuery));
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormHindiName('');
    setFormDesc('');
    setFormPrice('150');
    setFormCost('60');
    setFormUnit(
      currentStore.category === 'Traditional Clothing' || currentStore.category === 'Handicrafts & Art'
        ? 'piece'
        : 'plate'
    );
    setFormCategory('Signature Items');
    setFormStock('20');
    setFormIsVeg(true);
    setFormImageUrl(savedCategoryPhotos[0] || categoryPresets[0]?.url || fallbackImg);
    setFormIncludeRice(isFoodCategory);
    setFormDefaultRice('Jeera Rice');
    setIsAddModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormHindiName(product.hindiName || '');
    setFormDesc(product.description);
    setFormPrice(String(product.price));
    setFormCost(String(product.costToProduce || 50));
    setFormUnit(product.unit);
    setFormCategory(product.category);
    setFormStock(String(product.stockQuantity));
    setFormIsVeg(product.isVeg);
    setFormImageUrl(product.imageUrl || fallbackImg);
    const hasRice = Boolean(product.riceOptions && product.riceOptions.length > 0);
    setFormIncludeRice(hasRice);
    setFormDefaultRice(product.defaultRiceOption || product.riceOptions?.[0] || 'Jeera Rice');
    setIsAddModalOpen(true);
  };

  const handleModalImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      persistSavedImagesForCategory(currentStore.category, [dataUrl]);
      setFormImageUrl(dataUrl);
      setToastText(extraUi.uploadedSuccessfully);
      setTimeout(() => setToastText(null), 2500);
    } catch {
      // ignore failed read
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice) return;

    const riceFields = formIncludeRice
      ? {
          riceOptions: FOOD_RICE_CHOICES,
          defaultRiceOption: formDefaultRice || 'Jeera Rice',
        }
      : {
          riceOptions: undefined,
          defaultRiceOption: undefined,
        };

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: formName,
        hindiName: formHindiName,
        description: formDesc,
        price: Number(formPrice),
        costToProduce: Number(formCost),
        unit: formUnit,
        category: formCategory,
        stockQuantity: Number(formStock),
        isVeg: formIsVeg,
        imageUrl: formImageUrl || fallbackImg,
        ...riceFields,
      });
      setToastText(`${ui.common.update}: "${formName}"`);
    } else {
      addProduct({
        storeId: currentStore.id,
        name: formName,
        hindiName: formHindiName,
        description: formDesc,
        price: Number(formPrice),
        costToProduce: Number(formCost),
        unit: formUnit,
        category: formCategory,
        stockQuantity: Number(formStock),
        isVeg: formIsVeg,
        imageUrl: formImageUrl || fallbackImg,
        status: 'available',
        rating: 5.0,
        tags: ['Freshly Added'],
        ...riceFields,
      });
      setToastText(`${ui.common.add}: "${formName}"`);
    }

    setIsAddModalOpen(false);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`${ui.common.delete} "${name}"?`)) {
      deleteProduct(id);
      setToastText(`${ui.common.delete}: "${name}"`);
      setTimeout(() => setToastText(null), 3000);
    }
  };

  const applyVoiceStockCommand = (rawText: string) => {
    const cmd = rawText.trim().toLowerCase();
    if (!cmd) return;

    let targetStatus: ProductStatus = 'available';
    if (cmd.includes('khatam') || cmd.includes('sold out') || cmd.includes('out of stock') || cmd.includes('band')) {
      targetStatus = 'sold_out';
    } else if (cmd.includes('kal') || cmd.includes('tomorrow')) {
      targetStatus = 'tomorrow_only';
    }

    const matched = currentStoreProducts.find((p) => {
      const tokens = p.name.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
      return tokens.some((tok) => cmd.includes(tok));
    });

    if (matched) {
      updateProductStatus(matched.id, targetStatus);
      setToastText(`${matched.name} → ${translateProductStatus(targetStatus, userLanguage)}`);
      setVoiceCommand('');
    } else {
      setToastText(ui.common.noResults);
    }
    setTimeout(() => setToastText(null), 3500);
  };

  const handleVoiceMicCommand = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      const sample = currentStoreProducts[0]
        ? `${currentStoreProducts[0].name.split(' ')[0]} sold out`
        : 'Item sold out';
      setVoiceCommand(sample);
      applyVoiceStockCommand(sample);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = userLanguage === 'en' ? 'en-IN' : 'hi-IN';
    rec.interimResults = false;
    setIsListeningCmd(true);
    rec.onresult = (event: any) => {
      const spoken = event.results?.[0]?.[0]?.transcript || '';
      setVoiceCommand(spoken);
      applyVoiceStockCommand(spoken);
      setIsListeningCmd(false);
    };
    rec.onerror = () => setIsListeningCmd(false);
    rec.onend = () => setIsListeningCmd(false);
    rec.start();
  };

  const quickImageOptions = Array.from(
    new Set([...savedCategoryPhotos, ...categoryPresets.map(p => p.url)])
  ).slice(0, 6);

  return (
    <div className="space-y-6">
      {toastText && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <Package className="w-3.5 h-3.5 text-forest-700" />
            <span>{ui.inventory.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.inventory.title}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
            <strong className="text-forest-900">{locStore.name}</strong> • {ui.inventory.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/store/${currentStore.id}`}
            target="_blank"
            className="px-4 py-2.5 bg-sand-100 hover:bg-sand-200 text-forest-950 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-sand-300 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{ui.inventory.viewPublicMenu}</span>
          </Link>

          <button
            onClick={openAddModal}
            className="px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
          >
            <Plus className="w-4 h-4 text-gold-300" />
            <span>{ui.inventory.addNewItem}</span>
          </button>
        </div>
      </div>

      {/* Voice Stock Command Bar */}
      <div className="bg-forest-50 p-4 rounded-2xl border border-forest-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={handleVoiceMicCommand}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition ${
            isListeningCmd
              ? 'bg-red-600 text-white animate-pulse'
              : 'bg-forest-800 hover:bg-forest-900 text-white'
          }`}
        >
          <Mic className="w-3.5 h-3.5 text-gold-300" />
          <span>{isListeningCmd ? ui.inventory.listening : ui.inventory.speakStockUpdate}</span>
        </button>

        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={voiceCommand}
            onChange={(e) => setVoiceCommand(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applyVoiceStockCommand(voiceCommand)}
            placeholder={ui.inventory.voicePlaceholder}
            className="flex-1 px-3 py-2 bg-white rounded-xl border border-forest-200 text-xs focus:outline-none focus:border-forest-600"
          />
          <button
            type="button"
            onClick={() => applyVoiceStockCommand(voiceCommand)}
            className="px-3 py-2 bg-gold-400 hover:bg-gold-500 text-forest-950 rounded-xl text-xs font-bold shrink-0"
          >
            {ui.common.apply}
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-soft flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder={ui.inventory.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-sand-50 rounded-xl border border-sand-200 text-xs sm:text-sm focus:outline-none focus:border-forest-600"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-charcoal-500" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-sand-50 rounded-xl border border-sand-200 text-xs font-semibold text-charcoal-800 focus:outline-none"
          >
            <option value="all">{ui.inventory.allStatuses} ({currentStoreProducts.length})</option>
            <option value="available">{translateProductStatus('available', userLanguage)}</option>
            <option value="sold_out">{translateProductStatus('sold_out', userLanguage)}</option>
            <option value="tomorrow_only">{translateProductStatus('tomorrow_only', userLanguage)}</option>
          </select>
        </div>
      </div>

      {/* Product List Table */}
      <div className="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-sand-50/70 border-b border-sand-200 text-charcoal-500 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-5">{ui.inventory.colProduct}</th>
                <th className="py-3.5 px-5">{ui.inventory.colCategory}</th>
                <th className="py-3.5 px-5">{ui.inventory.colPrice}</th>
                <th className="py-3.5 px-5">{ui.inventory.colMargin}</th>
                <th className="py-3.5 px-5">{ui.inventory.colStock}</th>
                <th className="py-3.5 px-5">{ui.inventory.colStatus}</th>
                <th className="py-3.5 px-5 text-right">{ui.inventory.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {filteredProducts.map(product => {
                const locProd = getLocalizedProduct(product, userLanguage);
                const profit = product.costToProduce ? product.price - product.costToProduce : null;
                const margin = product.costToProduce ? Math.round((profit! / product.price) * 100) : null;

                return (
                  <tr key={product.id} className="hover:bg-sand-50/50 transition">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl || fallbackImg}
                          alt={locProd.name}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                          className="w-12 h-12 rounded-xl object-cover border border-sand-300 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2.5 h-2.5 rounded-full ${product.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                            <div className="font-bold text-xs text-charcoal-900 truncate">
                              {locProd.name}
                            </div>
                          </div>
                          {locProd.subtitle && (
                            <div className="text-[11px] text-forest-800 font-medium">
                              {locProd.subtitle}
                            </div>
                          )}
                          <div className="text-[10px] text-charcoal-400 truncate max-w-xs">
                            {locProd.description}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-charcoal-700 font-medium">
                      <span className="px-2 py-0.5 bg-sand-100 rounded-md text-[11px]">
                        {locProd.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-5">
                      <span className="font-bold text-sm text-forest-900">₹{product.price}</span>
                      <span className="text-[10px] text-charcoal-400 block">/ {locProd.unit}</span>
                    </td>

                    <td className="py-3.5 px-5">
                      {profit !== null ? (
                        <div>
                          <span className="text-emerald-700 font-bold">+{margin}%</span>
                          <span className="text-[10px] text-charcoal-400 block">₹{profit} {ui.inventory.profitPerUnit}</span>
                        </div>
                      ) : (
                        <span className="text-charcoal-400">-</span>
                      )}
                    </td>

                    <td className="py-3.5 px-5 font-bold text-charcoal-800">
                      {product.stockQuantity} {product.unit}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-1">
                        {(['available', 'sold_out', 'tomorrow_only'] as ProductStatus[]).map(st => (
                          <button
                            key={st}
                            onClick={() => updateProductStatus(product.id, st)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                              product.status === st
                                ? st === 'available'
                                  ? 'bg-emerald-600 text-white shadow-xs'
                                  : st === 'sold_out'
                                  ? 'bg-red-600 text-white shadow-xs'
                                  : 'bg-amber-600 text-white shadow-xs'
                                : 'bg-sand-100 text-charcoal-600 hover:bg-sand-200'
                            }`}
                          >
                            {translateProductStatus(st, userLanguage)}
                          </button>
                        ))}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-right space-x-1">
                      <button
                        onClick={() => openEditModal(product)}
                        className="p-1.5 text-charcoal-500 hover:text-forest-800 hover:bg-sand-100 rounded-lg transition"
                        title={ui.common.edit}
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-1.5 text-charcoal-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title={ui.common.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-sand-200 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-sand-200 mb-4">
              <h3 className="font-bold text-lg text-forest-950">
                {editingProduct ? ui.inventory.modalEditTitle : ui.inventory.modalAddTitle}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-700 hover:bg-sand-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.itemNameEn}</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-semibold focus:outline-none focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.itemNameLocal}</label>
                  <input
                    type="text"
                    value={formHindiName}
                    onChange={(e) => setFormHindiName(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-semibold focus:outline-none focus:border-forest-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.descLabel}</label>
                <textarea
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.sellingPrice}</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-bold text-forest-900 focus:outline-none focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.costPrice}</label>
                  <input
                    type="number"
                    value={formCost}
                    onChange={(e) => setFormCost(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.unitLabel}</label>
                  <input
                    type="text"
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.categoryLabel}</label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-charcoal-800 block mb-1">{ui.inventory.stockQtyLabel}</label>
                  <input
                    type="number"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />
                </div>
              </div>

              {/* Business-specific / saved quick image picker + device upload */}
              <div className="space-y-2.5 p-3 bg-sand-50 rounded-2xl border border-sand-200">
                <div className="flex items-center justify-between gap-2">
                  <label className="font-bold text-charcoal-800 block">{ui.inventory.savedAndCategoryPhotos}</label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-[11px] font-bold cursor-pointer transition shadow-xs">
                    <Upload className="w-3.5 h-3.5 text-gold-300" />
                    <span>{extraUi.uploadPhotoBtn}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleModalImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <img
                    src={formImageUrl || fallbackImg}
                    alt="Selected"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                    className="w-14 h-14 rounded-xl object-cover border-2 border-forest-700 shrink-0 bg-white"
                  />
                  {quickImageOptions.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormImageUrl(imgUrl)}
                      className={`p-1 rounded-xl border transition ${
                        formImageUrl === imgUrl
                          ? 'border-forest-800 ring-2 ring-forest-300 bg-white'
                          : 'border-sand-300 opacity-85 hover:opacity-100 bg-white'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Preset ${idx + 1}`}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                        className="w-11 h-11 rounded-lg object-cover"
                      />
                    </button>
                  ))}
                </div>
                <label className="font-bold text-charcoal-800 block mb-1 pt-1">{ui.inventory.photoUrlLabel}</label>
                <input
                  type="text"
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600 font-mono text-[11px]"
                />
              </div>

              {/* Food Preferred Rice Option */}
              <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="includeRiceCheck"
                    checked={formIncludeRice}
                    onChange={(e) => setFormIncludeRice(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-forest-500"
                  />
                  <label htmlFor="includeRiceCheck" className="font-bold text-forest-950 cursor-pointer">
                    {extraUi.riceChoicesLabel}
                  </label>
                </div>
                {formIncludeRice && (
                  <div>
                    <label className="text-[11px] font-bold text-forest-900 block mb-1">
                      {extraUi.preferredRiceShort}
                    </label>
                    <select
                      value={formDefaultRice}
                      onChange={(e) => setFormDefaultRice(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-emerald-300 text-xs font-semibold text-forest-950"
                    >
                      {FOOD_RICE_CHOICES.map((opt) => (
                        <option key={opt} value={opt}>
                          {translateRiceOption(opt, userLanguage)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isVegCheck"
                  checked={formIsVeg}
                  onChange={(e) => setFormIsVeg(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-forest-500"
                />
                <label htmlFor="isVegCheck" className="font-semibold text-charcoal-800 cursor-pointer">
                  {ui.inventory.pureVegLabel}
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-sand-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600 hover:bg-sand-100 transition"
                >
                  {ui.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-bold shadow-md transition"
                >
                  {editingProduct ? ui.inventory.updateBtn : ui.inventory.addBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
