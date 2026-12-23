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
  Image as ImageIcon,
  RefreshCw,
  Lightbulb,
  RotateCcw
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
  getDefaultCategoryImages,
  getPreviouslySavedImages,
  persistSavedImagesForCategory
} from '../utils/categoryMedia';

const DRAFT_STORAGE_KEY = 'gharbazaar_store_builder_draft_v1';

interface GeneratedBrandPreview {
  name: string;
  tagline: string;
  story: string;
  products: Array<{
    name: string;
    hindiName: string;
    desc: string;
    price: number;
    cost: number;
    label: string;
    image: string;
  }>;
}

interface BuilderDraft {
  currentStep: number;
  businessName: string;
  category: BusinessCategory;
  cityLocation: string;
  ownerName: string;
  prefLanguage: Language;
  uploadedImages: string[];
  voiceTranscript: string;
  generatedBrand: GeneratedBrandPreview | null;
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
    uploadedImages: getDefaultCategoryImages(defaultCategory, 3),
    voiceTranscript: '',
    generatedBrand: null,
  };
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      uploadedImages:
        Array.isArray(parsed.uploadedImages) && parsed.uploadedImages.length > 0
          ? parsed.uploadedImages
          : getDefaultCategoryImages(parsed.category || defaultCategory, 3),
    };
  } catch {
    return fallback;
  }
}

