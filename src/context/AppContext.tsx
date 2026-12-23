import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Store,
  Product,
  Order,
  Transaction,
  Review,
  SHGMember,
  SHGGroup,
  UserRole,
  Language,
  CartItem,
  ProductStatus,
  OrderItem,
  OrderMode,
  StoreReport
} from '../types';
import {
  INITIAL_STORES,
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_TRANSACTIONS,
  INITIAL_REVIEWS,
  INITIAL_SHG_GROUP,
  INITIAL_SHG_MEMBERS
} from '../data/mockData';
import {
  getCategoryFallbackImage,
  getCategoryHeroMedia,
  persistSavedImagesForCategory
} from '../utils/categoryMedia';

interface AppContextType {
  stores: Store[];
  currentStoreId: string;
  currentStore: Store;
  setCurrentStoreId: (id: string) => void;
  products: Product[];
  currentStoreProducts: Product[];
  orders: Order[];
  currentStoreOrders: Order[];
  transactions: Transaction[];
  currentStoreTransactions: Transaction[];
  reviews: Review[];
  currentStoreReviews: Review[];
  reports: StoreReport[];
  favoriteStoreIds: string[];
  toggleFavoriteStore: (storeId: string) => void;
  shgGroup: SHGGroup;
  shgMembers: SHGMember[];
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  userLanguage: Language;
  setUserLanguage: (lang: Language) => void;
  isAuthenticated: boolean;
  userPhone: string;
  login: (phone: string, role?: UserRole) => void;
  logout: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, selectedRice?: string) => void;
  removeFromCart: (productId: string, selectedRice?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedRice?: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  // Product CRUD
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateProductStatus: (id: string, status: ProductStatus) => void;

  // Store Management
  createNewStore: (storeData: Partial<Store>, initialProducts: Array<Partial<Product>>) => string;
  updateStore: (id: string, updates: Partial<Store>) => void;
  toggleStoreONDC: (id: string) => void;

  // Transactions & Orders
  recordSale: (data: {
    storeId?: string;
    amount: number;
    type: 'Cash' | 'UPI';
    customerName: string;
    customerPhone?: string;
    note: string;
    items?: OrderItem[];
    deliveryType?: 'Pickup' | 'Home Delivery';
    orderMode?: OrderMode;
    scheduledSlot?: string;
    status?: Order['status'];
  }) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Reviews & Moderation
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  replyToReview: (reviewId: string, reply: string) => void;
  addReport: (report: Omit<StoreReport, 'id' | 'createdAt'>) => void;

  // SHG actions
  updateMemberContribution: (memberId: string, countAdded: number) => void;
  recordSHGPayout: (memberId: string) => void;
  addSHGMember: (member: Omit<SHGMember, 'id' | 'lastContribution' | 'payoutStatus'>) => void;

  // Reset to demo
  resetToDefaultData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  STORES: 'gharbazaar_stores_v1',
  CURRENT_STORE_ID: 'gharbazaar_current_store_id_v1',
  PRODUCTS: 'gharbazaar_products_v1',
  ORDERS: 'gharbazaar_orders_v1',
  TRANSACTIONS: 'gharbazaar_transactions_v1',
  REVIEWS: 'gharbazaar_reviews_v1',
  SHG_GROUP: 'gharbazaar_shg_group_v1',
  SHG_MEMBERS: 'gharbazaar_shg_members_v1',
  USER_ROLE: 'gharbazaar_user_role_v1',
  LANGUAGE: 'gharbazaar_language_v1',
  AUTH: 'gharbazaar_auth_v1',
  CART: 'gharbazaar_cart_v1',
  REPORTS: 'gharbazaar_reports_v1',
  FAVORITES: 'gharbazaar_favorites_v1'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Stores
  const [stores, setStores] = useState<Store[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STORES) || localStorage.getItem('zenx_stores_v1');
    return saved ? JSON.parse(saved) : INITIAL_STORES;
  });

  const [currentStoreId, setCurrentStoreIdState] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_STORE_ID) || localStorage.getItem('zenx_current_store_id_v1');
    return saved || 'maa-ki-rasoi';
  });

  // Products (migrate stale Unsplash URLs & add rice options on seeded demo products while keeping user edits)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS) || localStorage.getItem('zenx_products_v1');
    if (!saved) return INITIAL_PRODUCTS;
    try {
      const parsed: Product[] = JSON.parse(saved);
      const initialById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
      return parsed.map((p) => {
        const seed = initialById.get(p.id);
        if (!seed) return p;
        const needsImageRefresh = !p.imageUrl || p.imageUrl.includes('images.unsplash.com');
        return {
          ...p,
          imageUrl: needsImageRefresh ? seed.imageUrl : p.imageUrl,
          riceOptions: p.riceOptions || seed.riceOptions,
          defaultRiceOption: p.defaultRiceOption || seed.defaultRiceOption,
        };
      });
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS) || localStorage.getItem('zenx_orders_v1');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // Transactions
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) || localStorage.getItem('zenx_transactions_v1');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS) || localStorage.getItem('zenx_reviews_v1');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // SHG
  const [shgGroup, setShgGroup] = useState<SHGGroup>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SHG_GROUP) || localStorage.getItem('zenx_shg_group_v1');
    return saved ? JSON.parse(saved) : INITIAL_SHG_GROUP;
  });

  const [shgMembers, setShgMembers] = useState<SHGMember[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SHG_MEMBERS) || localStorage.getItem('zenx_shg_members_v1');
    return saved ? JSON.parse(saved) : INITIAL_SHG_MEMBERS;
  });

  // User Role & Lang
  const [userRole, setUserRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_ROLE) || localStorage.getItem('zenx_user_role_v1');
    return (saved as UserRole) || 'vendor';
  });

  const [userLanguage, setUserLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE) || localStorage.getItem('zenx_language_v1');
    return (saved as Language) || 'en';
  });

  // Auth
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUTH) || localStorage.getItem('zenx_auth_v1');
    return saved ? JSON.parse(saved).isAuthenticated : true;
  });

  const [userPhone, setUserPhone] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUTH) || localStorage.getItem('zenx_auth_v1');
    return saved ? JSON.parse(saved).phone : '+91 98112 45890';
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART) || localStorage.getItem('zenx_cart_v1');
    return saved ? JSON.parse(saved) : [];
  });

  // Moderation Reports
  const [reports, setReports] = useState<StoreReport[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return saved ? JSON.parse(saved) : [];
  });

  // Saved Favorite Stores for Customer
  const [favoriteStoreIds, setFavoriteStoreIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return saved ? JSON.parse(saved) : ['maa-ki-rasoi', 'sakhi-crafts'];
  });

  // Persistence effects
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STORES, JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_STORE_ID, currentStoreId);
  }, [currentStoreId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SHG_GROUP, JSON.stringify(shgGroup));
  }, [shgGroup]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SHG_MEMBERS, JSON.stringify(shgMembers));
  }, [shgMembers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER_ROLE, userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, userLanguage);
    document.documentElement.lang = userLanguage === 'hinglish' ? 'en-IN' : userLanguage;
  }, [userLanguage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ isAuthenticated, phone: userPhone }));
  }, [isAuthenticated, userPhone]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoriteStoreIds));
  }, [favoriteStoreIds]);

  // Derived
  const currentStore = stores.find(s => s.id === currentStoreId) || stores[0];
  const currentStoreProducts = products.filter(p => p.storeId === currentStore.id);
  const currentStoreReviews = reviews.filter(r => r.storeId === currentStore.id);
  const currentStoreOrders = orders.filter(o => o.storeId === currentStore.id);
  const currentStoreTransactions = transactions.filter(t => t.storeId === currentStore.id);

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Setters
  const setCurrentStoreId = (id: string) => {
    setCurrentStoreIdState(id);
  };

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    if (role === 'shg_member') {
      const shgStore = stores.find(s => s.isSHG);
      if (shgStore && currentStoreId !== shgStore.id) {
        setCurrentStoreIdState(shgStore.id);
      }
    } else if (role === 'vendor') {
      const active = stores.find(s => s.id === currentStoreId);
      if (active?.isSHG) {
        const vendorStore = stores.find(s => !s.isSHG);
        if (vendorStore) {
          setCurrentStoreIdState(vendorStore.id);
        }
      }
    }
  };

  const setUserLanguage = (lang: Language) => {
    setUserLanguageState(lang);
  };

  const login = (phone: string, role: UserRole = 'vendor') => {
    setIsAuthenticated(true);
    setUserPhone(phone);
    setUserRole(role);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const toggleFavoriteStore = (storeId: string) => {
    setFavoriteStoreIds(prev =>
      prev.includes(storeId) ? prev.filter(id => id !== storeId) : [storeId, ...prev]
    );
  };

  // Cart operations
  const getCartKey = (productId: string, selectedRice?: string) => `${productId}::${selectedRice || ''}`;

  const addToCart = (product: Product, selectedRice?: string) => {
    const effectiveRice = selectedRice ?? product.defaultRiceOption;
    const targetKey = getCartKey(product.id, effectiveRice);
    setCart(prev => {
      const existing = prev.find(item => getCartKey(item.product.id, item.selectedRice) === targetKey);
      if (existing) {
        return prev.map(item =>
          getCartKey(item.product.id, item.selectedRice) === targetKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedRice: effectiveRice }];
    });
  };

  const removeFromCart = (productId: string, selectedRice?: string) => {
    setCart(prev =>
      prev.filter(item =>
        selectedRice === undefined
          ? item.product.id !== productId
          : getCartKey(item.product.id, item.selectedRice) !== getCartKey(productId, selectedRice)
      )
    );
  };

  const updateCartQuantity = (productId: string, quantity: number, selectedRice?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedRice);
      return;
    }
    const targetKey = getCartKey(productId, selectedRice);
    setCart(prev =>
      prev.map(item =>
        (selectedRice === undefined ? item.product.id === productId : getCartKey(item.product.id, item.selectedRice) === targetKey)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Product CRUD
  const addProduct = (productData: Omit<Product, 'id'>): Product => {
    const storeCat = stores.find(s => s.id === productData.storeId)?.category || currentStore.category;
    if (productData.imageUrl) {
      persistSavedImagesForCategory(storeCat, [productData.imageUrl]);
    }
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    removeFromCart(id);
  };

  const updateProductStatus = (id: string, status: ProductStatus) => {
    updateProduct(id, { status });
  };

  // Store Management
  const createNewStore = (storeData: Partial<Store>, initialProducts: Array<Partial<Product>>): string => {
    const storeId = (storeData.name || 'my-store')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + `-${Date.now().toString().slice(-4)}`;

    const category = storeData.category || 'Home Kitchen';
    const heroMedia = getCategoryHeroMedia(category);
    const fallbackImg = getCategoryFallbackImage(category);

    const newStore: Store = {
      id: storeId,
      name: storeData.name || 'My Digital Store',
      tagline: storeData.tagline || 'Fresh & Authentic',
      category,
      ownerName: storeData.ownerName || 'Artisan Seller',
      phone: storeData.phone || userPhone || '+91 98000 00000',
      location: storeData.location || 'Local Market',
      city: storeData.city || 'India',
      logoUrl: storeData.logoUrl || heroMedia.logoUrl,
      bannerUrl: storeData.bannerUrl || heroMedia.bannerUrl,
      story: storeData.story || 'Handcrafted with authentic ingredients and care.',
      hygieneCertified: true,
      upiId: `${storeId.replace(/-/g, '')}@upi`,
      rating: 5.0,
      reviewCount: 1,
      establishedYear: new Date().getFullYear(),
      language: storeData.language || userLanguage,
      ondcEnabled: true,
      distanceKm: 1.4,
      preOrderEnabled: true,
      subscriptionPlans: ['Weekly Pack', 'Monthly Tiffin'],
      isSHG: storeData.isSHG,
      shgGroupName: storeData.shgGroupName,
    };

    const newCreatedProducts: Product[] = initialProducts.map((p, idx) => ({
      id: `prod-${storeId}-${idx + 1}`,
      storeId: storeId,
      name: p.name || `Special Item ${idx + 1}`,
      hindiName: p.hindiName,
      description: p.description || 'Special authentic item made fresh on order.',
      price: p.price || 99,
      unit: p.unit || 'piece',
      category: p.category || 'Specialties',
      imageUrl: p.imageUrl || fallbackImg,
      status: 'available',
      stockQuantity: p.stockQuantity || 20,
      isVeg: p.isVeg !== undefined ? p.isVeg : true,
      costToProduce: p.costToProduce || 45,
      rating: 5.0,
      tags: ['New Launch', 'Fresh'],
      riceOptions: p.riceOptions,
      defaultRiceOption: p.defaultRiceOption,
      i18nKey: p.i18nKey,
    }));

    const imagesToSave = [
      newStore.logoUrl,
      newStore.bannerUrl,
      ...newCreatedProducts.map(p => p.imageUrl),
    ].filter(Boolean);
    persistSavedImagesForCategory(category, imagesToSave);

    setStores(prev => [newStore, ...prev]);
    setProducts(prev => [...newCreatedProducts, ...prev]);
    setCurrentStoreIdState(storeId);

    const welcomeReview: Review = {
      id: `rev-${Date.now()}`,
      storeId: storeId,
      customerName: 'First Loyal Customer',
      rating: 5,
      comment: 'Wonderful quality and authentic local craftsmanship!',
      date: 'Just now',
      verifiedOrder: true
    };
    setReviews(prev => [welcomeReview, ...prev]);

    return storeId;
  };

  const updateStore = (id: string, updates: Partial<Store>) => {
    setStores(prev => prev.map(s => (s.id === id ? { ...s, ...updates } : s)));
  };

  const toggleStoreONDC = (id: string) => {
    setStores(prev =>
      prev.map(s => (s.id === id ? { ...s, ondcEnabled: !s.ondcEnabled } : s))
    );
  };

  // Transactions & Orders
  const recordSale = (data: {
    storeId?: string;
    amount: number;
    type: 'Cash' | 'UPI';
    customerName: string;
    customerPhone?: string;
    note: string;
    items?: OrderItem[];
    deliveryType?: 'Pickup' | 'Home Delivery';
    orderMode?: OrderMode;
    scheduledSlot?: string;
    status?: Order['status'];
  }) => {
    const targetStoreId = data.storeId || currentStoreId;
    const newTxn: Transaction = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      storeId: targetStoreId,
      amount: data.amount,
      type: data.type,
      customerName: data.customerName || 'Walk-in Customer',
      customerPhone: data.customerPhone || '',
      note: data.note || 'Direct counter sale',
      timestamp: 'Just now'
    };

    setTransactions(prev => [newTxn, ...prev]);

    if (data.items && data.items.length > 0) {
      const newOrder: Order = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        storeId: targetStoreId,
        customerName: data.customerName || 'Walk-in Customer',
        customerPhone: data.customerPhone || '',
        items: data.items,
        totalAmount: data.amount,
        paymentMethod: data.type,
        paymentStatus: 'Paid',
        status: data.status || 'Received',
        createdAt: 'Just now',
        deliveryType: data.deliveryType || 'Pickup',
        orderMode: data.orderMode || 'Instant',
        scheduledSlot: data.scheduledSlot,
      };
      setOrders(prev => [newOrder, ...prev]);
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
  };

  // Reviews & Moderation
  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Today'
    };
    setReviews(prev => {
      const next = [newRev, ...prev];
      const storeRevs = next.filter(r => r.storeId === reviewData.storeId);
      const avg = storeRevs.reduce((s, r) => s + r.rating, 0) / Math.max(1, storeRevs.length);
      setStores(sPrev =>
        sPrev.map(st =>
          st.id === reviewData.storeId
            ? { ...st, rating: Number(avg.toFixed(1)), reviewCount: st.reviewCount + 1 }
            : st
        )
      );
      return next;
    });
  };

  const replyToReview = (reviewId: string, reply: string) => {
    setReviews(prev => prev.map(r => (r.id === reviewId ? { ...r, vendorReply: reply } : r)));
  };

  const addReport = (reportData: Omit<StoreReport, 'id' | 'createdAt'>) => {
    const newReport: StoreReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      createdAt: 'Just now',
    };
    setReports(prev => [newReport, ...prev]);
  };

  // SHG actions
  const updateMemberContribution = (memberId: string, countAdded: number) => {
    setShgMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        const newCount = m.itemsContributedCount + countAdded;
        const newEarnings = m.totalEarningsShare + countAdded * 250;
        return {
          ...m,
          itemsContributedCount: newCount,
          totalEarningsShare: newEarnings,
          lastContribution: 'Just now'
        };
      }
      return m;
    }));
  };

  const recordSHGPayout = (memberId: string) => {
    setShgMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          payoutStatus: 'Paid'
        };
      }
      return m;
    }));
  };

  const addSHGMember = (memberData: Omit<SHGMember, 'id' | 'lastContribution' | 'payoutStatus'>) => {
    const newMember: SHGMember = {
      ...memberData,
      id: `shg-m-${Date.now()}`,
      lastContribution: 'Joined today',
      payoutStatus: memberData.totalEarningsShare > 0 ? 'Pending' : 'Paid',
    };
    setShgMembers(prev => [newMember, ...prev]);
    setShgGroup(prev => ({ ...prev, totalMembers: prev.totalMembers + 1 }));
  };

  const resetToDefaultData = () => {
    setStores(INITIAL_STORES);
    setCurrentStoreIdState('maa-ki-rasoi');
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setTransactions(INITIAL_TRANSACTIONS);
    setReviews(INITIAL_REVIEWS);
    setReports([]);
    setFavoriteStoreIds(['maa-ki-rasoi', 'sakhi-crafts']);
    setShgGroup(INITIAL_SHG_GROUP);
    setShgMembers(INITIAL_SHG_MEMBERS);
    setCart([]);
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  };

  return (
    <AppContext.Provider
      value={{
        stores,
        currentStoreId,
        currentStore,
        setCurrentStoreId,
        products,
        currentStoreProducts,
        orders,
        currentStoreOrders,
        transactions,
        currentStoreTransactions,
        reviews,
        currentStoreReviews,
        reports,
        favoriteStoreIds,
        toggleFavoriteStore,
        shgGroup,
        shgMembers,
        userRole,
        setUserRole,
        userLanguage,
        setUserLanguage,
        isAuthenticated,
        userPhone,
        login,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductStatus,
        createNewStore,
        updateStore,
        toggleStoreONDC,
        recordSale,
        updateOrderStatus,
        addReview,
        replyToReview,
        addReport,
        updateMemberContribution,
        recordSHGPayout,
        addSHGMember,
        resetToDefaultData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
