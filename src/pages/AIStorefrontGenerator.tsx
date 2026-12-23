import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Upload,
  Trash2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Lightbulb,
  RotateCcw,
  Store as StoreIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../context/AppContext';
import { VoiceRecorder } from '../components/common/VoiceRecorder';
import { BusinessCategory, Language } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI, translateCategory } from '../utils/i18n';
import {
  getAllKnownPresetUrls,
  getCategoryFallbackImage,
  getCategoryPresets,
  getPreviouslySavedImages,
  persistSavedImagesForCategory
} from '../utils/categoryMedia';
import { compressImageFileToDataUrl } from '../utils/imageUpload';
import {
  FOOD_RICE_CHOICES,
  getExtraUI,
  getLocalizedStorefrontGeneratorDefaults,
  RICE_OPTION_KEYS,
  translateRiceOption
} from '../utils/localizedCatalog';

const DRAFT_STORAGE_KEY = 'gharbazaar_store_builder_draft_v2';

export interface PhotoDraftItem {
  id: string;
  url: string;
  isUserUpload: boolean;
  customTitle: string;
  preferredPrice: number;
  preferredRice?: string;
  i18nKey?: string;
}

interface GeneratedProductPreview {
  name: string;
  hindiName: string;
  desc: string;
  price: number;
  cost: number;
  label: string;
  image: string;
  riceOptions?: string[];
  defaultRiceOption?: string;
  i18nKey?: string;
}

interface GeneratedBrandPreview {
  name: string;
  tagline: string;
  story: string;
  products: GeneratedProductPreview[];
}

interface BuilderDraft {
  currentStep: number;
  businessName: string;
  category: BusinessCategory;
  cityLocation: string;
  ownerName: string;
  prefLanguage: Language;
  photoItems: PhotoDraftItem[];
  voiceTranscript: string;
  generatedBrand: GeneratedBrandPreview | null;
}

function buildDefaultPhotoItems(category: BusinessCategory, lang: Language): PhotoDraftItem[] {
  const presets = getCategoryPresets(category).slice(0, 3);
  return presets.map((p, idx) => ({
    id: `preset-${category}-${idx}-${Date.now()}`,
    url: p.url,
    isUserUpload: false,
    customTitle: p.localizedNames[lang] || p.name,
    preferredPrice: p.defaultPrice,
    preferredRice: p.defaultRiceOption,
  }));
}

function loadDraft(defaultLang: Language): BuilderDraft {
  const defaultCategory: BusinessCategory = 'Home Kitchen';
  const fallback: BuilderDraft = {
    currentStep: 1,
    businessName: '',
    category: defaultCategory,
    cityLocation: 'Chandni Chowk, Delhi',
    ownerName: 'Ram Prasad Sharma',
    prefLanguage: defaultLang || 'en',
    photoItems: buildDefaultPhotoItems(defaultCategory, defaultLang || 'en'),
    voiceTranscript: '',
    generatedBrand: null,
  };
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const cat: BusinessCategory = parsed.category || defaultCategory;
    const lang: Language = parsed.prefLanguage || defaultLang || 'en';
    const items: PhotoDraftItem[] =
      Array.isArray(parsed.photoItems) && parsed.photoItems.length > 0
        ? parsed.photoItems
        : buildDefaultPhotoItems(cat, lang);
    return {
      ...fallback,
      ...parsed,
      photoItems: items,
    };
  } catch {
    return fallback;
  }
}

