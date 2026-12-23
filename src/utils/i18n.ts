import { BusinessCategory, Language, Order, ProductStatus, UserRole } from '../types';

export interface UIStrings {
  common: {
    brandNameFirst: string;
    brandNameSecond: string;
    tagline: string;
    save: string;
    cancel: string;
    back: string;
    next: string;
    clear: string;
    copy: string;
    copied: string;
    search: string;
    all: string;
    add: string;
    edit: string;
    delete: string;
    print: string;
    share: string;
    close: string;
    apply: string;
    update: string;
    loading: string;
    viewAll: string;
    openStorefront: string;
    storeQR: string;
    addProduct: string;
    greeting: string;
    verified: string;
    vegOnly: string;
    pureVeg: string;
    pickup: string;
    homeDelivery: string;
    cash: string;
    upi: string;
    demoNoteTitle: string;
    demoNoteBodyStart: string;
    demoNoteBodyMid: string;
    demoNoteBodyEnd: string;
    dismiss: string;
    justNow: string;
    noResults: string;
    resetFilters: string;
    backToLanding: string;
  };
  roles: {
    vendor: string;
    customer: string;
    shg_member: string;
    vendorDesc: string;
    customerDesc: string;
    shgDesc: string;
    activeViewMode: string;
  };
  nav: {
    home: string;
    explore: string;
    howItWorks: string;
    vendorDashboard: string;
    customerDashboard: string;
    shgDashboard: string;
    createStoreCta: string;
    viewStorefront: string;
    switchStore: string;
    generateNewStore: string;
    aiStoreGenerator: string;
    loginSwitchAccount: string;
    changeLanguage: string;
    activeCart: string;
    browseSellers: string;
  };
  sidebar: {
    vendorSection: string;
    customerSection: string;
    shgSection: string;
    overview: string;
    aiGenerator: string;
    voiceBadge: string;
    inventory: string;
    pricing: string;
    sales: string;
    shg: string;
    shgBadge: string;
    reviews: string;
    credit: string;
    guidance: string;
    guideBadge: string;
    customerHome: string;
    customerOrders: string;
    customerFavorites: string;
    exploreSellers: string;
    featuredStore: string;
    shgOverview: string;
    shgCatalog: string;
    shgSales: string;
    shgCredit: string;
    shgGuidance: string;
    openLiveStorefront: string;
    switchAccount: string;
  };
  footer: {
    description: string;
    voiceBadge: string;
    ondcBadge: string;
    svanidhiBadge: string;
    platformHeading: string;
    cooperativeHeading: string;
    supportHeading: string;
    supportDesc: string;
    helpline: string;
    helplineSub: string;
    copyright: string;
    madeWith: string;
    madeFor: string;
    links: {
      generator: string;
      vendorDashboard: string;
      customerDashboard: string;
      inventory: string;
      pricing: string;
      sales: string;
      shg: string;
      credit: string;
      guidance: string;
      reviews: string;
      explore: string;
      sampleStore: string;
    };
  };
  landing: {
    heroBadge: string;
    heroTitleStart: string;
    heroTitleHighlight: string;
    heroSub: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    showcaseClothing: string;
    showcasePottery: string;
    showcaseKitchen: string;
    howItWorksBadge: string;
    howItWorksTitle: string;
    howItWorksSub: string;
    steps: Array<{ title: string; desc: string }>;
    ecosystemBadge: string;
    ecosystemTitle: string;
    ecosystemSub: string;
    tryFeature: string;
    features: Array<{ title: string; desc: string }>;
    impactBadge: string;
    impactTitle: string;
    impactDesc: string;
    impactStat1Desc: string;
    impactStat2Desc: string;
    testimonialRole: string;
    testimonialQuote: string;
    verifiedVendor: string;
    viewSampleStore: string;
    ctaTitle: string;
    ctaSub: string;
    ctaLaunch: string;
    ctaDemo: string;
    catSubtitles: Record<BusinessCategory, string>;
  };
  auth: {
    title: string;
    subtitle: string;
    selectProfileType: string;
    mobileNumber: string;
    preferredLang: string;
    sendOtp: string;
    sendingOtp: string;
    enterOtpTitle: string;
    sentTo: string;
    autoFillDemo: string;
    verifyContinue: string;
    verifying: string;
    changeNumber: string;
    alreadySignedIn: string;
    switchOrLogout: string;
    signOut: string;
  };
  explore: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    gridView: string;
    mapView: string;
    allDistances: string;
    within2km: string;
    within3km: string;
    within5km: string;
    simulatedMapTitle: string;
    simulatedMapSub: string;
    simulatedRadarBadge: string;
    youAreHere: string;
    hygieneVerified: string;
    shgBadge: string;
    ondcLive: string;
    awaySuffix: string;
    visitStore: string;
    saveStore: string;
    savedStore: string;
    noStoresFound: string;
  };
  storefront: {
    browseOthers: string;
    hygieneVerified: string;
    shgCollective: string;
    reviewsSuffix: string;
    estPrefix: string;
    chatWhatsApp: string;
    scanQrUpi: string;
    aboutVendor: string;
    preOrderReady: string;
    searchMenuPlaceholder: string;
    itemsShowing: string;
    addToCart: string;
    soldOut: string;
    tomorrowOnly: string;
    reviewsTitle: string;
    writeReview: string;
    vendorReplyLabel: string;
    reportStore: string;
    viewCart: string;
    itemsLabel: string;
    submitReviewTitle: string;
    yourName: string;
    ratingLabel: string;
    yourReview: string;
    submitReviewBtn: string;
    reportTitle: string;
    reportReason: string;
    reportDetails: string;
    submitReportBtn: string;
    linkCopied: string;
    reviewPosted: string;
    reportSubmitted: string;
    savedToast: string;
    removedToast: string;
  };
  cart: {
    title: string;
    orderPlacedTitle: string;
    orderPlacedSub: string;
    scanPayTitle: string;
    scanPaySub: string;
    simulatePaidBtn: string;
    backToSummary: string;
    emptyTitle: string;
    emptySub: string;
    contactDeliveryHeading: string;
    orderModeLabel: string;
    instant: string;
    preOrder: string;
    weeklySub: string;
    monthlyTiffin: string;
    pickupSlotLabel: string;
    yourNamePlaceholder: string;
    phonePlaceholder: string;
    addressPlaceholder: string;
    totalPayable: string;
    orderWhatsAppBtn: string;
    payUpiBtn: string;
  };
  qr: {
    subtitle: string;
    badge: string;
    upiLabel: string;
    hint: string;
    printBtn: string;
    closeBtn: string;
  };
  voice: {
    listening: string;
    tapToRecord: string;
    speakHint: string;
    quickTestTitle: string;
    quickTestBadge: string;
    transcriptLabel: string;
    savedInDraft: string;
    placeholder: string;
    presets: {
      homeKitchenTitle: string;
      streetFoodTitle: string;
      shgCraftsTitle: string;
    };
  };
  generator: {
    badge: string;
    title: string;
    subtitle: string;
    stepOf: string;
    steps: [string, string, string, string, string];
    step1Title: string;
    step1Sub: string;
    businessNameLabel: string;
    businessNameOptional: string;
    businessNamePlaceholder: string;
    ownerNameLabel: string;
    ownerNamePlaceholder: string;
    categoryLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    prefLangLabel: string;
    continueStep2: string;
    step2Title: string;
    step2Sub: string;
    photosSelected: string;
    uploadPhoto: string;
    orClickPreset: string;
    savedImagesHeading: string;
    categoryPresetsHeading: string;
    continueStep3: string;
    step3Title: string;
    step3Sub: string;
    voiceSavedToast: string;
    generateBtn: string;
    generatingBtn: string;
    synthesizingTitle: string;
    stages: [string, string, string, string];
    aiGeneratedBadge: string;
    regenerate: string;
    storyLabel: string;
    catalogHeading: string;
    suggestedPriceLabel: string;
    estProfitLabel: string;
    adjustVoiceBtn: string;
    publishBtn: string;
    liveTitle: string;
    liveSub: string;
    scanToOrderPay: string;
    poweredBy: string;
    copyLink: string;
    openPublicStore: string;
    goToVendorDash: string;
    resetDraft: string;
  };
  vendorDashboard: {
    onlineBadge: string;
    welcomeSub: string;
    recordSaleBtn: string;
    showQrBtn: string;
    totalSales: string;
    weeklyGrowth: string;
    todayOrders: string;
    activeLabel: string;
    deliveredLabel: string;
    activeProducts: string;
    liveCatalogItems: string;
    outOfStockNotice: string;
    storeViews: string;
    qrClicks: string;
    ondcTitle: string;
    ondcLiveDesc: string;
    ondcPausedDesc: string;
    ondcLive: string;
    ondcEnable: string;
    revenueChartTitle: string;
    last7Days: string;
    incomingOrdersTitle: string;
    noOrdersYet: string;
    markNextPrefix: string;
    quickAlertsTitle: string;
    stockAlertTitle: string;
    allStockedTitle: string;
    allStockedSub: string;
    manageInventory: string;
    fssaiChecklistTitle: string;
    fssaiChecklistSub: string;
    openGuide: string;
    recordSaleModalTitle: string;
    amountLabel: string;
    paymentMethodLabel: string;
    customerNameLabel: string;
    notesLabel: string;
    saveSaleBtn: string;
  };
  customerDashboard: {
    badge: string;
    title: string;
    subtitle: string;
    totalOrders: string;
    activeOrders: string;
    savedStores: string;
    cartItems: string;
    exploreCta: string;
    openCartCta: string;
    liveOrdersTitle: string;
    liveOrdersSub: string;
    noOrdersTitle: string;
    noOrdersSub: string;
    browseNearbyBtn: string;
    reorderBtn: string;
    visitStoreBtn: string;
    chatVendorBtn: string;
    savedStoresTitle: string;
    savedStoresSub: string;
    noSavedTitle: string;
    noSavedSub: string;
    discoverStoresTitle: string;
    discoverStoresSub: string;
    removeSaved: string;
    reorderedToast: string;
    orderModeLabel: string;
    fulfillmentLabel: string;
    paymentLabel: string;
  };
  shgDashboard: {
    badge: string;
    leaderPrefix: string;
    govRegistered: string;
    addMemberBtn: string;
    activeWomen: string;
    activeContributorsSub: string;
    sharedProduction: string;
    unitsSuffix: string;
    sharedCatalogSub: string;
    distributedEarnings: string;
    paidDirectSub: string;
    revolvingBalance: string;
    reservedBulkSub: string;
    ledgerTitle: string;
    ledgerSub: string;
    pendingPayouts: string;
    colMember: string;
    colSkill: string;
    colItems: string;
    colShare: string;
    colStatus: string;
    colActions: string;
    logWorkBtn: string;
    payOutBtn: string;
    paidBtn: string;
    addContribTitle: string;
    unitsAddedLabel: string;
    saveContribBtn: string;
    payoutConfirmTitle: string;
    payoutConfirmSub: string;
    confirmPayoutBtn: string;
    addMemberTitle: string;
    memberNameLabel: string;
    roleLabel: string;
    phoneLabel: string;
    skillLabel: string;
    saveMemberBtn: string;
  };
  inventory: {
    badge: string;
    title: string;
    subtitle: string;
    viewPublicMenu: string;
    addNewItem: string;
    speakStockUpdate: string;
    listening: string;
    voicePlaceholder: string;
    searchPlaceholder: string;
    allStatuses: string;
    colProduct: string;
    colCategory: string;
    colPrice: string;
    colMargin: string;
    colStock: string;
    colStatus: string;
    colActions: string;
    profitPerUnit: string;
    modalAddTitle: string;
    modalEditTitle: string;
    itemNameEn: string;
    itemNameLocal: string;
    descLabel: string;
    sellingPrice: string;
    costPrice: string;
    unitLabel: string;
    categoryLabel: string;
    stockQtyLabel: string;
    photoUrlLabel: string;
    savedAndCategoryPhotos: string;
    pureVegLabel: string;
    updateBtn: string;
    addBtn: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    section1Title: string;
    batchSizePrefix: string;
    unitsSuffix: string;
    productNameLabel: string;
    batchOutputLabel: string;
    ingredientsCostLabel: string;
    labourHeading: string;
    timeSpentLabel: string;
    hourlyWageLabel: string;
    packagingLabel: string;
    fuelLabel: string;
    marginHeading: string;
    suggestedPriceTitle: string;
    suggestedLabel: string;
    perUnitSuffix: string;
    costPerUnit: string;
    profitPerUnit: string;
    batchProfit: string;
    breakdownTitle: string;
  };
  sales: {
    badge: string;
    title: string;
    subtitle: string;
    exportCsv: string;
    recordNewSale: string;
    totalRevenue: string;
    upiCollection: string;
    cashCounter: string;
    avgTicket: string;
    weeklyChartTitle: string;
    splitChartTitle: string;
    ledgerTitle: string;
    searchPlaceholder: string;
    allTypes: string;
    colTxnId: string;
    colCustomer: string;
    colMethod: string;
    colAmount: string;
    colTime: string;
  };
  reviews: {
    badge: string;
    title: string;
    subtitle: string;
    simulateBtn: string;
    basedOnPrefix: string;
    verifiedReviewsSuffix: string;
    topVendorBadge: string;
    distributionTitle: string;
    allRatings: string;
    aiAutoReply: string;
    replyPlaceholder: string;
    sendReply: string;
    replyBtn: string;
    modalTitle: string;
    postReviewBtn: string;
  };
  credit: {
    badge: string;
    title: string;
    subtitle: string;
    checkEligibilityBtn: string;
    scoreLabel: string;
    gradeLabel: string;
    scoreDesc: string;
    estCapacity: string;
    eligStatus: string;
    preQualified: string;
    indicatorsTitle: string;
    chartTitle: string;
    schemesTitle: string;
    maxLimit: string;
    interestRate: string;
    applyScheme: string;
    modalTitle: string;
  };
  guidance: {
    badge: string;
    titlePrefix: string;
    subtitle: string;
    complianceLabel: string;
    readySuffix: string;
    tab1: string;
    tab2: string;
    tab3: string;
    fssaiTitle: string;
    fssaiSub: string;
    officialPortal: string;
    qrRecommendation: string;
    goldenRuleTag: string;
    goldenRuleTitle: string;
    goldenRuleSub: string;
    helplineLabel: string;
    dialLabel: string;
    checkSafeAction: string;
  };
}

const CATEGORIES_I18N: Record<Language, Record<BusinessCategory, string>> = {
  en: {
    'Street Food': 'Street Food',
    'Home Kitchen': 'Home Kitchen',
    'Pickles & Spices': 'Pickles & Spices',
    'Handicrafts & Art': 'Handicrafts & Art',
    'Bakery & Sweets': 'Bakery & Sweets',
    'Traditional Clothing': 'Traditional Clothing',
  },
  hi: {
    'Street Food': 'स्ट्रीट फूड (ठेला)',
    'Home Kitchen': 'होम किचन (टिफिन)',
    'Pickles & Spices': 'अचार और मसाले',
    'Handicrafts & Art': 'हस्तशिल्प और कला',
    'Bakery & Sweets': 'बेकरी और मिठाई',
    'Traditional Clothing': 'पारंपरिक वस्त्र',
  },
  hinglish: {
    'Street Food': 'Street Food (Thela)',
    'Home Kitchen': 'Home Kitchen (Tiffin)',
    'Pickles & Spices': 'Achaar & Masale',
    'Handicrafts & Art': 'Handicrafts & Mitti Art',
    'Bakery & Sweets': 'Bakery & Mithai',
    'Traditional Clothing': 'Handloom & Kapde',
  },
  mr: {
    'Street Food': 'स्ट्रीट फूड (गाडी)',
    'Home Kitchen': 'घरगुती स्वयंपाकघर',
    'Pickles & Spices': 'लोणची व मसाले',
    'Handicrafts & Art': 'हस्तकला व मातीकाम',
    'Bakery & Sweets': 'बेकरी व मिठाई',
    'Traditional Clothing': 'पारंपारिक वस्त्रे',
  },
  ta: {
    'Street Food': 'தெரு உணவு',
    'Home Kitchen': 'வீட்டு சமையலறை',
    'Pickles & Spices': 'ஊறுகாய் & மசாலா',
    'Handicrafts & Art': 'கைவினைப் பொருட்கள்',
    'Bakery & Sweets': 'பேக்கரி & இனிப்புகள்',
    'Traditional Clothing': 'பாரம்பரிய ஆடைகள்',
  },
};

const ORDER_STATUS_I18N: Record<Language, Record<Order['status'], string>> = {
  en: { Received: 'Received', Preparing: 'Preparing', Ready: 'Ready', Delivered: 'Delivered' },
  hi: { Received: 'प्राप्त हुआ', Preparing: 'तैयार हो रहा है', Ready: 'तैयार है', Delivered: 'डिलीवर हुआ' },
  hinglish: { Received: 'Order Mila', Preparing: 'Ban Raha Hai', Ready: 'Ready Hai', Delivered: 'Deliver Ho Gaya' },
  mr: { Received: 'मिळाले', Preparing: 'तयार होत आहे', Ready: 'तयार आहे', Delivered: 'पोहोचवले' },
  ta: { Received: 'பெறப்பட்டது', Preparing: 'தயாராகிறது', Ready: 'தயார்', Delivered: 'வழங்கப்பட்டது' },
};

const PRODUCT_STATUS_I18N: Record<Language, Record<ProductStatus, string>> = {
  en: { available: 'Available', sold_out: 'Sold Out', tomorrow_only: 'Tomorrow' },
  hi: { available: 'उपलब्ध', sold_out: 'समाप्त', tomorrow_only: 'कल मिलेगा' },
  hinglish: { available: 'Available', sold_out: 'Khatam', tomorrow_only: 'Kal Milega' },
  mr: { available: 'उपलब्ध', sold_out: 'संपले', tomorrow_only: 'उद्या उपलब्ध' },
  ta: { available: 'கிடைக்கும்', sold_out: 'தீர்ந்தது', tomorrow_only: 'நாளை மட்டும்' },
};

