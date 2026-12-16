import { Language } from '../types';

interface UIStrings {
  tagline: string;
  navHome: string;
  navExplore: string;
  navHowItWorks: string;
  navDashboard: string;
  createStoreCta: string;
  viewStorefront: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSub: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  greetingPrefix: string;
  guidanceNav: string;
}

const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    tagline: 'Speak Once, Ready to Sell',
    navHome: 'Home',
    navExplore: 'Explore Businesses',
    navHowItWorks: 'How It Works',
    navDashboard: 'Vendor Dashboard',
    createStoreCta: 'Create My Store',
    viewStorefront: 'View Storefront',
    heroBadge: 'Next-Gen Hyperlocal Commerce for Bharat',
    heroTitleStart: 'Your Business',
    heroTitleHighlight: 'Deserves to Be Seen.',
    heroSub: 'Turn your thela, home kitchen or handmade products into a digital business in minutes.',
    heroCtaPrimary: 'Create My Store Free',
    heroCtaSecondary: 'Explore Local Businesses',
    greetingPrefix: 'Namaste',
    guidanceNav: 'Business Guidance',
  },
  hi: {
    tagline: 'एक बार बोलें, दुकान तैयार',
    navHome: 'होम',
    navExplore: 'आस-पास की दुकानें',
    navHowItWorks: 'कैसे काम करता है',
    navDashboard: 'दुकान डैशबोर्ड',
    createStoreCta: 'मेरी दुकान बनाएं',
    viewStorefront: 'दुकान देखें',
    heroBadge: 'भारत के लोकल व्यापारियों के लिए डिजिटल मंच',
    heroTitleStart: 'आपका व्यापार',
    heroTitleHighlight: 'पहचान का हकदार है।',
    heroSub: 'अपने ठेले, होम किचन या हस्तशिल्प को मिनटों में डिजिटल ब्रांड और व्हाट्सएप दुकान बनाएं।',
    heroCtaPrimary: 'मुफ़्त डिजिटल दुकान बनाएं',
    heroCtaSecondary: 'आस-पास के विक्रेता देखें',
    greetingPrefix: 'नमस्ते',
    guidanceNav: 'व्यापार व FSSAI गाइड',
  },
  hinglish: {
    tagline: 'Ek Baar Bolo, Dukaan Ready',
    navHome: 'Home',
    navExplore: 'Aas-Paas Ki Dukaanein',
    navHowItWorks: 'Kaise Kaam Karta Hai',
    navDashboard: 'Vendor Dashboard',
    createStoreCta: 'Apni Dukaan Banao',
    viewStorefront: 'Dukaan Dekho',
    heroBadge: 'Bharat ke Local Sellers ke liye Hyperlocal Platform',
    heroTitleStart: 'Aapka Business',
    heroTitleHighlight: 'Online Aane Layak Hai.',
    heroSub: 'Apne thele, home kitchen ya handmade crafts ko 3 minute mein WhatsApp aur UPI store banayein.',
    heroCtaPrimary: 'Free Mein Store Banayein',
    heroCtaSecondary: 'Local Sellers Explore Karein',
    greetingPrefix: 'Namaste',
    guidanceNav: 'FSSAI & Fraud Guide',
  },
  mr: {
    tagline: 'एकदा बोला, दुकान तयार',
    navHome: 'मुख्यपृष्ठ',
    navExplore: 'जवळची दुकाने पहा',
    navHowItWorks: 'हे कसे कार्य करते',
    navDashboard: 'विक्रेता डॅशबोर्ड',
    createStoreCta: 'माझे दुकान तयार करा',
    viewStorefront: 'दुकान पहा',
    heroBadge: 'भारतातील स्थानिक उद्योजकांसाठी डिजिटल व्यासपीठ',
    heroTitleStart: 'तुमचा व्यवसाय',
    heroTitleHighlight: 'ओळखला गेला पाहिजे.',
    heroSub: 'तुमची हातगाडी, घरगुती स्वयंपाकघर किंवा हस्तकला काही मिनिटांत डिजिटल व्यवसायात बदला.',
    heroCtaPrimary: 'मोफत दुकान तयार करा',
    heroCtaSecondary: 'स्थानिक दुकाने पहा',
    greetingPrefix: 'नमस्कार',
    guidanceNav: 'व्यवसाय आणि FSSAI मार्गदर्शन',
  },
  ta: {
    tagline: 'ஒருமுறை பேசுங்கள், கடை தயார்',
    navHome: 'முகப்பு',
    navExplore: 'அருகிலுள்ள கடைகள்',
    navHowItWorks: 'எப்படி வேலை செய்கிறது',
    navDashboard: 'விற்பனையாளர் பலகை',
    createStoreCta: 'என் கடையை உருவாக்கு',
    viewStorefront: 'கடையைப் பார்',
    heroBadge: 'இந்தியாவின் உள்ளூர் வணிகர்களுக்கான தளம்',
    heroTitleStart: 'உங்கள் தொழில்',
    heroTitleHighlight: 'அனைவருக்கும் தெரிய வேண்டும்.',
    heroSub: 'உங்கள் தள்ளுவண்டி, வீட்டு சமையலறை அல்லது கைவினைப் பொருட்களை நிமிடங்களில் டிஜிட்டல் கடையாக்குங்கள்.',
    heroCtaPrimary: 'இலவச கடை தொடங்குங்கள்',
    heroCtaSecondary: 'உள்ளூர் கடைகளைப் பாருங்கள்',
    greetingPrefix: 'வணக்கம்',
    guidanceNav: 'வணிக & FSSAI வழிகாட்டி',
  },
};

export function getUI(lang: Language): UIStrings {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
