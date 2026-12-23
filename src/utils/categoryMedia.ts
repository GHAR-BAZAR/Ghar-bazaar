import { BusinessCategory, Language, Product, Store } from '../types';
import { FOOD_RICE_CHOICES } from './localizedCatalog';

export interface CategoryPhotoPreset {
  id: string;
  name: string;
  localizedNames: Record<Language, string>;
  url: string;
  fallbackUrl: string;
  category: BusinessCategory;
  defaultPrice: number;
  riceOptions?: string[];
  defaultRiceOption?: string;
}

export interface CategoryMediaConfig {
  logoUrl: string;
  bannerUrl: string;
  fallbackUrl: string;
  presets: CategoryPhotoPreset[];
}

export const SAVED_IMAGES_STORAGE_KEY = 'gharbazaar_saved_images_v2';

export const CATEGORY_MEDIA: Record<BusinessCategory, CategoryMediaConfig> = {
  'Street Food': {
    logoUrl: '/images/street.jpg',
    bannerUrl: '/images/street.jpg',
    fallbackUrl: '/images/street.jpg',
    presets: [
      {
        id: 'sf-1',
        name: 'Crispy Khasta Samosa',
        localizedNames: {
          en: 'Crispy Khasta Samosa',
          hi: 'खस्ता काजू समोसा',
          hinglish: 'Crispy Khasta Samosa',
          mr: 'खस्ता काजू समोसा',
          ta: 'கஸ்தா சமோசா',
        },
        url: '/images/street.jpg',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
        defaultPrice: 40,
      },
      {
        id: 'sf-2',
        name: 'Hot Bedmi Puri & Aloo',
        localizedNames: {
          en: 'Hot Bedmi Puri & Aloo',
          hi: 'गरमा-गरम बेड़मी पूरी आलू',
          hinglish: 'Garam Bedmi Puri Aloo',
          mr: 'गरम बेडमी पुरी भाजी',
          ta: 'பெட்மி பூரி & உருளை கறி',
        },
        url: '/images/bedmi-puri.jpg',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
        defaultPrice: 80,
      },
      {
        id: 'sf-3',
        name: 'Kulhad Masala Chai',
        localizedNames: {
          en: 'Kulhad Masala Chai',
          hi: 'अदरक कुल्हड़ मसाला चाय',
          hinglish: 'Adrak Kulhad Chai',
          mr: 'आले कुल्हड चहा',
          ta: 'மசாலா குல்ஹட் சாய்',
        },
        url: '/images/kulhad-chai.jpg',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
        defaultPrice: 25,
      },
      {
        id: 'sf-4',
        name: 'Special Meal Thali Combo',
        localizedNames: {
          en: 'Special Meal Thali Combo',
          hi: 'स्पेशल भोजन थाली कॉम्बो',
          hinglish: 'Special Meal Thali',
          mr: 'स्पेशल जेवण थाळी',
          ta: 'சிறப்பு உணவு தாலி',
        },
        url: '/images/kitchen.jpg',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
        defaultPrice: 160,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Jeera Rice',
      },
    ],
  },
  'Home Kitchen': {
    logoUrl: '/images/chef.jpg',
    bannerUrl: '/images/kitchen.jpg',
    fallbackUrl: '/images/kitchen.jpg',
    presets: [
      {
        id: 'hk-1',
        name: 'Dal Makhani & Rice Thali',
        localizedNames: {
          en: 'Dal Makhani & Rice Thali',
          hi: 'दाल मखनी और चावल थाली',
          hinglish: 'Dal Makhani & Rice Thali',
          mr: 'डाळ मखनी व भात थाळी',
          ta: 'தால் மக்னி & சாதம் தாலி',
        },
        url: '/images/kitchen.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
        defaultPrice: 180,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Jeera Rice',
      },
      {
        id: 'hk-2',
        name: 'Punjabi Rajma Chawal Bowl',
        localizedNames: {
          en: 'Punjabi Rajma Chawal Bowl',
          hi: 'पंजाबी राजमा चावल बाउल',
          hinglish: 'Punjabi Rajma Chawal',
          mr: 'पंजाबी राजमा भात बाउल',
          ta: 'ராஜ்மா சாதம் பவுல்',
        },
        url: '/images/rajma-chawal.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
        defaultPrice: 150,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Basmati Steamed Rice',
      },
      {
        id: 'hk-3',
        name: 'Paneer Butter Masala',
        localizedNames: {
          en: 'Paneer Butter Masala',
          hi: 'पनीर बटर मसाला',
          hinglish: 'Paneer Butter Masala',
          mr: 'पनीर बटर मसाला',
          ta: 'பன்னீர் பட்டர் மசாலா',
        },
        url: '/images/paneer-masala.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
        defaultPrice: 220,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Ghee Pulao Rice',
      },
      {
        id: 'hk-4',
        name: 'Desi Ghee Tawa Phulka (5 Pcs)',
        localizedNames: {
          en: 'Desi Ghee Tawa Phulka',
          hi: 'देसी घी तवा फुल्का',
          hinglish: 'Desi Ghee Tawa Phulka',
          mr: 'तूप तवा पोळी',
          ta: 'நெய் தவா சப்பாத்தி',
        },
        url: '/images/tawa-phulka.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
        defaultPrice: 60,
      },
    ],
  },
  'Pickles & Spices': {
    logoUrl: '/images/spices.jpg',
    bannerUrl: '/images/spices.jpg',
    fallbackUrl: '/images/spices.jpg',
    presets: [
      {
        id: 'ps-1',
        name: 'Sun-Dried Mango Pickle Jar',
        localizedNames: {
          en: 'Sun-Dried Mango Pickle Jar',
          hi: 'धूप में पका आम का अचार',
          hinglish: 'Aam Ka Desi Achaar Jar',
          mr: 'उन्हातील आंब्याचे लोणचे',
          ta: 'மாங்காய் ஊறுகாய் ஜாடி',
        },
        url: '/images/mango-pickle.jpg',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
        defaultPrice: 280,
      },
      {
        id: 'ps-2',
        name: 'Stuffed Red Chilli Achaar',
        localizedNames: {
          en: 'Stuffed Red Chilli Achaar',
          hi: 'भरवां लाल मिर्च अचार',
          hinglish: 'Bharwa Lal Mirch Achaar',
          mr: 'भरलेली लाल मिरची लोणचे',
          ta: 'சிவப்பு மிளகாய் ஊறுகாய்',
        },
        url: '/images/chilli-pickle.jpg',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
        defaultPrice: 240,
      },
      {
        id: 'ps-3',
        name: 'Stone-Ground Haldi & Masala',
        localizedNames: {
          en: 'Stone-Ground Haldi & Masala',
          hi: 'चक्की पिसी हल्दी व मसाले',
          hinglish: 'Chakki Pisa Haldi Masala',
          mr: 'दगडी गिरणीचे हळद व मसाले',
          ta: 'அரைத்த மஞ்சள் & மசாலா',
        },
        url: '/images/turmeric-masala.jpg',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
        defaultPrice: 150,
      },
      {
        id: 'ps-4',
        name: 'Homemade Pickle Trio Pack',
        localizedNames: {
          en: 'Homemade Pickle Trio Pack',
          hi: 'देसी अचार कॉम्बो पैक',
          hinglish: 'Homemade Achaar Trio',
          mr: 'घरगुती लोणचे संच',
          ta: 'வீட்டு ஊறுகாய் தொகுப்பு',
        },
        url: '/images/spices.jpg',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
        defaultPrice: 360,
      },
    ],
  },
  'Handicrafts & Art': {
    logoUrl: '/images/pottery.jpg',
    bannerUrl: '/images/pottery.jpg',
    fallbackUrl: '/images/pottery.jpg',
    presets: [
      {
        id: 'ha-1',
        name: 'Terracotta Water Matka',
        localizedNames: {
          en: 'Terracotta Water Matka',
          hi: 'मिट्टी का ठंडा घड़ा (मटका)',
          hinglish: 'Mitti ka Thanda Matka',
          mr: 'मातीचा थंड माठ',
          ta: 'மண் தண்ணீர் பானை',
        },
        url: '/images/pottery.jpg',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
        defaultPrice: 320,
      },
      {
        id: 'ha-2',
        name: 'Hand-Painted Clay Diyas',
        localizedNames: {
          en: 'Hand-Painted Clay Diyas',
          hi: 'हाथ से सजे मिट्टी के दीये',
          hinglish: 'Painted Mitti Diya Set',
          mr: 'रंगवलेल्या मातीच्या पणत्या',
          ta: 'கைவண்ண மண் விளக்குகள்',
        },
        url: '/images/clay-diyas.jpg',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
        defaultPrice: 240,
      },
      {
        id: 'ha-3',
        name: 'Kiln-Fired Clay Kulhad Set',
        localizedNames: {
          en: 'Kiln-Fired Clay Kulhad Set',
          hi: 'मिट्टी के कुल्हड़ (6 का सेट)',
          hinglish: 'Clay Kulhad Set (6 Pcs)',
          mr: 'मातीचे कुल्हड (6 नग)',
          ta: 'மண் குல்ஹட் செட் (6)',
        },
        url: '/images/clay-kulhad.jpg',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
        defaultPrice: 180,
      },
    ],
  },
  'Bakery & Sweets': {
    logoUrl: '/images/sweets.jpg',
    bannerUrl: '/images/sweets.jpg',
    fallbackUrl: '/images/sweets.jpg',
    presets: [
      {
        id: 'bs-1',
        name: 'Desi Ghee Besan Ladoo Box',
        localizedNames: {
          en: 'Desi Ghee Besan Ladoo Box',
          hi: 'देसी घी बेसन लड्डू बॉक्स',
          hinglish: 'Desi Ghee Besan Ladoo',
          mr: 'तुपातील बेसन लाडू बॉक्स',
          ta: 'நெய் பேசன் லட்டு பெட்டி',
        },
        url: '/images/besan-ladoo.jpg',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
        defaultPrice: 280,
      },
      {
        id: 'bs-2',
        name: 'Atta Jaggery Cookies (250g)',
        localizedNames: {
          en: 'Atta Jaggery Cookies',
          hi: 'आटा और गुड़ के बिस्कुट',
          hinglish: 'Atta Gud Cookies',
          mr: 'गहू-गूळ घरगुती बिस्किटे',
          ta: 'கோதுமை வெல்ல பிஸ்கட்',
        },
        url: '/images/jaggery-cookies.jpg',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
        defaultPrice: 160,
      },
      {
        id: 'bs-3',
        name: 'Fresh Golden Kesar Jalebi',
        localizedNames: {
          en: 'Fresh Golden Kesar Jalebi',
          hi: 'ताज़ा केसर देसी जलेबी',
          hinglish: 'Taaza Kesar Desi Jalebi',
          mr: 'ताजी केशरी जिलबी',
          ta: 'சூடான கேசர் ஜிலேபி',
        },
        url: '/images/sweets.jpg',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
        defaultPrice: 220,
      },
    ],
  },
  'Traditional Clothing': {
    logoUrl: '/images/clothing-arch.jpg',
    bannerUrl: '/images/clothing.jpg',
    fallbackUrl: '/images/clothing.jpg',
    presets: [
      {
        id: 'tc-1',
        name: 'Sanganeri Block-Print Saree',
        localizedNames: {
          en: 'Sanganeri Block-Print Saree',
          hi: 'सांगानेरी ब्लॉक प्रिंट साड़ी',
          hinglish: 'Sanganeri Block-Print Saree',
          mr: 'सांगानेरी ब्लॉक प्रिंट साडी',
          ta: 'பிளாக் பிரிண்ட் காட்டன் புடவை',
        },
        url: '/images/clothing-arch.jpg',
        fallbackUrl: '/images/clothing-arch.jpg',
        category: 'Traditional Clothing',
        defaultPrice: 850,
      },
      {
        id: 'tc-2',
        name: 'Handloom Cotton Kurta Set',
        localizedNames: {
          en: 'Handloom Cotton Kurta Set',
          hi: 'हैंडलूम सूती कुर्ता-दुपट्टा सेट',
          hinglish: 'Handloom Cotton Kurta Set',
          mr: 'हातमाग सुती कुर्ता-दुपट्टा',
          ta: 'கைத்தறி குர்த்தா & துப்பட்டா',
        },
        url: '/images/kurta-set.jpg',
        fallbackUrl: '/images/clothing.jpg',
        category: 'Traditional Clothing',
        defaultPrice: 890,
      },
      {
        id: 'tc-3',
        name: 'Khadi Woven Heritage Stole',
        localizedNames: {
          en: 'Khadi Woven Heritage Stole',
          hi: 'खादी बुनाई हेरिटेज दुपट्टा',
          hinglish: 'Khadi Heritage Dupatta',
          mr: 'खादी विणलेला दुपट्टा',
          ta: 'கதர் பாரம்பரிய சால்வை',
        },
        url: '/images/clothing.jpg',
        fallbackUrl: '/images/clothing.jpg',
        category: 'Traditional Clothing',
        defaultPrice: 420,
      },
    ],
  },
};