const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    common: {
      brandNameFirst: 'GHAR',
      brandNameSecond: 'BAZAAR',
      tagline: 'Speak Once, Ready to Sell',
      save: 'Save',
      cancel: 'Cancel',
      back: 'Back',
      next: 'Next',
      clear: 'Clear',
      copy: 'Copy',
      copied: 'Copied!',
      search: 'Search',
      all: 'All',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      print: 'Print',
      share: 'Share',
      close: 'Close',
      apply: 'Apply',
      update: 'Update',
      loading: 'Loading...',
      viewAll: 'View All',
      openStorefront: 'Open Storefront',
      storeQR: 'Store QR',
      addProduct: 'Add Product',
      greeting: 'Namaste',
      verified: 'Verified',
      vegOnly: 'Pure Veg Only',
      pureVeg: 'Pure Vegetarian',
      pickup: 'Self Pickup',
      homeDelivery: 'Home Delivery',
      cash: 'Cash',
      upi: 'UPI',
      demoNoteTitle: 'Prototype Demonstration:',
      demoNoteBodyStart: 'uses client-side simulation. In production, this connects to',
      demoNoteBodyMid: 'and',
      demoNoteBodyEnd: 'No real funds or personal data are transmitted.',
      dismiss: 'Dismiss note',
      justNow: 'Just now',
      noResults: 'No matching items found.',
      resetFilters: 'Reset Filters',
      backToLanding: 'Back to Landing Page',
    },
    roles: {
      vendor: 'Vendor',
      customer: 'Customer',
      shg_member: 'SHG',
      vendorDesc: 'Thela / Kitchen',
      customerDesc: 'Order Local',
      shgDesc: 'Collective',
      activeViewMode: 'Active Dashboard:',
    },
    nav: {
      home: 'Home',
      explore: 'Explore Businesses',
      howItWorks: 'How It Works',
      vendorDashboard: 'Vendor Dashboard',
      customerDashboard: 'Customer Dashboard',
      shgDashboard: 'SHG Dashboard',
      createStoreCta: 'Create My Store',
      viewStorefront: 'View Storefront',
      switchStore: 'Switch Store',
      generateNewStore: '+ Generate New AI Store',
      aiStoreGenerator: 'AI Store Generator',
      loginSwitchAccount: 'Login / Switch Account',
      changeLanguage: 'Change Language',
      activeCart: 'Cart',
      browseSellers: 'Browse Sellers',
    },
    sidebar: {
      vendorSection: 'Vendor Operations',
      customerSection: 'Customer Hub',
      shgSection: 'SHG Cooperative Ops',
      overview: 'Overview',
      aiGenerator: 'AI Store Generator',
      voiceBadge: 'Voice',
      inventory: 'Inventory & Stock',
      pricing: 'Pricing Assistant',
      sales: 'Sales & UPI Tracker',
      shg: 'SHG Management',
      shgBadge: 'SHG',
      reviews: 'Reviews & Feedback',
      credit: 'Credit Readiness',
      guidance: 'FSSAI & Fraud Guide',
      guideBadge: 'Guide',
      customerHome: 'My Orders & Hub',
      customerOrders: 'Order Tracking',
      customerFavorites: 'Saved Sellers',
      exploreSellers: 'Explore Local Sellers',
      featuredStore: 'Visit Current Store',
      shgOverview: 'SHG Ledger & Payouts',
      shgCatalog: 'Collective Catalog',
      shgSales: 'Group Sales & UPI',
      shgCredit: 'SHG-Bank Credit',
      shgGuidance: 'SHG & FSSAI Guide',
      openLiveStorefront: 'Open Live Storefront',
      switchAccount: 'Switch Mobile Account',
    },
    footer: {
      description: 'Empowering India’s handloom weavers, clay potters, pickle makers, home kitchens, street stalls, bakers, and Self-Help Groups (SHGs) across all categories.',
      voiceBadge: 'Voice-First AI',
      ondcBadge: 'ONDC-Ready Architecture',
      svanidhiBadge: 'PM SVANidhi Aligned',
      platformHeading: 'Platform',
      cooperativeHeading: 'Cooperative & Credit',
      supportHeading: 'Support & Languages',
      supportDesc: 'Available in English, Hindi, Hinglish, Marathi, and Tamil. Designed for low-bandwidth networks and everyday smartphones.',
      helpline: 'Helpline: 1800-GHAR-BAZAAR',
      helplineSub: 'Toll-free voice assistance for vendors',
      copyright: 'Ghar Bazaar. Built for Indian Micro-Entrepreneurs with pride.',
      madeWith: 'Made with',
      madeFor: 'for Digital India & Hyperlocal Sellers',
      links: {
        generator: 'AI Store Generator',
        vendorDashboard: 'Vendor Dashboard',
        customerDashboard: 'Customer Dashboard',
        inventory: 'Inventory Manager',
        pricing: 'Fair Pricing Calculator',
        sales: 'Sales & UPI Tracker',
        shg: 'SHG Member Ledger',
        credit: 'Credit Readiness Score',
        guidance: 'FSSAI & Fraud Guidance',
        reviews: 'Customer Reviews',
        explore: 'Explore Local Sellers',
        sampleStore: 'Sample Storefront',
      },
    },
    landing: {
      heroBadge: 'Next-Gen Hyperlocal Commerce for Bharat',
      heroTitleStart: 'Your Business',
      heroTitleHighlight: 'Deserves to Be Seen.',
      heroSub: 'Turn your street stall, home kitchen, or handmade products into a digital business in minutes.',
      heroCtaPrimary: 'Create My Store Free',
      heroCtaSecondary: 'Explore Local Businesses',
      stat1Val: '3 Mins',
      stat1Label: 'From Voice to Storefront',
      stat2Val: '0%',
      stat2Label: 'Platform Commission',
      stat3Val: '₹0',
      stat3Label: 'Setup Cost for Vendors',
      showcaseClothing: 'Traditional Clothing • Handloom',
      showcasePottery: 'Clay Pottery & Decor',
      showcaseKitchen: 'Home Kitchen & Thalis',
      howItWorksBadge: 'Frictionless Onboarding',
      howItWorksTitle: 'How It Works in 4 Simple Steps',
      howItWorksSub: 'Designed for first-time digital vendors, artisans, weavers, bakers, and women self-help groups. No coding, no complicated forms.',
      steps: [
        { title: 'Upload Product Photos', desc: 'Take 3–5 quick photos from your mobile camera of your sarees, pottery, dishes, spices, or sweets.' },
        { title: 'Speak in Your Language', desc: 'Press the mic and record a 60-second voice note in English, Hindi, Marathi, or Tamil describing what you sell.' },
        { title: 'Generate Digital Store', desc: 'AI instantly crafts your brand name, tagline, bilingual product catalog, and fair pricing.' },
        { title: 'Share QR & Start Selling', desc: 'Print your QR standee for your stall or studio, share on WhatsApp, and receive direct orders and UPI.' },
      ],
      ecosystemBadge: 'Complete Ecosystem',
      ecosystemTitle: 'Everything an Offline Vendor Needs to Scale',
      ecosystemSub: 'Purpose-built tools designed for weavers, potters, street commerce, home kitchens, and rural artisanal clusters.',
      tryFeature: 'Try Feature',
      features: [
        { title: 'AI-Powered Branding', desc: 'Generate brand names, taglines, bilingual product labels, and packaging ideas automatically.' },
        { title: 'Voice-First Management', desc: 'Speak quick stock updates to mark items available, sold out, or tomorrow-only without typing.' },
        { title: 'Smart Inventory', desc: 'One-click toggles for Available, Sold Out, or Tomorrow Only. Syncs instantly to customer storefronts.' },
        { title: 'Fair Pricing Assistant', desc: 'Input material, ingredient, labour, and packaging costs. Calculate sustainable profit margins easily.' },
        { title: 'Digital Payments & Tracking', desc: 'Record cash and UPI sales seamlessly with daily ledger charts and revenue splits.' },
        { title: 'SHG Cooperative Hub', desc: 'Manage women collective members, shared inventory, pooled orders, and transparent payouts.' },
        { title: 'Customer Reviews', desc: 'Build trust with verified star ratings and reply smoothly to loyal buyers.' },
        { title: 'Credit Readiness & FSSAI', desc: 'Turn daily sales logs into PM SVANidhi & MUDRA eligibility, plus FSSAI & UPI fraud safety.' },
      ],
      impactBadge: 'Real Grassroots Impact',
      impactTitle: 'Empowering India’s Unsung Entrepreneurs',
      impactDesc: 'Over 63 million micro-enterprises drive India’s economy, yet 90% remain unsearchable online. Ghar Bazaar bridges this divide with voice-first identity, zero-commission storefronts, and credit readiness.',
      impactStat1Desc: 'Women-led home kitchens & SHG artisan sellers',
      impactStat2Desc: 'Average monthly sales increase after QR ordering',
      testimonialRole: 'Founder, Maa Ki Rasoi (Ghaziabad)',
      testimonialQuote: 'Earlier only 4 nearby neighbors knew about my kitchen. On Ghar Bazaar, I spoke one 2-minute voice note and got my storefront and QR ready. Today over 35 office workers order lunch daily on WhatsApp!',
      verifiedVendor: 'Verified Vendor on Ghar Bazaar',
      viewSampleStore: 'View Anjali’s Store',
      ctaTitle: 'Ready to Turn Your Business Digital?',
      ctaSub: 'No credit card, no heavy app download required. Just your phone and voice.',
      ctaLaunch: 'Launch My Store Now',
      ctaDemo: 'Open Vendor Console',
      catSubtitles: {
        'Traditional Clothing': 'Handloom Sarees & Stoles',
        'Handicrafts & Art': 'Clay Pottery & Decor',
        'Pickles & Spices': 'Sun-Dried Masalas & Pickles',
        'Home Kitchen': 'Fresh Daily Meals',
        'Street Food': 'Chaat, Samosa & Chai',
        'Bakery & Sweets': 'Desi Ghee Sweets & Bakes',
      },
    },
    auth: {
      title: 'Welcome to Ghar Bazaar',
      subtitle: 'Sign in with your mobile number to access your dashboard or manage orders.',
      selectProfileType: 'Select Your Profile Type*',
      mobileNumber: 'Mobile Number (WhatsApp Linked)*',
      preferredLang: 'Preferred App Language',
      sendOtp: 'Get OTP',
      sendingOtp: 'Sending OTP...',
      enterOtpTitle: 'Verify Mobile OTP',
      sentTo: '6-digit code sent to',
      autoFillDemo: 'Auto-fill Demo OTP (123456)',
      verifyContinue: 'Verify & Enter Dashboard',
      verifying: 'Verifying...',
      changeNumber: 'Change Mobile Number',
      alreadySignedIn: 'Signed in as',
      switchOrLogout: 'Choose a profile above to switch dashboard or sign out.',
      signOut: 'Sign Out',
    },
    explore: {
      badge: 'Discover Authentic Local Sellers',
      title: 'Explore Hyperlocal Businesses & Home Kitchens',
      subtitle: 'Support street food carts, home kitchens, potters, weavers, and women artisan collectives directly with zero commission.',
      searchPlaceholder: 'Search by store name, product, city, or neighborhood...',
      gridView: 'Grid View',
      mapView: 'Simulated Map',
      allDistances: 'All Distances',
      within2km: 'Within 2 km',
      within3km: 'Within 3 km',
      within5km: 'Within 5 km',
      simulatedMapTitle: 'Simulated Hyperlocal Radius Map',
      simulatedMapSub: 'Click any seller marker on the radar to view their profile.',
      simulatedRadarBadge: 'Simulated Radar View',
      youAreHere: 'You Are Here',
      hygieneVerified: 'Hygiene Verified',
      shgBadge: 'SHG Collective',
      ondcLive: 'ONDC Live',
      awaySuffix: 'km away',
      visitStore: 'Visit Storefront',
      saveStore: 'Save Store',
      savedStore: 'Saved',
      noStoresFound: 'No matching businesses found in this filter.',
    },
    storefront: {
      browseOthers: 'Browse other local sellers',
      hygieneVerified: 'Hygiene Verified',
      shgCollective: 'Women SHG Collective',
      reviewsSuffix: 'customer reviews',
      estPrefix: 'Est.',
      chatWhatsApp: 'Chat on WhatsApp',
      scanQrUpi: 'Scan QR / UPI',
      aboutVendor: 'About The Seller & Our Story',
      preOrderReady: 'Pre-Orders & Subscriptions Available',
      searchMenuPlaceholder: 'Search products or dishes...',
      itemsShowing: 'items available',
      addToCart: 'Add',
      soldOut: 'Sold Out',
      tomorrowOnly: 'Tomorrow Only',
      reviewsTitle: 'Customer Reviews',
      writeReview: 'Write a Review',
      vendorReplyLabel: 'Seller Reply:',
      reportStore: 'Report Quality / Hygiene Issue',
      viewCart: 'View Cart & Checkout',
      itemsLabel: 'items',
      submitReviewTitle: 'Share Your Experience',
      yourName: 'Your Name*',
      ratingLabel: 'Rating',
      yourReview: 'Your Review*',
      submitReviewBtn: 'Post Review',
      reportTitle: 'Report Store Concern',
      reportReason: 'Reason',
      reportDetails: 'Additional Details',
      submitReportBtn: 'Submit Report',
      linkCopied: 'Store link copied to clipboard!',
      reviewPosted: 'Thank you! Your review is now live.',
      reportSubmitted: 'Report submitted for quality review.',
      savedToast: 'Added to your Saved Sellers!',
      removedToast: 'Removed from Saved Sellers.',
    },
    cart: {
      title: 'Your Order Cart',
      orderPlacedTitle: 'Order Placed Successfully!',
      orderPlacedSub: 'The seller has received your order and you can track it in Customer Dashboard.',
      scanPayTitle: 'Scan & Pay',
      scanPaySub: 'Scan with Google Pay, PhonePe, Paytm, or BHIM UPI',
      simulatePaidBtn: 'Confirm UPI Payment (Demo)',
      backToSummary: 'Back to Order Summary',
      emptyTitle: 'Your cart is empty',
      emptySub: 'Add fresh items from the storefront catalog to get started.',
      contactDeliveryHeading: 'Your Contact & Delivery',
      orderModeLabel: 'Order Schedule Mode',
      instant: 'Instant',
      preOrder: 'Pre-Order',
      weeklySub: 'Weekly Pack',
      monthlyTiffin: 'Monthly Plan',
      pickupSlotLabel: 'Preferred Time Slot',
      yourNamePlaceholder: 'Your Name (Optional)',
      phonePlaceholder: 'Mobile Number (Optional)',
      addressPlaceholder: 'Delivery Address / Landmark',
      totalPayable: 'Total Payable',
      orderWhatsAppBtn: 'Order via WhatsApp',
      payUpiBtn: 'Pay Directly via UPI QR',
    },
    qr: {
      subtitle: 'Customer Digital QR Standee',
      badge: 'Scan to Order on WhatsApp & Pay UPI',
      upiLabel: 'UPI',
      hint: 'Place this QR at your counter, cart, or product packaging. Customers scan without installing any app!',
      printBtn: 'Print Standee',
      closeBtn: 'Close',
    },
    voice: {
      listening: 'Listening... Speak naturally in your chosen language',
      tapToRecord: 'Tap Mic to Record Your Business Story',
      speakHint: 'Describe what you sell, key ingredients or craft, prices, and neighborhood.',
      quickTestTitle: 'Quick Test: Category Voice Presets',
      quickTestBadge: '1-Click Voice Simulation',
      transcriptLabel: 'Voice Transcript (Saved Automatically — Editable)',
      savedInDraft: 'Saved in draft',
      placeholder: 'Describe your business, specialty items, prices, and story...',
      presets: {
        homeKitchenTitle: 'Home Kitchen Sample',
        streetFoodTitle: 'Street Food Sample',
        shgCraftsTitle: 'Women SHG Craft Sample',
      },
    },
    generator: {
      badge: 'Voice-First AI Store Builder',
      title: 'Speak Once, Get a Ready-to-Sell Brand',
      subtitle: 'Transform your cart, home kitchen, or handmade craft into a digital store in 5 easy steps.',
      stepOf: 'Step',
      steps: ['1. Details', '2. Photos', '3. Voice Note', '4. AI Branding', '5. Publish & QR'],
      step1Title: 'Step 1: Your Business Profile',
      step1Sub: 'Enter basic details. Select your category so photos and templates match your business.',
      businessNameLabel: 'Business Name',
      businessNameOptional: '(Optional — AI can generate)',
      businessNamePlaceholder: 'e.g. Sharma Ji Famous Snacks',
      ownerNameLabel: 'Owner / Artisan Name*',
      ownerNamePlaceholder: 'e.g. Ram Prasad Sharma',
      categoryLabel: 'Business Category*',
      locationLabel: 'Location & Market*',
      locationPlaceholder: 'e.g. Chandni Chowk, Delhi',
      prefLangLabel: 'Preferred Language for Voice & Customer Storefront',
      continueStep2: 'Continue to Photos (Step 2)',
      step2Title: 'Step 2: Choose 3–5 Business Photos',
      step2Sub: 'Showing category-matched samples and your previously saved images.',
      photosSelected: 'photos selected',
      uploadPhoto: 'Upload Photo',
      orClickPreset: 'or pick below',
      savedImagesHeading: 'Previously Saved Images for This Category',
      categoryPresetsHeading: 'Recommended Sample Photos for',
      continueStep3: 'Continue to Voice Note (Step 3)',
      step3Title: 'Step 3: Voice Onboarding',
      step3Sub: 'Speak into the microphone or edit below. Your voice text is saved automatically across steps.',
      voiceSavedToast: 'Voice note saved!',
      generateBtn: 'Generate My Brand with AI',
      generatingBtn: 'Generating Brand...',
      synthesizingTitle: 'Synthesizing Your Digital Brand Identity...',
      stages: [
        '1. Analyzing saved voice transcript and extracting products & prices...',
        '2. Matching category visuals and uploaded photos...',
        '3. Drafting clear descriptions and vendor story...',
        '4. Computing suggested prices and estimated profit margins...',
      ],
      aiGeneratedBadge: 'AI Brand Identity Generated (Editable)',
      regenerate: 'Regenerate',
      storyLabel: 'Generated Vendor Story (Editable):',
      catalogHeading: 'AI-Extracted Catalog & Fair Pricing',
      suggestedPriceLabel: 'Selling Price (₹):',
      estProfitLabel: 'Est. Profit:',
      adjustVoiceBtn: 'Back / Adjust Voice',
      publishBtn: 'Publish Store & Generate QR Standee',
      liveTitle: 'Congratulations! Your Digital Store is Live!',
      liveSub: 'Customers can scan your QR code or open your link to order directly.',
      scanToOrderPay: 'Scan to Order & Pay',
      poweredBy: 'Powered by Ghar Bazaar',
      copyLink: 'Copy Link',
      openPublicStore: 'Open Public Storefront',
      goToVendorDash: 'Go to Vendor Dashboard',
      resetDraft: 'Start New Store Draft',
    },
    vendorDashboard: {
      onlineBadge: 'Store Online & Discoverable',
      welcomeSub: 'Here is your live business summary for',
      recordSaleBtn: '+ Record Sale',
      showQrBtn: 'Show QR Standee',
      totalSales: 'Total Recorded Sales',
      weeklyGrowth: '+24% from last week',
      todayOrders: 'Store Orders',
      activeLabel: 'Active',
      deliveredLabel: 'Delivered',
      activeProducts: 'Active Products',
      liveCatalogItems: 'Live items in catalog',
      outOfStockNotice: 'marked out of stock',
      storeViews: 'Storefront Visits',
      qrClicks: 'From QR scans & links',
      ondcTitle: 'ONDC Network Discovery',
      ondcLiveDesc: 'Visible on hyperlocal discovery & ONDC buyer apps',
      ondcPausedDesc: 'Paused from network discovery — direct QR still works',
      ondcLive: 'ONDC Live',
      ondcEnable: 'Enable ONDC',
      revenueChartTitle: '7-Day Digital vs Cash Sales',
      last7Days: 'Last 7 Days',
      incomingOrdersTitle: 'Incoming Customer Orders',
      noOrdersYet: 'No orders recorded for this store yet.',
      markNextPrefix: 'Mark',
      quickAlertsTitle: 'Alerts & Next Actions',
      stockAlertTitle: 'Inventory Attention Needed',
      allStockedTitle: 'All Products In Stock',
      allStockedSub: 'Your entire catalog is ready for customer orders.',
      manageInventory: 'Manage Inventory',
      fssaiChecklistTitle: 'FSSAI & UPI Fraud Readiness',
      fssaiChecklistSub: 'Complete your ₹100 FoSCoS hygiene checklist and safety guide.',
      openGuide: 'Open Guidance Hub',
      recordSaleModalTitle: 'Record Counter Sale',
      amountLabel: 'Sale Amount (₹)*',
      paymentMethodLabel: 'Payment Method',
      customerNameLabel: 'Customer Name (Optional)',
      notesLabel: 'Item / Note (Optional)',
      saveSaleBtn: 'Save Transaction',
    },
    customerDashboard: {
      badge: 'Customer Order & Discovery Hub',
      title: 'Your Local Orders & Saved Sellers',
      subtitle: 'Track live orders from neighborhood kitchens, carts, and artisans, reorder favorites, and explore nearby stores.',
      totalOrders: 'Orders Placed',
      activeOrders: 'Active Orders',
      savedStores: 'Saved Sellers',
      cartItems: 'Items in Cart',
      exploreCta: 'Explore Local Sellers',
      openCartCta: 'Open Active Store',
      liveOrdersTitle: 'Live Order Tracking & History',
      liveOrdersSub: 'Real-time updates synced from seller dashboards.',
      noOrdersTitle: 'No orders placed yet',
      noOrdersSub: 'Browse local home kitchens, artisans, and street carts to place your first direct order.',
      browseNearbyBtn: 'Browse Local Sellers',
      reorderBtn: 'Reorder',
      visitStoreBtn: 'Visit Store',
      chatVendorBtn: 'WhatsApp',
      savedStoresTitle: 'Saved Favorite Sellers',
      savedStoresSub: 'Quick access to trusted neighborhood makers you bookmarked.',
      noSavedTitle: 'No saved sellers yet',
      noSavedSub: 'Tap Save on any storefront or explore card to bookmark your favorite local businesses.',
      discoverStoresTitle: 'Recommended Nearby Sellers',
      discoverStoresSub: 'Order direct with zero middleman fees.',
      removeSaved: 'Saved',
      reorderedToast: 'Items added to your cart!',
      orderModeLabel: 'Mode',
      fulfillmentLabel: 'Delivery',
      paymentLabel: 'Payment',
    },
    shgDashboard: {
      badge: 'NRLM & NABARD SHG Cooperative Hub',
      leaderPrefix: 'Group Leader:',
      govRegistered: 'Government Registered SHG',
      addMemberBtn: '+ Add SHG Member',
      activeWomen: 'Active Women Artisans',
      activeContributorsSub: 'Active collective contributors',
      sharedProduction: 'Shared Catalog Production',
      unitsSuffix: 'Units',
      sharedCatalogSub: 'Collective crafts & textiles',
      distributedEarnings: 'Distributed Earnings',
      paidDirectSub: 'Paid directly to members',
      revolvingBalance: 'Pooled Revolving Fund',
      reservedBulkSub: 'Reserved for bulk raw materials',
      ledgerTitle: 'Artisan Member Ledger & Transparent Payouts',
      ledgerSub: 'Earnings computed proportionally from units crafted and orders fulfilled.',
      pendingPayouts: 'Pending Payouts:',
      colMember: 'Member Name',
      colSkill: 'Specialty Skill / Role',
      colItems: 'Items Contributed',
      colShare: 'Earnings Share',
      colStatus: 'Payout Status',
      colActions: 'Actions',
      logWorkBtn: '+ Log Work',
      payOutBtn: 'Pay Out',
      paidBtn: 'Settled',
      addContribTitle: 'Log Artisan Production',
      unitsAddedLabel: 'Units Produced / Contributed*',
      saveContribBtn: 'Add to Member Ledger',
      payoutConfirmTitle: 'Confirm Jan Dhan / Bank Payout',
      payoutConfirmSub: 'Disburse pending member share directly into registered SHG member account:',
      confirmPayoutBtn: 'Confirm Payout (Demo)',
      addMemberTitle: 'Add New SHG Collective Member',
      memberNameLabel: 'Full Name*',
      roleLabel: 'Collective Role',
      phoneLabel: 'Mobile Number',
      skillLabel: 'Craft / Specialty Skill',
      saveMemberBtn: 'Add Member to Group',
    },
    inventory: {
      badge: 'Live Stock & Product Manager',
      title: 'Menu & Inventory Control',
      subtitle: 'Toggle availability with one click. Updates reflect immediately on your customer storefront.',
      viewPublicMenu: 'View Public Menu',
      addNewItem: '+ Add New Item',
      speakStockUpdate: 'Speak Stock Update',
      listening: 'Listening...',
      voicePlaceholder: 'Try: "Rajma sold out" or "Halwa available"',
      searchPlaceholder: 'Search items by name...',
      allStatuses: 'All Statuses',
      colProduct: 'Product Details',
      colCategory: 'Category',
      colPrice: 'Selling Price',
      colMargin: 'Cost & Margin',
      colStock: 'Stock Qty',
      colStatus: 'Availability Status',
      colActions: 'Actions',
      profitPerUnit: 'profit/unit',
      modalAddTitle: 'Add New Product',
      modalEditTitle: 'Edit Product',
      itemNameEn: 'Product Name*',
      itemNameLocal: 'Regional / Hindi Name (Optional)',
      descLabel: 'Description / Key Materials or Ingredients',
      sellingPrice: 'Selling Price (₹)*',
      costPrice: 'Cost to Make (₹)',
      unitLabel: 'Unit',
      categoryLabel: 'Catalog Section',
      stockQtyLabel: 'Stock Quantity',
      photoUrlLabel: 'Product Photo URL or Preset',
      savedAndCategoryPhotos: 'Quick Pick Category / Saved Photos',
      pureVegLabel: 'Pure Vegetarian / Eco-Safe Item',
      updateBtn: 'Update Product',
      addBtn: 'Add to Catalog',
    },
    pricing: {
      badge: 'Fair Micro-Enterprise Pricing Calculator',
      title: 'Intelligent Pricing & Margin Assistant',
      subtitle: 'Include ingredients, artisan labour, packaging, and fuel overhead so you never underprice your work.',
      section1Title: '1. Production Batch Costs',
      batchSizePrefix: 'Batch size:',
      unitsSuffix: 'units',
      productNameLabel: 'Product / Dish Name',
      batchOutputLabel: 'Batch Output (Units Produced)*',
      ingredientsCostLabel: 'Raw Materials / Ingredients Cost (₹)*',
      labourHeading: 'Artisan & Cooking Labour (Value Your Time)',
      timeSpentLabel: 'Time Spent (Hours)',
      hourlyWageLabel: 'Fair Hourly Rate (₹/hr)',
      packagingLabel: 'Packaging Cost (₹)',
      fuelLabel: 'Fuel, Electricity & Overhead (₹)',
      marginHeading: '2. Target Profit Margin',
      suggestedPriceTitle: 'Recommended Fair Selling Price',
      suggestedLabel: 'Suggested Price:',
      perUnitSuffix: 'per unit',
      costPerUnit: 'True Cost / Unit',
      profitPerUnit: 'Net Profit / Unit',
      batchProfit: 'Total Batch Profit',
      breakdownTitle: 'Cost Component Breakdown',
    },
    sales: {
      badge: 'Digital Ledger & Bookkeeping',
      title: 'Sales & Digital Payments',
      subtitle: 'Track daily cash and UPI receipts in one place to build verifiable business history.',
      exportCsv: 'Export CSV',
      recordNewSale: '+ Record New Sale',
      totalRevenue: 'Total Recorded Revenue',
      upiCollection: 'UPI Digital Collection',
      cashCounter: 'Counter Cash',
      avgTicket: 'Average Order Value',
      weeklyChartTitle: '7-Day UPI vs Cash Trend',
      splitChartTitle: 'Payment Method Split',
      ledgerTitle: 'Transaction Ledger',
      searchPlaceholder: 'Search customer, note, or ID...',
      allTypes: 'All Methods',
      colTxnId: 'Transaction ID',
      colCustomer: 'Customer & Note',
      colMethod: 'Method',
      colAmount: 'Amount',
      colTime: 'Time',
    },
    reviews: {
      badge: 'Reputation & Social Proof',
      title: 'Customer Reviews & Ratings',
      subtitle: 'Build neighborhood trust and respond promptly to verified customer feedback.',
      simulateBtn: '+ Add Demo Review',
      basedOnPrefix: 'Based on',
      verifiedReviewsSuffix: 'verified neighbor reviews',
      topVendorBadge: 'Top Rated Local Seller',
      distributionTitle: 'Rating Distribution',
      allRatings: 'All Ratings',
      aiAutoReply: 'Generate Polite Reply',
      replyPlaceholder: 'Write a warm reply to this customer...',
      sendReply: 'Publish Reply',
      replyBtn: 'Reply to Review',
      modalTitle: 'Post Customer Review (Demo)',
      postReviewBtn: 'Publish Review',
    },
    credit: {
      badge: 'Digital Footprint to Formal Credit',
      title: 'Credit Readiness & Micro-Loans',
      subtitle: 'Turn daily UPI & sales records into verifiable proof-of-business for collateral-free bank schemes.',
      checkEligibilityBtn: 'Check Loan Eligibility (Demo)',
      scoreLabel: 'Ghar Bazaar Financial Health Score',
      gradeLabel: 'Credit-Ready: Grade A (Low Risk)',
      scoreDesc: 'Calculated from UPI consistency, order volume, and verified customer ratings.',
      estCapacity: 'Estimated Credit Capacity:',
      eligStatus: 'Eligibility Status:',
      preQualified: 'Pre-Qualified for PM SVANidhi / NRLM',
      indicatorsTitle: 'Underwriting Proof-of-Business Indicators',
      chartTitle: '30-Day Sales Consistency Proof',
      schemesTitle: 'Eligible Government & Bank Micro-Loan Schemes',
      maxLimit: 'Max Limit:',
      interestRate: 'Interest Rate:',
      applyScheme: 'Check Eligibility',
      modalTitle: 'Credit Eligibility Summary (Demo)',
    },
    guidance: {
      badge: 'Micro-Vendor Enablement & Safety Hub',
      titlePrefix: 'Business Guidance for',
      subtitle: 'Step-by-step FSSAI registration, food-grade packaging options, and UPI fraud protection.',
      complianceLabel: 'Compliance Score',
      readySuffix: 'Ready',
      tab1: '1. FSSAI & Hygiene Guide',
      tab2: '2. Affordable Packaging',
      tab3: '3. Bank & UPI Fraud Safety',
      fssaiTitle: 'FSSAI Basic Registration Checklist (₹100/year)',
      fssaiSub: 'Required for home kitchens, street stalls, and pickle makers to unlock corporate & ONDC orders.',
      officialPortal: 'Official FoSCoS Portal',
      qrRecommendation: 'Recommended: Add your Ghar Bazaar QR sticker on every package!',
      goldenRuleTag: 'Golden Rule of Digital Payments',
      goldenRuleTitle: 'You NEVER need a UPI PIN to receive money!',
      goldenRuleSub: 'Never enter your UPI PIN, OTP, or scan an unknown QR code to receive customer payments or subsidies.',
      helplineLabel: 'Cyber Fraud Helpline',
      dialLabel: 'Dial 1930',
      checkSafeAction: 'Check Safe Action',
    },
  },

  hi: {
    common: {
      brandNameFirst: 'घर',
      brandNameSecond: 'बाज़ार',
      tagline: 'एक बार बोलें, दुकान तैयार',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      back: 'वापस',
      next: 'आगे बढ़ें',
      clear: 'साफ़ करें',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया!',
      search: 'खोजें',
      all: 'सभी',
      add: 'जोड़ें',
      edit: 'बदलें',
      delete: 'हटाएं',
      print: 'प्रिंट करें',
      share: 'शेयर करें',
      close: 'बंद करें',
      apply: 'लागू करें',
      update: 'अपडेट करें',
      loading: 'लोड हो रहा है...',
      viewAll: 'सभी देखें',
      openStorefront: 'दुकान खोलें',
      storeQR: 'दुकान QR',
      addProduct: 'उत्पाद जोड़ें',
      greeting: 'नमस्ते',
      verified: 'सत्यापित',
      vegOnly: 'केवल शाकाहारी',
      pureVeg: 'शुद्ध शाकाहारी',
      pickup: 'स्वयं पिकअप',
      homeDelivery: 'होम डिलीवरी',
      cash: 'नकद',
      upi: 'UPI',
      demoNoteTitle: 'डेमो प्रदर्शन:',
      demoNoteBodyStart: 'अभी क्लाइंट-साइड सिमुलेशन का उपयोग कर रहा है। प्रोडक्शन में यह',
      demoNoteBodyMid: 'और',
      demoNoteBodyEnd: 'से सुरक्षित रूप से जुड़ता है। कोई वास्तविक पैसा या निजी डेटा नहीं भेजा जाता।',
      dismiss: 'नोट हटाएं',
      justNow: 'अभी-अभी',
      noResults: 'कोई मिलान नहीं मिला।',
      resetFilters: 'फ़िल्टर रीसेट करें',
      backToLanding: 'मुख्य पृष्ठ पर जाएं',
    },
    roles: {
      vendor: 'विक्रेता',
      customer: 'ग्राहक',
      shg_member: 'स्वयं सहायता समूह',
      vendorDesc: 'ठेला / रसोई',
      customerDesc: 'स्थानीय खरीद',
      shgDesc: 'महिला समूह',
      activeViewMode: 'सक्रिय डैशबोर्ड:',
    },
    nav: {
      home: 'होम',
      explore: 'आस-पास की दुकानें',
      howItWorks: 'कैसे काम करता है',
      vendorDashboard: 'विक्रेता डैशबोर्ड',
      customerDashboard: 'ग्राहक डैशबोर्ड',
      shgDashboard: 'SHG समूह डैशबोर्ड',
      createStoreCta: 'मेरी दुकान बनाएं',
      viewStorefront: 'दुकान देखें',
      switchStore: 'दुकान बदलें',
      generateNewStore: '+ नई AI दुकान बनाएं',
      aiStoreGenerator: 'AI दुकान निर्माता',
      loginSwitchAccount: 'लॉगिन / खाता बदलें',
      changeLanguage: 'भाषा बदलें',
      activeCart: 'कार्ट',
      browseSellers: 'विक्रेता खोजें',
    },
    sidebar: {
      vendorSection: 'विक्रेता संचालन',
      customerSection: 'ग्राहक केंद्र',
      shgSection: 'SHG सहकारी प्रबंधन',
      overview: 'सारांश डैशबोर्ड',
      aiGenerator: 'AI दुकान निर्माता',
      voiceBadge: 'आवाज़',
      inventory: 'इन्वेंटरी और स्टॉक',
      pricing: 'उचित मूल्य सहायक',
      sales: 'बिक्री व UPI खाता',
      shg: 'SHG समूह प्रबंधन',
      shgBadge: 'SHG',
      reviews: 'ग्राहक समीक्षाएं',
      credit: 'ऋण पात्रता स्कोर',
      guidance: 'FSSAI व धोखाधड़ी गाइड',
      guideBadge: 'गाइड',
      customerHome: 'मेरे ऑर्डर और केंद्र',
      customerOrders: 'ऑर्डर ट्रैकिंग',
      customerFavorites: 'पसंदीदा दुकानें',
      exploreSellers: 'आस-पास की दुकानें खोजें',
      featuredStore: 'मौजूदा दुकान खोलें',
      shgOverview: 'समूह बहीखाता व भुगतान',
      shgCatalog: 'सामूहिक उत्पाद सूची',
      shgSales: 'समूह बिक्री व UPI',
      shgCredit: 'SHG-बैंक ऋण',
      shgGuidance: 'SHG व FSSAI गाइड',
      openLiveStorefront: 'लाइव दुकान खोलें',
      switchAccount: 'मोबाइल खाता बदलें',
    },
    footer: {
      description: 'भारत के हथकरघा बुनकरों, कुम्हारों, अचार निर्माताओं, होम किचन, ठेले वालों, बेकर्स और महिला स्वयं सहायता समूहों (SHG) को डिजिटल पहचान दिलाने का मंच।',
      voiceBadge: 'आवाज़-आधारित AI',
      ondcBadge: 'ONDC-तैयार सिस्टम',
      svanidhiBadge: 'पीएम स्वनिधि से जुड़ा',
      platformHeading: 'प्लेटफ़ॉर्म',
      cooperativeHeading: 'समूह और ऋण',
      supportHeading: 'सहायता और भाषाएं',
      supportDesc: 'हिन्दी, अंग्रेज़ी, हिंग्लिश, मराठी और तमिल में उपलब्ध। कम इंटरनेट वाले फ़ोन पर भी तेज़ी से चलता है।',
      helpline: 'हेल्पलाइन: 1800-GHAR-BAZAAR',
      helplineSub: 'विक्रेताओं के लिए टोल-फ्री आवाज़ सहायता',
      copyright: 'घर बाज़ार। भारत के सूक्ष्म उद्यमियों के लिए गर्व से निर्मित।',
      madeWith: 'प्यार से निर्मित',
      madeFor: 'डिजिटल इंडिया और स्थानीय विक्रेताओं के लिए',
      links: {
        generator: 'AI दुकान निर्माता',
        vendorDashboard: 'विक्रेता डैशबोर्ड',
        customerDashboard: 'ग्राहक डैशबोर्ड',
        inventory: 'इन्वेंटरी प्रबंधक',
        pricing: 'उचित मूल्य कैलकुलेटर',
        sales: 'बिक्री और UPI ट्रैकर',
        shg: 'SHG सदस्य बहीखाता',
        credit: 'ऋण पात्रता स्कोर',
        guidance: 'FSSAI व सुरक्षा गाइड',
        reviews: 'ग्राहक समीक्षाएं',
        explore: 'स्थानीय दुकानें खोजें',
        sampleStore: 'नमूना दुकान देखें',
      },
    },
    landing: {
      heroBadge: 'भारत के लोकल व्यापारियों के लिए डिजिटल मंच',
      heroTitleStart: 'आपका व्यापार',
      heroTitleHighlight: 'पहचान का हकदार है।',
      heroSub: 'अपने ठेले, होम किचन या हस्तशिल्प को मिनटों में डिजिटल ब्रांड और व्हाट्सएप दुकान बनाएं।',
      heroCtaPrimary: 'मुफ़्त डिजिटल दुकान बनाएं',
      heroCtaSecondary: 'आस-पास के विक्रेता देखें',
      stat1Val: '3 मिनट',
      stat1Label: 'आवाज़ से डिजिटल दुकान',
      stat2Val: '0%',
      stat2Label: 'प्लेटफ़ॉर्म कमीशन',
      stat3Val: '₹0',
      stat3Label: 'शुरुआती शुल्क',
      showcaseClothing: 'पारंपरिक वस्त्र • हथकरघा',
      showcasePottery: 'मिट्टी के बर्तन व सजावट',
      showcaseKitchen: 'होम किचन और थाली',
      howItWorksBadge: 'आसान शुरुआत',
      howItWorksTitle: '4 आसान चरणों में अपनी दुकान बनाएं',
      howItWorksSub: 'पहली बार डिजिटल जुड़ने वाले विक्रेताओं, कारीगरों, बुनकरों और महिला समूहों के लिए विशेष रूप से निर्मित।',
      steps: [
        { title: 'उत्पाद की फ़ोटो डालें', desc: 'अपनी साड़ियों, मिट्टी के बर्तनों, व्यंजनों, मसालों या मिठाइयों की 3–5 फ़ोटो खींचें।' },
        { title: 'अपनी भाषा में बोलें', desc: 'माइक दबाएं और हिन्दी, अंग्रेज़ी, मराठी या तमिल में बताएं कि आप क्या बेचते हैं।' },
        { title: 'डिजिटल दुकान तैयार करें', desc: 'AI तुरंत आपके ब्रांड का नाम, विवरण और उचित मूल्य वाली सूची तैयार कर देता है।' },
        { title: 'QR शेयर करें और बेचें', desc: 'अपनी दुकान पर QR लगाएं, व्हाट्सएप पर लिंक भेजें और सीधे UPI से पैसे पाएं।' },
      ],
      ecosystemBadge: 'संपूर्ण व्यवस्था',
      ecosystemTitle: 'स्थानीय व्यापार को आगे बढ़ाने के हर उपकरण',
      ecosystemSub: 'बुनकरों, कुम्हारों, स्ट्रीट वेंडर्स, होम किचन और ग्रामीण शिल्प समूहों के लिए उपयोगी सुविधाएं।',
      tryFeature: 'सुविधा आज़माएं',
      features: [
        { title: 'AI ब्रांड निर्माण', desc: 'आसानी से ब्रांड नाम, टैगलाइन, द्विभाषी उत्पाद विवरण और लेबल बनाएं।' },
        { title: 'आवाज़ से प्रबंधन', desc: 'बिना टाइप किए बोलकर स्टॉक उपलब्ध या समाप्त अपडेट करें।' },
        { title: 'स्मार्ट इन्वेंटरी', desc: 'एक क्लिक में उपलब्ध, समाप्त या कल मिलेगा चुनें—ग्राहक को तुरंत दिखता है।' },
        { title: 'उचित मूल्य सहायक', desc: 'सामग्री, मेहनत और पैकिंग की लागत जोड़कर सही बिक्री मूल्य और मुनाफ़ा निकालें।' },
        { title: 'डिजिटल बिक्री व UPI', desc: 'रोज़ाना की नकद और UPI बिक्री का पूरा हिसाब एक ही जगह रखें।' },
        { title: 'SHG सहकारी केंद्र', desc: 'महिला समूह के सदस्यों, साझा उत्पाद और पारदर्शी भुगतान का हिसाब रखें।' },
        { title: 'ग्राहक समीक्षाएं', desc: 'सत्यापित रेटिंग और त्वरित उत्तर से मोहल्ले में भरोसा बढ़ाएं।' },
        { title: 'ऋण पात्रता व FSSAI', desc: 'दैनिक डिजिटल बिक्री से पीएम स्वनिधि व मुद्रा ऋण पात्रता तथा FSSAI गाइड पाएं।' },
      ],
      impactBadge: 'ज़मीनी बदलाव',
      impactTitle: 'भारत के छोटे उद्यमियों को डिजिटल सशक्तिकरण',
      impactDesc: 'देश के 6.3 करोड़ से अधिक सूक्ष्म उद्यम अर्थव्यवस्था की रीढ़ हैं, पर 90% ऑनलाइन खोजे नहीं जा सकते। घर बाज़ार आवाज़-आधारित पहचान और शून्य कमीशन से यह दूरी मिटाता है।',
      impactStat1Desc: 'महिला-संचालित होम किचन व SHG कारीगर',
      impactStat2Desc: 'QR ऑर्डर शुरू करने के बाद औसत मासिक वृद्धि',
      testimonialRole: 'संस्थापक, माँ की रसोई (गाज़ियाबाद)',
      testimonialQuote: 'पहले सिर्फ आस-पास के 4 पड़ोसी मेरी रसोई के बारे में जानते थे। घर बाज़ार पर 2 मिनट का वॉइस नोट बोलकर मेरी दुकान और QR बन गया। आज रोज़ 35+ लोग व्हाट्सएप से खाना मंगाते हैं!',
      verifiedVendor: 'घर बाज़ार पर सत्यापित विक्रेता',
      viewSampleStore: 'अंजलि की दुकान देखें',
      ctaTitle: 'अपना व्यापार डिजिटल बनाने के लिए तैयार हैं?',
      ctaSub: 'न कोई कार्ड चाहिए, न भारी ऐप। बस आपका फ़ोन और आपकी आवाज़।',
      ctaLaunch: 'अभी दुकान शुरू करें',
      ctaDemo: 'विक्रेता डैशबोर्ड खोलें',
      catSubtitles: {
        'Traditional Clothing': 'हथकरघा साड़ियाँ व दुपट्टे',
        'Handicrafts & Art': 'मिट्टी की कला व सजावट',
        'Pickles & Spices': 'घर के मसाले व अचार',
        'Home Kitchen': 'ताज़ा घर का खाना',
        'Street Food': 'चाट, समोसा व चाय',
        'Bakery & Sweets': 'देसी घी मिठाई व बेकरी',
      },
    },
    auth: {
      title: 'घर बाज़ार में आपका स्वागत है',
      subtitle: 'अपने डैशबोर्ड या ऑर्डर देखने के लिए मोबाइल नंबर से साइन इन करें।',
      selectProfileType: 'अपनी भूमिका चुनें*',
      mobileNumber: 'मोबाइल नंबर (व्हाट्सएप से जुड़ा)*',
      preferredLang: 'पसंदीदा भाषा',
      sendOtp: 'OTP प्राप्त करें',
      sendingOtp: 'OTP भेजा जा रहा है...',
      enterOtpTitle: 'मोबाइल OTP सत्यापित करें',
      sentTo: '6 अंकों का कोड भेजा गया:',
      autoFillDemo: 'डेमो OTP भरें (123456)',
      verifyContinue: 'सत्यापित करें और डैशबोर्ड खोलें',
      verifying: 'जांच हो रही है...',
      changeNumber: 'मोबाइल नंबर बदलें',
      alreadySignedIn: 'लॉगिन नंबर:',
      switchOrLogout: 'डैशबोर्ड बदलने के लिए ऊपर भूमिका चुनें या लॉगआउट करें।',
      signOut: 'साइन आउट',
    },
    explore: {
      badge: 'आस-पास के असली स्थानीय विक्रेता',
      title: 'स्थानीय व्यवसाय और होम किचन खोजें',
      subtitle: 'ठेले वालों, घरेलू रसोइयों, कुम्हारों, बुनकरों और महिला समूहों से सीधे बिना किसी कमीशन के खरीदें।',
      searchPlaceholder: 'दुकान, उत्पाद, शहर या बाज़ार के नाम से खोजें...',
      gridView: 'ग्रिड दृश्य',
      mapView: 'सिमुलेटेड मैप',
      allDistances: 'सभी दूरी',
      within2km: '2 किमी के अंदर',
      within3km: '3 किमी के अंदर',
      within5km: '5 किमी के अंदर',
      simulatedMapTitle: 'आस-पास की दूरी का सिमुलेटेड मैप',
      simulatedMapSub: 'प्रोफ़ाइल देखने के लिए मैप पर किसी भी पिन पर क्लिक करें।',
      simulatedRadarBadge: 'सिमुलेटेड रडार दृश्य',
      youAreHere: 'आप यहाँ हैं',
      hygieneVerified: 'स्वच्छता सत्यापित',
      shgBadge: 'SHG समूह',
      ondcLive: 'ONDC सक्रिय',
      awaySuffix: 'किमी दूर',
      visitStore: 'दुकान देखें',
      saveStore: 'सहेजें',
      savedStore: 'सहेजा गया',
      noStoresFound: 'इस फ़िल्टर में कोई दुकान नहीं मिली।',
    },
    storefront: {
      browseOthers: 'अन्य स्थानीय दुकानें देखें',
      hygieneVerified: 'स्वच्छता सत्यापित',
      shgCollective: 'महिला SHG समूह',
      reviewsSuffix: 'ग्राहक समीक्षाएं',
      estPrefix: 'स्थापित',
      chatWhatsApp: 'व्हाट्सएप पर बात करें',
      scanQrUpi: 'QR / UPI स्कैन करें',
      aboutVendor: 'विक्रेता और हमारी कहानी',
      preOrderReady: 'प्री-ऑर्डर व सब्सक्रिप्शन उपलब्ध',
      searchMenuPlaceholder: 'व्यंजन या उत्पाद खोजें...',
      itemsShowing: 'उत्पाद उपलब्ध',
      addToCart: 'जोड़ें',
      soldOut: 'समाप्त',
      tomorrowOnly: 'केवल कल',
      reviewsTitle: 'ग्राहक समीक्षाएं',
      writeReview: 'समीक्षा लिखें',
      vendorReplyLabel: 'विक्रेता का उत्तर:',
      reportStore: 'गुणवत्ता / स्वच्छता की शिकायत करें',
      viewCart: 'कार्ट देखें व ऑर्डर करें',
      itemsLabel: 'आइटम',
      submitReviewTitle: 'अपना अनुभव साझा करें',
      yourName: 'आपका नाम*',
      ratingLabel: 'रेटिंग',
      yourReview: 'आपकी समीक्षा*',
      submitReviewBtn: 'समीक्षा पोस्ट करें',
      reportTitle: 'शिकायत दर्ज करें',
      reportReason: 'कारण',
      reportDetails: 'विस्तृत जानकारी',
      submitReportBtn: 'रिपोर्ट भेजें',
      linkCopied: 'दुकान का लिंक कॉपी हो गया!',
      reviewPosted: 'धन्यवाद! आपकी समीक्षा जुड़ गई है।',
      reportSubmitted: 'आपकी रिपोर्ट समीक्षा के लिए दर्ज कर ली गई है।',
      savedToast: 'पसंदीदा दुकानों में जोड़ा गया!',
      removedToast: 'पसंदीदा सूची से हटाया गया।',
    },
    cart: {
      title: 'आपका ऑर्डर कार्ट',
      orderPlacedTitle: 'ऑर्डर सफलतापूर्वक दर्ज हुआ!',
      orderPlacedSub: 'विक्रेता को आपका ऑर्डर मिल गया है। आप ग्राहक डैशबोर्ड में स्थिति देख सकते हैं।',
      scanPayTitle: 'स्कैन करके भुगतान करें',
      scanPaySub: 'Google Pay, PhonePe, Paytm या BHIM UPI से स्कैन करें',
      simulatePaidBtn: 'UPI भुगतान पूर्ण मानें (डेमो)',
      backToSummary: 'ऑर्डर सारांश पर वापस जाएं',
      emptyTitle: 'आपका कार्ट खाली है',
      emptySub: 'ऑर्डर करने के लिए दुकान की सूची से उत्पाद जोड़ें।',
      contactDeliveryHeading: 'संपर्क और डिलीवरी विवरण',
      orderModeLabel: 'ऑर्डर प्रकार',
      instant: 'तुरंत',
      preOrder: 'प्री-ऑर्डर',
      weeklySub: 'साप्ताहिक पैक',
      monthlyTiffin: 'मासिक प्लान',
      pickupSlotLabel: 'पसंदीदा समय स्लॉट',
      yourNamePlaceholder: 'आपका नाम (वैकल्पिक)',
      phonePlaceholder: 'मोबाइल नंबर (वैकल्पिक)',
      addressPlaceholder: 'डिलीवरी पता / लैंडमार्क',
      totalPayable: 'कुल राशि',
      orderWhatsAppBtn: 'व्हाट्सएप पर ऑर्डर भेजें',
      payUpiBtn: 'सीधे UPI QR से भुगतान करें',
    },
    qr: {
      subtitle: 'ग्राहक डिजिटल QR स्टैंडी',
      badge: 'व्हाट्सएप ऑर्डर व UPI भुगतान के लिए स्कैन करें',
      upiLabel: 'UPI',
      hint: 'इस QR को अपने काउंटर, ठेले या पैकेट पर लगाएं। ग्राहक बिना किसी ऐप के स्कैन कर सकते हैं!',
      printBtn: 'प्रिंट करें',
      closeBtn: 'बंद करें',
    },
    voice: {
      listening: 'सुन रहा हूँ... अपनी भाषा में सहजता से बोलें',
      tapToRecord: 'अपने व्यापार की कहानी रिकॉर्ड करने के लिए माइक दबाएं',
      speakHint: 'बताएं कि आप क्या बनाते हैं, मुख्य सामग्री, कीमत और अपना इलाका।',
      quickTestTitle: 'त्वरित जांच: श्रेणी के अनुसार नमूना आवाज़',
      quickTestBadge: '1-क्लिक वॉइस डेमो',
      transcriptLabel: 'आवाज़ का लिखित रूप (ड्राफ्ट में स्वतः सहेजा गया)',
      savedInDraft: 'ड्राफ्ट में सहेजा गया',
      placeholder: 'अपने व्यापार, मुख्य उत्पादों, कीमतों और कहानी के बारे में लिखें या बोलें...',
      presets: {
        homeKitchenTitle: 'होम किचन नमूना',
        streetFoodTitle: 'स्ट्रीट फूड नमूना',
        shgCraftsTitle: 'महिला SHG शिल्प नमूना',
      },
    },
    generator: {
      badge: 'आवाज़-आधारित AI दुकान निर्माता',
      title: 'एक बार बोलें, बेचने के लिए तैयार ब्रांड पाएं',
      subtitle: '5 आसान चरणों में अपने ठेले, रसोई या हस्तशिल्प को सत्यापित डिजिटल दुकान बनाएं।',
      stepOf: 'चरण',
      steps: ['1. विवरण', '2. फ़ोटो', '3. वॉइस नोट', '4. AI ब्रांडिंग', '5. लाइव व QR'],
      step1Title: 'चरण 1: आपका व्यवसाय प्रोफ़ाइल',
      step1Sub: 'बुनियादी जानकारी भरें। श्रेणी चुनने पर फ़ोटो और विवरण आपके व्यापार के अनुसार दिखेंगे।',
      businessNameLabel: 'दुकान / ब्रांड का नाम',
      businessNameOptional: '(वैकल्पिक — AI बना सकता है)',
      businessNamePlaceholder: 'जैसे: शर्मा जी प्रसिद्ध समोसे',
      ownerNameLabel: 'मालिक / कारीगर का नाम*',
      ownerNamePlaceholder: 'जैसे: राम प्रसाद शर्मा',
      categoryLabel: 'व्यवसाय श्रेणी*',
      locationLabel: 'स्थान और बाज़ार*',
      locationPlaceholder: 'जैसे: चांदनी चौक, दिल्ली',
      prefLangLabel: 'आवाज़ और दुकान के लिए पसंदीदा भाषा',
      continueStep2: 'फ़ोटो चुनने पर जाएं (चरण 2)',
      step2Title: 'चरण 2: 3–5 व्यवसाय फ़ोटो चुनें',
      step2Sub: 'आपकी श्रेणी के अनुसार नमूना फ़ोटो और पहले सहेजी गई तस्वीरें यहाँ दिख रही हैं।',
      photosSelected: 'फ़ोटो चुने गए',
      uploadPhoto: 'फ़ोटो अपलोड करें',
      orClickPreset: 'या नीचे से चुनें',
      savedImagesHeading: 'इस श्रेणी के लिए पहले सहेजी गई तस्वीरें',
      categoryPresetsHeading: 'के लिए उपयुक्त नमूना फ़ोटो',
      continueStep3: 'वॉइस रिकॉर्डिंग पर जाएं (चरण 3)',
      step3Title: 'चरण 3: आवाज़ से जानकारी दें',
      step3Sub: 'माइक दबाकर बोलें या नीचे लिखें। आपकी बोली गई जानकारी हर चरण में सुरक्षित रहती है।',
      voiceSavedToast: 'आवाज़ का विवरण सहेजा गया!',
      generateBtn: 'AI से मेरा ब्रांड बनाएं',
      generatingBtn: 'ब्रांड तैयार हो रहा है...',
      synthesizingTitle: 'आपकी डिजिटल ब्रांड पहचान तैयार हो रही है...',
      stages: [
        '1. सहेजे गए वॉइस नोट से उत्पाद और कीमतें समझी जा रही हैं...',
        '2. आपकी श्रेणी और चुनी गई फ़ोटो का मिलान हो रहा है...',
        '3. सरल और आकर्षक उत्पाद विवरण लिखे जा रहे हैं...',
        '4. उचित बिक्री मूल्य और अनुमानित मुनाफ़ा निकाला जा रहा है...',
      ],
      aiGeneratedBadge: 'AI ब्रांड पहचान तैयार (संपादन योग्य)',
      regenerate: 'फिर से बनाएं',
      storyLabel: 'तैयार विक्रेता कहानी (बदल सकते हैं):',
      catalogHeading: 'AI द्वारा तैयार उत्पाद सूची और उचित मूल्य',
      suggestedPriceLabel: 'बिक्री मूल्य (₹):',
      estProfitLabel: 'अनुमानित मुनाफ़ा:',
      adjustVoiceBtn: 'वापस / आवाज़ सुधारें',
      publishBtn: 'दुकान लाइव करें व QR बनाएं',
      liveTitle: 'बधाई हो! आपकी डिजिटल दुकान लाइव हो गई है!',
      liveSub: 'ग्राहक अब आपका QR कोड स्कैन करके या लिंक खोलकर सीधे ऑर्डर कर सकते हैं।',
      scanToOrderPay: 'ऑर्डर व भुगतान के लिए स्कैन करें',
      poweredBy: 'घर बाज़ार द्वारा संचालित',
      copyLink: 'लिंक कॉपी करें',
      openPublicStore: 'पब्लिक दुकान खोलें',
      goToVendorDash: 'विक्रेता डैशबोर्ड पर जाएं',
      resetDraft: 'नया ड्राफ्ट शुरू करें',
    },
    vendorDashboard: {
      onlineBadge: 'दुकान ऑनलाइन और खोजने योग्य है',
      welcomeSub: 'यहाँ आपका लाइव व्यापार सारांश है:',
      recordSaleBtn: '+ बिक्री दर्ज करें',
      showQrBtn: 'QR स्टैंडी दिखाएं',
      totalSales: 'कुल दर्ज बिक्री',
      weeklyGrowth: 'पिछले सप्ताह से +24%',
      todayOrders: 'दुकान ऑर्डर',
      activeLabel: 'सक्रिय',
      deliveredLabel: 'डिलीवर हुए',
      activeProducts: 'सक्रिय उत्पाद',
      liveCatalogItems: 'कैटलॉग में लाइव आइटम',
      outOfStockNotice: 'स्टॉक से बाहर चिह्नित',
      storeViews: 'दुकान विज़िट',
      qrClicks: 'QR स्कैन और लिंक से',
      ondcTitle: 'ONDC नेटवर्क डिस्कवरी',
      ondcLiveDesc: 'आस-पास की खोज और ONDC खरीदार ऐप्स पर सक्रिय',
      ondcPausedDesc: 'नेटवर्क खोज अभी रुकी है — सीधा QR लिंक चालू है',
      ondcLive: 'ONDC सक्रिय',
      ondcEnable: 'ONDC चालू करें',
      revenueChartTitle: '7-दिन की UPI बनाम नकद बिक्री',
      last7Days: 'पिछले 7 दिन',
      incomingOrdersTitle: 'ग्राहकों के आने वाले ऑर्डर',
      noOrdersYet: 'इस दुकान के लिए अभी कोई ऑर्डर नहीं है।',
      markNextPrefix: 'आगे बढ़ाएं:',
      quickAlertsTitle: 'अलर्ट और अगले कदम',
      stockAlertTitle: 'इन्वेंटरी पर ध्यान दें',
      allStockedTitle: 'सभी उत्पाद स्टॉक में हैं',
      allStockedSub: 'आपकी पूरी सूची ऑर्डर के लिए तैयार है।',
      manageInventory: 'इन्वेंटरी संभालें',
      fssaiChecklistTitle: 'FSSAI और UPI सुरक्षा तैयारी',
      fssaiChecklistSub: '₹100 वाली FoSCoS सूची और धोखाधड़ी सुरक्षा गाइड देखें।',
      openGuide: 'गाइड खोलें',
      recordSaleModalTitle: 'काउंटर बिक्री दर्ज करें',
      amountLabel: 'बिक्री राशि (₹)*',
      paymentMethodLabel: 'भुगतान का तरीका',
      customerNameLabel: 'ग्राहक का नाम (वैकल्पिक)',
      notesLabel: 'विवरण / नोट (वैकल्पिक)',
      saveSaleBtn: 'लेन-देन सहेजें',
    },
    customerDashboard: {
      badge: 'ग्राहक ऑर्डर व खोज केंद्र',
      title: 'आपके स्थानीय ऑर्डर और पसंदीदा दुकानें',
      subtitle: 'आस-पास की रसोइयों, ठेले वालों और कारीगरों के ऑर्डर ट्रैक करें, फिर से मंगाएं और नई दुकानें खोजें।',
      totalOrders: 'कुल ऑर्डर',
      activeOrders: 'चल रहे ऑर्डर',
      savedStores: 'सहेजी गई दुकानें',
      cartItems: 'कार्ट में आइटम',
      exploreCta: 'स्थानीय दुकानें खोजें',
      openCartCta: 'मौजूदा दुकान खोलें',
      liveOrdersTitle: 'लाइव ऑर्डर ट्रैकिंग और इतिहास',
      liveOrdersSub: 'विक्रेता डैशबोर्ड से सीधे सिंक किए गए अपडेट।',
      noOrdersTitle: 'अभी तक कोई ऑर्डर नहीं किया गया',
      noOrdersSub: 'अपना पहला ऑर्डर करने के लिए स्थानीय होम किचन और शिल्पकारों को देखें।',
      browseNearbyBtn: 'स्थानीय दुकानें देखें',
      reorderBtn: 'दोबारा ऑर्डर करें',
      visitStoreBtn: 'दुकान खोलें',
      chatVendorBtn: 'व्हाट्सएप',
      savedStoresTitle: 'पसंदीदा और सहेजी गई दुकानें',
      savedStoresSub: 'आपके द्वारा सहेजे गए भरोसेमंद स्थानीय विक्रेता।',
      noSavedTitle: 'अभी कोई सहेजी गई दुकान नहीं है',
      noSavedSub: 'पसंदीदा बनाने के लिए किसी भी दुकान पर सहेजें बटन दबाएं।',
      discoverStoresTitle: 'आस-पास के अनुशंसित विक्रेता',
      discoverStoresSub: 'बिना बिचौलिये के सीधे ऑर्डर करें।',
      removeSaved: 'सहेजा गया',
      reorderedToast: 'आइटम आपके कार्ट में जोड़ दिए गए!',
      orderModeLabel: 'प्रकार',
      fulfillmentLabel: 'डिलीवरी',
      paymentLabel: 'भुगतान',
    },
    shgDashboard: {
      badge: 'NRLM और NABARD SHG सहकारी केंद्र',
      leaderPrefix: 'समूह प्रमुख:',
      govRegistered: 'सरकारी पंजीकृत SHG',
      addMemberBtn: '+ नया सदस्य जोड़ें',
      activeWomen: 'सक्रिय महिला कारीगर',
      activeContributorsSub: 'सक्रिय समूह योगदानकर्ता',
      sharedProduction: 'साझा कैटलॉग उत्पादन',
      unitsSuffix: 'इकाइयाँ',
      sharedCatalogSub: 'समूह शिल्प व वस्त्र',
      distributedEarnings: 'वितरित सदस्य आय',
      paidDirectSub: 'सीधे सदस्यों को भुगतान',
      revolvingBalance: 'सामूहिक रिवॉल्विंग फंड',
      reservedBulkSub: 'थोक कच्चे माल के लिए सुरक्षित',
      ledgerTitle: 'सदस्य बहीखाता और पारदर्शी भुगतान',
      ledgerSub: 'निर्मित इकाइयों और पूर्ण ऑर्डर के अनुसार सदस्य हिस्सेदारी की गणना होती है।',
      pendingPayouts: 'बकाया भुगतान:',
      colMember: 'सदस्य का नाम',
      colSkill: 'विशेष कौशल / भूमिका',
      colItems: 'योगदान इकाइयाँ',
      colShare: 'आय हिस्सा',
      colStatus: 'भुगतान स्थिति',
      colActions: 'कार्रवाई',
      logWorkBtn: '+ काम दर्ज करें',
      payOutBtn: 'भुगतान करें',
      paidBtn: 'भुगतान पूर्ण',
      addContribTitle: 'कारीगर उत्पादन दर्ज करें',
      unitsAddedLabel: 'तैयार की गई इकाइयाँ*',
      saveContribBtn: 'बहीखाते में जोड़ें',
      payoutConfirmTitle: 'जन धन / बैंक भुगतान की पुष्टि करें',
      payoutConfirmSub: 'पंजीकृत SHG सदस्य खाते में बकाया राशि भेजें:',
      confirmPayoutBtn: 'भुगतान की पुष्टि करें (डेमो)',
      addMemberTitle: 'नया SHG सदस्य जोड़ें',
      memberNameLabel: 'पूरा नाम*',
      roleLabel: 'समूह में भूमिका',
      phoneLabel: 'मोबाइल नंबर',
      skillLabel: 'शिल्प / मुख्य कौशल',
      saveMemberBtn: 'समूह में जोड़ें',
    },
    inventory: {
      badge: 'लाइव स्टॉक और उत्पाद प्रबंधक',
      title: 'मेनू और इन्वेंटरी नियंत्रण',
      subtitle: 'एक क्लिक में उपलब्धता बदलें। बदलाव तुरंत ग्राहक की दुकान पर दिखते हैं।',
      viewPublicMenu: 'पब्लिक मेनू देखें',
      addNewItem: '+ नया आइटम जोड़ें',
      speakStockUpdate: 'बोलकर स्टॉक बदलें',
      listening: 'सुन रहा हूँ...',
      voicePlaceholder: 'बोलें या लिखें: "राजमा समाप्त" या "हलवा उपलब्ध"',
      searchPlaceholder: 'नाम से उत्पाद खोजें...',
      allStatuses: 'सभी स्थितियाँ',
      colProduct: 'उत्पाद विवरण',
      colCategory: 'श्रेणी',
      colPrice: 'बिक्री मूल्य',
      colMargin: 'लागत व मुनाफ़ा',
      colStock: 'स्टॉक मात्रा',
      colStatus: 'उपलब्धता स्थिति',
      colActions: 'कार्रवाई',
      profitPerUnit: 'मुनाफ़ा/इकाई',
      modalAddTitle: 'नया उत्पाद जोड़ें',
      modalEditTitle: 'उत्पाद संपादित करें',
      itemNameEn: 'उत्पाद का नाम*',
      itemNameLocal: 'हिन्दी / स्थानीय नाम (वैकल्पिक)',
      descLabel: 'विवरण / मुख्य सामग्री',
      sellingPrice: 'बिक्री मूल्य (₹)*',
      costPrice: 'बनाने की लागत (₹)',
      unitLabel: 'इकाई',
      categoryLabel: 'कैटलॉग अनुभाग',
      stockQtyLabel: 'स्टॉक मात्रा',
      photoUrlLabel: 'उत्पाद फ़ोटो URL या नमूना',
      savedAndCategoryPhotos: 'श्रेणी / सहेजे गए फ़ोटो चुनें',
      pureVegLabel: 'शुद्ध शाकाहारी / सुरक्षित उत्पाद',
      updateBtn: 'उत्पाद अपडेट करें',
      addBtn: 'सूची में जोड़ें',
    },
    pricing: {
      badge: 'उचित सूक्ष्म-उद्यम मूल्य कैलकुलेटर',
      title: 'स्मार्ट मूल्य और मुनाफ़ा सहायक',
      subtitle: 'कच्चे माल, अपनी मेहनत, पैकिंग और ईंधन की लागत जोड़कर सही बिक्री मूल्य तय करें।',
      section1Title: '1. उत्पादन बैच लागत',
      batchSizePrefix: 'बैच आकार:',
      unitsSuffix: 'इकाइयाँ',
      productNameLabel: 'उत्पाद / व्यंजन का नाम',
      batchOutputLabel: 'बैच उत्पादन (कुल इकाइयाँ)*',
      ingredientsCostLabel: 'कच्चा माल / सामग्री लागत (₹)*',
      labourHeading: 'कारीगरी व पकाने की मेहनत (अपने समय का मूल्य)',
      timeSpentLabel: 'लगा समय (घंटे)',
      hourlyWageLabel: 'उचित दर (₹/घंटा)',
      packagingLabel: 'पैकेजिंग लागत (₹)',
      fuelLabel: 'ईंधन, बिजली व अन्य खर्च (₹)',
      marginHeading: '2. लक्षित मुनाफ़ा मार्जिन',
      suggestedPriceTitle: 'सुझाया गया उचित बिक्री मूल्य',
      suggestedLabel: 'सुझाया मूल्य:',
      perUnitSuffix: 'प्रति इकाई',
      costPerUnit: 'लागत / इकाई',
      profitPerUnit: 'शुद्ध मुनाफ़ा / इकाई',
      batchProfit: 'कुल बैच मुनाफ़ा',
      breakdownTitle: 'लागत विभाजन विवरण',
    },
    sales: {
      badge: 'डिजिटल बहीखाता',
      title: 'बिक्री और डिजिटल भुगतान',
      subtitle: 'दैनिक नकद व UPI बिक्री एक जगह दर्ज करें ताकि ऋण के लिए पक्का रिकॉर्ड बने।',
      exportCsv: 'CSV डाउनलोड करें',
      recordNewSale: '+ नई बिक्री दर्ज करें',
      totalRevenue: 'कुल दर्ज राजस्व',
      upiCollection: 'UPI डिजिटल संग्रह',
      cashCounter: 'काउंटर नकद',
      avgTicket: 'औसत ऑर्डर मूल्य',
      weeklyChartTitle: '7-दिन UPI बनाम नकद ट्रेंड',
      splitChartTitle: 'भुगतान माध्यम विभाजन',
      ledgerTitle: 'लेन-देन बहीखाता',
      searchPlaceholder: 'ग्राहक, नोट या ID खोजें...',
      allTypes: 'सभी माध्यम',
      colTxnId: 'लेन-देन ID',
      colCustomer: 'ग्राहक और नोट',
      colMethod: 'माध्यम',
      colAmount: 'राशि',
      colTime: 'समय',
    },
    reviews: {
      badge: 'साख और ग्राहक भरोसा',
      title: 'ग्राहक समीक्षाएं और रेटिंग',
      subtitle: 'अपने क्षेत्र में भरोसा बढ़ाएं और ग्राहकों की प्रतिक्रिया का विनम्र उत्तर दें।',
      simulateBtn: '+ डेमो समीक्षा जोड़ें',
      basedOnPrefix: 'कुल',
      verifiedReviewsSuffix: 'सत्यापित पड़ोसी समीक्षाओं पर आधारित',
      topVendorBadge: 'शीर्ष रेटेड स्थानीय विक्रेता',
      distributionTitle: 'रेटिंग वितरण',
      allRatings: 'सभी रेटिंग',
      aiAutoReply: 'विनम्र उत्तर बनाएं',
      replyPlaceholder: 'ग्राहक के लिए स्नेहपूर्ण उत्तर लिखें...',
      sendReply: 'उत्तर प्रकाशित करें',
      replyBtn: 'उत्तर दें',
      modalTitle: 'ग्राहक समीक्षा जोड़ें (डेमो)',
      postReviewBtn: 'समीक्षा प्रकाशित करें',
    },
    credit: {
      badge: 'डिजिटल लेन-देन से औपचारिक ऋण',
      title: 'ऋण पात्रता और माइक्रो-लोन',
      subtitle: 'दैनिक UPI और बिक्री लॉग को बिना गारंटी बैंक ऋण के प्रमाण में बदलें।',
      checkEligibilityBtn: 'ऋण पात्रता जांचें (डेमो)',
      scoreLabel: 'घर बाज़ार वित्तीय स्वास्थ्य स्कोर',
      gradeLabel: 'ऋण-तैयार: ग्रेड A (कम जोखिम)',
      scoreDesc: 'UPI निरंतरता, ऑर्डर संख्या और सत्यापित ग्राहक रेटिंग के आधार पर।',
      estCapacity: 'अनुमानित ऋण क्षमता:',
      eligStatus: 'पात्रता स्थिति:',
      preQualified: 'पीएम स्वनिधि / NRLM के लिए पूर्व-पात्र',
      indicatorsTitle: 'व्यापार प्रमाण संकेतक',
      chartTitle: '30-दिन की बिक्री निरंतरता प्रमाण',
      schemesTitle: 'उपयुक्त सरकारी व बैंक ऋण योजनाएं',
      maxLimit: 'अधिकतम सीमा:',
      interestRate: 'ब्याज दर:',
      applyScheme: 'पात्रता जांचें',
      modalTitle: 'ऋण पात्रता सारांश (डेमो)',
    },
    guidance: {
      badge: 'विक्रेता सहायता और सुरक्षा केंद्र',
      titlePrefix: 'व्यापार मार्गदर्शन:',
      subtitle: 'आसान भाषा में FSSAI पंजीकरण, सुरक्षित पैकेजिंग और UPI धोखाधड़ी से बचाव।',
      complianceLabel: 'अनुपालन स्कोर',
      readySuffix: 'तैयार',
      tab1: '1. FSSAI व स्वच्छता गाइड',
      tab2: '2. किफायती पैकेजिंग',
      tab3: '3. बैंक व UPI सुरक्षा',
      fssaiTitle: 'FSSAI बेसिक पंजीकरण सूची (₹100/वर्ष)',
      fssaiSub: 'कॉर्पोरेट और ONDC ऑर्डर पाने के लिए होम किचन व स्ट्रीट फूड हेतु आवश्यक।',
      officialPortal: 'आधिकारिक FoSCoS पोर्टल',
      qrRecommendation: 'सुझाव: हर पैकेट पर अपना घर बाज़ार QR स्टिकर ज़रूर लगाएं!',
      goldenRuleTag: 'डिजिटल भुगतान का सुनहरा नियम',
      goldenRuleTitle: 'पैसे पाने के लिए कभी भी UPI PIN नहीं डालना होता!',
      goldenRuleSub: 'ग्राहक से पैसे या सरकारी सहायता लेने के लिए कभी भी UPI PIN, OTP न डालें और न अनजान QR स्कैन करें।',
      helplineLabel: 'साइबर धोखाधड़ी हेल्पलाइन',
      dialLabel: '1930 डायल करें',
      checkSafeAction: 'सही कदम जानें',
    },
  },

  hinglish: {
    common: {
      brandNameFirst: 'GHAR',
      brandNameSecond: 'BAZAAR',
      tagline: 'Ek Baar Bolo, Dukaan Ready',
      save: 'Save Karein',
      cancel: 'Cancel',
      back: 'Peeche',
      next: 'Aage Badhein',
      clear: 'Clear',
      copy: 'Copy',
      copied: 'Copy Ho Gaya!',
      search: 'Search Karein',
      all: 'Sabhi',
      add: 'Add Karein',
      edit: 'Edit',
      delete: 'Delete',
      print: 'Print Karein',
      share: 'Share Karein',
      close: 'Band Karein',
      apply: 'Apply Karein',
      update: 'Update Karein',
      loading: 'Load ho raha hai...',
      viewAll: 'Sab Dekhein',
      openStorefront: 'Dukaan Kholein',
      storeQR: 'Store QR',
      addProduct: 'Item Add Karein',
      greeting: 'Namaste',
      verified: 'Verified',
      vegOnly: 'Sirf Pure Veg',
      pureVeg: 'Pure Veg',
      pickup: 'Self Pickup',
      homeDelivery: 'Home Delivery',
      cash: 'Cash',
      upi: 'UPI',
      demoNoteTitle: 'Prototype Demo:',
      demoNoteBodyStart: 'client-side simulation use karta hai. Production mein yeh',
      demoNoteBodyMid: 'aur',
      demoNoteBodyEnd: 'se connect hota hai. Koi real paisa ya data send nahi hota.',
      dismiss: 'Note hatayein',
      justNow: 'Abhi-abhi',
      noResults: 'Koi match nahi mila.',
      resetFilters: 'Filters Reset Karein',
      backToLanding: 'Home Page Par Jayein',
    },
    roles: {
      vendor: 'Vendor',
      customer: 'Customer',
      shg_member: 'SHG',
      vendorDesc: 'Thela / Kitchen',
      customerDesc: 'Order Local',
      shgDesc: 'Mahila Group',
      activeViewMode: 'Active Dashboard:',
    },
    nav: {
      home: 'Home',
      explore: 'Aas-Paas Ki Dukaanein',
      howItWorks: 'Kaise Kaam Karta Hai',
      vendorDashboard: 'Vendor Dashboard',
      customerDashboard: 'Customer Dashboard',
      shgDashboard: 'SHG Dashboard',
      createStoreCta: 'Apni Dukaan Banao',
      viewStorefront: 'Dukaan Dekho',
      switchStore: 'Store Badlein',
      generateNewStore: '+ Naya AI Store Banayein',
      aiStoreGenerator: 'AI Store Generator',
      loginSwitchAccount: 'Login / Account Badlein',
      changeLanguage: 'Language Badlein',
      activeCart: 'Cart',
      browseSellers: 'Sellers Dekhein',
    },
    sidebar: {
      vendorSection: 'Vendor Operations',
      customerSection: 'Customer Hub',
      shgSection: 'SHG Cooperative Ops',
      overview: 'Overview',
      aiGenerator: 'AI Store Generator',
      voiceBadge: 'Voice',
      inventory: 'Inventory & Stock',
      pricing: 'Pricing Assistant',
      sales: 'Sales & UPI Tracker',
      shg: 'SHG Management',
      shgBadge: 'SHG',
      reviews: 'Reviews & Feedback',
      credit: 'Credit Readiness',
      guidance: 'FSSAI & Fraud Guide',
      guideBadge: 'Guide',
      customerHome: 'Mere Orders & Hub',
      customerOrders: 'Order Tracking',
      customerFavorites: 'Saved Sellers',
      exploreSellers: 'Local Sellers Dekhein',
      featuredStore: 'Current Store Kholo',
      shgOverview: 'SHG Ledger & Payouts',
      shgCatalog: 'Group Catalog',
      shgSales: 'Group Sales & UPI',
      shgCredit: 'SHG-Bank Credit',
      shgGuidance: 'SHG & FSSAI Guide',
      openLiveStorefront: 'Live Dukaan Kholein',
      switchAccount: 'Mobile Account Badlein',
    },
    footer: {
      description: 'Bharat ke handloom weavers, mitti ke potters, achaar makers, home kitchens, street stalls, bakers aur Self-Help Groups (SHGs) ko digital banane ka platform.',
      voiceBadge: 'Voice-First AI',
      ondcBadge: 'ONDC-Ready Architecture',
      svanidhiBadge: 'PM SVANidhi Aligned',
      platformHeading: 'Platform',
      cooperativeHeading: 'Cooperative & Credit',
      supportHeading: 'Support & Languages',
      supportDesc: 'Hindi, Hinglish, English, Marathi aur Tamil mein available. Slow internet aur budget phones par bhi smoothly chalta hai.',
      helpline: 'Helpline: 1800-GHAR-BAZAAR',
      helplineSub: 'Vendors ke liye toll-free voice help',
      copyright: 'Ghar Bazaar. Indian Micro-Entrepreneurs ke liye garv se banaya gaya.',
      madeWith: 'Pyaar se banaya',
      madeFor: 'Digital India & Hyperlocal Sellers ke liye',
      links: {
        generator: 'AI Store Generator',
        vendorDashboard: 'Vendor Dashboard',
        customerDashboard: 'Customer Dashboard',
        inventory: 'Inventory Manager',
        pricing: 'Fair Pricing Calculator',
        sales: 'Sales & UPI Tracker',
        shg: 'SHG Member Ledger',
        credit: 'Credit Readiness Score',
        guidance: 'FSSAI & Fraud Guide',
        reviews: 'Customer Reviews',
        explore: 'Local Sellers Explore Karein',
        sampleStore: 'Sample Store Dekhein',
      },
    },
    landing: {
      heroBadge: 'Bharat ke Local Sellers ke liye Hyperlocal Platform',
      heroTitleStart: 'Aapka Business',
      heroTitleHighlight: 'Online Aane Layak Hai.',
      heroSub: 'Apne thele, home kitchen ya handmade crafts ko 3 minute mein WhatsApp aur UPI store banayein.',
      heroCtaPrimary: 'Free Mein Store Banayein',
      heroCtaSecondary: 'Local Sellers Explore Karein',
      stat1Val: '3 Mins',
      stat1Label: 'Voice se Storefront Ready',
      stat2Val: '0%',
      stat2Label: 'Platform Commission',
      stat3Val: '₹0',
      stat3Label: 'Vendors ke liye Setup Cost',
      showcaseClothing: 'Traditional Clothing • Handloom',
      showcasePottery: 'Clay Pottery & Decor',
      showcaseKitchen: 'Home Kitchen & Thalis',
      howItWorksBadge: 'Bilkul Aasaan Onboarding',
      howItWorksTitle: '4 Simple Steps Mein Kaise Kaam Karta Hai',
      howItWorksSub: 'First-time digital vendors, artisans, weavers, bakers aur mahila SHG groups ke liye banaya gaya. Koi coding ya mushkil form nahi.',
      steps: [
        { title: 'Product Photos Upload Karein', desc: 'Apni sarees, mitti ke bartan, dishes, masale ya mithai ki 3–5 photos click karein.' },
        { title: 'Apni Bhasha Mein Bolein', desc: 'Mic dabakar Hindi, Hinglish, Marathi ya Tamil mein 60 second mein apna kaam batayein.' },
        { title: 'Digital Store Generate Karein', desc: 'AI turant aapka brand naam, tagline, catalog aur smart pricing bana deta hai.' },
        { title: 'QR Share Karein & Sell Karein', desc: 'Apne stall par QR lagayein, WhatsApp par share karein aur direct UPI payments paayein.' },
      ],
      ecosystemBadge: 'Complete Ecosystem',
      ecosystemTitle: 'Ek Offline Vendor Ko Scale Karne Ke Liye Sab Kuch',
      ecosystemSub: 'Weavers, potters, street vendors, home kitchens aur rural artisan clusters ke liye khaas tools.',
      tryFeature: 'Feature Try Karein',
      features: [
        { title: 'AI-Powered Branding', desc: 'Brand naam, catchy tagline, bilingual labels aur packaging ideas auto-generate karein.' },
        { title: 'Voice-First Management', desc: '"Kachori khatam ho gayi" bolkar bina type kiye stock turant update karein.' },
        { title: 'Smart Inventory', desc: '1-click mein Available, Sold Out ya Kal Milega set karein—storefront par turant dikhta hai.' },
        { title: 'Fair Pricing Assistant', desc: 'Material, mehnat, packaging aur gas ka kharch dalkar sahi profit margin nikaalein.' },
        { title: 'Digital Payments & Tracking', desc: 'Daily cash aur UPI sales record karein aur revenue charts dekhein.' },
        { title: 'SHG Cooperative Hub', desc: 'Mahila group members, shared catalog aur transparent Jan Dhan payouts manage karein.' },
        { title: 'Customer Reviews', desc: 'Verified ratings se bharosa badhayein aur Hindi/English mein reply karein.' },
        { title: 'Credit Readiness & FSSAI', desc: 'Daily digital sales se PM SVANidhi & MUDRA loan eligibility aur FSSAI guide paayein.' },
      ],
      impactBadge: 'Asli Zameeni Impact',
      impactTitle: 'Bharat Ke Unsung Entrepreneurs Ko Empower Karna',
      impactDesc: '6.3 crore micro-enterprises India ki economy chalate hain, par 90% online search mein nahi aate. Ghar Bazaar voice-first identity aur zero-commission store se yeh gap khatam karta hai.',
      impactStat1Desc: 'Women-led home kitchens & SHG artisans',
      impactStat2Desc: 'QR ordering ke baad average monthly sales growth',
      testimonialRole: 'Founder, Maa Ki Rasoi (Ghaziabad)',
      testimonialQuote: 'Pehle sirf aas-paas ke 4 padosi jante the. Ghar Bazaar par sirf 2 minute voice note bolkar mera storefront aur QR ban gaya. Aaj daily 35+ office workers WhatsApp par thali order karte hain!',
      verifiedVendor: 'Ghar Bazaar Verified Vendor',
      viewSampleStore: 'Anjali Ka Store Dekhein',
      ctaTitle: 'Apna Business Digital Banane Ke Liye Ready Hain?',
      ctaSub: 'Na credit card chahiye, na heavy app download. Bas aapka phone aur aapki aawaaz.',
      ctaLaunch: 'Abhi Store Launch Karein',
      ctaDemo: 'Vendor Console Kholein',
      catSubtitles: {
        'Traditional Clothing': 'Handloom Sarees & Stoles',
        'Handicrafts & Art': 'Mitti Ke Bartan & Decor',
        'Pickles & Spices': 'Ghar Ke Masale & Achaar',
        'Home Kitchen': 'Ghar Jaisi Taaza Thali',
        'Street Food': 'Chaat, Samosa & Chai',
        'Bakery & Sweets': 'Desi Ghee Mithai & Bakes',
      },
    },
    auth: {
      title: 'Ghar Bazaar Mein Swagat Hai',
      subtitle: 'Apna dashboard kholne ya orders manage karne ke liye mobile number se sign in karein.',
      selectProfileType: 'Apna Profile Type Chunein*',
      mobileNumber: 'Mobile Number (WhatsApp Linked)*',
      preferredLang: 'Pasandida Language',
      sendOtp: 'OTP Bhejein',
      sendingOtp: 'OTP Bhej Rahe Hain...',
      enterOtpTitle: 'Mobile OTP Verify Karein',
      sentTo: '6-digit code bheja gaya hai',
      autoFillDemo: 'Demo OTP Auto-Fill (123456)',
      verifyContinue: 'Verify Karein & Dashboard Kholein',
      verifying: 'Verify ho raha hai...',
      changeNumber: 'Mobile Number Badlein',
      alreadySignedIn: 'Signed in hai:',
      switchOrLogout: 'Dashboard switch karne ke liye profile chunein ya sign out karein.',
      signOut: 'Sign Out',
    },
    explore: {
      badge: 'Asli Local Bharat Khojein',
      title: 'Aas-Paas Ke Local Sellers & Home Kitchens Explore Karein',
      subtitle: 'Street food thelas, home kitchens, potters aur mahila artisan groups se bina commission ke direct order karein.',
      searchPlaceholder: 'Dukaan ka naam, item, city ya market search karein...',
      gridView: 'Grid View',
      mapView: 'Simulated Map',
      allDistances: 'Saari Doori',
      within2km: '2 km ke andar',
      within3km: '3 km ke andar',
      within5km: '5 km ke andar',
      simulatedMapTitle: 'Simulated Hyperlocal Radius Map',
      simulatedMapSub: 'Profile dekhne ke liye kisi bhi pin par click karein.',
      simulatedRadarBadge: 'Simulated Radar View',
      youAreHere: 'Aap Yahan Hain',
      hygieneVerified: 'Hygiene Verified',
      shgBadge: 'SHG Collective',
      ondcLive: 'ONDC Live',
      awaySuffix: 'km door',
      visitStore: 'Store Dekhein',
      saveStore: 'Save Karein',
      savedStore: 'Saved',
      noStoresFound: 'Is filter mein koi store nahi mila.',
    },
    storefront: {
      browseOthers: 'Baaki local sellers dekhein',
      hygieneVerified: 'Hygiene Verified',
      shgCollective: 'Women SHG Collective',
      reviewsSuffix: 'customer reviews',
      estPrefix: 'Est.',
      chatWhatsApp: 'WhatsApp Par Baat Karein',
      scanQrUpi: 'QR / UPI Scan Karein',
      aboutVendor: 'Vendor & Hamari Kahani',
      preOrderReady: 'Pre-Order & Subscriptions Available',
      searchMenuPlaceholder: 'Menu ya items search karein...',
      itemsShowing: 'items available',
      addToCart: 'Add',
      soldOut: 'Khatam',
      tomorrowOnly: 'Kal Milega',
      reviewsTitle: 'Customer Reviews',
      writeReview: 'Review Likhein',
      vendorReplyLabel: 'Seller Ka Jawab:',
      reportStore: 'Quality / Hygiene Report Karein',
      viewCart: 'Cart Dekhein & Order Karein',
      itemsLabel: 'items',
      submitReviewTitle: 'Apna Experience Share Karein',
      yourName: 'Aapka Naam*',
      ratingLabel: 'Rating',
      yourReview: 'Aapka Review*',
      submitReviewBtn: 'Review Post Karein',
      reportTitle: 'Store Concern Report Karein',
      reportReason: 'Wajah',
      reportDetails: 'Poori Jankari',
      submitReportBtn: 'Report Bhejein',
      linkCopied: 'Store link copy ho gaya!',
      reviewPosted: 'Dhanyawad! Aapka review live ho gaya hai.',
      reportSubmitted: 'Aapki report review ke liye submit ho gayi.',
      savedToast: 'Saved Sellers mein add ho gaya!',
      removedToast: 'Saved Sellers se hataya gaya.',
    },
    cart: {
      title: 'Aapka Order Cart',
      orderPlacedTitle: 'Order Successfully Place Ho Gaya!',
      orderPlacedSub: 'Seller ko aapka order mil gaya hai. Customer Dashboard mein track karein.',
      scanPayTitle: 'Scan & Pay Karein',
      scanPaySub: 'Google Pay, PhonePe, Paytm ya BHIM UPI se scan karein',
      simulatePaidBtn: 'UPI Payment Done Maanein (Demo)',
      backToSummary: 'Order Summary Par Wapas',
      emptyTitle: 'Aapka cart khaali hai',
      emptySub: 'Order karne ke liye catalog se kuch fresh items add karein.',
      contactDeliveryHeading: 'Contact & Delivery Details',
      orderModeLabel: 'Order Schedule Mode',
      instant: 'Abhi (Instant)',
      preOrder: 'Pre-Order',
      weeklySub: 'Weekly Pack',
      monthlyTiffin: 'Monthly Plan',
      pickupSlotLabel: 'Time Slot Chunein',
      yourNamePlaceholder: 'Aapka Naam (Optional)',
      phonePlaceholder: 'Mobile Number (Optional)',
      addressPlaceholder: 'Delivery Address / Landmark',
      totalPayable: 'Total Amount',
      orderWhatsAppBtn: 'WhatsApp Se Order Karein',
      payUpiBtn: 'UPI QR Se Pay Karein',
    },
    qr: {
      subtitle: 'Customer Digital QR Standee',
      badge: 'WhatsApp Order & UPI Payment ke liye Scan Karein',
      upiLabel: 'UPI',
      hint: 'Is QR ko counter, thele ya packet par lagayein. Customer bina app install kiye scan kar sakte hain!',
      printBtn: 'Print Standee',
      closeBtn: 'Band Karein',
    },
    voice: {
      listening: 'Sun raha hoon... Aaram se Hindi ya English mein bolein',
      tapToRecord: 'Apni Kahani Record Karne Ke Liye Mic Dabayein',
      speakHint: 'Batayein aap kya banate hain, ingredients, price aur apna area.',
      quickTestTitle: 'Quick Test: Category Voice Presets',
      quickTestBadge: '1-Click Voice Demo',
      transcriptLabel: 'Voice Transcript (Draft Mein Auto-Save Hota Hai)',
      savedInDraft: 'Draft mein saved',
      placeholder: 'Apne business, specialty items, prices aur kahani ke baare mein bolein ya likhein...',
      presets: {
        homeKitchenTitle: 'Home Kitchen Sample',
        streetFoodTitle: 'Street Food Sample',
        shgCraftsTitle: 'Mahila SHG Sample',
      },
    },
    generator: {
      badge: 'Voice-First AI Store Builder',
      title: 'Ek Baar Bolo, Ready-to-Sell Brand Pao',
      subtitle: '5 easy steps mein apne thele, kitchen ya craft ko verified digital store banayein.',
      stepOf: 'Step',
      steps: ['1. Details', '2. Photos', '3. Voice Note', '4. AI Branding', '5. Publish & QR'],
      step1Title: 'Step 1: Apna Business Profile Bharein',
      step1Sub: 'Category chunein taaki photos aur catalog aapke kaam ke hisab se aayein.',
      businessNameLabel: 'Business / Brand Naam',
      businessNameOptional: '(Optional — AI bana sakta hai)',
      businessNamePlaceholder: 'e.g. Sharma Ji Famous Snacks',
      ownerNameLabel: 'Owner / Artisan Naam*',
      ownerNamePlaceholder: 'e.g. Ram Prasad Sharma',
      categoryLabel: 'Business Category*',
      locationLabel: 'Location & Market*',
      locationPlaceholder: 'e.g. Chandni Chowk, Delhi',
      prefLangLabel: 'Voice & Storefront ke liye Language',
      continueStep2: 'Photos Par Jayein (Step 2)',
      step2Title: 'Step 2: 3–5 Business Photos Chunein',
      step2Sub: 'Aapki category ke hisab se samples aur pehle save ki gayi photos yahan hain.',
      photosSelected: 'photos selected',
      uploadPhoto: 'Photo Upload Karein',
      orClickPreset: 'ya neeche se chunein',
      savedImagesHeading: 'Is Category Ki Pehle Saved Photos',
      categoryPresetsHeading: 'Ke Liye Best Sample Photos',
      continueStep3: 'Voice Note Par Jayein (Step 3)',
      step3Title: 'Step 3: Voice Onboarding',
      step3Sub: 'Mic dabakar bolein ya neeche edit karein. Aapka voice text har step par save rahega.',
      voiceSavedToast: 'Voice note save ho gaya!',
      generateBtn: 'AI Se Brand Banayein',
      generatingBtn: 'Brand Ban Raha Hai...',
      synthesizingTitle: 'Aapka Digital Brand Identity Taiyaar Ho Raha Hai...',
      stages: [
        '1. Saved voice note se items aur prices samajh rahe hain...',
        '2. Business category aur photos match kiye ja rahe hain...',
        '3. Bilingual product descriptions aur story ban rahi hai...',
        '4. Sahi prices aur estimated profit margin calculate ho raha hai...',
      ],
      aiGeneratedBadge: 'AI Brand Identity Ready (Editable)',
      regenerate: 'Dobara Banayein',
      storyLabel: 'Generated Vendor Story (Edit kar sakte hain):',
      catalogHeading: 'AI-Extracted Catalog & Fair Pricing',
      suggestedPriceLabel: 'Selling Price (₹):',
      estProfitLabel: 'Est. Profit:',
      adjustVoiceBtn: 'Back / Voice Badlein',
      publishBtn: 'Store Publish Karein & QR Banayein',
      liveTitle: 'Mubarak Ho! Aapka Digital Store Live Ho Gaya!',
      liveSub: 'Customers ab aapka QR scan karke ya link kholkar direct WhatsApp par order kar sakte hain.',
      scanToOrderPay: 'Order & Pay Ke Liye Scan Karein',
      poweredBy: 'Powered by Ghar Bazaar',
      copyLink: 'Link Copy Karein',
      openPublicStore: 'Public Storefront Kholein',
      goToVendorDash: 'Vendor Dashboard Par Jayein',
      resetDraft: 'Naya Draft Shuru Karein',
    },
    vendorDashboard: {
      onlineBadge: 'Store Online & Discoverable Hai',
      welcomeSub: 'Yeh raha aapka live business summary:',
      recordSaleBtn: '+ Sale Record Karein',
      showQrBtn: 'QR Standee Dikhao',
      totalSales: 'Total Recorded Sales',
      weeklyGrowth: 'Pichle hafte se +24%',
      todayOrders: 'Store Orders',
      activeLabel: 'Active',
      deliveredLabel: 'Delivered',
      activeProducts: 'Active Products',
      liveCatalogItems: 'Catalog mein live items',
      outOfStockNotice: 'out of stock hain',
      storeViews: 'Storefront Visits',
      qrClicks: 'QR scans & links se',
      ondcTitle: 'ONDC Network Discovery',
      ondcLiveDesc: 'Hyperlocal discovery & ONDC buyer apps par dikh raha hai',
      ondcPausedDesc: 'Network discovery paused hai — direct QR abhi bhi chalu hai',
      ondcLive: 'ONDC Live',
      ondcEnable: 'ONDC Chalu Karein',
      revenueChartTitle: '7-Day Digital vs Cash Sales',
      last7Days: 'Pichle 7 Din',
      incomingOrdersTitle: 'Incoming Customer Orders',
      noOrdersYet: 'Abhi is store ke liye koi order nahi aaya.',
      markNextPrefix: 'Aage Karein:',
      quickAlertsTitle: 'Alerts & Next Actions',
      stockAlertTitle: 'Inventory Check Karein',
      allStockedTitle: 'Saare Products Stock Mein Hain',
      allStockedSub: 'Aapka poora catalog orders lene ke liye ready hai.',
      manageInventory: 'Inventory Manage Karein',
      fssaiChecklistTitle: 'FSSAI & UPI Fraud Readiness',
      fssaiChecklistSub: '₹100 FoSCoS hygiene checklist aur fraud safety guide dekhein.',
      openGuide: 'Guidance Hub Kholein',
      recordSaleModalTitle: 'Counter Sale Record Karein',
      amountLabel: 'Sale Amount (₹)*',
      paymentMethodLabel: 'Payment Method',
      customerNameLabel: 'Customer Naam (Optional)',
      notesLabel: 'Item / Note (Optional)',
      saveSaleBtn: 'Transaction Save Karein',
    },
    customerDashboard: {
      badge: 'Customer Order & Discovery Hub',
      title: 'Aapke Local Orders & Saved Sellers',
      subtitle: 'Ghar ke kitchens, thelas aur artisans ke live orders track karein, reorder karein aur naye sellers khojein.',
      totalOrders: 'Orders Placed',
      activeOrders: 'Active Orders',
      savedStores: 'Saved Sellers',
      cartItems: 'Cart Items',
      exploreCta: 'Local Sellers Dekhein',
      openCartCta: 'Current Store Kholein',
      liveOrdersTitle: 'Live Order Tracking & History',
      liveOrdersSub: 'Seller dashboard se real-time synced status.',
      noOrdersTitle: 'Abhi tak koi order nahi hai',
      noOrdersSub: 'Pehla direct order karne ke liye local kitchens aur artisans explore karein.',
      browseNearbyBtn: 'Local Sellers Dekhein',
      reorderBtn: 'Reorder Karein',
      visitStoreBtn: 'Store Dekhein',
      chatVendorBtn: 'WhatsApp',
      savedStoresTitle: 'Saved Favorite Sellers',
      savedStoresSub: 'Aapke bookmark kiye hue bharosemand local sellers.',
      noSavedTitle: 'Abhi koi saved store nahi hai',
      noSavedSub: 'Kisi bhi storefront par Save dabakar favorite list banayein.',
      discoverStoresTitle: 'Nearby Recommended Sellers',
      discoverStoresSub: 'Bina kisi markup ke direct order karein.',
      removeSaved: 'Saved',
      reorderedToast: 'Items aapke cart mein add ho gaye!',
      orderModeLabel: 'Mode',
      fulfillmentLabel: 'Delivery',
      paymentLabel: 'Payment',
    },
    shgDashboard: {
      badge: 'NRLM & NABARD SHG Cooperative Hub',
      leaderPrefix: 'Group Leader:',
      govRegistered: 'Government Registered SHG',
      addMemberBtn: '+ SHG Member Jodein',
      activeWomen: 'Active Mahila Artisans',
      activeContributorsSub: 'Active collective contributors',
      sharedProduction: 'Shared Catalog Production',
      unitsSuffix: 'Units',
      sharedCatalogSub: 'Group crafts & textiles',
      distributedEarnings: 'Distributed Earnings',
      paidDirectSub: 'Members ko direct paid',
      revolvingBalance: 'Pooled Revolving Fund',
      reservedBulkSub: 'Bulk raw material ke liye',
      ledgerTitle: 'Artisan Member Ledger & Transparent Payouts',
      ledgerSub: 'Banaye gaye units ke hisab se member earnings automatically calculate hoti hain.',
      pendingPayouts: 'Pending Payouts:',
      colMember: 'Member Naam',
      colSkill: 'Skill / Role',
      colItems: 'Units Contributed',
      colShare: 'Earnings Share',
      colStatus: 'Payout Status',
      colActions: 'Actions',
      logWorkBtn: '+ Work Log',
      payOutBtn: 'Pay Out',
      paidBtn: 'Settled',
      addContribTitle: 'Artisan Production Log Karein',
      unitsAddedLabel: 'Units Produced*',
      saveContribBtn: 'Ledger Mein Add Karein',
      payoutConfirmTitle: 'Jan Dhan / Bank Payout Confirm Karein',
      payoutConfirmSub: 'Registered SHG member account mein pending share transfer karein:',
      confirmPayoutBtn: 'Confirm Payout (Demo)',
      addMemberTitle: 'Naya SHG Member Add Karein',
      memberNameLabel: 'Poora Naam*',
      roleLabel: 'Group Role',
      phoneLabel: 'Mobile Number',
      skillLabel: 'Craft / Skill',
      saveMemberBtn: 'Member Add Karein',
    },
    inventory: {
      badge: 'Live Stock & Product Manager',
      title: 'Menu & Inventory Control',
      subtitle: '1-click mein availability badlein. Updates turant storefront par dikhte hain.',
      viewPublicMenu: 'Public Menu Dekhein',
      addNewItem: '+ Naya Item Add Karein',
      speakStockUpdate: 'Bolkar Stock Badlein',
      listening: 'Sun raha hoon...',
      voicePlaceholder: 'Bolein ya likhein: "Rajma sold out" ya "Halwa available"',
      searchPlaceholder: 'Naam se item search karein...',
      allStatuses: 'All Statuses',
      colProduct: 'Product Details',
      colCategory: 'Category',
      colPrice: 'Selling Price',
      colMargin: 'Cost & Margin',
      colStock: 'Stock Qty',
      colStatus: 'Availability Status',
      colActions: 'Actions',
      profitPerUnit: 'profit/unit',
      modalAddTitle: 'Naya Product Add Karein',
      modalEditTitle: 'Product Edit Karein',
      itemNameEn: 'Product Name*',
      itemNameLocal: 'Hindi / Regional Name (Optional)',
      descLabel: 'Description / Ingredients',
      sellingPrice: 'Selling Price (₹)*',
      costPrice: 'Cost to Make (₹)',
      unitLabel: 'Unit',
      categoryLabel: 'Catalog Section',
      stockQtyLabel: 'Stock Quantity',
      photoUrlLabel: 'Photo URL ya Preset',
      savedAndCategoryPhotos: 'Category / Saved Photos Chunein',
      pureVegLabel: 'Pure Vegetarian / Safe Item',
      updateBtn: 'Update Product',
      addBtn: 'Catalog Mein Jodein',
    },
    pricing: {
      badge: 'Fair Micro-Enterprise Pricing Calculator',
      title: 'Intelligent Pricing & Margin Assistant',
      subtitle: 'Ingredients, apni mehnat, packaging aur gas ka kharch dalkar sahi daam aur munafa nikaalein.',
      section1Title: '1. Production Batch Costs',
      batchSizePrefix: 'Batch size:',
      unitsSuffix: 'units',
      productNameLabel: 'Product / Dish Name',
      batchOutputLabel: 'Batch Output (Units Produced)*',
      ingredientsCostLabel: 'Raw Materials / Ingredients Cost (₹)*',
      labourHeading: 'Artisan & Cooking Labour (Apni Mehnat Jodein)',
      timeSpentLabel: 'Time Spent (Hours)',
      hourlyWageLabel: 'Hourly Fair Rate (₹/hr)',
      packagingLabel: 'Packaging Cost (₹)',
      fuelLabel: 'Fuel, Gas & Overhead (₹)',
      marginHeading: '2. Target Profit Margin',
      suggestedPriceTitle: 'Sahi Selling Price Suggestion',
      suggestedLabel: 'Suggested Price:',
      perUnitSuffix: 'per unit',
      costPerUnit: 'Cost / Unit',
      profitPerUnit: 'Net Profit / Unit',
      batchProfit: 'Total Batch Profit',
      breakdownTitle: 'Cost Breakdown',
    },
    sales: {
      badge: 'Digital Ledger & Bookkeeping',
      title: 'Sales & Digital Payments',
      subtitle: 'Daily cash aur UPI hisab ek jagah rakhein taaki micro-loans ke liye proof bane.',
      exportCsv: 'CSV Export Karein',
      recordNewSale: '+ Nayi Sale Record Karein',
      totalRevenue: 'Total Recorded Revenue',
      upiCollection: 'UPI Digital Collection',
      cashCounter: 'Counter Cash',
      avgTicket: 'Average Order Value',
      weeklyChartTitle: '7-Day UPI vs Cash Trend',
      splitChartTitle: 'Payment Method Split',
      ledgerTitle: 'Transaction Ledger',
      searchPlaceholder: 'Customer, note ya ID search karein...',
      allTypes: 'All Methods',
      colTxnId: 'Txn ID',
      colCustomer: 'Customer & Note',
      colMethod: 'Method',
      colAmount: 'Amount',
      colTime: 'Time',
    },
    reviews: {
      badge: 'Reputation & Social Proof',
      title: 'Customer Reviews & Ratings',
      subtitle: 'Apne ilake mein bharosa badhayein aur verified buyers ko reply karein.',
      simulateBtn: '+ Demo Review Add Karein',
      basedOnPrefix: 'Total',
      verifiedReviewsSuffix: 'verified neighbor reviews par aadharit',
      topVendorBadge: 'Top Rated Local Seller',
      distributionTitle: 'Rating Distribution',
      allRatings: 'All Ratings',
      aiAutoReply: 'Polite Reply Banayein',
      replyPlaceholder: 'Customer ke liye pyara reply likhein...',
      sendReply: 'Reply Post Karein',
      replyBtn: 'Reply Karein',
      modalTitle: 'Customer Review Add Karein (Demo)',
      postReviewBtn: 'Review Publish Karein',
    },
    credit: {
      badge: 'Digital Footprint to Formal Credit',
      title: 'Credit Readiness & Micro-Loans',
      subtitle: 'Daily UPI aur sales logs ko collateral-free bank loans ke proof mein badlein.',
      checkEligibilityBtn: 'Loan Eligibility Check Karein (Demo)',
      scoreLabel: 'Ghar Bazaar Financial Health Score',
      gradeLabel: 'Credit-Ready: Grade A (Low Risk)',
      scoreDesc: 'UPI regularity, order count aur verified customer ratings se calculate hota hai.',
      estCapacity: 'Estimated Credit Capacity:',
      eligStatus: 'Eligibility Status:',
      preQualified: 'PM SVANidhi / NRLM ke liye Pre-Qualified',
      indicatorsTitle: 'Proof-of-Business Indicators',
      chartTitle: '30-Day Sales Consistency Proof',
      schemesTitle: 'Eligible Sarkari & Bank Loan Schemes',
      maxLimit: 'Max Limit:',
      interestRate: 'Interest Rate:',
      applyScheme: 'Eligibility Check Karein',
      modalTitle: 'Credit Eligibility Summary (Demo)',
    },
    guidance: {
      badge: 'Micro-Vendor Enablement & Safety Hub',
      titlePrefix: 'Business Guidance:',
      subtitle: 'Aasaan bhasha mein FSSAI registration, packaging options aur UPI fraud safety.',
      complianceLabel: 'Compliance Score',
      readySuffix: 'Ready',
      tab1: '1. FSSAI & Hygiene Guide',
      tab2: '2. Affordable Packaging',
      tab3: '3. Bank & UPI Fraud Safety',
      fssaiTitle: 'FSSAI Basic Registration Checklist (₹100/yr)',
      fssaiSub: 'ONDC aur corporate orders ke liye home kitchens aur thelas ke liye zaroori.',
      officialPortal: 'Official FoSCoS Portal',
      qrRecommendation: 'Tip: Har packet par apna Ghar Bazaar QR sticker lagayein!',
      goldenRuleTag: 'Digital Payments Ka Golden Rule',
      goldenRuleTitle: 'Paisa Aane Ke Liye Kabhi UPI PIN Nahi Lagta!',
      goldenRuleSub: 'Customer payment ya subsidy lene ke liye kabhi UPI PIN, OTP ya anjaan QR scan na karein.',
      helplineLabel: 'Cyber Fraud Helpline',
      dialLabel: 'Dial 1930',
      checkSafeAction: 'Safe Action Dekhein',
    },
  },

  mr: {
    common: {
      brandNameFirst: 'घर',
      brandNameSecond: 'बाझार',
      tagline: 'एकदा बोला, दुकान तयार',
      save: 'जतन करा',
      cancel: 'रद्द करा',
      back: 'मागे',
      next: 'पुढे',
      clear: 'साफ करा',
      copy: 'कॉपी करा',
      copied: 'कॉपी झाले!',
      search: 'शोधा',
      all: 'सर्व',
      add: 'जोडा',
      edit: 'संपादित करा',
      delete: 'काढून टाका',
      print: 'प्रिंट करा',
      share: 'शेअर करा',
      close: 'बंद करा',
      apply: 'लागू करा',
      update: 'अपडेट करा',
      loading: 'लोड होत आहे...',
      viewAll: 'सर्व पहा',
      openStorefront: 'दुकान उघडा',
      storeQR: 'दुकान QR',
      addProduct: 'उत्पादन जोडा',
      greeting: 'नमस्कार',
      verified: 'पडताळलेले',
      vegOnly: 'फक्त शाकाहारी',
      pureVeg: 'शुद्ध शाकाहारी',
      pickup: 'स्वतः पिकअप',
      homeDelivery: 'घरपोच डिलिव्हरी',
      cash: 'रोख',
      upi: 'UPI',
      demoNoteTitle: 'डेमो प्रात्यक्षिक:',
      demoNoteBodyStart: 'क्लायंट-साइड सिम्युलेशन वापरते. प्रत्यक्ष वापरात हे',
      demoNoteBodyMid: 'आणि',
      demoNoteBodyEnd: 'शी सुरक्षितपणे जोडले जाते. कोणतेही वास्तविक पैसे किंवा वैयक्तिक माहिती पाठवली जात नाही.',
      dismiss: 'नोट बंद करा',
      justNow: 'आत्ताच',
      noResults: 'जुळणारे निकाल आढळले नाहीत.',
      resetFilters: 'फिल्टर रीसेट करा',
      backToLanding: 'मुख्य पृष्ठावर जा',
    },
    roles: {
      vendor: 'विक्रेता',
      customer: 'ग्राहक',
      shg_member: 'बचत गट',
      vendorDesc: 'हातगाडी / स्वयंपाकघर',
      customerDesc: 'स्थानिक खरेदी',
      shgDesc: 'महिला गट',
      activeViewMode: 'सक्रिय डॅशबोर्ड:',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      explore: 'जवळची दुकाने पहा',
      howItWorks: 'हे कसे कार्य करते',
      vendorDashboard: 'विक्रेता डॅशबोर्ड',
      customerDashboard: 'ग्राहक डॅशबोर्ड',
      shgDashboard: 'बचत गट डॅशबोर्ड',
      createStoreCta: 'माझे दुकान तयार करा',
      viewStorefront: 'दुकान पहा',
      switchStore: 'दुकान बदला',
      generateNewStore: '+ नवीन AI दुकान तयार करा',
      aiStoreGenerator: 'AI दुकान निर्माता',
      loginSwitchAccount: 'लॉगिन / खाते बदला',
      changeLanguage: 'भाषा बदला',
      activeCart: 'कार्ट',
      browseSellers: 'विक्रेते पहा',
    },
    sidebar: {
      vendorSection: 'विक्रेता कामकाज',
      customerSection: 'ग्राहक केंद्र',
      shgSection: 'बचत गट सहकारी कामकाज',
      overview: 'सारांश डॅशबोर्ड',
      aiGenerator: 'AI दुकान निर्माता',
      voiceBadge: 'आवाज',
      inventory: 'साठा आणि यादी',
      pricing: 'योग्य किंमत सहाय्यक',
      sales: 'विक्री व UPI खाते',
      shg: 'बचत गट व्यवस्थापन',
      shgBadge: 'SHG',
      reviews: 'ग्राहक अभिप्राय',
      credit: 'कर्ज पात्रता',
      guidance: 'FSSAI आणि सुरक्षा मार्गदर्शक',
      guideBadge: 'मार्गदर्शक',
      customerHome: 'माझ्या ऑर्डर्स आणि केंद्र',
      customerOrders: 'ऑर्डर ट्रॅकिंग',
      customerFavorites: 'जतन केलेली दुकाने',
      exploreSellers: 'स्थानिक दुकाने पहा',
      featuredStore: 'सध्याचे दुकान उघडा',
      shgOverview: 'बचत गट खाते व पेआउट',
      shgCatalog: 'सामूहिक उत्पादन यादी',
      shgSales: 'गट विक्री व UPI',
      shgCredit: 'SHG-बँक कर्ज',
      shgGuidance: 'SHG आणि FSSAI मार्गदर्शक',
      openLiveStorefront: 'लाइव्ह दुकान उघडा',
      switchAccount: 'मोबाईल खाते बदला',
    },
    footer: {
      description: 'भारतातील हातमाग विणकर, कुंभार, लोणचे निर्माते, घरगुती स्वयंपाकघरे, हातगाडी विक्रेते, बेकर्स आणि महिला बचत गटांना (SHG) डिजिटल ओळख देणारे व्यासपीठ.',
      voiceBadge: 'आवाज-आधारित AI',
      ondcBadge: 'ONDC-सज्ज रचना',
      svanidhiBadge: 'पीएम स्वनिधी सुसंगत',
      platformHeading: 'व्यासपीठ',
      cooperativeHeading: 'सहकारी गट आणि कर्ज',
      supportHeading: 'मदत आणि भाषा',
      supportDesc: 'मराठी, हिन्दी, इंग्रजी, हिंग्लिश आणि तमिळमध्ये उपलब्ध. कमी नेटवर्कवरही सहज चालते.',
      helpline: 'हेल्पलाइन: 1800-GHAR-BAZAAR',
      helplineSub: 'विक्रेत्यांसाठी टोल-फ्री आवाज मदत',
      copyright: 'घर बाझार. भारतीय सूक्ष्म उद्योजकांसाठी अभिमानाने निर्मित.',
      madeWith: 'प्रेमाने निर्मित',
      madeFor: 'डिजिटल इंडिया व स्थानिक विक्रेत्यांसाठी',
      links: {
        generator: 'AI दुकान निर्माता',
        vendorDashboard: 'विक्रेता डॅशबोर्ड',
        customerDashboard: 'ग्राहक डॅशबोर्ड',
        inventory: 'साठा व्यवस्थापक',
        pricing: 'किंमत कॅल्क्युलेटर',
        sales: 'विक्री व UPI ट्रॅकर',
        shg: 'SHG सदस्य खाते',
        credit: 'कर्ज पात्रता स्कोर',
        guidance: 'FSSAI आणि सुरक्षा मार्गदर्शक',
        reviews: 'ग्राहक अभिप्राय',
        explore: 'स्थानिक दुकाने पहा',
        sampleStore: 'नमुना दुकान पहा',
      },
    },
    landing: {
      heroBadge: 'भारतातील स्थानिक उद्योजकांसाठी डिजिटल व्यासपीठ',
      heroTitleStart: 'तुमचा व्यवसाय',
      heroTitleHighlight: 'ओळखला गेला पाहिजे.',
      heroSub: 'तुमची हातगाडी, घरगुती स्वयंपाकघर किंवा हस्तकला काही मिनिटांत डिजिटल व्यवसायात बदला.',
      heroCtaPrimary: 'मोफत दुकान तयार करा',
      heroCtaSecondary: 'स्थानिक दुकाने पहा',
      stat1Val: '३ मिनिटे',
      stat1Label: 'आवाजातून दुकान तयार',
      stat2Val: '०%',
      stat2Label: 'प्लॅटफॉर्म कमिशन',
      stat3Val: '₹०',
      stat3Label: 'सुरुवातीचा खर्च',
      showcaseClothing: 'पारंपारिक वस्त्रे • हातमाग',
      showcasePottery: 'मातीची भांडी व सजावट',
      showcaseKitchen: 'घरगुती जेवण व थाळी',
      howItWorksBadge: 'सोपी सुरुवात',
      howItWorksTitle: '४ सोप्या टप्प्यांत कसे चालते',
      howItWorksSub: 'प्रथमच डिजिटल होणारे विक्रेते, कारागीर, विणकर आणि महिला बचत गटांसाठी खास तयार केलेले.',
      steps: [
        { title: 'उत्पादनांचे फोटो टाका', desc: 'तुमच्या साड्या, मातीची भांडी, पदार्थ, मसाले किंवा मिठाईचे ३–५ फोटो काढा.' },
        { title: 'तुमच्या भाषेत बोला', desc: 'माइक दाबा आणि मराठी, हिन्दी, इंग्रजी किंवा तमिळमध्ये तुमच्या व्यवसायाची माहिती बोला.' },
        { title: 'डिजिटल दुकान तयार करा', desc: 'AI लगेच तुमचा ब्रँड, टॅगलाइन, द्विभाषी यादी आणि योग्य दर तयार करतो.' },
        { title: 'QR शेअर करा आणि विक्री करा', desc: 'काउंटरवर QR लावा, WhatsApp वर पाठवा आणि थेट UPI ने पैसे मिळवा.' },
      ],
      ecosystemBadge: 'संपूर्ण व्यवस्था',
      ecosystemTitle: 'ऑफलाइन विक्रेत्याला वाढण्यासाठी लागणारे सर्व काही',
      ecosystemSub: 'विणकर, कुंभार, हातगाडी विक्रेते, घरगुती स्वयंपाकघरे आणि ग्रामीण गटांसाठी उपयुक्त साधने.',
      tryFeature: 'सुविधा पहा',
      features: [
        { title: 'AI ब्रँडिंग', desc: 'ब्रँडचे नाव, टॅगलाइन आणि द्विभाषी उत्पादन माहिती आपोआप तयार करा.' },
        { title: 'आवाजाद्वारे व्यवस्थापन', desc: 'टाईप न करता फक्त बोलून स्टॉक उपलब्ध किंवा संपला ते अपडेट करा.' },
        { title: 'स्मार्ट साठा नियंत्रण', desc: 'एका क्लिकमध्ये उपलब्ध, संपले किंवा उद्या निवडा.' },
        { title: 'योग्य किंमत सहाय्यक', desc: 'कच्चा माल, मजुरी आणि पॅकिंग खर्च जोडून योग्य नफा मोजा.' },
        { title: 'डिजिटल विक्री व UPI', desc: 'दररोजच्या रोख आणि UPI विक्रीची नोंद व तक्ते पहा.' },
        { title: 'बचत गट केंद्र', desc: 'महिला गटाचे सदस्य, सामूहिक माल आणि पारदर्शक पेआउट सांभाळा.' },
        { title: 'ग्राहक अभिप्राय', desc: 'स्टार रेटिंग आणि उत्तरांद्वारे ग्राहकांचा विश्वास वाढवा.' },
        { title: 'कर्ज पात्रता व FSSAI', desc: 'दैनिक विक्रीतून पीएम स्वनिधी व मुद्रा पात्रता आणि FSSAI मार्गदर्शन मिळवा.' },
      ],
      impactBadge: 'खरा सामाजिक बदल',
      impactTitle: 'भारतातील लहान उद्योजकांना सक्षम करणे',
      impactDesc: '६.३ कोटींहून अधिक सूक्ष्म व्यवसाय भारताची अर्थव्यवस्था चालवतात, तरीही ९०% ऑनलाइन शोधता येत नाहीत. घर बाझार आवाजाद्वारे ही दरी भरून काढते.',
      impactStat1Desc: 'महिला संचलित घरगुती रसोई व SHG कारागीर',
      impactStat2Desc: 'QR ऑर्डर सुरू केल्यानंतर सरासरी मासिक वाढ',
      testimonialRole: 'संस्थापिका, माँ की रसोई (गाझियाबाद)',
      testimonialQuote: 'पूर्वी फक्त जवळच्या ४ शेजाऱ्यांनाच माहीत होते. घर बाझारवर २ मिनिटांचा आवाज रेकॉर्ड करून माझे दुकान आणि QR तयार झाले. आज दररोज ३५+ लोक WhatsApp वरून जेवण मागवतात!',
      verifiedVendor: 'घर बाझारवर पडताळलेले विक्रेते',
      viewSampleStore: 'अंजलीचे दुकान पहा',
      ctaTitle: 'तुमचा व्यवसाय डिजिटल करायला तयार आहात का?',
      ctaSub: 'क्रेडिट कार्ड नाही, जड ॲप नाही. फक्त तुमचा फोन आणि आवाज.',
      ctaLaunch: 'आताच दुकान सुरू करा',
      ctaDemo: 'विक्रेता डॅशबोर्ड उघडा',
      catSubtitles: {
        'Traditional Clothing': 'हातमाग साड्या व ओढण्या',
        'Handicrafts & Art': 'मातीची कला व सजावट',
        'Pickles & Spices': 'घरगुती मसाले व लोणचे',
        'Home Kitchen': 'ताजे घरगुती जेवण',
        'Street Food': 'चाट, समोसा व चहा',
        'Bakery & Sweets': 'तूप मिठाई व बेकरी',
      },
    },
    auth: {
      title: 'घर बाझारमध्ये स्वागत आहे',
      subtitle: 'तुमचा डॅशबोर्ड किंवा ऑर्डर पाहण्यासाठी मोबाईल नंबरने साइन इन करा.',
      selectProfileType: 'तुमचा प्रोफाइल प्रकार निवडा*',
      mobileNumber: 'मोबाईल नंबर (WhatsApp जोडलेला)*',
      preferredLang: 'पसंतीची भाषा',
      sendOtp: 'OTP मिळवा',
      sendingOtp: 'OTP पाठवत आहे...',
      enterOtpTitle: 'मोबाईल OTP तपासा',
      sentTo: '६ अंकी कोड पाठवला:',
      autoFillDemo: 'डेमो OTP भरा (123456)',
      verifyContinue: 'पडताळणी करा व डॅशबोर्ड उघडा',
      verifying: 'तपासत आहे...',
      changeNumber: 'मोबाईल नंबर बदला',
      alreadySignedIn: 'साइन इन केलेला नंबर:',
      switchOrLogout: 'डॅशबोर्ड बदलण्यासाठी प्रोफाइल निवडा किंवा साइन आउट करा.',
      signOut: 'साइन आउट',
    },
    explore: {
      badge: 'स्थानिक अस्सल विक्रेते शोधा',
      title: 'जवळचे व्यवसाय आणि घरगुती स्वयंपाकघरे पहा',
      subtitle: 'हातगाड्या, घरगुती रसोई, कुंभार, विणकर आणि महिला बचत गटांकडून कमिशनशिवाय थेट ऑर्डर करा.',
      searchPlaceholder: 'दुकानाचे नाव, पदार्थ, शहर किंवा बाजार शोधा...',
      gridView: 'ग्रिड दृश्य',
      mapView: 'सिम्युलेटेड नकाशा',
      allDistances: 'सर्व अंतर',
      within2km: '२ किमी आत',
      within3km: '३ किमी आत',
      within5km: '५ किमी आत',
      simulatedMapTitle: 'सिम्युलेटेड जवळच्या अंतराचा नकाशा',
      simulatedMapSub: 'माहिती पाहण्यासाठी नकाशावरील कोणत्याही पिनवर क्लिक करा.',
      simulatedRadarBadge: 'सिम्युलेटेड रडार',
      youAreHere: 'तुम्ही येथे आहात',
      hygieneVerified: 'स्वच्छता प्रमाणित',
      shgBadge: 'बचत गट',
      ondcLive: 'ONDC सुरू',
      awaySuffix: 'किमी दूर',
      visitStore: 'दुकानाला भेट द्या',
      saveStore: 'जतन करा',
      savedStore: 'जतन केले',
      noStoresFound: 'या फिल्टरमध्ये कोणतेही दुकान आढळले नाही.',
    },
    storefront: {
      browseOthers: 'इतर स्थानिक विक्रेते पहा',
      hygieneVerified: 'स्वच्छता प्रमाणित',
      shgCollective: 'महिला बचत गट',
      reviewsSuffix: 'ग्राहक अभिप्राय',
      estPrefix: 'स्थापना',
      chatWhatsApp: 'WhatsApp वर बोला',
      scanQrUpi: 'QR / UPI स्कॅन करा',
      aboutVendor: 'विक्रेता आणि आमची गोष्ट',
      preOrderReady: 'प्री-ऑर्डर व सबस्क्रिप्शन उपलब्ध',
      searchMenuPlaceholder: 'पदार्थ किंवा वस्तू शोधा...',
      itemsShowing: 'उत्पादने उपलब्ध',
      addToCart: 'जोडा',
      soldOut: 'संपले',
      tomorrowOnly: 'फक्त उद्या',
      reviewsTitle: 'ग्राहक अभिप्राय',
      writeReview: 'अभिप्राय लिहा',
      vendorReplyLabel: 'विक्रेत्याचे उत्तर:',
      reportStore: 'गुणवत्ता / स्वच्छता तक्रार करा',
      viewCart: 'कार्ट पहा व ऑर्डर करा',
      itemsLabel: 'वस्तू',
      submitReviewTitle: 'तुमचा अनुभव शेअर करा',
      yourName: 'तुमचे नाव*',
      ratingLabel: 'रेटिंग',
      yourReview: 'तुमचा अभिप्राय*',
      submitReviewBtn: 'अभिप्राय पोस्ट करा',
      reportTitle: 'तक्रार नोंदवा',
      reportReason: 'कारण',
      reportDetails: 'अधिक माहिती',
      submitReportBtn: 'तक्रार पाठवा',
      linkCopied: 'दुकानाची लिंक कॉपी झाली!',
      reviewPosted: 'धन्यवाद! तुमचा अभिप्राय जोडला गेला.',
      reportSubmitted: 'तक्रार तपासणीसाठी नोंदवली गेली.',
      savedToast: 'जतन केलेल्या दुकानांमध्ये जोडले!',
      removedToast: 'जतन केलेल्या यादीतून काढले.',
    },
    cart: {
      title: 'तुमचा ऑर्डर कार्ट',
      orderPlacedTitle: 'ऑर्डर यशस्वीरित्या नोंदवली!',
      orderPlacedSub: 'विक्रेत्याला तुमची ऑर्डर मिळाली आहे. ग्राहक डॅशबोर्डमध्ये स्थिती पहा.',
      scanPayTitle: 'स्कॅन करा आणि पैसे द्या',
      scanPaySub: 'Google Pay, PhonePe, Paytm किंवा BHIM UPI ने स्कॅन करा',
      simulatePaidBtn: 'UPI पेमेंट पूर्ण झाले (डेमो)',
      backToSummary: 'ऑर्डर सारांशावर परत जा',
      emptyTitle: 'तुमचा कार्ट रिकामा आहे',
      emptySub: 'ऑर्डर करण्यासाठी दुकानातून वस्तू जोडा.',
      contactDeliveryHeading: 'संपर्क आणि डिलिव्हरी तपशील',
      orderModeLabel: 'ऑर्डर प्रकार',
      instant: 'तात्काळ',
      preOrder: 'प्री-ऑर्डर',
      weeklySub: 'साप्ताहिक पॅक',
      monthlyTiffin: 'मासिक प्लॅन',
      pickupSlotLabel: 'वेळेचा स्लॉट निवडा',
      yourNamePlaceholder: 'तुमचे नाव (ऐच्छिक)',
      phonePlaceholder: 'मोबाईल नंबर (ऐच्छिक)',
      addressPlaceholder: 'डिलिव्हरी पत्ता / खूण',
      totalPayable: 'एकूण रक्कम',
      orderWhatsAppBtn: 'WhatsApp वर ऑर्डर पाठवा',
      payUpiBtn: 'थेट UPI QR ने पैसे द्या',
    },
    qr: {
      subtitle: 'ग्राहक डिजिटल QR स्टँडी',
      badge: 'WhatsApp ऑर्डर व UPI साठी स्कॅन करा',
      upiLabel: 'UPI',
      hint: 'हा QR काउंटरवर किंवा पॅकेटवर लावा. ग्राहक कोणत्याही ॲपशिवाय स्कॅन करू शकतात!',
      printBtn: 'प्रिंट करा',
      closeBtn: 'बंद करा',
    },
    voice: {
      listening: 'ऐकत आहे... तुमच्या भाषेत सहज बोला',
      tapToRecord: 'व्यवसायाची माहिती रेकॉर्ड करण्यासाठी माइक दाबा',
      speakHint: 'तुम्ही काय विकता, साहित्य, दर आणि तुमचा परिसर सांगा.',
      quickTestTitle: 'त्वरित चाचणी: वर्गानुसार नमुना आवाज',
      quickTestBadge: '१-क्लिक आवाज डेमो',
      transcriptLabel: 'आवाजाचा मजकूर (मसुद्यात आपोआप जतन होतो)',
      savedInDraft: 'मसुद्यात जतन केले',
      placeholder: 'तुमचा व्यवसाय, मुख्य वस्तू, दर आणि माहिती बोला किंवा लिहा...',
      presets: {
        homeKitchenTitle: 'घरगुती स्वयंपाकघर नमुना',
        streetFoodTitle: 'स्ट्रीट फूड नमुना',
        shgCraftsTitle: 'महिला बचत गट नमुना',
      },
    },
    generator: {
      badge: 'आवाज-आधारित AI दुकान निर्माता',
      title: 'एकदा बोला, विक्रीसाठी तयार ब्रँड मिळवा',
      subtitle: '५ सोप्या टप्प्यांत तुमची हातगाडी, स्वयंपाकघर किंवा कला डिजिटल दुकान बनवा.',
      stepOf: 'टप्पा',
      steps: ['१. माहिती', '२. फोटो', '३. आवाज', '४. AI ब्रँडिंग', '५. लाइव्ह व QR'],
      step1Title: 'टप्पा १: तुमचा व्यवसाय तपशील',
      step1Sub: 'योग्य वर्ग निवडा जेणेकरून फोटो आणि उत्पादने तुमच्या व्यवसायानुसार येतील.',
      businessNameLabel: 'व्यवसाय / दुकानाचे नाव',
      businessNameOptional: '(ऐच्छिक — AI सुचवू शकतो)',
      businessNamePlaceholder: 'उदा. शर्मा जी स्नॅक्स',
      ownerNameLabel: 'मालक / कारागीर नाव*',
      ownerNamePlaceholder: 'उदा. राम प्रसाद शर्मा',
      categoryLabel: 'व्यवसाय वर्ग*',
      locationLabel: 'ठिकाण व बाजार*',
      locationPlaceholder: 'उदा. चांदनी चौक, दिल्ली',
      prefLangLabel: 'आवाज आणि दुकानासाठी पसंतीची भाषा',
      continueStep2: 'फोटो निवडण्याकडे जा (टप्पा २)',
      step2Title: 'टप्पा २: ३–५ व्यवसाय फोटो निवडा',
      step2Sub: 'तुमच्या वर्गानुसार नमुना फोटो आणि आधी जतन केलेले फोटो येथे दिसत आहेत.',
      photosSelected: 'फोटो निवडले',
      uploadPhoto: 'फोटो अपलोड करा',
      orClickPreset: 'किंवा खाली निवडा',
      savedImagesHeading: 'या वर्गासाठी आधी जतन केलेले फोटो',
      categoryPresetsHeading: 'साठी योग्य नमुना फोटो',
      continueStep3: 'आवाज रेकॉर्डिंगकडे जा (टप्पा ३)',
      step3Title: 'टप्पा ३: आवाजाद्वारे माहिती',
      step3Sub: 'माइक दाबून बोला किंवा खाली लिहा. तुमची बोललेली माहिती पुढच्या व मागच्या टप्प्यांत जतन राहते.',
      voiceSavedToast: 'आवाजाची माहिती जतन झाली!',
      generateBtn: 'AI ने ब्रँड तयार करा',
      generatingBtn: 'ब्रँड तयार होत आहे...',
      synthesizingTitle: 'तुमची डिजिटल ब्रँड ओळख तयार होत आहे...',
      stages: [
        '१. जतन केलेल्या आवाजातून उत्पादने व दर समजून घेत आहे...',
        '२. व्यवसाय वर्ग आणि निवडलेले फोटो जुळवत आहे...',
        '३. स्पष्ट उत्पादन माहिती व कथा लिहित आहे...',
        '४. योग्य विक्री किंमत व अंदाजे नफा मोजत आहे...',
      ],
      aiGeneratedBadge: 'AI ब्रँड ओळख तयार (संपादन करण्यायोग्य)',
      regenerate: 'पुन्हा तयार करा',
      storyLabel: 'तयार विक्रेता कथा (बदलता येते):',
      catalogHeading: 'AI ने तयार केलेली यादी व योग्य किंमत',
      suggestedPriceLabel: 'विक्री किंमत (₹):',
      estProfitLabel: 'अंदाजे नफा:',
      adjustVoiceBtn: 'मागे / आवाज बदला',
      publishBtn: 'दुकान लाइव्ह करा व QR तयार करा',
      liveTitle: 'अभिनंदन! तुमचे डिजिटल दुकान लाइव्ह झाले!',
      liveSub: 'ग्राहक आता तुमचा QR स्कॅन करून किंवा लिंक उघडून थेट ऑर्डर करू शकतात.',
      scanToOrderPay: 'ऑर्डर व पेमेंटसाठी स्कॅन करा',
      poweredBy: 'घर बाझार द्वारा संचालित',
      copyLink: 'लिंक कॉपी करा',
      openPublicStore: 'पब्लिक दुकान उघडा',
      goToVendorDash: 'विक्रेता डॅशबोर्डवर जा',
      resetDraft: 'नवीन मसुदा सुरू करा',
    },
    vendorDashboard: {
      onlineBadge: 'दुकान ऑनलाइन व शोधण्यायोग्य आहे',
      welcomeSub: 'तुमचा लाइव्ह व्यवसाय सारांश:',
      recordSaleBtn: '+ विक्री नोंदवा',
      showQrBtn: 'QR स्टँडी पहा',
      totalSales: 'एकूण नोंदवलेली विक्री',
      weeklyGrowth: 'मागील आठवड्यापेक्षा +२४%',
      todayOrders: 'दुकानाच्या ऑर्डर्स',
      activeLabel: 'सक्रिय',
      deliveredLabel: 'पोहोचवल्या',
      activeProducts: 'सक्रिय उत्पादने',
      liveCatalogItems: 'यादीतील लाइव्ह वस्तू',
      outOfStockNotice: 'स्टॉक संपला आहे',
      storeViews: 'दुकानाला भेटी',
      qrClicks: 'QR स्कॅन व लिंकद्वारे',
      ondcTitle: 'ONDC नेटवर्क शोध',
      ondcLiveDesc: 'जवळपास शोध आणि ONDC ग्राहक ॲप्सवर दिसत आहे',
      ondcPausedDesc: 'नेटवर्क शोध थांबवला आहे — थेट QR सुरू आहे',
      ondcLive: 'ONDC सुरू',
      ondcEnable: 'ONDC सुरू करा',
      revenueChartTitle: '७-दिवसांची UPI विरुद्ध रोख विक्री',
      last7Days: 'मागील ७ दिवस',
      incomingOrdersTitle: 'येणाऱ्या ग्राहक ऑर्डर्स',
      noOrdersYet: 'या दुकानासाठी अद्याप कोणतीही ऑर्डर नाही.',
      markNextPrefix: 'पुढे करा:',
      quickAlertsTitle: 'सूचना आणि पुढील पावले',
      stockAlertTitle: 'साठ्याकडे लक्ष द्या',
      allStockedTitle: 'सर्व उत्पादने साठ्यात आहेत',
      allStockedSub: 'तुमची संपूर्ण यादी ऑर्डरसाठी तयार आहे.',
      manageInventory: 'साठा सांभाळा',
      fssaiChecklistTitle: 'FSSAI आणि UPI सुरक्षा तयारी',
      fssaiChecklistSub: '₹१०० FoSCoS स्वच्छता यादी व फसवणूक सुरक्षा पहा.',
      openGuide: 'मार्गदर्शक उघडा',
      recordSaleModalTitle: 'काउंटर विक्री नोंदवा',
      amountLabel: 'विक्री रक्कम (₹)*',
      paymentMethodLabel: 'पेमेंट पद्धत',
      customerNameLabel: 'ग्राहकाचे नाव (ऐच्छिक)',
      notesLabel: 'तपशील / नोंद (ऐच्छिक)',
      saveSaleBtn: 'व्यवहार जतन करा',
    },
    customerDashboard: {
      badge: 'ग्राहक ऑर्डर व शोध केंद्र',
      title: 'तुमच्या स्थानिक ऑर्डर्स आणि जतन केलेली दुकाने',
      subtitle: 'जवळच्या स्वयंपाकघरांतील व कारागिरांच्या ऑर्डर्स पहा, पुन्हा ऑर्डर करा आणि नवीन दुकाने शोधा.',
      totalOrders: 'केलेल्या ऑर्डर्स',
      activeOrders: 'सक्रिय ऑर्डर्स',
      savedStores: 'जतन केलेली दुकाने',
      cartItems: 'कार्टमधील वस्तू',
      exploreCta: 'स्थानिक दुकाने पहा',
      openCartCta: 'सध्याचे दुकान उघडा',
      liveOrdersTitle: 'लाइव्ह ऑर्डर ट्रॅकिंग आणि इतिहास',
      liveOrdersSub: 'विक्रेता डॅशबोर्डवरून थेट अपडेट्स.',
      noOrdersTitle: 'अद्याप कोणतीही ऑर्डर नाही',
      noOrdersSub: 'तुमची पहिली थेट ऑर्डर देण्यासाठी स्थानिक दुकाने पहा.',
      browseNearbyBtn: 'स्थानिक दुकाने पहा',
      reorderBtn: 'पुन्हा ऑर्डर करा',
      visitStoreBtn: 'दुकान पहा',
      chatVendorBtn: 'WhatsApp',
      savedStoresTitle: 'आवडती व जतन केलेली दुकाने',
      savedStoresSub: 'तुम्ही जतन केलेले विश्वासू स्थानिक विक्रेते.',
      noSavedTitle: 'अद्याप कोणतेही दुकान जतन केलेले नाही',
      noSavedSub: 'पसंतीच्या यादीत जोडण्यासाठी दुकानावर जतन करा दाबा.',
      discoverStoresTitle: 'जवळचे शिफारस केलेले विक्रेते',
      discoverStoresSub: 'मध्यस्थांशिवाय थेट ऑर्डर करा.',
      removeSaved: 'जतन केले',
      reorderedToast: 'वस्तू तुमच्या कार्टमध्ये जोडल्या!',
      orderModeLabel: 'प्रकार',
      fulfillmentLabel: 'डिलिव्हरी',
      paymentLabel: 'पेमेंट',
    },
    shgDashboard: {
      badge: 'NRLM आणि NABARD बचत गट सहकारी केंद्र',
      leaderPrefix: 'गट प्रमुख:',
      govRegistered: 'शासकीय नोंदणीकृत बचत गट',
      addMemberBtn: '+ सदस्य जोडा',
      activeWomen: 'सक्रिय महिला कारागीर',
      activeContributorsSub: 'सक्रिय गट सदस्य',
      sharedProduction: 'सामूहिक उत्पादन',
      unitsSuffix: 'नग',
      sharedCatalogSub: 'सामूहिक हस्तकला व वस्त्रे',
      distributedEarnings: 'वितरित सदस्य उत्पन्न',
      paidDirectSub: 'सदस्यांना थेट दिले',
      revolvingBalance: 'एकत्रित फिरता निधी',
      reservedBulkSub: 'घाऊक कच्च्या मालासाठी राखीव',
      ledgerTitle: 'सदस्य खातेवही आणि पारदर्शक पेआउट',
      ledgerSub: 'तयार केलेल्या नगांनुसार सदस्यांचे उत्पन्न आपोआप मोजले जाते.',
      pendingPayouts: 'प्रलंबित पेआउट:',
      colMember: 'सदस्याचे नाव',
      colSkill: 'कौशल्य / भूमिका',
      colItems: 'दिलेले नग',
      colShare: 'उत्पन्न वाटा',
      colStatus: 'पेआउट स्थिती',
      colActions: 'कृती',
      logWorkBtn: '+ काम नोंदवा',
      payOutBtn: 'पैसे द्या',
      paidBtn: 'पूर्ण झाले',
      addContribTitle: 'उत्पादन नोंदवा',
      unitsAddedLabel: 'तयार केलेले नग*',
      saveContribBtn: 'खातेवहीत जोडा',
      payoutConfirmTitle: 'जन धन / बँक पेआउट निश्चित करा',
      payoutConfirmSub: 'नोंदणीकृत SHG सदस्याच्या खात्यात प्रलंबित रक्कम पाठवा:',
      confirmPayoutBtn: 'पेआउट निश्चित करा (डेमो)',
      addMemberTitle: 'नवीन SHG सदस्य जोडा',
      memberNameLabel: 'पूर्ण नाव*',
      roleLabel: 'गटातील भूमिका',
      phoneLabel: 'मोबाईल नंबर',
      skillLabel: 'कला / कौशल्य',
      saveMemberBtn: 'सदस्य जोडा',
    },
    inventory: {
      badge: 'लाइव्ह स्टॉक आणि उत्पादन व्यवस्थापक',
      title: 'मेनू व साठा नियंत्रण',
      subtitle: 'एका क्लिकमध्ये उपलब्धता बदला. बदल लगेच ग्राहकांच्या दुकानात दिसतात.',
      viewPublicMenu: 'पब्लिक मेनू पहा',
      addNewItem: '+ नवीन वस्तू जोडा',
      speakStockUpdate: 'बोलून साठा बदला',
      listening: 'ऐकत आहे...',
      voicePlaceholder: 'बोला किंवा लिहा: "Rajma sold out" किंवा "Halwa available"',
      searchPlaceholder: 'नावाने वस्तू शोधा...',
      allStatuses: 'सर्व स्थिती',
      colProduct: 'उत्पादन तपशील',
      colCategory: 'वर्ग',
      colPrice: 'विक्री किंमत',
      colMargin: 'खर्च व नफा',
      colStock: 'साठा',
      colStatus: 'उपलब्धता',
      colActions: 'कृती',
      profitPerUnit: 'नफा/नग',
      modalAddTitle: 'नवीन उत्पादन जोडा',
      modalEditTitle: 'उत्पादन संपादित करा',
      itemNameEn: 'उत्पादनाचे नाव*',
      itemNameLocal: 'मराठी / हिन्दी नाव (ऐच्छिक)',
      descLabel: 'माहिती / मुख्य साहित्य',
      sellingPrice: 'विक्री किंमत (₹)*',
      costPrice: 'बनवण्याचा खर्च (₹)',
      unitLabel: 'एकक',
      categoryLabel: 'विभाग',
      stockQtyLabel: 'साठा संख्या',
      photoUrlLabel: 'फोटो URL किंवा नमुना',
      savedAndCategoryPhotos: 'वर्ग / जतन केलेले फोटो निवडा',
      pureVegLabel: 'शुद्ध शाकाहारी / सुरक्षित वस्तू',
      updateBtn: 'उत्पादन अपडेट करा',
      addBtn: 'यादीत जोडा',
    },
    pricing: {
      badge: 'योग्य किंमत कॅल्क्युलेटर',
      title: 'स्मार्ट किंमत व नफा सहाय्यक',
      subtitle: 'साहित्य, स्वतःची मजुरी, पॅकिंग आणि इंधन खर्च जोडून योग्य विक्री किंमत ठरवा.',
      section1Title: '१. उत्पादन बॅच खर्च',
      batchSizePrefix: 'बॅच आकार:',
      unitsSuffix: 'नग',
      productNameLabel: 'उत्पादनाचे नाव',
      batchOutputLabel: 'बॅच उत्पादन (एकूण नग)*',
      ingredientsCostLabel: 'कच्चा माल खर्च (₹)*',
      labourHeading: 'कष्ट व मजुरी (तुमच्या वेळेचे मूल्य)',
      timeSpentLabel: 'लागलेला वेळ (तास)',
      hourlyWageLabel: 'योग्य दर (₹/तास)',
      packagingLabel: 'पॅकेजिंग खर्च (₹)',
      fuelLabel: 'इंधन व इतर खर्च (₹)',
      marginHeading: '२. अपेक्षित नफा टक्केवारी',
      suggestedPriceTitle: 'शिफारस केलेली योग्य विक्री किंमत',
      suggestedLabel: 'सुचवलेली किंमत:',
      perUnitSuffix: 'प्रति नग',
      costPerUnit: 'खर्च / नग',
      profitPerUnit: 'निव्वळ नफा / नग',
      batchProfit: 'एकूण बॅच नफा',
      breakdownTitle: 'खर्च विभागणी',
    },
    sales: {
      badge: 'डिजिटल खातेवही',
      title: 'विक्री आणि डिजिटल पेमेंट',
      subtitle: 'दररोजची रोख आणि UPI विक्री एकाच ठिकाणी नोंदवा.',
      exportCsv: 'CSV डाउनलोड करा',
      recordNewSale: '+ नवीन विक्री नोंदवा',
      totalRevenue: 'एकूण नोंदवलेली विक्री',
      upiCollection: 'UPI डिजिटल जमा',
      cashCounter: 'काउंटर रोख',
      avgTicket: 'सरासरी ऑर्डर मूल्य',
      weeklyChartTitle: '७-दिवसांचा UPI विरुद्ध रोख कल',
      splitChartTitle: 'पेमेंट प्रकार विभागणी',
      ledgerTitle: 'व्यवहार खातेवही',
      searchPlaceholder: 'ग्राहक, नोंद किंवा ID शोधा...',
      allTypes: 'सर्व प्रकार',
      colTxnId: 'व्यवहार ID',
      colCustomer: 'ग्राहक व नोंद',
      colMethod: 'पद्धत',
      colAmount: 'रक्कम',
      colTime: 'वेळ',
    },
    reviews: {
      badge: 'ग्राहक विश्वास व प्रतिष्ठा',
      title: 'ग्राहक अभिप्राय आणि रेटिंग',
      subtitle: 'परिसरात विश्वास निर्माण करा आणि ग्राहकांना नम्र उत्तर द्या.',
      simulateBtn: '+ डेमो अभिप्राय जोडा',
      basedOnPrefix: 'एकूण',
      verifiedReviewsSuffix: 'पडताळलेल्या अभिप्रायांवर आधारित',
      topVendorBadge: 'सर्वोत्कृष्ट स्थानिक विक्रेते',
      distributionTitle: 'रेटिंग विभागणी',
      allRatings: 'सर्व रेटिंग',
      aiAutoReply: 'नम्र उत्तर तयार करा',
      replyPlaceholder: 'ग्राहकासाठी आपुलकीचे उत्तर लिहा...',
      sendReply: 'उत्तर प्रसिद्ध करा',
      replyBtn: 'उत्तर द्या',
      modalTitle: 'ग्राहक अभिप्राय जोडा (डेमो)',
      postReviewBtn: 'अभिप्राय प्रसिद्ध करा',
    },
    credit: {
      badge: 'डिजिटल नोंदीतून बँक कर्ज',
      title: 'कर्ज पात्रता आणि सूक्ष्म कर्ज',
      subtitle: 'तारणमुक्त बँक कर्जांसाठी तुमची दैनंदिन UPI विक्री व्यवसायाचा पुरावा बनते.',
      checkEligibilityBtn: 'कर्ज पात्रता तपासा (डेमो)',
      scoreLabel: 'घर बाझार आर्थिक आरोग्य स्कोर',
      gradeLabel: 'कर्ज-सज्ज: ग्रेड A (कमी जोखीम)',
      scoreDesc: 'UPI सातत्य, ऑर्डर संख्या आणि ग्राहक रेटिंगवरून मोजले जाते.',
      estCapacity: 'अंदाजे कर्ज क्षमता:',
      eligStatus: 'पात्रता स्थिती:',
      preQualified: 'पीएम स्वनिधी / NRLM साठी पूर्व-पात्र',
      indicatorsTitle: 'व्यवसाय पुरावा निर्देशक',
      chartTitle: '३०-दिवसांचा विक्री सातत्य पुरावा',
      schemesTitle: 'योग्य शासकीय व बँक कर्ज योजना',
      maxLimit: 'कमाल मर्यादा:',
      interestRate: 'व्याज दर:',
      applyScheme: 'पात्रता तपासा',
      modalTitle: 'कर्ज पात्रता सारांश (डेमो)',
    },
    guidance: {
      badge: 'विक्रेता सहाय्य व सुरक्षा केंद्र',
      titlePrefix: 'व्यवसाय मार्गदर्शन:',
      subtitle: 'सोप्या भाषेत FSSAI नोंदणी, सुरक्षित पॅकेजिंग आणि UPI फसवणुकीपासून संरक्षण.',
      complianceLabel: 'अनुपालन स्कोर',
      readySuffix: 'तयार',
      tab1: '१. FSSAI व स्वच्छता मार्गदर्शक',
      tab2: '२. परवडणारे पॅकेजिंग',
      tab3: '३. बँक व UPI सुरक्षा',
      fssaiTitle: 'FSSAI मूलभूत नोंदणी यादी (₹१००/वर्ष)',
      fssaiSub: 'ONDC आणि कॉर्पोरेट ऑर्डर्ससाठी घरगुती रसोई व गाड्यांसाठी आवश्यक.',
      officialPortal: 'अधिकृत FoSCoS पोर्टल',
      qrRecommendation: 'टीप: प्रत्येक पॅकेटवर तुमचे घर बाझार QR स्टिकर लावा!',
      goldenRuleTag: 'डिजिटल पेमेंटचा सुवर्ण नियम',
      goldenRuleTitle: 'पैसे मिळण्यासाठी कधीही UPI PIN टाकावा लागत नाही!',
      goldenRuleSub: 'ग्राहकाकडून पैसे किंवा अनुदान मिळवण्यासाठी कधीही UPI PIN, OTP टाकू नका किंवा अनोळखी QR स्कॅन करू नका.',
      helplineLabel: 'सायबर फसवणूक हेल्पलाइन',
      dialLabel: '१९३० डायल करा',
      checkSafeAction: 'सुरक्षित कृती पहा',
    },
  },

  ta: {
    common: {
      brandNameFirst: 'கர்',
      brandNameSecond: 'பஜார்',
      tagline: 'ஒருமுறை பேசுங்கள், கடை தயார்',
      save: 'சேமி',
      cancel: 'ரத்து செய்',
      back: 'பின்னால்',
      next: 'அடுத்து',
      clear: 'அழி',
      copy: 'நகலெடு',
      copied: 'நகலெடுக்கப்பட்டது!',
      search: 'தேடு',
      all: 'அனைத்தும்',
      add: 'சேர்',
      edit: 'திருத்து',
      delete: 'நீக்கு',
      print: 'அச்சிடு',
      share: 'பகிர்',
      close: 'மூடு',
      apply: 'பயன்படுத்து',
      update: 'புதுப்பி',
      loading: 'ஏற்றுகிறது...',
      viewAll: 'அனைத்தையும் பார்',
      openStorefront: 'கடையைத் திற',
      storeQR: 'கடை QR',
      addProduct: 'பொருள் சேர்',
      greeting: 'வணக்கம்',
      verified: 'சரிபார்க்கப்பட்டது',
      vegOnly: 'சைவம் மட்டும்',
      pureVeg: 'சுத்த சைவம்',
      pickup: 'நேரடி பிக்கப்',
      homeDelivery: 'வீட்டு டெலிவரி',
      cash: 'பணம்',
      upi: 'UPI',
      demoNoteTitle: 'மாதிரி செயல்முறை:',
      demoNoteBodyStart: 'தற்போது கிளையண்ட்-சைட் மாதிரியைப் பயன்படுத்துகிறது. நேரடி பயன்பாட்டில் இது',
      demoNoteBodyMid: 'மற்றும்',
      demoNoteBodyEnd: 'உடன் பாதுகாப்பாக இணையும். உண்மையான பணமோ தனிப்பட்ட தகவலோ அனுப்பப்படாது.',
      dismiss: 'குறிப்பை மூடு',
      justNow: 'இப்போது',
      noResults: 'பொருத்தமான முடிவுகள் இல்லை.',
      resetFilters: 'வடிகட்டிகளை மீட்டமை',
      backToLanding: 'முகப்புப் பக்கத்திற்குச் செல்',
    },
    roles: {
      vendor: 'விற்பனையாளர்',
      customer: 'வாடிக்கையாளர்',
      shg_member: 'மகளிர் குழு (SHG)',
      vendorDesc: 'தள்ளுவண்டி / சமையல்',
      customerDesc: 'உள்ளூர் ஆர்டர்',
      shgDesc: 'மகளிர் கூட்டமைப்பு',
      activeViewMode: 'செயலில் உள்ள பலகை:',
    },
    nav: {
      home: 'முகப்பு',
      explore: 'அருகிலுள்ள கடைகள்',
      howItWorks: 'எப்படி வேலை செய்கிறது',
      vendorDashboard: 'விற்பனையாளர் பலகை',
      customerDashboard: 'வாடிக்கையாளர் பலகை',
      shgDashboard: 'SHG குழு பலகை',
      createStoreCta: 'என் கடையை உருவாக்கு',
      viewStorefront: 'கடையைப் பார்',
      switchStore: 'கடையை மாற்று',
      generateNewStore: '+ புதிய AI கடை உருவாக்கு',
      aiStoreGenerator: 'AI கடை உருவாக்கி',
      loginSwitchAccount: 'உள்நுழை / கணக்கை மாற்று',
      changeLanguage: 'மொழியை மாற்று',
      activeCart: 'கூடை',
      browseSellers: 'கடைகளைப் பார்',
    },
    sidebar: {
      vendorSection: 'விற்பனையாளர் செயல்பாடுகள்',
      customerSection: 'வாடிக்கையாளர் மையம்',
      shgSection: 'SHG கூட்டுறவு செயல்பாடு',
      overview: 'சுருக்கப் பலகை',
      aiGenerator: 'AI கடை உருவாக்கி',
      voiceBadge: 'குரல்',
      inventory: 'சரக்கு & இருப்பு',
      pricing: 'நியாய விலை உதவியாளர்',
      sales: 'விற்பனை & UPI கணக்கு',
      shg: 'SHG குழு மேலாண்மை',
      shgBadge: 'SHG',
      reviews: 'வாடிக்கையாளர் மதிப்புரை',
      credit: 'கடன் தகுதி மதிப்பெண்',
      guidance: 'FSSAI & பாதுகாப்பு வழிகாட்டி',
      guideBadge: 'வழிகாட்டி',
      customerHome: 'என் ஆர்டர்கள் & மையம்',
      customerOrders: 'ஆர்டர் நிலை',
      customerFavorites: 'சேமித்த கடைகள்',
      exploreSellers: 'உள்ளூர் கடைகளைப் பார்',
      featuredStore: 'தற்போதைய கடையைத் திற',
      shgOverview: 'குழு கணக்கு & பட்டுவாடா',
      shgCatalog: 'கூட்டு பொருள் பட்டியல்',
      shgSales: 'குழு விற்பனை & UPI',
      shgCredit: 'SHG-வங்கி கடன்',
      shgGuidance: 'SHG & FSSAI வழிகாட்டி',
      openLiveStorefront: 'நேரடி கடையைத் திற',
      switchAccount: 'மொபைல் கணக்கை மாற்று',
    },
    footer: {
      description: 'இந்தியாவின் கைத்தறி நெசவாளர்கள், மண்பாண்டக் கலைஞர்கள், ஊறுகாய் தயாரிப்பாளர்கள், வீட்டு சமையலறைகள், தெரு வியாபாரிகள் மற்றும் மகளிர் சுயஉதவிக் குழுக்களுக்கான தளம்.',
      voiceBadge: 'குரல்-முதல் AI',
      ondcBadge: 'ONDC-தயார் கட்டமைப்பு',
      svanidhiBadge: 'PM SVANidhi இணைந்தது',
      platformHeading: 'தளம்',
      cooperativeHeading: 'கூட்டுறவு & கடன்',
      supportHeading: 'உதவி & மொழிகள்',
      supportDesc: 'தமிழ், ஆங்கிலம், இந்தி, ஹிங்லிஷ் மற்றும் மராத்தியில் கிடைக்கிறது. குறைந்த இணையத்திலும் வேகமாக இயங்கும்.',
      helpline: 'உதவி எண்: 1800-GHAR-BAZAAR',
      helplineSub: 'விற்பனையாளர்களுக்கான இலவச குரல் உதவி',
      copyright: 'கர் பஜார். இந்திய சிறு தொழில்முனைவோருக்காக பெருமையுடன் உருவாக்கப்பட்டது.',
      madeWith: 'அன்புடன் உருவாக்கப்பட்டது',
      madeFor: 'டிஜிட்டல் இந்தியா & உள்ளூர் விற்பனையாளர்களுக்காக',
      links: {
        generator: 'AI கடை உருவாக்கி',
        vendorDashboard: 'விற்பனையாளர் பலகை',
        customerDashboard: 'வாடிக்கையாளர் பலகை',
        inventory: 'சரக்கு மேலாளர்',
        pricing: 'விலை கணிப்பான்',
        sales: 'விற்பனை & UPI கணக்கு',
        shg: 'SHG உறுப்பினர் கணக்கு',
        credit: 'கடன் தகுதி மதிப்பெண்',
        guidance: 'FSSAI & பாதுகாப்பு வழிகாட்டி',
        reviews: 'வாடிக்கையாளர் மதிப்புரைகள்',
        explore: 'உள்ளூர் கடைகளைப் பார்',
        sampleStore: 'மாதிரி கடையைப் பார்',
      },
    },
    landing: {
      heroBadge: 'இந்தியாவின் உள்ளூர் வணிகர்களுக்கான தளம்',
      heroTitleStart: 'உங்கள் தொழில்',
      heroTitleHighlight: 'அனைவருக்கும் தெரிய வேண்டும்.',
      heroSub: 'உங்கள் தள்ளுவண்டி, வீட்டு சமையலறை அல்லது கைவினைப் பொருட்களை நிமிடங்களில் டிஜிட்டல் கடையாக்குங்கள்.',
      heroCtaPrimary: 'இலவச கடை தொடங்குங்கள்',
      heroCtaSecondary: 'உள்ளூர் கடைகளைப் பாருங்கள்',
      stat1Val: '3 நிமிடம்',
      stat1Label: 'குரலில் இருந்து கடை தயார்',
      stat2Val: '0%',
      stat2Label: 'தளக் கமிஷன்',
      stat3Val: '₹0',
      stat3Label: 'தொடக்கக் கட்டணம்',
      showcaseClothing: 'பாரம்பரிய ஆடைகள் • கைத்தறி',
      showcasePottery: 'மண்பாண்டம் & அலங்காரம்',
      showcaseKitchen: 'வீட்டு சமையலறை & உணவு',
      howItWorksBadge: 'எளிய தொடக்கம்',
      howItWorksTitle: '4 எளிய படிகளில் செயல்படும் விதம்',
      howItWorksSub: 'முதல் முறை டிஜிட்டல் விற்பனையாளர்கள், கைவினைஞர்கள் மற்றும் மகளிர் சுயஉதவிக் குழுக்களுக்காக வடிவமைக்கப்பட்டது.',
      steps: [
        { title: 'பொருள் புகைப்படங்களை பதிவேற்றவும்', desc: 'உங்கள் புடவைகள், மண்பாண்டங்கள், உணவுகள் அல்லது இனிப்புகளின் 3–5 படங்களை எடுக்கவும்.' },
        { title: 'உங்கள் மொழியில் பேசுங்கள்', desc: 'மைக்கை அழுத்தி தமிழ், இந்தி, ஆங்கிலம் அல்லது மராத்தியில் உங்கள் பொருட்களைப் பற்றி பேசுங்கள்.' },
        { title: 'டிஜிட்டல் கடையை உருவாக்குங்கள்', desc: 'AI உடனடியாக உங்கள் பிராண்ட் பெயர், பட்டியல் மற்றும் நியாய விலையை உருவாக்கும்.' },
        { title: 'QR பகிர்ந்து விற்பனை செய்யுங்கள்', desc: 'உங்கள் கடையில் QR வைத்து, WhatsApp வழியாக ஆர்டரும் UPI பணமும் பெறுங்கள்.' },
      ],
      ecosystemBadge: 'முழுமையான தளம்',
      ecosystemTitle: 'உள்ளூர் வியாபாரத்தை வளர்க்க தேவையான அனைத்தும்',
      ecosystemSub: 'நெசவாளர்கள், குயவர்கள், தெரு வியாபாரிகள் மற்றும் வீட்டு சமையலறைகளுக்கான சிறப்பு கருவிகள்.',
      tryFeature: 'முயற்சி செய்',
      features: [
        { title: 'AI பிராண்ட் உருவாக்கம்', desc: 'பிராண்ட் பெயர், வாசகம் மற்றும் இருமொழி பட்டியல்களை தானாக உருவாக்குங்கள்.' },
        { title: 'குரல் வழி மேலாண்மை', desc: 'தட்டச்சு செய்யாமல் பேசியே இருப்பு நிலையை உடனுக்குடன் மாற்றுங்கள்.' },
        { title: 'ஸ்மார்ட் சரக்கு கட்டுப்பாடு', desc: 'ஒரு கிளிக்கில் கிடைக்கும், தீர்ந்தது அல்லது நாளை என மாற்றுங்கள்.' },
        { title: 'நியாய விலை உதவியாளர்', desc: 'மூலப்பொருள், உழைப்பு மற்றும் பேக்கிங் செலவுகளைச் சேர்த்து சரியான லாபத்தைக் கணக்கிடுங்கள்.' },
        { title: 'டிஜிட்டல் பணம் & கணக்கு', desc: 'தினசரி ரொக்கம் மற்றும் UPI விற்பனையை எளிதாகப் பதிவு செய்யுங்கள்.' },
        { title: 'SHG கூட்டுறவு மையம்', desc: 'மகளிர் குழு உறுப்பினர்கள், கூட்டு இருப்பு மற்றும் வெளிப்படையான பட்டுவாடாவை நிர்வகியுங்கள்.' },
        { title: 'வாடிக்கையாளர் மதிப்புரை', desc: 'சரிபார்க்கப்பட்ட நட்சத்திர மதிப்பீடுகள் மூலம் நம்பிக்கையை வளர்க்கவும்.' },
        { title: 'கடன் தகுதி & FSSAI', desc: 'தினசரி விற்பனை மூலம் PM SVANidhi & MUDRA கடன் தகுதி மற்றும் FSSAI வழிகாட்டி பெறுங்கள்.' },
      ],
      impactBadge: 'உண்மையான மாற்றம்',
      impactTitle: 'இந்தியாவின் சிறு தொழில்முனைவோருக்கு அதிகாரம்',
      impactDesc: '6.3 கோடிக்கும் அதிகமான சிறு தொழில்கள் இந்தியப் பொருளாதாரத்தை இயக்குகின்றன, ஆனால் 90% இணையத்தில் இல்லை. கர் பஜார் குரல் அடையாளம் மற்றும் பூஜ்ஜிய கமிஷனுடன் இந்த இடைவெளியை இணைக்கிறது.',
      impactStat1Desc: 'பெண்கள் நடத்தும் வீட்டு சமையலறை & SHG விற்பனையாளர்கள்',
      impactStat2Desc: 'QR ஆர்டர் தொடங்கிய பின் சராசரி மாத விற்பனை வளர்ச்சி',
      testimonialRole: 'நிறுவனர், மா கீ ரசோய் (காசியாபாத்)',
      testimonialQuote: 'முன்பு அருகிலுள்ள 4 அண்டை வீட்டாருக்கு மட்டுமே என் சமையலைத் தெரியும். கர் பஜாரில் 2 நிமிட குரல் குறிப்பு மூலம் என் கடையும் QR-உம் தயாரானது. இன்று தினமும் 35+ பேர் WhatsApp-ல் ஆர்டர் செய்கிறார்கள்!',
      verifiedVendor: 'கர் பஜார் சரிபார்க்கப்பட்ட விற்பனையாளர்',
      viewSampleStore: 'அஞ்சலியின் கடையைப் பார்',
      ctaTitle: 'உங்கள் தொழிலை டிஜிட்டலாக்கத் தயாரா?',
      ctaSub: 'கிரெடிட் கார்டு இல்லை, பெரிய ஆப் இல்லை. உங்கள் போனும் குரலும் போதும்.',
      ctaLaunch: 'இப்போதே கடையைத் தொடங்கு',
      ctaDemo: 'விற்பனையாளர் பலகை திற',
      catSubtitles: {
        'Traditional Clothing': 'கைத்தறி புடவை & துப்பட்டா',
        'Handicrafts & Art': 'மண்பாண்டம் & அலங்காரம்',
        'Pickles & Spices': 'வீட்டு மசாலா & ஊறுகாய்',
        'Home Kitchen': 'புதிய வீட்டு உணவு',
        'Street Food': 'சாட், சமோசா & தேநீர்',
        'Bakery & Sweets': 'நெய் இனிப்பு & பேக்கரி',
      },
    },
    auth: {
      title: 'கர் பஜாருக்கு வரவேற்கிறோம்',
      subtitle: 'உங்கள் பலகையை அணுக அல்லது ஆர்டர்களைப் பார்க்க மொபைல் எண்ணுடன் உள்நுழையவும்.',
      selectProfileType: 'உங்கள் வகையைத் தேர்ந்தெடுக்கவும்*',
      mobileNumber: 'மொபைல் எண் (WhatsApp இணைந்தது)*',
      preferredLang: 'விருப்ப மொழி',
      sendOtp: 'OTP பெறுக',
      sendingOtp: 'OTP அனுப்புகிறது...',
      enterOtpTitle: 'மொபைல் OTP சரிபார்க்கவும்',
      sentTo: '6 இலக்க குறியீடு அனுப்பப்பட்டது:',
      autoFillDemo: 'மாதிரி OTP நிரப்பு (123456)',
      verifyContinue: 'சரிபார்த்து பலகையைத் திற',
      verifying: 'சரிபார்க்கிறது...',
      changeNumber: 'மொபைல் எண்ணை மாற்று',
      alreadySignedIn: 'உள்நுழைந்த எண்:',
      switchOrLogout: 'பலகை மாற மேலே வகையைத் தேர்ந்தெடுக்கவும் அல்லது வெளியேறவும்.',
      signOut: 'வெளியேறு',
    },
    explore: {
      badge: 'உள்ளூர் அசல் விற்பனையாளர்களைக் கண்டறியுங்கள்',
      title: 'அருகிலுள்ள கடைகள் & வீட்டு சமையலறைகளைப் பாருங்கள்',
      subtitle: 'தள்ளுவண்டிகள், வீட்டு சமையல், குயவர்கள், நெசவாளர்கள் மற்றும் மகளிர் குழுக்களிடம் இடைத்தரகர் இன்றி நேரடியாக ஆர்டர் செய்யுங்கள்.',
      searchPlaceholder: 'கடை பெயர், உணவு, நகரம் அல்லது சந்தை பெயரைத் தேடுங்கள்...',
      gridView: 'கட்டக் காட்சி',
      mapView: 'மாதிரி வரைபடம்',
      allDistances: 'அனைத்து தூரமும்',
      within2km: '2 கி.மீ உள்ளே',
      within3km: '3 கி.மீ உள்ளே',
      within5km: '5 கி.மீ உள்ளே',
      simulatedMapTitle: 'மாதிரி அருகிலுள்ள தூர வரைபடம்',
      simulatedMapSub: 'விவரங்களைப் பார்க்க வரைபடத்தில் உள்ள எந்தக் குறியீட்டையும் கிளிக் செய்யவும்.',
      simulatedRadarBadge: 'மாதிரி ரேடார் காட்சி',
      youAreHere: 'நீங்கள் இங்கே உள்ளீர்கள்',
      hygieneVerified: 'சுகாதாரம் சரிபார்க்கப்பட்டது',
      shgBadge: 'SHG குழு',
      ondcLive: 'ONDC செயலில்',
      awaySuffix: 'கி.மீ தூரம்',
      visitStore: 'கடையைப் பார்',
      saveStore: 'சேமி',
      savedStore: 'சேமிக்கப்பட்டது',
      noStoresFound: 'இந்த வடிகட்டியில் கடைகள் எதுவும் இல்லை.',
    },
    storefront: {
      browseOthers: 'மற்ற உள்ளூர் கடைகளைப் பார்',
      hygieneVerified: 'சுகாதாரம் சரிபார்க்கப்பட்டது',
      shgCollective: 'மகளிர் SHG கூட்டமைப்பு',
      reviewsSuffix: 'வாடிக்கையாளர் மதிப்புரைகள்',
      estPrefix: 'நிறுவப்பட்டது',
      chatWhatsApp: 'WhatsApp-ல் பேசு',
      scanQrUpi: 'QR / UPI ஸ்கேன் செய்',
      aboutVendor: 'விற்பனையாளர் & எங்கள் கதை',
      preOrderReady: 'முன்பதிவு & சந்தா கிடைக்கும்',
      searchMenuPlaceholder: 'உணவு அல்லது பொருட்களைத் தேடுங்கள்...',
      itemsShowing: 'பொருட்கள் உள்ளன',
      addToCart: 'சேர்',
      soldOut: 'தீர்ந்தது',
      tomorrowOnly: 'நாளை மட்டும்',
      reviewsTitle: 'வாடிக்கையாளர் மதிப்புரைகள்',
      writeReview: 'மதிப்புரை எழுது',
      vendorReplyLabel: 'விற்பனையாளர் பதில்:',
      reportStore: 'தரம் / சுகாதாரப் புகார்',
      viewCart: 'கூடை பார் & ஆர்டர் செய்',
      itemsLabel: 'பொருட்கள்',
      submitReviewTitle: 'உங்கள் அனுபவத்தைப் பகிரவும்',
      yourName: 'உங்கள் பெயர்*',
      ratingLabel: 'மதிப்பீடு',
      yourReview: 'உங்கள் கருத்து*',
      submitReviewBtn: 'மதிப்புரையைப் பதிவிடு',
      reportTitle: 'புகார் பதிவு செய்க',
      reportReason: 'காரணம்',
      reportDetails: 'கூடுதல் விவரங்கள்',
      submitReportBtn: 'புகாரை அனுப்பு',
      linkCopied: 'கடை இணைப்பு நகலெடுக்கப்பட்டது!',
      reviewPosted: 'நன்றி! உங்கள் மதிப்புரை சேர்க்கப்பட்டது.',
      reportSubmitted: 'புகார் பரிசீலனைக்காகப் பதிவு செய்யப்பட்டது.',
      savedToast: 'சேமித்த கடைகளில் சேர்க்கப்பட்டது!',
      removedToast: 'சேமித்த பட்டியலில் இருந்து நீக்கப்பட்டது.',
    },
    cart: {
      title: 'உங்கள் ஆர்டர் கூடை',
      orderPlacedTitle: 'ஆர்டர் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!',
      orderPlacedSub: 'விற்பனையாளருக்கு ஆர்டர் கிடைத்துள்ளது. வாடிக்கையாளர் பலகையில் நிலையைப் பார்க்கலாம்.',
      scanPayTitle: 'ஸ்கேன் செய்து பணம் செலுத்துங்கள்',
      scanPaySub: 'Google Pay, PhonePe, Paytm அல்லது BHIM UPI மூலம் ஸ்கேன் செய்யவும்',
      simulatePaidBtn: 'UPI பணம் செலுத்தியதை உறுதி செய் (மாதிரி)',
      backToSummary: 'ஆர்டர் சுருக்கத்திற்குத் திரும்பு',
      emptyTitle: 'உங்கள் கூடை காலியாக உள்ளது',
      emptySub: 'ஆர்டர் செய்ய கடையின் பட்டியலில் இருந்து பொருட்களைச் சேர்க்கவும்.',
      contactDeliveryHeading: 'தொடர்பு & டெலிவரி விவரம்',
      orderModeLabel: 'ஆர்டர் வகை',
      instant: 'உடனடி',
      preOrder: 'முன்பதிவு',
      weeklySub: 'வாராந்திர பேக்',
      monthlyTiffin: 'மாதாந்திர திட்டம்',
      pickupSlotLabel: 'நேரத்தைத் தேர்ந்தெடுக்கவும்',
      yourNamePlaceholder: 'உங்கள் பெயர் (விருப்பம்)',
      phonePlaceholder: 'மொபைல் எண் (விருப்பம்)',
      addressPlaceholder: 'டெலிவரி முகவரி',
      totalPayable: 'மொத்த தொகை',
      orderWhatsAppBtn: 'WhatsApp மூலம் ஆர்டர் செய்',
      payUpiBtn: 'UPI QR மூலம் நேரடியாக செலுத்து',
    },
    qr: {
      subtitle: 'வாடிக்கையாளர் டிஜிட்டல் QR அட்டை',
      badge: 'WhatsApp ஆர்டர் & UPI செலுத்த ஸ்கேன் செய்யவும்',
      upiLabel: 'UPI',
      hint: 'இந்த QR-ஐ கவுண்டரில் அல்லது பேக்கெட்டில் வைக்கவும். ஆப் இல்லாமலேயே ஸ்கேன் செய்யலாம்!',
      printBtn: 'அச்சிடு',
      closeBtn: 'மூடு',
    },
    voice: {
      listening: 'கேட்கிறேன்... உங்கள் மொழியில் இயல்பாகப் பேசுங்கள்',
      tapToRecord: 'உங்கள் தொழில் கதையைப் பதிவு செய்ய மைக்கைத் தட்டவும்',
      speakHint: 'நீங்கள் விற்பனை செய்யும் பொருட்கள், மூலப்பொருள், விலை மற்றும் பகுதியைக் கூறவும்.',
      quickTestTitle: 'விரைவு சோதனை: வகை மாதிரி குரல்கள்',
      quickTestBadge: '1-கிளிக் குரல் மாதிரி',
      transcriptLabel: 'குரல் உரை (வரைவில் தானாக சேமிக்கப்படும்)',
      savedInDraft: 'வரைவில் சேமிக்கப்பட்டது',
      placeholder: 'உங்கள் தொழில், சிறப்பு பொருட்கள், விலைகள் மற்றும் கதையைப் பேசவும் அல்லது தட்டச்சு செய்யவும்...',
      presets: {
        homeKitchenTitle: 'வீட்டு சமையலறை மாதிரி',
        streetFoodTitle: 'தெரு உணவு மாதிரி',
        shgCraftsTitle: 'மகளிர் SHG கைவினை மாதிரி',
      },
    },
    generator: {
      badge: 'குரல்-முதல் AI கடை உருவாக்கி',
      title: 'ஒருமுறை பேசுங்கள், விற்பனைக்குத் தயார் பிராண்ட் பெறுங்கள்',
      subtitle: '5 எளிய படிகளில் உங்கள் தள்ளுவண்டி, சமையலறை அல்லது கைவினைப் பொருட்களை டிஜிட்டல் கடையாக்குங்கள்.',
      stepOf: 'படி',
      steps: ['1. விவரம்', '2. படங்கள்', '3. குரல் குறிப்பு', '4. AI பிராண்டிங்', '5. வெளியீடு & QR'],
      step1Title: 'படி 1: உங்கள் தொழில் விவரம்',
      step1Sub: 'உங்கள் தொழில் வகையைத் தேர்ந்தெடுக்கவும்; படங்களும் பட்டியலும் அதற்கேற்ப அமையும்.',
      businessNameLabel: 'கடை / பிராண்ட் பெயர்',
      businessNameOptional: '(விருப்பம் — AI உருவாக்கலாம்)',
      businessNamePlaceholder: 'எ.கா. சர்மா ஜி ஸ்நாக்ஸ்',
      ownerNameLabel: 'உரிமையாளர் / கலைஞர் பெயர்*',
      ownerNamePlaceholder: 'எ.கா. ராம் பிரசாத் சர்மா',
      categoryLabel: 'தொழில் வகை*',
      locationLabel: 'இடம் & சந்தை*',
      locationPlaceholder: 'எ.கா. சாந்தினி சௌக், டெல்லி',
      prefLangLabel: 'குரல் மற்றும் கடைக்கான விருப்ப மொழி',
      continueStep2: 'படங்களுக்குச் செல்லவும் (படி 2)',
      step2Title: 'படி 2: 3–5 தொழில் படங்களைத் தேர்ந்தெடுக்கவும்',
      step2Sub: 'உங்கள் வகைக்கு ஏற்ற மாதிரி படங்கள் மற்றும் முன்பு சேமித்த படங்கள் இங்கே உள்ளன.',
      photosSelected: 'படங்கள் தேர்வு',
      uploadPhoto: 'படம் பதிவேற்று',
      orClickPreset: 'அல்லது கீழே தேர்ந்தெடு',
      savedImagesHeading: 'இந்த வகைக்கு முன்பு சேமித்த படங்கள்',
      categoryPresetsHeading: 'கான பரிந்துரைக்கப்பட்ட படங்கள்',
      continueStep3: 'குரல் பதிவுக்குச் செல்லவும் (படி 3)',
      step3Title: 'படி 3: குரல் மூலம் விவரம்',
      step3Sub: 'மைக்கை அழுத்திப் பேசுங்கள் அல்லது கீழே திருத்துங்கள். உங்கள் குரல் உரை எல்லா படிகளிலும் சேமிக்கப்படும்.',
      voiceSavedToast: 'குரல் குறிப்பு சேமிக்கப்பட்டது!',
      generateBtn: 'AI மூலம் பிராண்ட் உருவாக்கு',
      generatingBtn: 'பிராண்ட் உருவாகிறது...',
      synthesizingTitle: 'உங்கள் டிஜிட்டல் பிராண்ட் அடையாளம் உருவாகிறது...',
      stages: [
        '1. சேமித்த குரல் குறிப்பிலிருந்து பொருட்கள் மற்றும் விலைகளை அறிகிறது...',
        '2. தொழில் வகை மற்றும் படங்களைப் பொருத்துகிறது...',
        '3. தெளிவான விளக்கம் மற்றும் கதையை எழுதுகிறது...',
        '4. நியாயமான விலை மற்றும் லாப வரம்பைக் கணக்கிடுகிறது...',
      ],
      aiGeneratedBadge: 'AI பிராண்ட் தயார் (திருத்தலாம்)',
      regenerate: 'மீண்டும் உருவாக்கு',
      storyLabel: 'உருவாக்கப்பட்ட விற்பனையாளர் கதை (திருத்தலாம்):',
      catalogHeading: 'AI தயாரித்த பட்டியல் & நியாய விலை',
      suggestedPriceLabel: 'விற்பனை விலை (₹):',
      estProfitLabel: 'மதிப்பிடப்பட்ட லாபம்:',
      adjustVoiceBtn: 'பின்னால் / குரலை மாற்று',
      publishBtn: 'கடையை வெளியிட்டு QR உருவாக்கு',
      liveTitle: 'வாழ்த்துகள்! உங்கள் டிஜிட்டல் கடை நேரலையில் உள்ளது!',
      liveSub: 'வாடிக்கையாளர்கள் QR ஸ்கேன் செய்து அல்லது இணைப்பைத் திறந்து நேரடியாக ஆர்டர் செய்யலாம்.',
      scanToOrderPay: 'ஆர்டர் & பணம் செலுத்த ஸ்கேன் செய்',
      poweredBy: 'கர் பஜார் மூலம் இயக்கப்படுகிறது',
      copyLink: 'இணைப்பை நகலெடு',
      openPublicStore: 'பொது கடையைத் திற',
      goToVendorDash: 'விற்பனையாளர் பலகைக்குச் செல்',
      resetDraft: 'புதிய வரைவைத் தொடங்கு',
    },
    vendorDashboard: {
      onlineBadge: 'கடை ஆன்லைனில் உள்ளது',
      welcomeSub: 'உங்கள் நேரடி வணிகச் சுருக்கம்:',
      recordSaleBtn: '+ விற்பனை பதிவு',
      showQrBtn: 'QR அட்டை காட்டு',
      totalSales: 'மொத்த பதிவு விற்பனை',
      weeklyGrowth: 'கடந்த வாரத்தை விட +24%',
      todayOrders: 'கடை ஆர்டர்கள்',
      activeLabel: 'செயலில்',
      deliveredLabel: 'வழங்கப்பட்டது',
      activeProducts: 'செயலில் உள்ள பொருட்கள்',
      liveCatalogItems: 'பட்டியலில் உள்ள பொருட்கள்',
      outOfStockNotice: 'இருப்பு இல்லை',
      storeViews: 'கடை பார்வைகள்',
      qrClicks: 'QR ஸ்கேன் & இணைப்புகள்',
      ondcTitle: 'ONDC நெட்வொர்க் கண்டறிதல்',
      ondcLiveDesc: 'உள்ளூர் தேடல் & ONDC செயலிகளில் தெரிகிறது',
      ondcPausedDesc: 'நெட்வொர்க் தேடல் நிறுத்தப்பட்டது — நேரடி QR இயங்குகிறது',
      ondcLive: 'ONDC செயலில்',
      ondcEnable: 'ONDC இயக்கு',
      revenueChartTitle: '7-நாள் UPI vs ரொக்க விற்பனை',
      last7Days: 'கடந்த 7 நாட்கள்',
      incomingOrdersTitle: 'வரும் வாடிக்கையாளர் ஆர்டர்கள்',
      noOrdersYet: 'இந்த கடைக்கு இன்னும் ஆர்டர்கள் இல்லை.',
      markNextPrefix: 'நிலை மாற்று:',
      quickAlertsTitle: 'எச்சரிக்கைகள் & அடுத்த படிகள்',
      stockAlertTitle: 'இருப்பு கவனம் தேவை',
      allStockedTitle: 'அனைத்து பொருட்களும் இருப்பில் உள்ளன',
      allStockedSub: 'உங்கள் பட்டியல் ஆர்டர்களுக்குத் தயாராக உள்ளது.',
      manageInventory: 'சரக்கு நிர்வகி',
      fssaiChecklistTitle: 'FSSAI & UPI பாதுகாப்பு தயார்நிலை',
      fssaiChecklistSub: '₹100 FoSCoS பட்டியல் மற்றும் பாதுகாப்பு வழிகாட்டியைப் பாருங்கள்.',
      openGuide: 'வழிகாட்டி திற',
      recordSaleModalTitle: 'கவுண்டர் விற்பனை பதிவு',
      amountLabel: 'விற்பனை தொகை (₹)*',
      paymentMethodLabel: 'கட்டண முறை',
      customerNameLabel: 'வாடிக்கையாளர் பெயர் (விருப்பம்)',
      notesLabel: 'பொருள் / குறிப்பு (விருப்பம்)',
      saveSaleBtn: 'பரிவர்த்தனையைச் சேமி',
    },
    customerDashboard: {
      badge: 'வாடிக்கையாளர் ஆர்டர் & தேடல் மையம்',
      title: 'உங்கள் உள்ளூர் ஆர்டர்கள் & சேமித்த கடைகள்',
      subtitle: 'அருகிலுள்ள சமையலறைகள், தள்ளுவண்டிகள் மற்றும் கலைஞர்களின் ஆர்டர்களைப் பின்தொடர்ந்து மீண்டும் ஆர்டர் செய்யுங்கள்.',
      totalOrders: 'மொத்த ஆர்டர்கள்',
      activeOrders: 'நடப்பு ஆர்டர்கள்',
      savedStores: 'சேமித்த கடைகள்',
      cartItems: 'கூடை பொருட்கள்',
      exploreCta: 'உள்ளூர் கடைகளைப் பார்',
      openCartCta: 'தற்போதைய கடையைத் திற',
      liveOrdersTitle: 'நேரடி ஆர்டர் நிலை & வரலாறு',
      liveOrdersSub: 'விற்பனையாளர் பலகையில் இருந்து நேரடி புதுப்பிப்புகள்.',
      noOrdersTitle: 'இன்னும் ஆர்டர்கள் எதுவும் இல்லை',
      noOrdersSub: 'உங்கள் முதல் நேரடி ஆர்டரைச் செய்ய உள்ளூர் கடைகளைப் பாருங்கள்.',
      browseNearbyBtn: 'கடைகளைப் பாருங்கள்',
      reorderBtn: 'மீண்டும் ஆர்டர் செய்',
      visitStoreBtn: 'கடையைப் பார்',
      chatVendorBtn: 'WhatsApp',
      savedStoresTitle: 'பிடித்த & சேமித்த கடைகள்',
      savedStoresSub: 'நீங்கள் சேமித்த நம்பகமான உள்ளூர் விற்பனையாளர்கள்.',
      noSavedTitle: 'இன்னும் சேமித்த கடைகள் இல்லை',
      noSavedSub: 'எந்தக் கடையிலும் சேமி பொத்தானைத் தட்டி இங்கே சேர்க்கவும்.',
      discoverStoresTitle: 'பரிந்துரைக்கப்பட்ட அருகிலுள்ள கடைகள்',
      discoverStoresSub: 'கூடுதல் கட்டணம் இன்றி நேரடியாக ஆர்டர் செய்யுங்கள்.',
      removeSaved: 'சேமிக்கப்பட்டது',
      reorderedToast: 'பொருட்கள் உங்கள் கூடையில் சேர்க்கப்பட்டன!',
      orderModeLabel: 'வகை',
      fulfillmentLabel: 'டெலிவரி',
      paymentLabel: 'கட்டணம்',
    },
    shgDashboard: {
      badge: 'NRLM & NABARD SHG கூட்டுறவு மையம்',
      leaderPrefix: 'குழுத் தலைவர்:',
      govRegistered: 'அரசு பதிவு பெற்ற SHG',
      addMemberBtn: '+ உறுப்பினர் சேர்',
      activeWomen: 'செயலில் உள்ள மகளிர் கலைஞர்கள்',
      activeContributorsSub: 'செயலில் உள்ள குழு உறுப்பினர்கள்',
      sharedProduction: 'கூட்டு பட்டியல் உற்பத்தி',
      unitsSuffix: 'அலகுகள்',
      sharedCatalogSub: 'குழு கைவினை & ஆடைகள்',
      distributedEarnings: 'வழங்கப்பட்ட வருமானம்',
      paidDirectSub: 'உறுப்பினர்களுக்கு நேரடியாக',
      revolvingBalance: 'கூட்டு சுழல் நிதி',
      reservedBulkSub: 'மொத்த மூலப்பொருளுக்கு ஒதுக்கப்பட்டது',
      ledgerTitle: 'உறுப்பினர் கணக்கு & வெளிப்படையான பட்டுவாடா',
      ledgerSub: 'தயாரிக்கப்பட்ட அலகுகளின் அடிப்படையில் உறுப்பினர் பங்கு கணக்கிடப்படுகிறது.',
      pendingPayouts: 'நிலுவை பட்டுவாடா:',
      colMember: 'உறுப்பினர் பெயர்',
      colSkill: 'சிறப்புத் திறன் / பங்கு',
      colItems: 'உருவாக்கிய அலகுகள்',
      colShare: 'வருமானப் பங்கு',
      colStatus: 'நிலை',
      colActions: 'செயல்கள்',
      logWorkBtn: '+ வேலை பதிவு',
      payOutBtn: 'வழங்கு',
      paidBtn: 'வழங்கப்பட்டது',
      addContribTitle: 'உற்பத்திப் பதிவு',
      unitsAddedLabel: 'தயாரிக்கப்பட்ட அலகுகள்*',
      saveContribBtn: 'கணக்கில் சேர்',
      payoutConfirmTitle: 'ஜன் தன் / வங்கி பட்டுவாடாவை உறுதி செய்',
      payoutConfirmSub: 'பதிவு பெற்ற SHG உறுப்பினர் கணக்கிற்கு நிலுவைத் தொகையை அனுப்புக:',
      confirmPayoutBtn: 'பட்டுவாடாவை உறுதி செய் (மாதிரி)',
      addMemberTitle: 'புதிய SHG உறுப்பினர் சேர்',
      memberNameLabel: 'முழுப் பெயர்*',
      roleLabel: 'குழுப் பங்கு',
      phoneLabel: 'மொபைல் எண்',
      skillLabel: 'கைவினைத் திறன்',
      saveMemberBtn: 'குழுவில் சேர்',
    },
    inventory: {
      badge: 'நேரடி சரக்கு & பொருள் மேலாளர்',
      title: 'பட்டியல் & சரக்கு கட்டுப்பாடு',
      subtitle: 'ஒரு கிளிக்கில் இருப்பை மாற்றுங்கள். வாடிக்கையாளர் கடையில் உடனே தெரியும்.',
      viewPublicMenu: 'பொது பட்டியல் பார்',
      addNewItem: '+ புதிய பொருள் சேர்',
      speakStockUpdate: 'பேசி இருப்பு மாற்று',
      listening: 'கேட்கிறேன்...',
      voicePlaceholder: 'பேசவும் அல்லது தட்டச்சு செய்யவும்: "Rajma sold out"',
      searchPlaceholder: 'பெயரால் பொருள் தேடு...',
      allStatuses: 'அனைத்து நிலைகளும்',
      colProduct: 'பொருள் விவரம்',
      colCategory: 'வகை',
      colPrice: 'விற்பனை விலை',
      colMargin: 'செலவு & லாபம்',
      colStock: 'இருப்பு',
      colStatus: 'கிடைக்கும் நிலை',
      colActions: 'செயல்கள்',
      profitPerUnit: 'லாபம்/அலகு',
      modalAddTitle: 'புதிய பொருள் சேர்',
      modalEditTitle: 'பொருளைத் திருத்து',
      itemNameEn: 'பொருளின் பெயர்*',
      itemNameLocal: 'தமிழ் / உள்ளூர் பெயர் (விருப்பம்)',
      descLabel: 'விளக்கம் / மூலப்பொருட்கள்',
      sellingPrice: 'விற்பனை விலை (₹)*',
      costPrice: 'தயாரிப்பு செலவு (₹)',
      unitLabel: 'அலகு',
      categoryLabel: 'பட்டியல் பிரிவு',
      stockQtyLabel: 'இருப்பு எண்ணிக்கை',
      photoUrlLabel: 'பட URL அல்லது மாதிரி',
      savedAndCategoryPhotos: 'வகை / சேமித்த படங்களைத் தேர்ந்தெடு',
      pureVegLabel: 'சுத்த சைவம் / பாதுகாப்பான பொருள்',
      updateBtn: 'பொருளைப் புதுப்பி',
      addBtn: 'பட்டியலில் சேர்',
    },
    pricing: {
      badge: 'நியாய விலை கணிப்பான்',
      title: 'ஸ்மார்ட் விலை & லாப உதவியாளர்',
      subtitle: 'மூலப்பொருள், உழைப்பு, பேக்கிங் மற்றும் எரிபொருள் செலவுகளைச் சேர்த்து சரியான விலையை நிர்ணயிக்கவும்.',
      section1Title: '1. தயாரிப்பு தொகுதி செலவுகள்',
      batchSizePrefix: 'தொகுதி அளவு:',
      unitsSuffix: 'அலகுகள்',
      productNameLabel: 'பொருள் / உணவின் பெயர்',
      batchOutputLabel: 'தயாரிக்கப்பட்ட அலகுகள்*',
      ingredientsCostLabel: 'மூலப்பொருள் செலவு (₹)*',
      labourHeading: 'உழைப்பு மதிப்பு (உங்கள் நேரத்திற்கு மதிப்பளியுங்கள்)',
      timeSpentLabel: 'நேரம் (மணி)',
      hourlyWageLabel: 'மணிநேரக் கூலி (₹)',
      packagingLabel: 'பேக்கிங் செலவு (₹)',
      fuelLabel: 'எரிபொருள் & இதர செலவு (₹)',
      marginHeading: '2. இலக்கு லாப சதவீதம்',
      suggestedPriceTitle: 'பரிந்துரைக்கப்பட்ட நியாய விற்பனை விலை',
      suggestedLabel: 'பரிந்துரை விலை:',
      perUnitSuffix: 'ஒரு அலகுக்கு',
      costPerUnit: 'செலவு / அலகு',
      profitPerUnit: 'நிகர லாபம் / அலகு',
      batchProfit: 'மொத்த தொகுதி லாபம்',
      breakdownTitle: 'செலவுப் பிரிவு',
    },
    sales: {
      badge: 'டிஜிட்டல் கணக்குப் புத்தகம்',
      title: 'விற்பனை & டிஜிட்டல் பணம்',
      subtitle: 'தினசரி ரொக்கம் மற்றும் UPI விற்பனையை ஒரே இடத்தில் பதிவு செய்யுங்கள்.',
      exportCsv: 'CSV பதிவிறக்கு',
      recordNewSale: '+ புதிய விற்பனை பதிவு',
      totalRevenue: 'மொத்த பதிவு வருவாய்',
      upiCollection: 'UPI டிஜிட்டல் வசூல்',
      cashCounter: 'கவுண்டர் ரொக்கம்',
      avgTicket: 'சராசரி ஆர்டர் மதிப்பு',
      weeklyChartTitle: '7-நாள் UPI vs ரொக்கப் போக்கு',
      splitChartTitle: 'கட்டண முறைப் பிரிவு',
      ledgerTitle: 'பரிவர்த்தனைப் பட்டியல்',
      searchPlaceholder: 'வாடிக்கையாளர், குறிப்பு அல்லது ID தேடு...',
      allTypes: 'அனைத்து முறைகளும்',
      colTxnId: 'பரிவர்த்தனை ID',
      colCustomer: 'வாடிக்கையாளர் & குறிப்பு',
      colMethod: 'முறை',
      colAmount: 'தொகை',
      colTime: 'நேரம்',
    },
    reviews: {
      badge: 'நற்பெயர் & நம்பிக்கை',
      title: 'வாடிக்கையாளர் மதிப்புரைகள் & மதிப்பீடு',
      subtitle: 'உங்கள் பகுதியில் நம்பிக்கையை வளர்த்து வாடிக்கையாளர்களுக்கு அன்புடன் பதிலளியுங்கள்.',
      simulateBtn: '+ மாதிரி மதிப்புரை சேர்',
      basedOnPrefix: 'மொத்த',
      verifiedReviewsSuffix: 'சரிபார்க்கப்பட்ட மதிப்புரைகளின் அடிப்படையில்',
      topVendorBadge: 'சிறந்த உள்ளூர் விற்பனையாளர்',
      distributionTitle: 'மதிப்பீடு விவரம்',
      allRatings: 'அனைத்து மதிப்பீடுகளும்',
      aiAutoReply: 'மரியாதையான பதில் உருவாக்கு',
      replyPlaceholder: 'வாடிக்கையாளருக்கு அன்பான பதிலை எழுதுங்கள்...',
      sendReply: 'பதிலை வெளியிடு',
      replyBtn: 'பதிலளி',
      modalTitle: 'வாடிக்கையாளர் மதிப்புரை சேர் (மாதிரி)',
      postReviewBtn: 'மதிப்புரை வெளியிடு',
    },
    credit: {
      badge: 'டிஜிட்டல் கணக்கிலிருந்து வங்கிக் கடன்',
      title: 'கடன் தகுதி & சிறு கடன்கள்',
      subtitle: 'உங்கள் தினசரி UPI விற்பனையை பிணையில்லா வங்கிக் கடனுக்கான சான்றாக மாற்றுங்கள்.',
      checkEligibilityBtn: 'கடன் தகுதி பார் (மாதிரி)',
      scoreLabel: 'கர் பஜார் நிதி ஆரோக்கிய மதிப்பெண்',
      gradeLabel: 'கடன் தயார்: தரம் A (குறைந்த ஆபத்து)',
      scoreDesc: 'UPI தொடர்ச்சி, ஆர்டர் எண்ணிக்கை மற்றும் மதிப்பீடுகளின் அடிப்படையில்.',
      estCapacity: 'மதிப்பிடப்பட்ட கடன் திறன்:',
      eligStatus: 'தகுதி நிலை:',
      preQualified: 'PM SVANidhi / NRLM-க்கு முன்தகுதி',
      indicatorsTitle: 'வணிகச் சான்று குறிகாட்டிகள்',
      chartTitle: '30-நாள் விற்பனை தொடர்ச்சி சான்று',
      schemesTitle: 'தகுதியான அரசு & வங்கி கடன் திட்டங்கள்',
      maxLimit: 'அதிகபட்ச வரம்பு:',
      interestRate: 'வட்டி விகிதம்:',
      applyScheme: 'தகுதி பார்',
      modalTitle: 'கடன் தகுதிச் சுருக்கம் (மாதிரி)',
    },
    guidance: {
      badge: 'விற்பனையாளர் உதவி & பாதுகாப்பு மையம்',
      titlePrefix: 'வணிக வழிகாட்டுதல்:',
      subtitle: 'எளிய முறையில் FSSAI பதிவு, பாதுகாப்பான பேக்கிங் மற்றும் UPI மோசடி பாதுகாப்பு.',
      complianceLabel: 'இணக்க மதிப்பெண்',
      readySuffix: 'தயார்',
      tab1: '1. FSSAI & சுகாதார வழிகாட்டி',
      tab2: '2. குறைந்த விலை பேக்கிங்',
      tab3: '3. வங்கி & UPI மோசடி பாதுகாப்பு',
      fssaiTitle: 'FSSAI அடிப்படை பதிவு பட்டியல் (₹100/ஆண்டு)',
      fssaiSub: 'ONDC மற்றும் கார்ப்பரேட் ஆர்டர்களுக்கு வீட்டு சமையலறை மற்றும் தள்ளுவண்டிகளுக்கு அவசியம்.',
      officialPortal: 'அதிகாரப்பூர்வ FoSCoS தளம்',
      qrRecommendation: 'குறிப்பு: ஒவ்வொரு பாக்கெட்டிலும் உங்கள் கர் பஜார் QR ஸ்டிக்கரை ஒட்டவும்!',
      goldenRuleTag: 'டிஜிட்டல் பணத்தின் பொன்விதி',
      goldenRuleTitle: 'பணம் பெற ஒருபோதும் UPI PIN உள்ளிடத் தேவையில்லை!',
      goldenRuleSub: 'வாடிக்கையாளர் பணம் அல்லது உதவித்தொகை பெற UPI PIN, OTP உள்ளிடவோ தெரியாத QR ஸ்கேன் செய்யவோ வேண்டாம்.',
      helplineLabel: 'சைபர் மோசடி உதவி எண்',
      dialLabel: '1930 அழைக்கவும்',
      checkSafeAction: 'பாதுகாப்பான செயலைப் பார்',
    },
  },
};

export function getUI(lang: Language): UIStrings {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

export function translateCategory(cat: BusinessCategory | string, lang: Language): string {
  const dict = CATEGORIES_I18N[lang] || CATEGORIES_I18N.en;
  return (dict as Record<string, string>)[cat] || cat;
}

export function translateOrderStatus(status: Order['status'], lang: Language): string {
  const dict = ORDER_STATUS_I18N[lang] || ORDER_STATUS_I18N.en;
  return dict[status] || status;
}

export function translateProductStatus(status: ProductStatus, lang: Language): string {
  const dict = PRODUCT_STATUS_I18N[lang] || PRODUCT_STATUS_I18N.en;
  return dict[status] || status;
}

export function getDashboardPathForRole(role: UserRole): string {
  if (role === 'customer') return '/customer';
  if (role === 'shg_member') return '/shg';
  return '/dashboard';
}
