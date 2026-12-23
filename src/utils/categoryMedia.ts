import { BusinessCategory, Product, Store } from '../types';

export interface CategoryPhotoPreset {
  id: string;
  name: string;
  url: string;
  fallbackUrl: string;
  category: BusinessCategory;
}

export interface CategoryMediaConfig {
  logoUrl: string;
  bannerUrl: string;
  fallbackUrl: string;
  presets: CategoryPhotoPreset[];
}

export const SAVED_IMAGES_STORAGE_KEY = 'gharbazaar_saved_images_v1';

export const CATEGORY_MEDIA: Record<BusinessCategory, CategoryMediaConfig> = {
  'Street Food': {
    logoUrl: '/images/street.jpg',
    bannerUrl: '/images/street.jpg',
    fallbackUrl: '/images/street.jpg',
    presets: [
      {
        id: 'sf-1',
        name: 'Crispy Khasta Samosa',
        url: '/images/street.jpg',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
      },
      {
        id: 'sf-2',
        name: 'Samosa & Chutney Platter',
        url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
      },
      {
        id: 'sf-3',
        name: 'Kulhad Masala Chai',
        url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
      },
      {
        id: 'sf-4',
        name: 'Hot Bedmi Puri & Aloo',
        url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/street.jpg',
        category: 'Street Food',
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
        name: 'Homestyle Brass Thali',
        url: '/images/kitchen.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
      },
      {
        id: 'hk-2',
        name: 'Home Chef Special',
        url: '/images/chef.jpg',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
      },
      {
        id: 'hk-3',
        name: 'Dal Makhani & Jeera Rice',
        url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
      },
      {
        id: 'hk-4',
        name: 'Tawa Phulka & Curry Box',
        url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/kitchen.jpg',
        category: 'Home Kitchen',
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
        name: 'Sun-Dried Spices & Achaar',
        url: '/images/spices.jpg',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
      },
      {
        id: 'ps-2',
        name: 'Red Chilli & Mustard Pickle',
        url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
      },
      {
        id: 'ps-3',
        name: 'Mango Pickle Glass Jar',
        url: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
      },
      {
        id: 'ps-4',
        name: 'Stone-Ground Haldi Masala',
        url: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/spices.jpg',
        category: 'Pickles & Spices',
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
        name: 'Terracotta Clay Pottery',
        url: '/images/pottery.jpg',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
      },
      {
        id: 'ha-2',
        name: 'Artisan Wheel-Thrown Pots',
        url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
      },
      {
        id: 'ha-3',
        name: 'Handcrafted Clay Diyas',
        url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
      },
      {
        id: 'ha-4',
        name: 'Woven Bamboo & Decor',
        url: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/pottery.jpg',
        category: 'Handicrafts & Art',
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
        name: 'Desi Ghee Festive Mithai',
        url: '/images/sweets.jpg',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
      },
      {
        id: 'bs-2',
        name: 'Saffron Halwa & Dry-Fruit Box',
        url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=600&auto=format&fit=crop&q=85',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
      },
      {
        id: 'bs-3',
        name: 'Artisan Jaggery Cookies',
        url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
      },
      {
        id: 'bs-4',
        name: 'Homemade Cardamom Cake',
        url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/sweets.jpg',
        category: 'Bakery & Sweets',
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
        name: 'Handloom Heritage Saree',
        url: '/images/clothing-arch.jpg',
        fallbackUrl: '/images/clothing-arch.jpg',
        category: 'Traditional Clothing',
      },
      {
        id: 'tc-2',
        name: 'Block-Print Stoles & Shawls',
        url: '/images/clothing.jpg',
        fallbackUrl: '/images/clothing.jpg',
        category: 'Traditional Clothing',
      },
      {
        id: 'tc-3',
        name: 'Handwoven Cotton Textiles',
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/clothing.jpg',
        category: 'Traditional Clothing',
      },
      {
        id: 'tc-4',
        name: 'Embroidered Dupatta Craft',
        url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&auto=format&fit=crop&q=80',
        fallbackUrl: '/images/clothing-arch.jpg',
        category: 'Traditional Clothing',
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
    const current = loadSavedImagesMap();
    const existing = current[category] || [];
    const merged = Array.from(new Set([...urls, ...existing])).slice(0, 10);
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

  return Array.from(new Set([...fromSaved, ...fromStores, ...fromProducts].filter(Boolean)));
}