export const AIStorefrontGenerator: React.FC = () => {
  const { createNewStore, userLanguage, userPhone, stores, products } = useApp();
  const navigate = useNavigate();
  const ui = getUI(userLanguage);
  const extraUi = getExtraUI(userLanguage);

  const initialDraft = loadDraft(userLanguage);

  const [currentStep, setCurrentStep] = useState<number>(initialDraft.currentStep);
  const [businessName, setBusinessName] = useState(initialDraft.businessName);
  const [category, setCategory] = useState<BusinessCategory>(initialDraft.category);
  const [cityLocation, setCityLocation] = useState(initialDraft.cityLocation);
  const [ownerName, setOwnerName] = useState(initialDraft.ownerName);
  const [prefLanguage, setPrefLanguage] = useState<Language>(initialDraft.prefLanguage);
  const [photoItems, setPhotoItems] = useState<PhotoDraftItem[]>(initialDraft.photoItems);
  const [voiceTranscript, setVoiceTranscript] = useState(initialDraft.voiceTranscript);
  const [generatedBrand, setGeneratedBrand] = useState<GeneratedBrandPreview | null>(initialDraft.generatedBrand);

  const [isGenerating, setIsGenerating] = useState(false);
  const [aiGenerationStage, setAiGenerationStage] = useState(0);
  const [publishedStoreId, setPublishedStoreId] = useState<string | null>(null);
  const [publishedStoreName, setPublishedStoreName] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [photoToast, setPhotoToast] = useState<string | null>(null);

  const isFoodCategory = category === 'Home Kitchen' || category === 'Street Food';

  // Persist every draft change immediately so voice input, photos, preferred prices & rice options never get lost
  useEffect(() => {
    try {
      const draft: BuilderDraft = {
        currentStep: currentStep === 5 ? 1 : currentStep,
        businessName,
        category,
        cityLocation,
        ownerName,
        prefLanguage,
        photoItems,
        voiceTranscript,
        generatedBrand,
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore quota issues
    }
  }, [currentStep, businessName, category, cityLocation, ownerName, prefLanguage, photoItems, voiceTranscript, generatedBrand]);

  const categoryPresets = getCategoryPresets(category);
  const previouslySavedCategoryImages = getPreviouslySavedImages(category, stores, products).filter(
    url => !categoryPresets.some(p => p.url === url)
  );
  const categoryFallback = getCategoryFallbackImage(category);

  // Switch category -> update sample photos to match newly chosen business type while keeping custom user uploads
  const handleCategoryChange = (nextCategory: BusinessCategory) => {
    setCategory(nextCategory);
    const knownPresetUrls = getAllKnownPresetUrls();
    const customUploads = photoItems.filter(item => item.isUserUpload || !knownPresetUrls.has(item.url));
    const savedForNext = getPreviouslySavedImages(nextCategory, stores, products)
      .filter(url => !knownPresetUrls.has(url))
      .map((url, idx): PhotoDraftItem => ({
        id: `saved-${nextCategory}-${idx}-${Date.now()}`,
        url,
        isUserUpload: true,
        customTitle: '',
        preferredPrice: nextCategory === 'Traditional Clothing' ? 850 : 180,
        preferredRice: nextCategory === 'Home Kitchen' ? 'Jeera Rice' : undefined,
      }));
    const presetsForNext = buildDefaultPhotoItems(nextCategory, prefLanguage);
    const merged: PhotoDraftItem[] = [];
    const seen = new Set<string>();
    for (const item of [...customUploads, ...savedForNext, ...presetsForNext]) {
      if (!seen.has(item.url)) {
        seen.add(item.url);
        merged.push(item);
      }
      if (merged.length >= 5) break;
    }
    setPhotoItems(merged);
    setGeneratedBrand(null);
  };

  // Compress & prepend custom user-uploaded images so they ALWAYS show first & never overflow storage
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files).slice(0, 5);
    e.target.value = '';

    const compressedUrls = await Promise.all(
      fileList.map(file => compressImageFileToDataUrl(file).catch(() => ''))
    );
    const validUrls = compressedUrls.filter(Boolean);
    if (validUrls.length === 0) return;

    persistSavedImagesForCategory(category, validUrls);

    const defaults = getLocalizedStorefrontGeneratorDefaults(category, ownerName, prefLanguage);
    const defaultPrice = defaults.catalog[0]?.defaultPrice || 180;

    setPhotoItems(prev => {
      const existingCustom = prev.filter(p => p.isUserUpload);
      const existingSamples = prev.filter(p => !p.isUserUpload);
      const newItems: PhotoDraftItem[] = validUrls.map((url, idx) => ({
        id: `upload-${Date.now()}-${idx}`,
        url,
        isUserUpload: true,
        customTitle: '',
        preferredPrice: defaultPrice,
        preferredRice: category === 'Home Kitchen' ? 'Jeera Rice' : isFoodCategory ? 'No Rice' : undefined,
      }));

      // Place newly uploaded user photos FIRST; fill remaining slots up to 5 with previous custom then sample presets
      const deduped: PhotoDraftItem[] = [];
      const seenUrls = new Set<string>();
      for (const item of [...newItems, ...existingCustom, ...existingSamples]) {
        if (!seenUrls.has(item.url)) {
          seenUrls.add(item.url);
          deduped.push(item);
        }
        if (deduped.length >= 5) break;
      }
      return deduped;
    });

    setPhotoToast(extraUi.uploadedSuccessfully);
    setTimeout(() => setPhotoToast(null), 2500);
  };

  // Replace a single photo slot directly with a custom uploaded file
  const handleReplacePhoto = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      persistSavedImagesForCategory(category, [dataUrl]);
      setPhotoItems(prev =>
        prev.map((item, idx) =>
          idx === index ? { ...item, url: dataUrl, isUserUpload: true } : item
        )
      );
      setPhotoToast(extraUi.uploadedSuccessfully);
      setTimeout(() => setPhotoToast(null), 2500);
    } catch {
      // ignore failed read
    }
  };

  const addPresetImage = (
    url: string,
    title = '',
    price = 180,
    isUserUpload = false,
    defaultRice?: string
  ) => {
    if (photoItems.some(p => p.url === url)) return;
    const newItem: PhotoDraftItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      url,
      isUserUpload,
      customTitle: title,
      preferredPrice: price,
      preferredRice: defaultRice ?? (category === 'Home Kitchen' ? 'Jeera Rice' : undefined),
    };
    setPhotoItems(prev => {
      if (prev.length < 5) {
        return isUserUpload ? [newItem, ...prev] : [...prev, newItem];
      }
      // Replace the last non-user sample if already 5
      const lastSampleIdx = [...prev].reverse().findIndex(p => !p.isUserUpload);
      if (lastSampleIdx !== -1) {
        const idxToDrop = prev.length - 1 - lastSampleIdx;
        const filtered = prev.filter((_, i) => i !== idxToDrop);
        return isUserUpload ? [newItem, ...filtered] : [...filtered, newItem];
      }
      return prev;
    });
  };

  const removeImage = (index: number) => {
    setPhotoItems(prev => prev.filter((_, i) => i !== index));
  };

  const updatePhotoMeta = (index: number, patch: Partial<PhotoDraftItem>) => {
    setPhotoItems(prev => prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)));
  };

  const handleResetDraft = () => {
    const freshCat: BusinessCategory = 'Home Kitchen';
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setCurrentStep(1);
    setBusinessName('');
    setCategory(freshCat);
    setCityLocation('Chandni Chowk, Delhi');
    setOwnerName('Ram Prasad Sharma');
    setPrefLanguage(userLanguage || 'en');
    setPhotoItems(buildDefaultPhotoItems(freshCat, userLanguage || 'en'));
    setVoiceTranscript('');
    setGeneratedBrand(null);
    setPublishedStoreId(null);
    setPublishedStoreName('');
  };

  const buildCategoryCatalog = (
    cat: BusinessCategory,
    transcript: string,
    selectedPhotos: PhotoDraftItem[],
    lang: Language
  ): GeneratedProductPreview[] => {
    const priceMatches = Array.from(
      transcript.matchAll(/(?:₹\s*|rs\.?\s*|rupees\s*)(\d+)|(\d+)\s*(?:rupaye|rupees|rs|\/-)/gi)
    )
      .map((m) => Number(m[1] || m[2]))
      .filter((n) => n >= 10 && n <= 10000);

    const defaults = getLocalizedStorefrontGeneratorDefaults(cat, ownerName, lang);
    const templates = defaults.catalog;
    const activePhotos =
      selectedPhotos.length > 0 ? selectedPhotos : buildDefaultPhotoItems(cat, lang);

    return activePhotos.map((photo, idx) => {
      const tmpl = templates[idx % templates.length];
      const hasCustomTitle = Boolean(photo.customTitle && photo.customTitle.trim());
      const itemName = hasCustomTitle
        ? photo.customTitle.trim()
        : idx < templates.length
        ? tmpl.name
        : `${tmpl.name} (#${idx + 1})`;

      const price =
        photo.preferredPrice && photo.preferredPrice > 0
          ? photo.preferredPrice
          : priceMatches[idx] || tmpl.defaultPrice;

      const cost = Math.max(1, Math.round(price * 0.44));
      const useFoodRice =
        (isFoodCategory && photo.preferredRice && photo.preferredRice !== 'No Rice') ||
        Boolean(tmpl.riceOptions && tmpl.riceOptions.length > 0 && photo.preferredRice !== 'No Rice');

      const riceChoices = useFoodRice ? FOOD_RICE_CHOICES : undefined;
      const defaultRice =
        useFoodRice
          ? photo.preferredRice && photo.preferredRice !== 'No Rice'
            ? photo.preferredRice
            : tmpl.defaultRiceOption || 'Jeera Rice'
          : undefined;

      // Only preserve template i18nKey when user did NOT override title or upload custom photo
      const matchesDefaultTitle =
        !photo.isUserUpload &&
        (!hasCustomTitle || photo.customTitle.trim() === tmpl.name);

      return {
        name: itemName,
        hindiName: photo.isUserUpload ? '' : tmpl.hindiName,
        desc: tmpl.desc,
        price,
        cost,
        label: photo.isUserUpload ? extraUi.userUploadedBadge : tmpl.label,
        image: photo.url,
        riceOptions: riceChoices,
        defaultRiceOption: defaultRice,
        i18nKey: matchesDefaultTitle && idx < templates.length ? tmpl.i18nKey : undefined,
      };
    });
  };

  // Run simulated AI reasoning grounded in user details + saved voice transcript + chosen language + photos
  const triggerAIGeneration = () => {
    if (!voiceTranscript.trim()) return;
    setIsGenerating(true);
    setAiGenerationStage(1);

    setTimeout(() => setAiGenerationStage(2), 550);
    setTimeout(() => setAiGenerationStage(3), 1100);
    setTimeout(() => setAiGenerationStage(4), 1650);

    setTimeout(() => {
      const targetLang = prefLanguage || userLanguage || 'en';
      const defaults = getLocalizedStorefrontGeneratorDefaults(category, ownerName, targetLang);
      const brandNameGenerated = businessName.trim() || defaults.brandName;
      const taglineGenerated = defaults.tagline;
      const cleanedVoice = voiceTranscript.trim();
      const storyGenerated = `${defaults.storyPrefix(brandNameGenerated, ownerName, cityLocation)} ${cleanedVoice}`;

      const aiProducts = buildCategoryCatalog(category, cleanedVoice, photoItems, targetLang);

      setGeneratedBrand({
        name: brandNameGenerated,
        tagline: taglineGenerated,
        story: storyGenerated,
        products: aiProducts,
      });

      setIsGenerating(false);
      setCurrentStep(4);
    }, 2200);
  };

  // Step 5: Publish Store
  const handlePublishStore = () => {
    if (!generatedBrand) return;

    const fallbackImg = getCategoryFallbackImage(category);
    const userUploads = photoItems.filter(p => p.isUserUpload).map(p => p.url);
    const primaryLogo = userUploads[0] || generatedBrand.products[0]?.image || fallbackImg;
    const primaryBanner = userUploads[1] || userUploads[0] || generatedBrand.products[1]?.image || generatedBrand.products[0]?.image || fallbackImg;

    const storeId = createNewStore(
      {
        name: generatedBrand.name,
        tagline: generatedBrand.tagline,
        category: category,
        ownerName: ownerName,
        phone: userPhone || '+91 98734 11223',
        location: cityLocation,
        city: cityLocation.split(',')[1]?.trim() || cityLocation || 'India',
        story: generatedBrand.story,
        language: prefLanguage,
        logoUrl: primaryLogo,
        bannerUrl: primaryBanner,
      },
      generatedBrand.products.map(p => ({
        name: p.name,
        hindiName: p.hindiName,
        description: p.desc,
        price: p.price,
        costToProduce: p.cost,
        imageUrl: p.image,
        category: translateCategory(category, prefLanguage || userLanguage),
        unit: category === 'Traditional Clothing' || category === 'Handicrafts & Art' ? 'piece' : 'plate',
        stockQuantity: 30,
        isVeg: true,
        riceOptions: p.riceOptions,
        defaultRiceOption: p.defaultRiceOption,
        i18nKey: p.i18nKey,
      }))
    );

    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setPublishedStoreId(storeId);
    setPublishedStoreName(generatedBrand.name);
    setCurrentStep(5);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  const storePublicUrl = publishedStoreId
    ? `${window.location.origin}/store/${publishedStoreId}`
    : '';

  const copyUrl = () => {
    if (storePublicUrl) {
      navigator.clipboard.writeText(storePublicUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const liveRestaurantTitle =
    generatedBrand?.name ||
    businessName.trim() ||
    getLocalizedStorefrontGeneratorDefaults(category, ownerName, prefLanguage).brandName;

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {photoToast && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{photoToast}</span>
        </div>
      )}

      {/* Wizard Header & Progress Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                <span>{ui.generator.badge}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sand-100 text-forest-950 rounded-full text-xs font-extrabold border border-sand-300">
                <StoreIcon className="w-3.5 h-3.5 text-terracotta-500" />
                <span>{liveRestaurantTitle}</span>
              </div>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
              &ldquo;{ui.generator.title}&rdquo;
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              {ui.generator.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <div className="text-xs font-bold px-3 py-1.5 bg-sand-200 text-forest-950 rounded-xl">
              {ui.generator.stepOf} {currentStep} / 5
            </div>
            <button
              type="button"
              onClick={handleResetDraft}
              className="p-2 bg-sand-100 hover:bg-sand-200 text-charcoal-600 rounded-xl border border-sand-300 transition"
              title={ui.generator.resetDraft}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Progress Indicators */}
        <div className="grid grid-cols-5 gap-2 pt-2">
          {ui.generator.steps.map((title, idx) => {
            const stepNum = idx + 1;
            const isDone = currentStep > stepNum;
            const isCurrent = currentStep === stepNum;
            const canJump =
              stepNum <= 3 || (stepNum === 4 && generatedBrand !== null);
            return (
              <button
                key={idx}
                type="button"
                disabled={!canJump || currentStep === 5}
                onClick={() => canJump && setCurrentStep(stepNum)}
                className="space-y-1.5 text-left disabled:cursor-default"
              >
                <div className={`h-2 rounded-full transition-all ${
                  isDone
                    ? 'bg-emerald-600'
                    : isCurrent
                    ? 'bg-forest-800 ring-2 ring-forest-200'
                    : 'bg-sand-200'
                }`} />
                <div className={`text-[10px] truncate hidden sm:block font-medium ${
                  isCurrent ? 'text-forest-950 font-bold' : 'text-charcoal-400'
                }`}>
                  {title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <DisclaimerBanner
        featureName={ui.generator.badge}
        backendNeeded="multimodal vision, speech-to-text, and ONDC registry APIs"
      />

      {/* STEP 1: RESTAURANT / BUSINESS DETAILS */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          <div>
            <h2 className="font-bold text-xl text-forest-950">{ui.generator.step1Title}</h2>
            <p className="text-xs text-charcoal-500 mt-0.5">{ui.generator.step1Sub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-extrabold text-forest-950 block mb-1">
                {extraUi.restaurantOrBusinessLabel}
              </label>
              <input
                type="text"
                placeholder={extraUi.restaurantPlaceholder}
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-4 py-3 bg-sand-50 rounded-xl border-2 border-forest-200 text-sm font-bold text-forest-950 focus:outline-none focus:border-forest-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-charcoal-800 block mb-1">
                {ui.generator.ownerNameLabel}
              </label>
              <input
                type="text"
                required
                placeholder={ui.generator.ownerNamePlaceholder}
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 text-xs sm:text-sm font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-charcoal-800 block mb-1">
                {ui.generator.categoryLabel}
              </label>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as BusinessCategory)}
                className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 text-xs sm:text-sm font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
              >
                {(['Street Food', 'Home Kitchen', 'Pickles & Spices', 'Handicrafts & Art', 'Bakery & Sweets', 'Traditional Clothing'] as BusinessCategory[]).map(cat => (
                  <option key={cat} value={cat}>
                    {translateCategory(cat, userLanguage)}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-charcoal-800 block mb-1">
                {ui.generator.locationLabel}
              </label>
              <input
                type="text"
                placeholder={ui.generator.locationPlaceholder}
                value={cityLocation}
                onChange={(e) => setCityLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 text-xs sm:text-sm font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-charcoal-800 block mb-2">
              {ui.generator.prefLangLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी (Hindi)' },
                { code: 'hinglish', label: 'Hinglish' },
                { code: 'mr', label: 'मराठी (Marathi)' },
                { code: 'ta', label: 'தமிழ் (Tamil)' },
              ].map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setPrefLanguage(lang.code as Language)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    prefLanguage === lang.code
                      ? 'bg-forest-800 text-white border-forest-800 shadow-sm'
                      : 'bg-sand-50 text-charcoal-700 border-sand-300 hover:bg-sand-100'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition"
            >
              <span>{ui.generator.continueStep2}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: PICTURES + PREFERRED PRICE + PREFERRED RICE OPTION */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-xl text-forest-950">{ui.generator.step2Title}</h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                {ui.generator.step2Sub} ({translateCategory(category, userLanguage)})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition">
                <Upload className="w-3.5 h-3.5 text-gold-300" />
                <span>{extraUi.uploadPhotoBtn}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <span className="text-xs font-bold px-2.5 py-1.5 bg-forest-50 text-forest-800 rounded-xl border border-forest-200">
                {photoItems.length} / 5 {ui.generator.photosSelected}
              </span>
            </div>
          </div>

          <p className="text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
            {extraUi.replacePhotoTip} {extraUi.allAddedPhotosHint}
          </p>

          {/* Selected Photo Cards with Preferred Price & Preferred Rice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {photoItems.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-sand-300 bg-sand-50 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-36 bg-sand-200">
                  <img
                    src={item.url}
                    alt={item.customTitle || `Product ${idx + 1}`}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                    className="w-full h-full object-cover"
                  />
                  <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-extrabold shadow ${
                    item.isUserUpload ? 'bg-emerald-600 text-white' : 'bg-white/95 text-forest-900'
                  }`}>
                    #{idx + 1} • {item.isUserUpload ? extraUi.userUploadedBadge : extraUi.sampleBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-90 hover:opacity-100 transition shadow"
                    title={ui.common.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <label className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 hover:bg-black/85 text-white rounded-lg text-[10px] font-semibold cursor-pointer flex items-center gap-1 transition">
                    <Upload className="w-3 h-3 text-gold-300" />
                    <span>{extraUi.changePhotoBtn}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleReplacePhoto(idx, e)}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="p-3 space-y-2 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-charcoal-600 block mb-0.5">
                      {extraUi.itemNameForPhoto}
                    </label>
                    <input
                      type="text"
                      value={item.customTitle}
                      placeholder={
                        getLocalizedStorefrontGeneratorDefaults(category, ownerName, prefLanguage).catalog[idx % 3]?.name
                      }
                      onChange={(e) => updatePhotoMeta(idx, { customTitle: e.target.value })}
                      className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-sand-300 text-xs font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-forest-900 block mb-0.5">
                        {extraUi.preferredPriceShort}
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={item.preferredPrice}
                        onChange={(e) =>
                          updatePhotoMeta(idx, { preferredPrice: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-sand-300 text-xs font-extrabold text-forest-900 focus:outline-none focus:border-forest-600"
                      />
                    </div>

                    {isFoodCategory && (
                      <div>
                        <label className="text-[10px] font-bold text-forest-900 block mb-0.5">
                          {extraUi.preferredRiceShort}
                        </label>
                        <select
                          value={item.preferredRice || 'No Rice'}
                          onChange={(e) => updatePhotoMeta(idx, { preferredRice: e.target.value })}
                          className="w-full px-2 py-1.5 bg-white rounded-lg border border-sand-300 text-xs font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
                        >
                          {RICE_OPTION_KEYS.map((opt) => (
                            <option key={opt} value={opt}>
                              {translateRiceOption(opt, userLanguage)}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {photoItems.length < 5 && (
              <label className="border-2 border-dashed border-sand-300 hover:border-forest-600 rounded-2xl min-h-[220px] flex flex-col items-center justify-center p-4 text-center cursor-pointer bg-sand-50 hover:bg-forest-50/50 transition">
                <Upload className="w-7 h-7 text-forest-700 mb-2" />
                <span className="text-xs font-bold text-forest-900">{ui.generator.uploadPhoto}</span>
                <span className="text-[10px] text-charcoal-500 mt-0.5">{ui.generator.orClickPreset}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Previously Saved Images for this business category */}
          {previouslySavedCategoryImages.length > 0 && (
            <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2.5">
              <div className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{ui.generator.savedImagesHeading}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {previouslySavedCategoryImages.map((savedUrl, idx) => {
                  const alreadyIn = photoItems.some(p => p.url === savedUrl);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => addPresetImage(savedUrl, '', 180, true)}
                      disabled={alreadyIn}
                      className="p-1.5 bg-white rounded-xl border border-emerald-200 disabled:opacity-45 hover:border-forest-600 transition flex items-center gap-2 pr-3"
                    >
                      <img
                        src={savedUrl}
                        alt="Saved"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                        className="w-9 h-9 rounded-lg object-cover"
                      />
                      <span className="text-[11px] font-semibold text-forest-900">+ {ui.common.add}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category-Matched Sample Photos WITH REAL THUMBNAILS */}
          <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-3">
            <div className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-gold-500" />
              <span>{ui.generator.categoryPresetsHeading} {translateCategory(category, userLanguage)}:</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {categoryPresets.map((preset) => {
                const isAdded = photoItems.some(p => p.url === preset.url);
                const localizedPresetTitle = preset.localizedNames[userLanguage] || preset.name;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      addPresetImage(
                        preset.url,
                        preset.localizedNames[prefLanguage] || preset.name,
                        preset.defaultPrice,
                        false,
                        preset.defaultRiceOption
                      )
                    }
                    disabled={isAdded}
                    className="p-2 bg-white hover:bg-sand-100 disabled:opacity-50 text-left text-charcoal-800 rounded-xl text-xs font-medium border border-sand-300 flex items-center gap-2.5 transition"
                  >
                    <img
                      src={preset.url}
                      alt={localizedPresetTitle}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = preset.fallbackUrl; }}
                      className="w-11 h-11 rounded-lg object-cover shrink-0 border border-sand-200"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[11px] text-forest-950 truncate">+ {localizedPresetTitle}</div>
                      <div className="text-[10px] font-bold text-emerald-700">₹{preset.defaultPrice}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2.5 rounded-xl border border-sand-300 text-xs font-semibold text-charcoal-600 hover:bg-sand-100 transition flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.common.back}</span>
            </button>

            <button
              onClick={() => setCurrentStep(3)}
              disabled={photoItems.length === 0}
              className="px-6 py-3 bg-forest-800 hover:bg-forest-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition"
            >
              <span>{ui.generator.continueStep3}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: VOICE ONBOARDING (Persisted across steps & revisit) */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          <div>
            <h2 className="font-bold text-xl text-forest-950">{ui.generator.step3Title}</h2>
            <p className="text-xs text-charcoal-500 mt-0.5">{ui.generator.step3Sub}</p>
          </div>

          <VoiceRecorder
            value={voiceTranscript}
            onTranscriptChange={(text) => setVoiceTranscript(text)}
            category={category}
            speechLang={prefLanguage === 'en' ? 'en-IN' : prefLanguage === 'mr' ? 'mr-IN' : prefLanguage === 'ta' ? 'ta-IN' : 'hi-IN'}
          />

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-4 py-2.5 rounded-xl border border-sand-300 text-xs font-semibold text-charcoal-600 hover:bg-sand-100 transition flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.common.back}</span>
            </button>

            <button
              onClick={triggerAIGeneration}
              disabled={!voiceTranscript.trim() || isGenerating}
              className="px-7 py-3.5 bg-forest-800 hover:bg-forest-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-premium hover:shadow-glow transition transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-gold-300" />
              <span>{isGenerating ? ui.generator.generatingBtn : ui.generator.generateBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: AI BRAND GENERATION PREVIEW */}
      {(currentStep === 4 || isGenerating) && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          {isGenerating ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-forest-50 border-4 border-forest-200 flex items-center justify-center mx-auto text-forest-800 animate-spin">
                <Sparkles className="w-10 h-10 text-gold-500" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-xl font-extrabold text-forest-950">
                  {ui.generator.synthesizingTitle}
                </h3>
                <div className="space-y-2 text-xs font-medium text-charcoal-600">
                  {ui.generator.stages.map((stageText, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-xl transition ${
                        aiGenerationStage >= idx + 1 ? 'bg-forest-50 text-forest-900 font-bold' : 'opacity-40'
                      }`}
                    >
                      {stageText}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : generatedBrand && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sand-200 pb-4">
                <div className="flex-1 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {ui.generator.aiGeneratedBadge}
                  </span>
                  <label className="text-[11px] font-bold text-charcoal-600 block">
                    {extraUi.restaurantOrBusinessLabel}
                  </label>
                  <input
                    type="text"
                    value={generatedBrand.name}
                    onChange={(e) => setGeneratedBrand({ ...generatedBrand, name: e.target.value })}
                    className="w-full font-display font-black text-2xl text-forest-950 bg-sand-50 px-3 py-1.5 rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />
                  <input
                    type="text"
                    value={generatedBrand.tagline}
                    onChange={(e) => setGeneratedBrand({ ...generatedBrand, tagline: e.target.value })}
                    className="w-full text-xs text-charcoal-700 italic bg-sand-50 px-3 py-1.5 rounded-xl border border-sand-200 focus:outline-none focus:border-forest-600"
                  />
                </div>

                <div className="flex items-center gap-2 self-start">
                  <button
                    onClick={triggerAIGeneration}
                    className="px-3 py-1.5 bg-sand-100 hover:bg-sand-200 text-charcoal-700 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{ui.generator.regenerate}</span>
                  </button>
                </div>
              </div>

              {/* Story */}
              <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 text-xs text-charcoal-700 leading-relaxed space-y-1.5">
                <span className="font-bold text-forest-900 block">{ui.generator.storyLabel}</span>
                <textarea
                  rows={2}
                  value={generatedBrand.story}
                  onChange={(e) => setGeneratedBrand({ ...generatedBrand, story: e.target.value })}
                  className="w-full p-2 bg-white rounded-xl border border-sand-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-600"
                />
              </div>

              {/* Generated Products Catalog Preview */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-forest-950">
                  {ui.generator.catalogHeading} ({generatedBrand.products.length})
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {generatedBrand.products.map((item, idx) => (
                    <div key={idx} className="bg-sand-50 rounded-2xl border border-sand-200 overflow-hidden shadow-xs flex flex-col justify-between">
                      <div className="relative h-36 bg-sand-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2 right-2 px-2 py-0.5 bg-gold-400 text-forest-950 text-[10px] font-extrabold rounded-md shadow">
                          {item.label}
                        </span>
                        <label className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 hover:bg-black/85 text-white rounded-lg text-[10px] font-semibold cursor-pointer flex items-center gap-1 transition">
                          <Upload className="w-3 h-3 text-gold-300" />
                          <span>{extraUi.changePhotoBtn}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (!file) return;
                              const url = await compressImageFileToDataUrl(file).catch(() => '');
                              if (!url) return;
                              persistSavedImagesForCategory(category, [url]);
                              const next = [...generatedBrand.products];
                              next[idx] = { ...next[idx], image: url, i18nKey: undefined };
                              setGeneratedBrand({ ...generatedBrand, products: next });
                            }}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => {
                              const next = [...generatedBrand.products];
                              next[idx] = { ...next[idx], name: e.target.value, i18nKey: undefined };
                              setGeneratedBrand({ ...generatedBrand, products: next });
                            }}
                            className="w-full font-bold text-xs text-forest-950 bg-white px-2 py-1 rounded-lg border border-sand-300 focus:outline-none focus:border-forest-600"
                          />
                          {item.hindiName && (
                            <p className="text-[11px] font-semibold text-forest-800">{item.hindiName}</p>
                          )}
                          <p className="text-xs text-charcoal-600 line-clamp-2">{item.desc}</p>

                          {isFoodCategory && (
                            <div>
                              <label className="text-[10px] font-bold text-forest-900 block mb-0.5">
                                {extraUi.preferredRiceShort}
                              </label>
                              <select
                                value={item.defaultRiceOption || 'No Rice'}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  const next = [...generatedBrand.products];
                                  next[idx] = {
                                    ...next[idx],
                                    riceOptions: val === 'No Rice' ? undefined : FOOD_RICE_CHOICES,
                                    defaultRiceOption: val === 'No Rice' ? undefined : val,
                                  };
                                  setGeneratedBrand({ ...generatedBrand, products: next });
                                }}
                                className="w-full px-2 py-1 bg-white rounded-lg border border-sand-300 text-[11px] font-semibold text-forest-950"
                              >
                                {RICE_OPTION_KEYS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {translateRiceOption(opt, userLanguage)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-sand-200 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] text-charcoal-600 font-bold block">{extraUi.preferredPriceShort}</span>
                            <input
                              type="number"
                              min={1}
                              value={item.price}
                              onChange={(e) => {
                                const price = Math.max(1, Number(e.target.value) || 1);
                                const next = [...generatedBrand.products];
                                next[idx] = { ...next[idx], price };
                                setGeneratedBrand({ ...generatedBrand, products: next });
                              }}
                              className="w-20 text-sm font-extrabold text-forest-900 bg-white px-2 py-0.5 rounded-lg border border-sand-300"
                            />
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-charcoal-400 block">{ui.generator.estProfitLabel}</span>
                            <span className="text-xs font-bold text-emerald-700">
                              +₹{item.price - item.cost} ({Math.round(((item.price - item.cost) / item.price) * 100)}%)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-sand-200">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-4 py-2.5 rounded-xl border border-sand-300 text-xs font-semibold text-charcoal-600 hover:bg-sand-100 transition flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{ui.generator.adjustVoiceBtn}</span>
                </button>

                <button
                  onClick={handlePublishStore}
                  className="px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-300" />
                  <span>{ui.generator.publishBtn}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* STEP 5: STORE PUBLISHED & QR GENERATED */}
      {currentStep === 5 && publishedStoreId && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sand-200 shadow-premium text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            {publishedStoreName && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-900 rounded-full text-xs font-extrabold border border-forest-200">
                <StoreIcon className="w-3.5 h-3.5 text-terracotta-500" />
                <span>{publishedStoreName}</span>
              </div>
            )}
            <h2 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
              {ui.generator.liveTitle}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600">{ui.generator.liveSub}</p>
          </div>

          <div className="p-6 bg-sand-50 rounded-3xl border-2 border-forest-300 inline-block shadow-soft">
            <QRCodeSVG
              value={storePublicUrl}
              size={180}
              level="H"
              includeMargin={true}
            />
            <div className="mt-2 text-xs font-black text-forest-900 uppercase tracking-wider">
              {ui.generator.scanToOrderPay}
            </div>
            <div className="text-[10px] text-charcoal-500 font-mono mt-0.5">
              {ui.generator.poweredBy}
            </div>
          </div>

          <div className="max-w-md mx-auto flex items-center bg-sand-100 rounded-xl p-1.5 border border-sand-300">
            <input
              type="text"
              readOnly
              value={storePublicUrl}
              className="bg-transparent text-xs text-charcoal-700 px-2 flex-1 focus:outline-none truncate font-mono"
            />
            <button
              onClick={copyUrl}
              className="px-3.5 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-gold-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? ui.common.copied : ui.generator.copyLink}</span>
            </button>
          </div>

          <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => navigate(`/store/${publishedStoreId}`)}
              className="py-3 px-4 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <ExternalLink className="w-4 h-4 text-gold-300" />
              <span>{ui.generator.openPublicStore}</span>
            </button>

            <button
              onClick={() => navigate('/dashboard')}
              className="py-3 px-4 bg-sand-200 hover:bg-sand-300 text-forest-950 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition"
            >
              <span>{ui.generator.goToVendorDash}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