export const AIStorefrontGenerator: React.FC = () => {
  const { createNewStore, userLanguage, userPhone, stores, products } = useApp();
  const navigate = useNavigate();
  const ui = getUI(userLanguage);

  const initialDraft = loadDraft(userLanguage);

  const [currentStep, setCurrentStep] = useState<number>(initialDraft.currentStep);
  const [businessName, setBusinessName] = useState(initialDraft.businessName);
  const [category, setCategory] = useState<BusinessCategory>(initialDraft.category);
  const [cityLocation, setCityLocation] = useState(initialDraft.cityLocation);
  const [ownerName, setOwnerName] = useState(initialDraft.ownerName);
  const [prefLanguage, setPrefLanguage] = useState<Language>(initialDraft.prefLanguage);
  const [uploadedImages, setUploadedImages] = useState<string[]>(initialDraft.uploadedImages);
  const [voiceTranscript, setVoiceTranscript] = useState(initialDraft.voiceTranscript);
  const [generatedBrand, setGeneratedBrand] = useState<GeneratedBrandPreview | null>(initialDraft.generatedBrand);

  const [isGenerating, setIsGenerating] = useState(false);
  const [aiGenerationStage, setAiGenerationStage] = useState(0);
  const [publishedStoreId, setPublishedStoreId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Persist every draft change immediately so voice input, photos, and step state are never lost
  useEffect(() => {
    try {
      const draft: BuilderDraft = {
        currentStep: currentStep === 5 ? 1 : currentStep,
        businessName,
        category,
        cityLocation,
        ownerName,
        prefLanguage,
        uploadedImages,
        voiceTranscript,
        generatedBrand,
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore quota issues
    }
  }, [currentStep, businessName, category, cityLocation, ownerName, prefLanguage, uploadedImages, voiceTranscript, generatedBrand]);

  const categoryPresets = getCategoryPresets(category);
  const previouslySavedCategoryImages = getPreviouslySavedImages(category, stores, products).filter(
    url => !categoryPresets.some(p => p.url === url)
  );
  const categoryFallback = getCategoryFallbackImage(category);

  // Switch category -> update sample photos to match the newly chosen business type,
  // preserving custom user uploads and previously saved images for that category.
  const handleCategoryChange = (nextCategory: BusinessCategory) => {
    setCategory(nextCategory);
    const knownPresetUrls = getAllKnownPresetUrls();
    const customUploads = uploadedImages.filter(img => !knownPresetUrls.has(img));
    const savedForNext = getPreviouslySavedImages(nextCategory, stores, products);
    const presetsForNext = getDefaultCategoryImages(nextCategory, 3);
    const combined = Array.from(new Set([...customUploads, ...savedForNext, ...presetsForNext])).slice(0, 5);
    setUploadedImages(combined);
    setGeneratedBrand(null);
  };

  // Handle local image file uploads persisted via Data URL + saved for future reuse
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files)
      .slice(0, Math.max(0, 5 - uploadedImages.length))
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            const dataUrl = reader.result as string;
            persistSavedImagesForCategory(category, [dataUrl]);
            setUploadedImages((prev) => Array.from(new Set([...prev, dataUrl])).slice(0, 5));
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const addPresetImage = (url: string) => {
    if (uploadedImages.length < 5 && !uploadedImages.includes(url)) {
      setUploadedImages(prev => [...prev, url]);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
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
    setUploadedImages(getDefaultCategoryImages(freshCat, 3));
    setVoiceTranscript('');
    setGeneratedBrand(null);
    setPublishedStoreId(null);
  };

  const buildCategoryCatalog = (
    cat: BusinessCategory,
    transcript: string,
    photos: string[]
  ) => {
    const priceMatches = Array.from(
      transcript.matchAll(/(?:₹\s*|rs\.?\s*|rupees\s*)(\d+)|(\d+)\s*(?:rupaye|rupees|rs|\/-)/gi)
    ).map((m) => Number(m[1] || m[2])).filter((n) => n >= 10 && n <= 10000);

    // Extract any custom item phrases separated by commas or "and" when user speaks custom items
    const templates: Record<
      BusinessCategory,
      Array<{ name: string; hindiName: string; desc: string; price: number; label: string }>
    > = {
      'Street Food': [
        {
          name: 'Special Crispy Khasta Samosa (2 Pcs)',
          hindiName: 'देसी घी खस्ता समोसा',
          desc: 'Spiced potato filling with roasted cashews, served with mint and sweet tamarind chutneys.',
          price: 40,
          label: 'Crispy & Fresh',
        },
        {
          name: 'Bedmi Puri & Rasedar Aloo Subzi',
          hindiName: 'बेड़मी पूरी और रसेदार आलू',
          desc: 'Slow-simmered spicy potato curry served with 4 puffed urad dal puris.',
          price: 80,
          label: 'Breakfast Special',
        },
        {
          name: 'Adrak Elaichi Masala Chai (Kulhad)',
          hindiName: 'अदरक इलायची कुल्हड़ चाय',
          desc: 'Brewed fresh with crushed ginger and green cardamom in earthen clay cups.',
          price: 25,
          label: 'Customer Favorite',
        },
      ],
      'Home Kitchen': [
        {
          name: 'Homestyle Dal Makhani & Jeera Rice Thali',
          hindiName: 'घर की दाल मखनी और जीरा राइस थाली',
          desc: 'Slow-cooked lentils in pure desi ghee with 4 phulkas, rice, salad and raita.',
          price: 180,
          label: 'Daily Tiffin Hit',
        },
        {
          name: 'Rajma Chawal Comfort Bowl',
          hindiName: 'पंजाबी राजमा चावल',
          desc: 'Homestyle rajma simmered with ginger-garlic masala over steamed basmati rice.',
          price: 140,
          label: 'Light & Wholesome',
        },
        {
          name: 'Tawa Phulka Pack (5 Rotis + Ghee)',
          hindiName: 'तवा देसी घी फुल्का (5)',
          desc: '100% chakki whole wheat rotis brushed with pure cow ghee.',
          price: 60,
          label: 'Fresh Order',
        },
      ],
      'Pickles & Spices': [
        {
          name: 'Sun-Dried Mango Pickle (500g Jar)',
          hindiName: 'धूप में पका आम का देसी अचार',
          desc: 'Hand-cut raw mangoes cured in cold-pressed mustard oil and roasted spices.',
          price: 220,
          label: 'Zero Preservatives',
        },
        {
          name: 'Stuffed Red Chilli Achaar (400g)',
          hindiName: 'भरवां लाल मिर्च अचार',
          desc: 'Sun-dried red chillies stuffed with tangy amchoor, fennel, and mustard seeds.',
          price: 240,
          label: 'Heritage Recipe',
        },
        {
          name: 'Stone-Ground Haldi & Garam Masala',
          hindiName: 'चक्की पिसा गरम मसाला',
          desc: 'Small-batch stone-ground aromatic spices packed fresh weekly.',
          price: 150,
          label: '100% Pure',
        },
      ],
      'Handicrafts & Art': [
        {
          name: 'Hand-Thrown Terracotta Water Matka',
          hindiName: 'मिट्टी का ठंडा घड़ा',
          desc: 'Natural unglazed terracotta pitcher handcrafted by local potters.',
          price: 320,
          label: 'Eco Clay Craft',
        },
        {
          name: 'Hand-Painted Terracotta Diya Set (6 Pcs)',
          hindiName: 'हाथ से सजे मिट्टी के दीये',
          desc: 'Wheel-thrown clay diyas painted with traditional festive motifs.',
          price: 240,
          label: 'SHG Handcrafted',
        },
        {
          name: 'Kiln-Fired Clay Kulhad Set (6 Pcs)',
          hindiName: 'मिट्टी के कुल्हड़ सेट',
          desc: 'Reusable earthy clay cups finished smoothly for daily tea and serving.',
          price: 180,
          label: 'Artisan Special',
        },
      ],
      'Bakery & Sweets': [
        {
          name: 'Desi Ghee Besan Ladoo Box (500g)',
          hindiName: 'देसी घी बेसन लड्डू',
          desc: 'Slow-roasted coarse gram flour with cardamom and crunchy melon seeds.',
          price: 280,
          label: 'Festive Favorite',
        },
        {
          name: 'Atta Jaggery Dry-Fruit Cookies (300g)',
          hindiName: 'आटा और गुड़ के बिस्कुट',
          desc: 'Baked fresh with whole wheat, jaggery, and zero refined sugar.',
          price: 160,
          label: 'Healthy Bake',
        },
        {
          name: 'Homemade Eggless Milk Cake (400g)',
          hindiName: 'शुद्ध खोया मिल्क केक',
          desc: 'Caramelized slow-reduced farm milk sweet crafted in small batches.',
          price: 260,
          label: 'Fresh Batch',
        },
      ],
      'Traditional Clothing': [
        {
          name: 'Handloom Cotton Kurta Dupatta Set',
          hindiName: 'शुद्ध सूती हैंडलूम कुर्ता सेट',
          desc: 'Breathable hand-spun cotton fabric with delicate hand embroidery.',
          price: 890,
          label: 'Pure Handloom',
        },
        {
          name: 'Block-Print Cotton Heritage Saree',
          hindiName: 'ब्लॉक प्रिंट कॉटन साड़ी',
          desc: 'Hand-printed with natural vegetable dyes by skilled women weavers.',
          price: 850,
          label: 'Artisan Weave',
        },
        {
          name: 'Khadi Woven Heritage Border Stole',
          hindiName: 'खादी बुनाई दुपट्टा',
          desc: 'Lightweight breathable handspun cotton stole with classic borders.',
          price: 420,
          label: 'Handcrafted',
        },
      ],
    };

    const selected = templates[cat] || templates['Home Kitchen'];
    const fallbackImg = getCategoryFallbackImage(cat);
    const defaultCatImgs = getDefaultCategoryImages(cat, 3);

    return selected.map((item, idx) => {
      const price = priceMatches[idx] || item.price;
      const cost = Math.round(price * 0.44);
      return {
        ...item,
        price,
        cost,
        image: photos[idx] || photos[0] || defaultCatImgs[idx] || fallbackImg,
      };
    });
  };

  // Run simulated AI reasoning grounded in user details + saved voice transcript
  const triggerAIGeneration = () => {
    if (!voiceTranscript.trim()) return;
    setIsGenerating(true);
    setAiGenerationStage(1);

    setTimeout(() => setAiGenerationStage(2), 600);
    setTimeout(() => setAiGenerationStage(3), 1200);
    setTimeout(() => setAiGenerationStage(4), 1800);

    setTimeout(() => {
      const firstOwner = ownerName.split(' ')[0] || 'Artisan';
      const defaultBrandByCategory: Record<BusinessCategory, string> = {
        'Street Food': `${firstOwner} Fresh Street Kitchen`,
        'Home Kitchen': `${firstOwner} Home Kitchen`,
        'Pickles & Spices': `${firstOwner} Heritage Pickles & Spices`,
        'Handicrafts & Art': `${firstOwner} Clay & Craft Studio`,
        'Bakery & Sweets': `${firstOwner} Homemade Sweets & Bakes`,
        'Traditional Clothing': `${firstOwner} Handloom Studio`,
      };

      const defaultTaglineByCategory: Record<BusinessCategory, string> = {
        'Street Food': 'Freshly prepared daily with authentic local flavors',
        'Home Kitchen': 'Clean, wholesome home-cooked meals made fresh daily',
        'Pickles & Spices': 'Sun-dried traditional recipes with zero preservatives',
        'Handicrafts & Art': 'Handcrafted locally by skilled neighborhood artisans',
        'Bakery & Sweets': 'Small-batch homemade sweets with pure ingredients',
        'Traditional Clothing': 'Authentic handloom weave crafted with heritage care',
      };

      const brandNameGenerated = businessName.trim() || defaultBrandByCategory[category];
      const taglineGenerated = defaultTaglineByCategory[category];
      const cleanedVoice = voiceTranscript.trim();
      const storyGenerated = `${ownerName} runs ${brandNameGenerated} in ${cityLocation}. ${cleanedVoice}`;

      const aiProducts = buildCategoryCatalog(category, cleanedVoice, uploadedImages);

      setGeneratedBrand({
        name: brandNameGenerated,
        tagline: taglineGenerated,
        story: storyGenerated,
        products: aiProducts
      });

      setIsGenerating(false);
      setCurrentStep(4);
    }, 2400);
  };

  // Step 5: Publish Store
  const handlePublishStore = () => {
    if (!generatedBrand) return;

    const fallbackImg = getCategoryFallbackImage(category);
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
        logoUrl: generatedBrand.products[0]?.image || uploadedImages[0] || fallbackImg,
        bannerUrl: generatedBrand.products[1]?.image || uploadedImages[1] || uploadedImages[0] || fallbackImg,
      },
      generatedBrand.products.map(p => ({
        name: p.name,
        hindiName: p.hindiName,
        description: p.desc,
        price: p.price,
        costToProduce: p.cost,
        imageUrl: p.image,
        category: translateCategory(category, 'en'),
        unit: category === 'Traditional Clothing' || category === 'Handicrafts & Art' ? 'piece' : 'pack',
        stockQuantity: 30,
        isVeg: true
      }))
    );

    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setPublishedStoreId(storeId);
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

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Wizard Header & Progress Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span>{ui.generator.badge}</span>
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

        {/* Step Progress Indicators (clickable for steps 1..3 or completed steps) */}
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

      {/* STEP 1: BUSINESS DETAILS */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          <div>
            <h2 className="font-bold text-xl text-forest-950">{ui.generator.step1Title}</h2>
            <p className="text-xs text-charcoal-500 mt-0.5">{ui.generator.step1Sub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-charcoal-800 block mb-1">
                {ui.generator.businessNameLabel}{' '}
                <span className="text-charcoal-400 font-normal">{ui.generator.businessNameOptional}</span>
              </label>
              <input
                type="text"
                placeholder={ui.generator.businessNamePlaceholder}
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-sand-50 rounded-xl border border-sand-300 text-xs sm:text-sm font-semibold text-forest-950 focus:outline-none focus:border-forest-600"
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

            <div>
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

      {/* STEP 2: BUSINESS-SPECIFIC PHOTOS & SAVED IMAGES */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-xl text-forest-950">{ui.generator.step2Title}</h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                {ui.generator.step2Sub} ({translateCategory(category, userLanguage)})
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 bg-forest-50 text-forest-800 rounded-lg border border-forest-200">
              {uploadedImages.length} / 5 {ui.generator.photosSelected}
            </span>
          </div>

          {/* Photo Previews */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {uploadedImages.map((img, idx) => (
              <div key={idx} className="relative group rounded-2xl overflow-hidden border border-sand-300 aspect-square shadow-sm bg-sand-100">
                <img
                  src={img}
                  alt={`Product ${idx + 1}`}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-1.5 right-1.5 p-1 bg-red-600 text-white rounded-lg opacity-90 hover:opacity-100 transition shadow"
                  title={ui.common.delete}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-1 left-1.5 px-1.5 py-0.5 bg-black/60 rounded text-[9px] text-white font-mono">
                  #{idx + 1}
                </div>
              </div>
            ))}

            {uploadedImages.length < 5 && (
              <label className="border-2 border-dashed border-sand-300 hover:border-forest-600 rounded-2xl aspect-square flex flex-col items-center justify-center p-2 text-center cursor-pointer bg-sand-50 hover:bg-forest-50/50 transition">
                <Upload className="w-6 h-6 text-forest-700 mb-1" />
                <span className="text-[11px] font-bold text-forest-900">{ui.generator.uploadPhoto}</span>
                <span className="text-[9px] text-charcoal-400">{ui.generator.orClickPreset}</span>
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
                {previouslySavedCategoryImages.map((savedUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => addPresetImage(savedUrl)}
                    disabled={uploadedImages.includes(savedUrl) || uploadedImages.length >= 5}
                    className="p-1 bg-white rounded-xl border border-emerald-200 disabled:opacity-45 hover:border-forest-600 transition flex items-center gap-2 pr-2.5"
                  >
                    <img
                      src={savedUrl}
                      alt="Saved"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <span className="text-[11px] font-semibold text-forest-900">+ {ui.common.add}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Category-Matched Sample Photos */}
          <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200 space-y-2.5">
            <div className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-gold-500" />
              <span>{ui.generator.categoryPresetsHeading} {translateCategory(category, userLanguage)}:</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categoryPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => addPresetImage(preset.url)}
                  disabled={uploadedImages.includes(preset.url) || uploadedImages.length >= 5}
                  className="px-2.5 py-1.5 bg-white hover:bg-sand-100 disabled:opacity-50 text-charcoal-800 rounded-xl text-xs font-medium border border-sand-300 flex items-center gap-1.5 transition"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-forest-700" />
                  <span>+ {preset.name}</span>
                </button>
              ))}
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
              disabled={uploadedImages.length === 0}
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
                  {ui.generator.catalogHeading}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {generatedBrand.products.map((item, idx) => (
                    <div key={idx} className="bg-sand-50 rounded-2xl border border-sand-200 overflow-hidden shadow-xs flex flex-col justify-between">
                      <div className="relative h-32 bg-sand-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).src = categoryFallback; }}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2 right-2 px-2 py-0.5 bg-gold-400 text-forest-950 text-[10px] font-extrabold rounded-md shadow">
                          {item.label}
                        </span>
                      </div>

                      <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => {
                              const next = [...generatedBrand.products];
                              next[idx] = { ...next[idx], name: e.target.value };
                              setGeneratedBrand({ ...generatedBrand, products: next });
                            }}
                            className="w-full font-bold text-xs text-forest-950 bg-white px-2 py-1 rounded-lg border border-sand-300 focus:outline-none focus:border-forest-600"
                          />
                          <p className="text-[11px] font-semibold text-forest-800">{item.hindiName}</p>
                          <p className="text-xs text-charcoal-600 line-clamp-2">{item.desc}</p>
                        </div>

                        <div className="pt-2 border-t border-sand-200 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] text-charcoal-400 block">{ui.generator.suggestedPriceLabel}</span>
                            <input
                              type="number"
                              min={1}
                              value={item.price}
                              onChange={(e) => {
                                const price = Math.max(1, Number(e.target.value));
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