export function getCategoryPresets(category: BusinessCategory): CategoryPhotoPreset[] {
  return CATEGORY_MEDIA[category]?.presets || CATEGORY_MEDIA['Home Kitchen'].presets;
}

export function getDefaultCategoryImages(category: BusinessCategory, count = 3): string[] {
  const presets = getCategoryPresets(category);
  return presets.slice(0, count).map((p) => p.url);
}

export function getCategoryFallbackImage(category: BusinessCategory): string {
  return CATEGORY_MEDIA[category]?.fallbackUrl || '/images/kitchen.jpg';
}

export function getCategoryHeroMedia(category: BusinessCategory): { logoUrl: string; bannerUrl: string } {
  const config = CATEGORY_MEDIA[category] || CATEGORY_MEDIA['Home Kitchen'];
  return { logoUrl: config.logoUrl, bannerUrl: config.bannerUrl };
}

export function getAllKnownPresetUrls(): Set<string> {
  const set = new Set<string>();
  Object.values(CATEGORY_MEDIA).forEach((cfg) => {
    set.add(cfg.logoUrl);
    set.add(cfg.bannerUrl);
    cfg.presets.forEach((p) => set.add(p.url));
  });
  return set;
}

export function loadSavedImagesMap(): Partial<Record<BusinessCategory, string[]>> {
  try {
    const raw = localStorage.getItem(SAVED_IMAGES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function persistSavedImagesForCategory(category: BusinessCategory, urls: string[]) {
  try {
    const clean = urls.filter((u) => Boolean(u) && !u.includes('images.unsplash.com'));
    if (clean.length === 0) return;
    const current = loadSavedImagesMap();
    const existing = current[category] || [];
    const merged = Array.from(new Set([...clean, ...existing])).slice(0, 12);
    current[category] = merged;
    localStorage.setItem(SAVED_IMAGES_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function getPreviouslySavedImages(
  category: BusinessCategory,
  stores: Store[],
  products: Product[]
): string[] {
  const savedMap = loadSavedImagesMap();
  const fromSaved = savedMap[category] || [];

  const categoryStores = stores.filter((s) => s.category === category);
  const categoryStoreIds = new Set(categoryStores.map((s) => s.id));
  const fromStores = categoryStores.flatMap((s) => [s.logoUrl, s.bannerUrl]);
  const fromProducts = products
    .filter((p) => categoryStoreIds.has(p.storeId))
    .map((p) => p.imageUrl);

  return Array.from(
    new Set(
      [...fromSaved, ...fromStores, ...fromProducts].filter(
        (u) => Boolean(u) && !u.includes('images.unsplash.com')
      )
    )
  );
}
