import { BusinessCategory, Language, Product, Store } from '../types';

export const RICE_OPTION_KEYS = [
  'Jeera Rice',
  'Basmati Steamed Rice',
  'Ghee Pulao Rice',
  'Brown Rice',
  'No Rice',
] as const;

export const FOOD_RICE_CHOICES: string[] = [
  'Jeera Rice',
  'Basmati Steamed Rice',
  'Ghee Pulao Rice',
  'Brown Rice',
];

const RICE_OPTION_I18N: Record<Language, Record<string, string>> = {
  en: {
    'Jeera Rice': 'Jeera Rice',
    'Basmati Steamed Rice': 'Basmati Steamed Rice',
    'Ghee Pulao Rice': 'Ghee Pulao Rice',
    'Brown Rice': 'Brown Rice',
    'No Rice': 'No Rice / Not Applicable',
  },
  hi: {
    'Jeera Rice': 'जीरा राइस',
    'Basmati Steamed Rice': 'बासमती सादा चावल',
    'Ghee Pulao Rice': 'देसी घी पुलाव राइस',
    'Brown Rice': 'ब्राउन राइस',
    'No Rice': 'चावल नहीं / लागू नहीं',
  },
  hinglish: {
    'Jeera Rice': 'Jeera Rice',
    'Basmati Steamed Rice': 'Plain Basmati Rice',
    'Ghee Pulao Rice': 'Ghee Pulao Rice',
    'Brown Rice': 'Brown Rice',
    'No Rice': 'Bina Rice / Zaroori Nahi',
  },
  mr: {
    'Jeera Rice': 'जिरा राईस',
    'Basmati Steamed Rice': 'साधा बासमती भात',
    'Ghee Pulao Rice': 'तूप पुलाव भात',
    'Brown Rice': 'ब्राऊन राईस',
    'No Rice': 'भात नको / लागू नाही',
  },
  ta: {
    'Jeera Rice': 'சீரக சாதம் (Jeera Rice)',
    'Basmati Steamed Rice': 'பாசுமதி சாதம்',
    'Ghee Pulao Rice': 'நெய் புலாவ் சாதம்',
    'Brown Rice': 'கைக்குத்தல் பிரவுன் அரிசி',
    'No Rice': 'சாதம் வேண்டாம்',
  },
};

export function translateRiceOption(option: string, lang: Language): string {
  const dict = RICE_OPTION_I18N[lang] || RICE_OPTION_I18N.en;
  return dict[option] || option;
}

const MENU_CATEGORY_I18N: Record<Language, Record<string, string>> = {
  en: {
    'Meal Combos': 'Meal Combos',
    Curries: 'Curries',
    Breads: 'Breads',
    Desserts: 'Desserts',
    'Hot Snacks': 'Hot Snacks',
    'Breakfast Combos': 'Breakfast Combos',
    Beverages: 'Beverages',
    'Traditional Pickles': 'Traditional Pickles',
    'Handloom Sarees': 'Handloom Sarees',
    'Dupattas & Stoles': 'Dupattas & Stoles',
    'Clay Pottery': 'Clay Pottery',
    'Tableware Crafts': 'Tableware Crafts',
    'Traditional Sweets': 'Traditional Sweets',
    'Artisan Bakery': 'Artisan Bakery',
    'Signature Items': 'Signature Items',
    Specialties: 'Specialties',
    'Home Kitchen': 'Home Kitchen',
    'Street Food': 'Street Food',
    'Pickles & Spices': 'Pickles & Spices',
    'Handicrafts & Art': 'Handicrafts & Art',
    'Bakery & Sweets': 'Bakery & Sweets',
    'Traditional Clothing': 'Traditional Clothing',
  },
  hi: {
    'Meal Combos': 'थाली और मील कॉम्बो',
    Curries: 'सब्ज़ी और करी',
    Breads: 'रोटी और पराठा',
    Desserts: 'मिठाई और हलवा',
    'Hot Snacks': 'गरमा-गरम नाश्ता',
    'Breakfast Combos': 'सुबह का नाश्ता',
    Beverages: 'चाय और पेय',
    'Traditional Pickles': 'देसी अचार',
    'Handloom Sarees': 'हैंडलूम साड़ियां',
    'Dupattas & Stoles': 'दुपट्टा और स्टोल',
    'Clay Pottery': 'मिट्टी के बर्तन',
    'Tableware Crafts': 'मिट्टी के कप और सेट',
    'Traditional Sweets': 'पारंपरिक मिठाई',
    'Artisan Bakery': 'होम बेकरी और बिस्कुट',
    'Signature Items': 'खास व्यंजन',
    Specialties: 'विशेष उत्पाद',
    'Home Kitchen': 'होम किचन',
    'Street Food': 'स्ट्रीट फूड',
    'Pickles & Spices': 'अचार और मसाले',
    'Handicrafts & Art': 'हस्तशिल्प और कला',
    'Bakery & Sweets': 'बेकरी और मिठाई',
    'Traditional Clothing': 'पारंपरिक वस्त्र',
  },
  hinglish: {
    'Meal Combos': 'Thali & Meal Combos',
    Curries: 'Sabzi & Curries',
    Breads: 'Roti & Phulka',
    Desserts: 'Mithai & Desserts',
    'Hot Snacks': 'Garam Snacks',
    'Breakfast Combos': 'Nashta Combos',
    Beverages: 'Chai & Drinks',
    'Traditional Pickles': 'Desi Achaar',
    'Handloom Sarees': 'Handloom Sarees',
    'Dupattas & Stoles': 'Dupatta & Stoles',
    'Clay Pottery': 'Mitti ke Bartan',
    'Tableware Crafts': 'Kulhad & Serving Sets',
    'Traditional Sweets': 'Desi Ghee Mithai',
    'Artisan Bakery': 'Home Bakery & Cookies',
    'Signature Items': 'Special Items',
    Specialties: 'Top Specialties',
    'Home Kitchen': 'Home Kitchen',
    'Street Food': 'Street Food',
    'Pickles & Spices': 'Achaar & Masale',
    'Handicrafts & Art': 'Handicrafts & Pottery',
    'Bakery & Sweets': 'Bakery & Mithai',
    'Traditional Clothing': 'Handloom & Kapde',
  },
  mr: {
    'Meal Combos': 'थाळी व जेवण कॉम्बो',
    Curries: 'भाजी व रस्सा',
    Breads: 'पोळी व भाकरी',
    Desserts: 'गोड पदार्थ',
    'Hot Snacks': 'गरमागरम खाऊ',
    'Breakfast Combos': 'नाश्ता कॉम्बो',
    Beverages: 'चहा व पेये',
    'Traditional Pickles': 'पारंपरिक लोणची',
    'Handloom Sarees': 'हातमाग साड्या',
    'Dupattas & Stoles': 'दुपट्टा व स्टोल',
    'Clay Pottery': 'मातीची भांडी',
    'Tableware Crafts': 'कुल्हड व टेबलवेअर',
    'Traditional Sweets': 'पारंपरिक मिठाई',
    'Artisan Bakery': 'घरगुती बेकरी',
    'Signature Items': 'खास पदार्थ',
    Specialties: 'विशेष उत्पादने',
    'Home Kitchen': 'घरगुती स्वयंपाकघर',
    'Street Food': 'स्ट्रीट फूड',
    'Pickles & Spices': 'लोणची व मसाले',
    'Handicrafts & Art': 'हस्तकला व मातीकाम',
    'Bakery & Sweets': 'बेकरी व मिठाई',
    'Traditional Clothing': 'पारंपरिक वस्त्रे',
  },
  ta: {
    'Meal Combos': 'உணவு காம்போ & தாலி',
    Curries: 'குழம்பு & கறி வகைகள்',
    Breads: 'ரொட்டி & சப்பாத்தி',
    Desserts: 'இனிப்பு வகைகள்',
    'Hot Snacks': 'சூடான சிற்றுண்டி',
    'Breakfast Combos': 'காலை உணவு காம்போ',
    Beverages: 'மசாலா சாய் & பானங்கள்',
    'Traditional Pickles': 'பாரம்பரிய ஊறுகாய்',
    'Handloom Sarees': 'கைத்தறி புடவைகள்',
    'Dupattas & Stoles': 'துப்பட்டா & சால்வை',
    'Clay Pottery': 'மண் பாண்டங்கள்',
    'Tableware Crafts': 'குல்ஹட் & கைவினைப் பொருள்',
    'Traditional Sweets': 'பாரம்பரிய இனிப்புகள்',
    'Artisan Bakery': 'வீட்டு பேக்கரி & பிஸ்கட்',
    'Signature Items': 'சிறப்பு உணவுகள்',
    Specialties: 'சிறப்பு தயாரிப்புகள்',
    'Home Kitchen': 'வீட்டு சமையலறை',
    'Street Food': 'தெரு உணவு',
    'Pickles & Spices': 'ஊறுகாய் & மசாலா',
    'Handicrafts & Art': 'கைவினைப் பொருட்கள்',
    'Bakery & Sweets': 'பேக்கரி & இனிப்புகள்',
    'Traditional Clothing': 'பாரம்பரிய ஆடைகள்',
  },
};

export function translateMenuCategory(cat: string, lang: Language): string {
  const dict = MENU_CATEGORY_I18N[lang] || MENU_CATEGORY_I18N.en;
  return dict[cat] || cat;
}

const UNIT_I18N: Record<Language, Record<string, string>> = {
  en: {
    thali: 'thali',
    box: 'box',
    container: 'container',
    pack: 'pack',
    'cup (200g)': 'cup (200g)',
    plate: 'plate',
    kulhad: 'kulhad',
    '500g jar': '500g jar',
    '400g jar': '400g jar',
    piece: 'piece',
    'set of 6': 'set of 6',
    '500g box': '500g box',
    '250g pack': '250g pack',
  },
  hi: {
    thali: 'थाली',
    box: 'बॉक्स',
    container: 'डब्बा',
    pack: 'पैक',
    'cup (200g)': 'कप (200 ग्राम)',
    plate: 'प्लेट',
    kulhad: 'कुल्हड़',
    '500g jar': '500 ग्राम जार',
    '400g jar': '400 ग्राम जार',
    piece: 'पीस',
    'set of 6': '6 का सेट',
    '500g box': '500 ग्राम बॉक्स',
    '250g pack': '250 ग्राम पैक',
  },
  hinglish: {
    thali: 'thali',
    box: 'box',
    container: 'dabba',
    pack: 'pack',
    'cup (200g)': 'cup (200g)',
    plate: 'plate',
    kulhad: 'kulhad',
    '500g jar': '500g jar',
    '400g jar': '400g jar',
    piece: 'piece',
    'set of 6': '6 ka set',
    '500g box': '500g box',
    '250g pack': '250g pack',
  },
  mr: {
    thali: 'थाळी',
    box: 'बॉक्स',
    container: 'डबा',
    pack: 'पॅक',
    'cup (200g)': 'कप (200 ग्रॅम)',
    plate: 'प्लेट',
    kulhad: 'कुल्हड',
    '500g jar': '500 ग्रॅम बरणी',
    '400g jar': '400 ग्रॅम बरणी',
    piece: 'नग',
    'set of 6': '6 चा संच',
    '500g box': '500 ग्रॅम बॉक्स',
    '250g pack': '250 ग्रॅम पॅक',
  },
  ta: {
    thali: 'தாலி',
    box: 'பெட்டி',
    container: 'டப்பா',
    pack: 'பேக்',
    'cup (200g)': 'கப் (200g)',
    plate: 'தட்டு',
    kulhad: 'மண் கப்',
    '500g jar': '500g ஜாடி',
    '400g jar': '400g ஜாடி',
    piece: 'எண்ணிக்கை',
    'set of 6': '6 கொண்ட செட்',
    '500g box': '500g பெட்டி',
    '250g pack': '250g பேக்',
  },
};

export function translateUnit(unit: string, lang: Language): string {
  const dict = UNIT_I18N[lang] || UNIT_I18N.en;
  return dict[unit] || unit;
}

interface LocalizedStoreEntry {
  name: string;
  tagline: string;
  story: string;
  location: string;
  city: string;
}

const STORE_I18N: Record<string, Partial<Record<Language, LocalizedStoreEntry>>> = {
  'maa-ki-rasoi': {
    en: {
      name: 'Maa Ki Rasoi (Home Restaurant)',
      tagline: 'Wholesome homestyle thalis, rajma chawal & fresh tiffins',
      story: 'Started to serve clean, motherly home-cooked meals to working professionals and families. Every dish is cooked fresh in small batches with pure ghee and zero preservatives.',
      location: 'Indirapuram, Sector 4',
      city: 'Ghaziabad, NCR',
    },
    hi: {
      name: 'माँ की रसोई (होम रेस्टोरेंट)',
      tagline: 'घर जैसा शुद्ध स्वाद — दाल मखनी थाली, राजमा चावल और ताज़ा टिफिन',
      story: 'परिवारों और कामकाजी लोगों को शुद्ध, घर का बना पौष्टिक भोजन देने के लिए शुरू किया गया। हर व्यंजन कोल्ड-प्रेस्ड तेल और देसी घी से ताज़ा बनाया जाता है।',
      location: 'इंदिरापुरम, सेक्टर 4',
      city: 'गाजियाबाद, एनसीआर',
    },
    hinglish: {
      name: 'Maa Ki Rasoi (Home Restaurant)',
      tagline: 'Ghar jaisa swaad — Dal Makhani thali, Rajma Chawal & fresh tiffins',
      story: 'Working professionals aur families ko shuddh ghar ka khana dene ke liye shuru ki gayi rasoi. Har dish roz pure desi ghee aur bina preservatives ke taaza banti hai.',
      location: 'Indirapuram, Sector 4',
      city: 'Ghaziabad, NCR',
    },
    mr: {
      name: 'आईची रसोई (घरगुती रेस्टॉरंट)',
      tagline: 'घरच्यासारखी चव — डाळ मखनी थाळी, राजमा भात आणि ताजे टिफिन',
      story: 'नोकरदार व कुटुंबांसाठी स्वच्छ व घरगुती पौष्टिक जेवण देण्यासाठी सुरू केलेले स्वयंपाकघर. प्रत्येक पदार्थ शुद्ध तूप व ताज्या मसाल्यांत तयार केला जातो.',
      location: 'इंदिरापुरम, सेक्टर 4',
      city: 'गाझियाबाद, एनसीआर',
    },
    ta: {
      name: 'மா கி ரசோய் (வீட்டு உணவகம்)',
      tagline: 'வீட்டு முறை சுவை — பருப்பு மக்னி தாலி, ராஜ்மா சாதம் & டிபன்',
      story: 'பணியாளர்கள் மற்றும் குடும்பங்களுக்கு சுத்தமான வீட்டு சமையலை வழங்க தொடங்கப்பட்டது. ஒவ்வொரு உணவும் சுத்தமான நெய் மற்றும் புத்தம் புதிய பொருட்களால் செய்யப்படுகிறது.',
      location: 'இந்திராபுரம், பிரிவு 4',
      city: 'காசியாபாத்',
    },
  },
  'sharma-ji-snacks': {
    en: {
      name: 'Sharma Ji Famous Snacks & Chai',
      tagline: 'Crispy dry-fruit samosa, bedmi puri & hot kulhad chai since 1998',
      story: 'Serving Old Delhi locals and food lovers for 26 years with hot crispy samosas, puffed bedmi puris, and freshly brewed masala kulhad chai.',
      location: 'Near Old Post Office, Chandni Chowk',
      city: 'Delhi',
    },
    hi: {
      name: 'शर्मा जी फेमस स्नैक्स एंड चाय',
      tagline: '1998 से कुरकुरे खस्ता समोसे, बेड़मी पूरी और कुल्हड़ मसाला चाय',
      story: 'पुरानी दिल्ली में 26 वर्षों से देसी घी और मूंगफली तेल में तले समोसे, बेड़मी पूरी और अदरक-इलायची कुल्हड़ चाय परोस रहे हैं।',
      location: 'पुराने डाकघर के पास, चांदनी चौक',
      city: 'दिल्ली',
    },
    hinglish: {
      name: 'Sharma Ji Famous Snacks & Chai',
      tagline: '1998 se crispy samosa, bedmi puri aur garam kulhad masala chai',
      story: 'Old Delhi mein 26 saal se fresh khasta samosa, bedmi puri aloo aur adrak-elaichi kulhad chai serve kar rahe hain.',
      location: 'Purane Post Office ke paas, Chandni Chowk',
      city: 'Delhi',
    },
    mr: {
      name: 'शर्मा जी फेमस स्नॅक्स अँड चाय',
      tagline: '1998 पासून खुसखुशीत समोसा, बेडमी पुरी आणि गरम कुल्हड चहा',
      story: 'जुन्या दिल्लीमध्ये 26 वर्षांपासून ताजे तळलेले समोसे, बेडमी पुरी भाजी आणि आले-वेलची कुल्हड चहा देणारे प्रसिद्ध ठिकाण.',
      location: 'जुन्या पोस्ट ऑफिसजवळ, चांदनी चौक',
      city: 'दिल्ली',
    },
    ta: {
      name: 'சர்மா ஜி ஸ்நாக்ஸ் & சாய் உணவகம்',
      tagline: '1998 முதல் மொறுமொறு சமோசா, பெட்மி பூரி & மசாலா குல்ஹட் சாய்',
      story: 'பழைய டெல்லியில் 26 ஆண்டுகளாக சூடான சமோசா, பெட்மி பூரி மற்றும் இஞ்சி ஏலக்காய் மசாலா சாய் வழங்கி வருகிறோம்.',
      location: 'பழைய தபால் நிலையம் அருகில், சாந்தினி சௌக்',
      city: 'டெல்லி',
    },
  },
  'ghar-ka-achaar': {
    en: {
      name: 'Sunita Didi Desi Pickles & Spices',
      tagline: '100% Sun-dried, handmade authentic pickles & pure masale',
      story: 'Traditional grandmother recipes cured in cold-pressed mustard oil under bright sunlight without preservatives.',
      location: 'Boring Road, Anandpuri',
      city: 'Patna, Bihar',
    },
    hi: {
      name: 'सुनीता दीदी के देसी अचार और मसाले',
      tagline: '100% धूप में पका, हाथ से बना शुद्ध बिहारी अचार और चक्की मसाले',
      story: 'दादी-नानी की पारंपरिक रेसिपी, शुद्ध सरसों के तेल और धूप में पकाकर बिना किसी केमिकल के तैयार किया गया।',
      location: 'बोरिंग रोड, आनंदपुरी',
      city: 'पटना, बिहार',
    },
    hinglish: {
      name: 'Sunita Didi Ke Desi Achaar & Masale',
      tagline: '100% Dhoop mein paka, ghar ka bana shuddh achaar & stone-ground masale',
      story: 'Dadi-nani ki 30 saal purani recipe, pure sarson tel aur natural masalon se bina preservative ke bana.',
      location: 'Boring Road, Anandpuri',
      city: 'Patna, Bihar',
    },
    mr: {
      name: 'सुनीता दीदींचे गावरान लोणचे व मसाले',
      tagline: '100% उन्हात वाळवलेले घरगुती लोणचे आणि शुद्ध मसाले',
      story: 'आजीच्या पारंपरिक पद्धतीने शुद्ध मोहरीच्या तेलात आणि उन्हात मुरवलेले नैसर्गिक लोणचे व मसाले.',
      location: 'बोरिंग रोड, आनंदपुरी',
      city: 'पाटणा, बिहार',
    },
    ta: {
      name: 'சுனிதா தீதி பாரம்பரிய ஊறுகாய் & மசாலா',
      tagline: '100% வெயிலில் உலர்த்திய வீட்டு ஊறுகாய் & சுத்தமான மசாலா',
      story: 'பாட்டி கைப்பக்குவத்தில் ரசாயனம் இல்லாமல் கடுகு எண்ணெயில் ஊறவைத்து தயாரிக்கப்படும் சுவையான ஊறுகாய்.',
      location: 'போரிங் சாலை, ஆனந்த்புரி',
      city: 'பாட்னா, பீகார்',
    },
  },
  'sakhi-crafts': {
    en: {
      name: 'Sakhi Mahila SHG Handloom',
      tagline: 'Empowering 18 rural women weavers & block-print textile artisans',
      story: 'A women Self-Help Group collective crafting hand-block printed cotton sarees, natural indigo dupattas, and handloom apparel.',
      location: 'Sanganer Block, Rural District',
      city: 'Jaipur, Rajasthan',
    },
    hi: {
      name: 'सखी महिला SHG हैंडलूम',
      tagline: '18 ग्रामीण महिला बुनकरों और ब्लॉक-प्रिंट कारीगरों का समूह',
      story: 'महिला स्वयं सहायता समूह द्वारा प्राकृतिक रंगों से तैयार सांगानेरी कॉटन साड़ियां और खादी दुपट्टे।',
      location: 'सांगानेर ब्लॉक, ग्रामीण जिला',
      city: 'जयपुर, राजस्थान',
    },
    hinglish: {
      name: 'Sakhi Mahila SHG Handloom',
      tagline: '18 gaon ki mahila bunakar aur block-print artisan behno ka group',
      story: 'Women SHG collective dwara natural rangon se bani Sanganeri cotton sarees aur khadi dupattas.',
      location: 'Sanganer Block',
      city: 'Jaipur, Rajasthan',
    },
    mr: {
      name: 'सखी महिला SHG हातमाग वस्त्रे',
      tagline: '18 ग्रामीण महिला विणकर आणि ब्लॉक-प्रिंट कारागिरांचा समूह',
      story: 'महिला बचत गटाने नैसर्गिक रंगात तयार केलेल्या सांगानेरी कॉटन साड्या आणि खादी दुपट्टे.',
      location: 'सांगानेर ब्लॉक',
      city: 'जयपूर, राजस्थान',
    },
    ta: {
      name: 'சகி மகளிர் SHG கைத்தறி',
      tagline: '18 கிராமப்புற பெண் நெசவாளர்களின் கைத்தறி & பிளாக்-பிரிண்ட் கூட்டுறவு',
      story: 'இயற்கை சாயங்களுடன் பெண்கள் சுயஉதவிக் குழுவால் நெய்யப்படும் காட்டன் புடவைகள் மற்றும் துப்பட்டாக்கள்.',
      location: 'சாங்கனேர் பகுதி',
      city: 'ஜெய்ப்பூர், ராஜஸ்தான்',
    },
  },
  'kumbhar-studio': {
    en: {
      name: 'Kumbhar Clay & Decor Studio',
      tagline: 'Hand-thrown terracotta matkas, kulhads & painted home decor',
      story: 'Third-generation potter family crafting breathable cooling earthen water pitchers, tea kulhads, and festive painted diyas.',
      location: 'Hope Circus Artisans Lane',
      city: 'Alwar, Rajasthan',
    },
    hi: {
      name: 'कुम्हार मिट्टी कला और डेकोर स्टूडियो',
      tagline: 'हाथ से बने टेराकोटा मटके, कुल्हड़ और सजावटी दीये',
      story: 'तीसरी पीढ़ी के कुम्हार परिवार द्वारा शुद्ध नदी की मिट्टी से तैयार पानी के घड़े, चाय के कुल्हड़ और दीये।',
      location: 'होप सर्कस कारीगर गली',
      city: 'अलवर, राजस्थान',
    },
    hinglish: {
      name: 'Kumbhar Mitti Kala & Decor Studio',
      tagline: 'Haath se bane terracotta matke, kulhad aur festive painted diyas',
      story: 'Teesri peedhi ke kumhar parivar dwara bani thanda paani rakhne wali matki, chai kulhad aur diyas.',
      location: 'Hope Circus Artisans Lane',
      city: 'Alwar, Rajasthan',
    },
    mr: {
      name: 'कुंभार माती कला व डेकोर स्टुडिओ',
      tagline: 'हाताने घडवलेले मातीचे माठ, कुल्हड आणि नक्षीदार पणत्या',
      story: 'तिसऱ्या पिढीतील कुंभार कुटुंबाने शुद्ध मातीपासून बनवलेले थंड पाण्याचे माठ, कुल्हड आणि पणत्या.',
      location: 'होप सर्कस कारागीर गल्ली',
      city: 'अलवर, राजस्थान',
    },
    ta: {
      name: 'கும்பார் மண்பாண்ட கலைக்கூடம்',
      tagline: 'கையால் செய்யப்பட்ட மண் பானைகள், குல்ஹட்கள் & அலங்கார விளக்குகள்',
      story: 'மூன்றாம் தலைமுறை மண்பாண்ட கலைஞர்களால் செய்யப்பட்ட குளிர்ந்த நீர் பானைகள் மற்றும் அகல் விளக்குகள்.',
      location: 'ஹோப் சர்க்கஸ் கலைஞர் தெரு',
      city: 'அல்வார், ராஜஸ்தான்',
    },
  },
  'brijwasi-mithai': {
    en: {
      name: 'Brijwasi Home Mithai & Bakery',
      tagline: 'Fresh pure desi ghee sweets, kesar halwa & healthy jaggery cookies',
      story: 'Small-batch homemade Indian sweets crafted without refined white sugar—using farm khoya, saffron, and organic jaggery.',
      location: 'Dampier Nagar Home Kitchen',
      city: 'Mathura, UP',
    },
    hi: {
      name: 'बृजवासी होम मिठाई और बेकरी',
      tagline: 'शुद्ध देसी घी की मिठाई, केसर गाजर हलवा और गुड़ के बिस्कुट',
      story: 'शुद्ध खोया, केसर और देसी घी से घर पर छोटे बैच में बनी स्वास्थ्यवर्धक मिठाइयां और बेकरी उत्पाद।',
      location: 'डैम्पियर नगर होम किचन',
      city: 'मथुरा, उत्तर प्रदेश',
    },
    hinglish: {
      name: 'Brijwasi Home Mithai & Bakery',
      tagline: 'Shuddh desi ghee ki mithai, kesar halwa aur atta-gud cookies',
      story: 'Bina refined sugar ke farm khoya, kesar aur organic jaggery se ghar par bani fresh mithai aur cookies.',
      location: 'Dampier Nagar Home Kitchen',
      city: 'Mathura, UP',
    },
    mr: {
      name: 'बृजवासी घरगुती मिठाई व बेकरी',
      tagline: 'शुद्ध गावरान तुपातील मिठाई, केशर हलवा आणि गुळाची बिस्किटे',
      story: 'साखर न वापरता शुद्ध खवा, केशर आणि सेंद्रिय गुळापासून घरी तयार केलेली ताजी मिठाई व बेकरी पदार्थ.',
      location: 'डॅम्पियर नगर होम किचन',
      city: 'मथुरा, उत्तर प्रदेश',
    },
    ta: {
      name: 'பிரிஜ்வாசி வீட்டு இனிப்பு & பேக்கரி',
      tagline: 'சுத்தமான நெய் இனிப்புகள், கேசர் அல்வா & வெல்ல பிஸ்கட்கள்',
      story: 'வெள்ளை சர்க்கரை இல்லாமல் சுத்தமான பால்கோவா, குங்குமப்பூ மற்றும் நாட்டு வெல்லத்தில் வீட்டில் தயாரிக்கப்படும் இனிப்புகள்.',
      location: 'டாம்பியர் நகர் வீட்டு சமையலறை',
      city: 'மதுரா, உ.பி.',
    },
  },
};

export function getLocalizedStore(store: Store, lang: Language): {
  name: string;
  tagline: string;
  story: string;
  location: string;
  city: string;
} {
  const entry = STORE_I18N[store.id]?.[lang];
  if (entry) return entry;
  return {
    name: store.name,
    tagline: store.tagline,
    story: store.story,
    location: store.location,
    city: store.city,
  };
}

interface LocalizedProductEntry {
  name: string;
  subtitle?: string;
  description: string;
}

const PRODUCT_I18N: Record<string, Partial<Record<Language, LocalizedProductEntry>>> = {
  'p-mkr-1': {
    en: {
      name: 'Special Dal Makhani & Rice Thali',
      subtitle: 'Chef Signature Meal',
      description: 'Slow-cooked black lentils in pure desi ghee served with choice of fragrant basmati rice, 4 phulkas, salad & mint raita.',
    },
    hi: {
      name: 'स्पेशल दाल मखनी और चावल थाली',
      subtitle: 'माँ की रसोई स्पेशल',
      description: 'धीमी आंच पर पकी देसी घी दाल मखनी, आपकी पसंद के बासमती चावल, 4 फुल्का रोटी, सलाद और पुदीना रायता।',
    },
    hinglish: {
      name: 'Special Dal Makhani & Rice Thali',
      subtitle: 'Ghar Jaisa Thali Combo',
      description: 'Slow-cooked desi ghee dal makhani, aapki pasand ka Jeera ya Basmati rice, 4 phulka roti, salad aur raita.',
    },
    mr: {
      name: 'स्पेशल डाळ मखनी आणि भात थाळी',
      subtitle: 'घरगुती खास थाळी',
      description: 'मंद आचेवर शिजवलेली तुपातील डाळ मखनी, आवडीचा बासमती भात, 4 पोळ्या, कोशिंबीर आणि रायता.',
    },
    ta: {
      name: 'ஸ்பெஷல் தால் மக்னி & சாதம் தாலி',
      subtitle: 'வீட்டு சிறப்பு உணவு',
      description: 'நெய்யில் சமைத்த கருப்பு உளுந்து தால் மக்னி, விருப்பமான பாசுமதி சாதம், 4 சப்பாத்தி மற்றும் தயிர் பச்சடி.',
    },
  },
  'p-mkr-2': {
    en: {
      name: 'Punjabi Rajma Chawal Comfort Bowl',
      subtitle: 'Fresh Daily Bowl',
      description: 'Authentic Jammu rajma simmered in ginger-tomato masala served hot with your preferred steamed rice & crisp papad.',
    },
    hi: {
      name: 'पंजाबी राजमा चावल कम्फर्ट बाउल',
      subtitle: 'गर्मा-गर्म होम स्पेशल',
      description: 'अदरक-टमाटर मसाले में धीमी आंच पर पका राजमा, आपकी पसंद के सुगंधित चावल और पापड़ के साथ।',
    },
    hinglish: {
      name: 'Punjabi Rajma Chawal Comfort Bowl',
      subtitle: 'Roz ka Comfort Meal',
      description: 'Desi masale mein paka ghar ka rajma, aapke preferred rice option aur crispy papad ke saath.',
    },
    mr: {
      name: 'पंजाबी राजमा भात बाउल',
      subtitle: 'ताजे घरगुती जेवण',
      description: 'आले-टोमॅटो मसाल्यात शिजवलेला राजमा, तुमच्या आवडीचा वाफाळलेला भात आणि कुरकुरीत पापड.',
    },
    ta: {
      name: 'பஞ்சாபி ராஜ்மா சாதம் பவுல்',
      subtitle: 'சூடான வீட்டு உணவு',
      description: 'இஞ்சி-தக்காளி மசாலாவில் சமைத்த ராஜ்மா கறி, உங்கள் விருப்பமான சாதம் மற்றும் அப்பளத்துடன்.',
    },
  },
  'p-mkr-3': {
    en: {
      name: 'Paneer Butter Masala (500ml)',
      subtitle: 'Rich Creamy Curry',
      description: 'Fresh malai paneer cubes simmered in velvety cashew-tomato gravy. Pairs well with phulkas or rice.',
    },
    hi: {
      name: 'पनीर बटर मसाला (500 मिली)',
      subtitle: 'शुद्ध मलाई पनीर',
      description: 'ताज़ा मलाई पनीर काजू और टमाटर की मखमली ग्रेवी में तैयार। रोटी या चावल के साथ परफेक्ट।',
    },
    hinglish: {
      name: 'Paneer Butter Masala (500ml)',
      subtitle: 'Creamy Malai Gravy',
      description: 'Fresh malai paneer cubes rich kaju-tomato gravy mein. Roti ya rice ke saath best lagta hai.',
    },
    mr: {
      name: 'पनीर बटर मसाला (500 मिली)',
      subtitle: 'मलाईदार ग्रेव्ही',
      description: 'ताज्या पनीरचे तुकडे काजू व टोमॅटोच्या मखमली ग्रेव्हीत. पोळी किंवा भातासोबत उत्तम.',
    },
    ta: {
      name: 'பன்னீர் பட்டர் மசாலா (500ml)',
      subtitle: 'கிரீமி கிரேவி',
      description: 'புதிய மலை பன்னீர் முந்திரி-தக்காளி கிரேவியில் சமைக்கப்பட்டது. சப்பாத்தி அல்லது சாதத்துடன் சாப்பிடலாம்.',
    },
  },
  'p-mkr-4': {
    en: {
      name: 'Tawa Phulka Rotis (Pack of 5)',
      subtitle: 'Pure Cow Ghee',
      description: '100% chakki whole-wheat rotis puffed fresh on flame and brushed with golden desi ghee.',
    },
    hi: {
      name: 'तवा देसी घी फुल्का (5 रोटियां)',
      subtitle: '100% चक्की आटा',
      description: 'ताज़ा पिसे गेहूं के आटे की नरम फूली रोटियां, शुद्ध गाय के देसी घी के साथ।',
    },
    hinglish: {
      name: 'Tawa Desi Ghee Phulka (5 Rotis)',
      subtitle: 'Garam Whole-Wheat Roti',
      description: '100% chakki atta ki soft phooli hui rotis, shuddh cow ghee lagakar pack ki hui.',
    },
    mr: {
      name: 'तवा गावरान तूप पोळी (5 नग)',
      subtitle: '100% गव्हाचे पीठ',
      description: 'मऊ लुसलुशीत चक्कीच्या गव्हाच्या पोळ्या शुद्ध गावरान तुपाचा हात लावून.',
    },
    ta: {
      name: 'தவா நெய் சப்பாத்தி (5 எண்ணிக்கை)',
      subtitle: 'முழு கோதுமை',
      description: 'சுத்தமான பசு நெய் தடவிய மிருதுவான முழு கோதுமை சப்பாத்திகள்.',
    },
  },
  'p-mkr-5': {
    en: {
      name: 'Desi Ghee Gajar Ka Halwa',
      subtitle: 'Pre-Order Special',
      description: 'Red winter carrots slow-reduced in farm milk, khoya, desi ghee, saffron & roasted dry fruits.',
    },
    hi: {
      name: 'देसी घी का गाजर हलवा',
      subtitle: 'प्री-ऑर्डर स्पेशल',
      description: 'ताज़ी लाल गाजर, शुद्ध खोया, देसी घी, केसर और बादाम-काजू से घर पर बना।',
    },
    hinglish: {
      name: 'Desi Ghee Gajar Ka Halwa',
      subtitle: 'Tomorrow Pre-Order',
      description: 'Red winter gajar, farm khoya, desi ghee aur dry-fruits se bana garma-garam halwa.',
    },
    mr: {
      name: 'गावरान तुपातील गाजर हलवा',
      subtitle: 'प्री-ऑर्डर स्पेशल',
      description: 'ताजे लाल गाजर, खवा, तूप आणि काजू-बदाम घालून घरी बनवलेला स्वादिष्ट हलवा.',
    },
    ta: {
      name: 'நெய் கேரட் அல்வா',
      subtitle: 'முன்பதிவு சிறப்பு',
      description: 'சிவப்பு கேரட், பால்கோவா, நெய் மற்றும் வறுத்த முந்திரி-பாதாம் சேர்த்து செய்த வீட்டு அல்வா.',
    },
  },
  'p-sjs-1': {
    en: {
      name: 'Dry-Fruit Khasta Samosa (2 Pcs)',
      subtitle: 'Crispy Street Classic',
      description: 'Spiced potato, roasted cashew & raisin filling with fresh mint and sweet tamarind chutneys.',
    },
    hi: {
      name: 'काजू-किशमिश खस्ता समोसा (2 पीस)',
      subtitle: 'पुरानी दिल्ली स्पेशल',
      description: 'मसालेदार आलू, काजू-किशमिश भरावन के साथ हरी पुदीना और मीठी सोंठ चटनी।',
    },
    hinglish: {
      name: 'Kaju-Kishmish Khasta Samosa (2 Pcs)',
      subtitle: 'Old Delhi Famous',
      description: 'Crispy aloo-kaju samosa, hari pudina aur meethi imli chutney ke saath.',
    },
    mr: {
      name: 'काजू-मनुका खस्ता समोसा (2 नग)',
      subtitle: 'जुन्या दिल्लीची खासियत',
      description: 'मसालेदार बटाटा, काजू-मनुका सारण, पुदिना आणि गोड चिंचेची चटणी.',
    },
    ta: {
      name: 'முந்திரி-திராட்சை கஸ்தா சமோசா (2)',
      subtitle: 'டெல்லி ஸ்பெஷல்',
      description: 'மசாலா உருளைக்கிழங்கு மற்றும் முந்திரி பூரணத்துடன் புதினா, புளி சட்னி.',
    },
  },
  'p-sjs-2': {
    en: {
      name: 'Urad Dal Bedmi Puri & Aloo Subzi',
      subtitle: 'Morning Hot Plate',
      description: '4 crispy puffed spiced urad dal puris served with tangy fenugreek potato curry and green chilli.',
    },
    hi: {
      name: 'उड़द दाल बेड़मी पूरी और रसेदार आलू',
      subtitle: 'नाश्ता स्पेशल',
      description: '4 गरम खस्ता बेड़मी पूरी, चटपटी मेथी-आलू रसेदार सब्ज़ी और हरी मिर्च अचार के साथ।',
    },
    hinglish: {
      name: 'Urad Dal Bedmi Puri & Aloo Subzi',
      subtitle: 'Subah ka Garma-Garam Nashta',
      description: '4 phooli crispy bedmi puri, chatpati methi-aloo subzi aur mirch achaar ke saath.',
    },
    mr: {
      name: 'उडीद डाळ बेडमी पुरी आणि रस्सा बटाटा',
      subtitle: 'सकाळचा नाश्ता',
      description: '4 टम्म फुगलेल्या बेडमी पुऱ्या, झणझणीत मेथी-बटाटा भाजी आणि मिरची लोणचे.',
    },
    ta: {
      name: 'உளுந்து பெட்மி பூரி & உருளைக்கிழங்கு கறி',
      subtitle: 'காலை சிறப்பு உணவு',
      description: '4 மொறுமொறு பெட்மி பூரிகளுடன் காரசாரமான உருளைக்கிழங்கு மசாலா.',
    },
  },
  'p-sjs-3': {
    en: {
      name: 'Kulhad Wali Masala Chai',
      subtitle: 'Fresh Clay Cup',
      description: 'Slow-brewed full-cream tea infused with fresh ginger, crushed green cardamom & tulsi in clay kulhad.',
    },
    hi: {
      name: 'कुल्हड़ वाली मसाला चाय',
      subtitle: 'अदरक-इलायची स्पेशल',
      description: 'ताज़ा अदरक, कुटी इलायची और शुद्ध दूध से मिट्टी के कुल्हड़ में पकी खुशबूदार चाय।',
    },
    hinglish: {
      name: 'Kulhad Wali Masala Chai',
      subtitle: 'Adrak-Elaichi Garam Chai',
      description: 'Fresh adrak, elaichi aur thick doodh wali kadak chai asli mitti ke kulhad mein.',
    },
    mr: {
      name: 'कुल्हड मसाला चहा',
      subtitle: 'आले-वेलची स्पेशल',
      description: 'ताजे आले, वेलची आणि घट्ट दुधापासून मातीच्या कुल्हडमध्ये दिलेला कडक चहा.',
    },
    ta: {
      name: 'மசாலா குல்ஹட் சாய்',
      subtitle: 'மண் கப் தேநீர்',
      description: 'இஞ்சி, ஏலக்காய் மற்றும் முழு கிரீம் பாலுடன் மண் குல்ஹட்டில் சுடச்சுட தேநீர்.',
    },
  },
  'p-gka-1': {
    en: {
      name: 'Mithila Mango Pickle (500g Jar)',
      subtitle: 'Sun-Dried 21 Days',
      description: 'Raw green mangoes cured in cold-pressed mustard oil, fennel & fenugreek under bright sunlight.',
    },
    hi: {
      name: 'मिथिला का पारंपरिक आम का अचार (500g)',
      subtitle: '21 दिन धूप में पका',
      description: 'कच्चे आम, शुद्ध पीली सरसों का तेल, मेथी और अजवाइन से घर पर बना बिना केमिकल अचार।',
    },
    hinglish: {
      name: 'Mithila Aam Ka Achaar (500g Jar)',
      subtitle: '21 Din Dhoop Mein Paka',
      description: 'Kacchi kairi, pure sarson tel aur dadi ke masalon se bana shuddh desi achaar.',
    },
    mr: {
      name: 'मिथिला गावरान आंब्याचे लोणचे (500g)',
      subtitle: 'उन्हात मुरवलेले',
      description: 'कच्ची कैरी, मोहरीचे तेल, बडीशेप आणि मेथीपासून घरी बनवलेले अस्सल लोणचे.',
    },
    ta: {
      name: 'மிதிலா மாங்காய் ஊறுகாய் (500g)',
      subtitle: 'வெயிலில் ஊறியது',
      description: 'பச்சை மாங்காய், சுத்தமான கடுகு எண்ணெய் மற்றும் பாரம்பரிய மசாலாவுடன் தயாரிக்கப்பட்டது.',
    },
  },
  'p-gka-2': {
    en: {
      name: 'Stuffed Red Chilli Pickle (400g Jar)',
      subtitle: 'Banarasi Recipe',
      description: 'Thick red chillies stuffed with roasted mustard, fennel, amchoor & cold-pressed mustard oil.',
    },
    hi: {
      name: 'बनारसी भरवां लाल मिर्च अचार (400g)',
      subtitle: 'चटपटा देसी स्वाद',
      description: 'मोटी लाल मिर्च में अमचूर, सौंफ, राई और शुद्ध सरसों तेल से भरा पारंपरिक अचार।',
    },
    hinglish: {
      name: 'Banarasi Bharwa Lal Mirch Achaar (400g)',
      subtitle: 'Teekha & Chatpata',
      description: 'Moti lal mirch amchoor, saunf aur pure sarson tel ke saath bharke banaya gaya.',
    },
    mr: {
      name: 'बनारसी भरलेली लाल मिरची लोणचे (400g)',
      subtitle: 'चटपटीत चव',
      description: 'मोठ्या लाल मिरच्यांत आमचूर, बडीशेप आणि मोहरीच्या तेलाचा मसाला भरलेले लोणचे.',
    },
    ta: {
      name: 'காரசாரமான சிவப்பு மிளகாய் ஊறுகாய் (400g)',
      subtitle: 'பாரம்பரிய செய்முறை',
      description: 'பெரிய சிவப்பு மிளகாயில் பெருஞ்சீரகம், கடுகு மற்றும் மாங்காய் பொடி நிரப்பியது.',
    },
  },
  'p-shg-1': {
    en: {
      name: 'Sanganeri Hand Block-Print Cotton Saree',
      subtitle: 'Natural Vegetable Dye',
      description: 'Breathable handloom mulmul cotton saree block-printed by women weavers in Sanganer.',
    },
    hi: {
      name: 'सांगानेरी हैंड ब्लॉक-प्रिंट कॉटन साड़ी',
      subtitle: 'प्राकृतिक रंगों से रंगा',
      description: 'सांगानेर की महिला कारीगरों द्वारा प्राकृतिक वनस्पति रंगों से हाथ से प्रिंट की गई मुलायम सूती साड़ी।',
    },
    hinglish: {
      name: 'Sanganeri Hand Block-Print Cotton Saree',
      subtitle: 'Women SHG Handloom',
      description: 'Natural vegetable dyes se Sanganer ki mahila karigaron dwara print ki gayi soft cotton saree.',
    },
    mr: {
      name: 'सांगानेरी हँड ब्लॉक-प्रिंट कॉटन साडी',
      subtitle: 'नैसर्गिक वनस्पती रंग',
      description: 'सांगानेरच्या महिला कारागिरांनी नैसर्गिक रंगात हाताने छापलेली मऊ सुती साडी.',
    },
    ta: {
      name: 'சாங்கனேரி ஹேண்ட் பிளாக்-பிரிண்ட் காட்டன் புடவை',
      subtitle: 'இயற்கை சாயம்',
      description: 'பெண் கைத்தறி நெசவாளர்களால் இயற்கை சாயத்தில் அச்சிடப்பட்ட மென்மையான பருத்தி புடவை.',
    },
  },
  'p-shg-2': {
    en: {
      name: 'Khadi Woven Heritage Border Dupatta',
      subtitle: '100% Handspun Cotton',
      description: 'Lightweight breathable handspun khadi cotton stole finished with traditional woven temple borders.',
    },
    hi: {
      name: 'खादी बुनाई हेरिटेज बॉर्डर दुपट्टा',
      subtitle: 'शुद्ध हाथ काता खादी',
      description: 'मुलायम और हवादार हाथ से काती गई खादी का दुपट्टा, पारंपरिक बुने हुए बॉर्डर के साथ।',
    },
    hinglish: {
      name: 'Khadi Woven Heritage Border Dupatta',
      subtitle: 'Pure Handspun Khadi',
      description: 'Halka aur breathable haath se kata khadi dupatta traditional woven border ke saath.',
    },
    mr: {
      name: 'खादी विणलेला हेरिटेज बॉर्डर दुपट्टा',
      subtitle: 'शुद्ध हातकाती खादी',
      description: 'हाताने कातलेल्या मऊ खादी कापडाचा पारंपरिक काठ असलेला आकर्षक दुपट्टा.',
    },
    ta: {
      name: 'கதர் பாரம்பரிய பார்டர் துப்பட்டா',
      subtitle: 'தூய கைநூல் கதர்',
      description: 'கையால் நூற்கப்பட்ட மென்மையான கதர் துணியில் பாரம்பரிய கோவில் பார்டர் துப்பட்டா.',
    },
  },
  'p-kmb-1': {
    en: {
      name: 'Hand-Thrown Terracotta Water Matka',
      subtitle: '100% Natural Cooling Clay',
      description: 'Unglazed breathable terracotta clay pitcher that keeps drinking water cool naturally.',
    },
    hi: {
      name: 'हाथ से बना मिट्टी का ठंडा घड़ा (मटका)',
      subtitle: 'प्राकृतिक ठंडक',
      description: 'बिना पॉलिश की शुद्ध मिट्टी का मटका जो पीने के पानी को बिना बिजली प्राकृतिक रूप से ठंडा रखता है।',
    },
    hinglish: {
      name: 'Haath se Bana Mitti ka Thanda Matka',
      subtitle: 'Eco Cooling Clay',
      description: 'Shuddh unglazed mitti ka ghada jo bina fridge ke paani ko naturally thanda rakhta hai.',
    },
    mr: {
      name: 'हाताने घडवलेला मातीचा थंड माठ',
      subtitle: 'नैसर्गिक थंडावा',
      description: 'शुद्ध नदीच्या मातीपासून बनवलेला माठ जो पिण्याचे पाणी नैसर्गिकरीत्या थंड ठेवतो.',
    },
    ta: {
      name: 'கையால் செய்த மண் தண்ணீர் பானை',
      subtitle: 'இயற்கை குளிர்ச்சி',
      description: 'மின்சாரம் இல்லாமல் குடிநீரை இயற்கையாக குளிர வைக்கும் சுத்தமான மண் பானை.',
    },
  },
  'p-kmb-2': {
    en: {
      name: 'Kiln-Fired Clay Kulhad Set (Pack of 6)',
      subtitle: 'Plastic-Free Serving',
      description: 'Smoothly finished kiln-fired terracotta chai cups that bring authentic earthy aroma to every sip.',
    },
    hi: {
      name: 'मिट्टी के चाय कुल्हड़ सेट (6 पीस)',
      subtitle: 'प्लास्टिक-मुक्त',
      description: 'भट्ठे में पके चिकने मिट्टी के 6 कुल्हड़ जो चाय और लस्सी में सौंधी खुशबू भर देते हैं।',
    },
    hinglish: {
      name: 'Mitti ke Chai Kulhad Set (6 Pcs)',
      subtitle: 'Zero Plastic',
      description: 'Bhatti mein pake smooth clay kulhad cups har chai aur lassi ko asli mitti ki khushboo dete hain.',
    },
    mr: {
      name: 'मातीच्या कुल्हडचा संच (6 नग)',
      subtitle: 'प्लास्टिक-मुक्त',
      description: 'भट्टीत भाजलेले गुळगुळीत 6 मातीचे कुल्हड चहा व लस्सीसाठी उत्तम.',
    },
    ta: {
      name: 'மண் தேநீர் குல்ஹட் செட் (6 எண்ணிக்கை)',
      subtitle: 'பிளாஸ்டிக் இல்லாதது',
      description: 'சூளையில் சுடப்பட்ட மென்மையான 6 மண் தேநீர் கப்புகள்.',
    },
  },
  'p-bm-1': {
    en: {
      name: 'Desi Ghee Besan Ladoo & Mithai Box',
      subtitle: 'Pure A2 Ghee',
      description: 'Slow-roasted gram flour, saffron, cardamom & pistachio crafted fresh in pure desi ghee.',
    },
    hi: {
      name: 'देसी घी बेसन लड्डू और मिठाई बॉक्स',
      subtitle: 'शुद्ध A2 देसी घी',
      description: 'धीमी आंच पर भुना बेसन, केसर, इलायची और पिस्ता से शुद्ध देसी घी में तैयार लड्डू बॉक्स।',
    },
    hinglish: {
      name: 'Desi Ghee Besan Ladoo & Mithai Box',
      subtitle: 'Pure Ghee Festive Pack',
      description: 'Dheemi aanch par bhuna besan, kesar, elaichi aur pista se bana fresh ladoo box.',
    },
    mr: {
      name: 'गावरान तुपातील बेसन लाडू व मिठाई बॉक्स',
      subtitle: 'शुद्ध गावरान तूप',
      description: 'मंद आचेवर भाजलेले बेसन, केशर, वेलची आणि पिस्ता घालून बनवलेला ताजा लाडू बॉक्स.',
    },
    ta: {
      name: 'சுத்தமான நெய் பேசன் லட்டு பெட்டி',
      subtitle: 'சுத்தமான நெய்',
      description: 'வறுத்த கடலை மாவு, குங்குமப்பூ, ஏலக்காய் மற்றும் பிஸ்தாவுடன் செய்த நெய் லட்டு பெட்டி.',
    },
  },
  'p-bm-2': {
    en: {
      name: 'Home-Baked Atta Jaggery Cookies (250g)',
      subtitle: 'Zero Refined Sugar',
      description: 'Wholesome eggless whole-wheat cookies sweetened with organic jaggery, cardamom & almond slivers.',
    },
    hi: {
      name: 'घर के बने आटा-गुड़ बिस्कुट (250g)',
      subtitle: 'बिना मैदा व चीनी',
      description: 'शुद्ध गेहूं आटा, जैविक गुड़, इलायची और बादाम से घर के ओवन में बेक किए गए एगलेस बिस्कुट।',
    },
    hinglish: {
      name: 'Ghar ke Bane Atta-Gud Cookies (250g)',
      subtitle: 'Bina Refined Sugar',
      description: '100% gehu atta, organic gud, elaichi aur badam se bake kiye gaye eggless biscuits.',
    },
    mr: {
      name: 'घरगुती गव्हाच्या व गुळाच्या कुकीज (250g)',
      subtitle: 'साखर-रहित बेकरी',
      description: 'गव्हाचे पीठ, सेंद्रिय गूळ, वेलची आणि बदामाचे काप वापरून बेक केलेली पौष्टिक बिस्किटे.',
    },
    ta: {
      name: 'வீட்டு கோதுமை & வெல்ல பிஸ்கட் (250g)',
      subtitle: 'வெள்ளை சர்க்கரை இல்லை',
      description: 'முழு கோதுமை மாவு, நாட்டு வெல்லம் மற்றும் பாதாம் சேர்த்து பேக் செய்த முட்டையில்லா பிஸ்கட்.',
    },
  },
};

export function getLocalizedProduct(
  product: Product,
  lang: Language
): {
  name: string;
  subtitle?: string;
  description: string;
  category: string;
  unit: string;
} {
  const key = product.i18nKey || product.id;
  const entry = PRODUCT_I18N[key]?.[lang];
  if (entry) {
    return {
      name: entry.name,
      subtitle: entry.subtitle,
      description: entry.description,
      category: translateMenuCategory(product.category, lang),
      unit: translateUnit(product.unit, lang),
    };
  }
  return {
    name: lang === 'hi' && product.hindiName ? product.hindiName : product.name,
    subtitle: lang === 'hi' && product.hindiName ? product.name : product.hindiName,
    description: product.description,
    category: translateMenuCategory(product.category, lang),
    unit: translateUnit(product.unit, lang),
  };
}

export function getLocalizedStorefrontGeneratorDefaults(
  category: BusinessCategory,
  ownerName: string,
  lang: Language
): {
  brandName: string;
  tagline: string;
  storyPrefix: (storeName: string, owner: string, loc: string) => string;
  catalog: Array<{
    i18nKey: string;
    name: string;
    hindiName: string;
    desc: string;
    defaultPrice: number;
    label: string;
    riceOptions?: string[];
    defaultRiceOption?: string;
  }>;
} {
  const firstOwner = ownerName.trim().split(' ')[0] || 'Artisan';

  const brandMap: Record<Language, Record<BusinessCategory, string>> = {
    en: {
      'Street Food': `${firstOwner} Fresh Street Kitchen`,
      'Home Kitchen': `${firstOwner} Home Restaurant`,
      'Pickles & Spices': `${firstOwner} Heritage Pickles & Spices`,
      'Handicrafts & Art': `${firstOwner} Clay & Craft Studio`,
      'Bakery & Sweets': `${firstOwner} Homemade Sweets & Bakes`,
      'Traditional Clothing': `${firstOwner} Handloom Studio`,
    },
    hi: {
      'Street Food': `${firstOwner} फ्रेश स्ट्रीट फूड कॉर्नर`,
      'Home Kitchen': `${firstOwner} होम रेस्टोरेंट और टिफिन`,
      'Pickles & Spices': `${firstOwner} देसी अचार और मसाले`,
      'Handicrafts & Art': `${firstOwner} मिट्टी कला स्टूडियो`,
      'Bakery & Sweets': `${firstOwner} होम मिठाई और बेकरी`,
      'Traditional Clothing': `${firstOwner} हैंडलूम स्टूडियो`,
    },
    hinglish: {
      'Street Food': `${firstOwner} Fresh Street Food`,
      'Home Kitchen': `${firstOwner} Home Restaurant`,
      'Pickles & Spices': `${firstOwner} Desi Achaar & Masale`,
      'Handicrafts & Art': `${firstOwner} Mitti Craft Studio`,
      'Bakery & Sweets': `${firstOwner} Ghar Ki Mithai & Bakes`,
      'Traditional Clothing': `${firstOwner} Handloom Studio`,
    },
    mr: {
      'Street Food': `${firstOwner} ताजे स्ट्रीट फूड`,
      'Home Kitchen': `${firstOwner} घरगुती रेस्टॉरंट`,
      'Pickles & Spices': `${firstOwner} गावरान लोणचे व मसाले`,
      'Handicrafts & Art': `${firstOwner} मातीकला स्टुडिओ`,
      'Bakery & Sweets': `${firstOwner} घरगुती मिठाई व बेकरी`,
      'Traditional Clothing': `${firstOwner} हातमाग स्टुडिओ`,
    },
    ta: {
      'Street Food': `${firstOwner} தெரு உணவு கடை`,
      'Home Kitchen': `${firstOwner} வீட்டு உணவகம்`,
      'Pickles & Spices': `${firstOwner} பாரம்பரிய ஊறுகாய் & மசாலா`,
      'Handicrafts & Art': `${firstOwner} மண்பாண்ட கலைக்கூடம்`,
      'Bakery & Sweets': `${firstOwner} வீட்டு இனிப்பு & பேக்கரி`,
      'Traditional Clothing': `${firstOwner} கைத்தறி ஸ்டுடியோ`,
    },
  };

  const taglineMap: Record<Language, Record<BusinessCategory, string>> = {
    en: {
      'Street Food': 'Freshly prepared daily with authentic local flavors',
      'Home Kitchen': 'Clean, wholesome home-cooked restaurant meals & rice bowls daily',
      'Pickles & Spices': 'Sun-dried traditional recipes with zero preservatives',
      'Handicrafts & Art': 'Handcrafted locally by skilled neighborhood artisans',
      'Bakery & Sweets': 'Small-batch homemade sweets with pure ingredients',
      'Traditional Clothing': 'Authentic handloom weave crafted with heritage care',
    },
    hi: {
      'Street Food': 'हर दिन ताज़ा और चटपटा देसी स्वाद',
      'Home Kitchen': 'शुद्ध, घर का बना स्वादिष्ट रेस्टोरेंट भोजन और ताज़ा राइस थाली',
      'Pickles & Spices': 'धूप में पकी पारंपरिक रेसिपी, बिना किसी प्रिजर्वेटिव के',
      'Handicrafts & Art': 'कुशल स्थानीय कारीगरों द्वारा हाथ से निर्मित कलाकृतियां',
      'Bakery & Sweets': 'शुद्ध देसी घी से घर पर बने छोटे बैच की मिठाइयां',
      'Traditional Clothing': 'पारंपरिक बुनाई और प्राकृतिक रंगों से तैयार वस्त्र',
    },
    hinglish: {
      'Street Food': 'Rozana fresh aur chatpata ghar-style street taste',
      'Home Kitchen': 'Shuddh ghar jaisa restaurant khana, thali aur rice bowls roz taaza',
      'Pickles & Spices': 'Dhoop mein paki dadi-nani recipes, zero preservatives',
      'Handicrafts & Art': 'Gaon aur mohalle ke karigaron ke haathon se bana',
      'Bakery & Sweets': 'Pure desi ghee aur natural meethaas ke saath ghar ka swaad',
      'Traditional Clothing': 'Asli handloom kapde aur block-print design',
    },
    mr: {
      'Street Food': 'दररोज ताजे आणि चविष्ट स्थानिक पदार्थ',
      'Home Kitchen': 'स्वच्छ, पौष्टिक घरगुती रेस्टॉरंट जेवण आणि भात थाळी',
      'Pickles & Spices': 'उन्हात मुरवलेले पारंपरिक पदार्थ, कोणतेही रसायन नाही',
      'Handicrafts & Art': 'स्थानिक कुशल कारागिरांनी हाताने घडवलेल्या कलाकृती',
      'Bakery & Sweets': 'शुद्ध घटकांपासून घरी बनवलेली ताजी मिठाई',
      'Traditional Clothing': 'पारंपरिक हातमाग विणकाम व नैसर्गिक रंग',
    },
    ta: {
      'Street Food': 'தினமும் சுடச்சுட தயாரிக்கப்படும் உள்ளூர் சுவை உணவுகள்',
      'Home Kitchen': 'சுத்தமான வீட்டு சமையல் உணவக உணவுகள் மற்றும் சாத வகைகள்',
      'Pickles & Spices': 'வெயிலில் உலர்த்திய பாரம்பரிய ஊறுகாய் & மசாலா',
      'Handicrafts & Art': 'உள்ளூர் கலைஞர்களால் கையால் செய்யப்பட்ட பொருட்கள்',
      'Bakery & Sweets': 'சுத்தமான நெய்யில் வீட்டில் செய்யப்பட்ட இனிப்புகள்',
      'Traditional Clothing': 'பாரம்பரிய கைத்தறி நெசவு ஆடைகள்',
    },
  };

  const storyPrefix = (storeName: string, owner: string, loc: string) => {
    if (lang === 'hi') return `${owner} ${loc} में "${storeName}" चलाती/चलाते हैं।`;
    if (lang === 'hinglish') return `${owner} ${loc} mein "${storeName}" chalate hain.`;
    if (lang === 'mr') return `${owner} ${loc} येथे "${storeName}" चालवतात.`;
    if (lang === 'ta') return `${owner} ${loc} பகுதியில் "${storeName}" நடத்துகிறார்.`;
    return `${owner} runs ${storeName} in ${loc}.`;
  };

  const catalogByCat: Record<
    BusinessCategory,
    Array<{
      i18nKey: string;
      defaultPrice: number;
      riceOptions?: string[];
      defaultRiceOption?: string;
      localized: Record<Language, { name: string; hindiName: string; desc: string; label: string }>;
    }>
  > = {
    'Home Kitchen': [
      {
        i18nKey: 'p-mkr-1',
        defaultPrice: 180,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Jeera Rice',
        localized: {
          en: { name: 'Special Dal Makhani & Rice Thali', hindiName: 'Chef Signature', desc: 'Slow-cooked dal makhani with your preferred rice, 4 phulkas & raita.', label: 'Daily Hit' },
          hi: { name: 'स्पेशल दाल मखनी और चावल थाली', hindiName: 'दाल मखनी थाली', desc: 'धीमी आंच पर पकी दाल मखनी, पसंद के चावल, 4 फुल्के और रायता।', label: 'लोकप्रिय' },
          hinglish: { name: 'Special Dal Makhani & Rice Thali', hindiName: 'Ghar Ki Thali', desc: 'Desi ghee dal makhani, preferred rice, 4 phulke aur raita.', label: 'Best Seller' },
          mr: { name: 'स्पेशल डाळ मखनी आणि भात थाळी', hindiName: 'घरगुती थाळी', desc: 'तुपातील डाळ मखनी, आवडीचा भात, 4 पोळ्या आणि रायता.', label: 'लोकप्रिय' },
          ta: { name: 'ஸ்பெஷல் தால் மக்னி & சாதம் தாலி', hindiName: 'வீட்டு தாலி', desc: 'நெய் தால் மக்னி, விருப்பமான சாதம், 4 சப்பாத்தி மற்றும் பச்சடி.', label: 'சிறப்பு' },
        },
      },
      {
        i18nKey: 'p-mkr-2',
        defaultPrice: 150,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Basmati Steamed Rice',
        localized: {
          en: { name: 'Rajma Chawal Comfort Bowl', hindiName: 'Homestyle Bowl', desc: 'Spiced Punjabi rajma served hot with steamed basmati or jeera rice.', label: 'Fresh Made' },
          hi: { name: 'पंजाबी राजमा चावल बाउल', hindiName: 'राजमा चावल', desc: 'अदरक-टमाटर ग्रेवी में पका राजमा और आपकी पसंद का बासमती चावल।', label: 'ताज़ा बना' },
          hinglish: { name: 'Rajma Chawal Comfort Bowl', hindiName: 'Ghar Ka Rajma Chawal', desc: 'Desi masale wala rajma aur aapki choice ka rice aur papad.', label: 'Fresh Bowl' },
          mr: { name: 'पंजाबी राजमा भात बाउल', hindiName: 'राजमा भात', desc: 'चविष्ट राजमा आणि तुमच्या आवडीचा वाफाळलेला भात व पापड.', label: 'ताजे' },
          ta: { name: 'ராஜ்மா சாதம் பவுல்', hindiName: 'ராஜ்மா சாதம்', desc: 'சுவையான ராஜ்மா கறி மற்றும் உங்கள் விருப்பமான சாதம்.', label: 'புதியது' },
        },
      },
      {
        i18nKey: 'p-mkr-3',
        defaultPrice: 220,
        riceOptions: FOOD_RICE_CHOICES,
        defaultRiceOption: 'Ghee Pulao Rice',
        localized: {
          en: { name: 'Paneer Butter Masala Bowl', hindiName: 'Creamy Malai', desc: 'Soft paneer cubes in rich tomato-cashew gravy, option to pair with rice.', label: 'Chef Special' },
          hi: { name: 'पनीर बटर मसाला', hindiName: 'मलाई पनीर', desc: 'ताज़ा पनीर काजू-टमाटर की मखमली ग्रेवी में, चावल विकल्प के साथ।', label: 'खास डिश' },
          hinglish: { name: 'Paneer Butter Masala', hindiName: 'Malai Paneer', desc: 'Soft paneer kaju-tomato gravy mein, rice choice ke saath.', label: 'Chef Special' },
          mr: { name: 'पनीर बटर मसाला', hindiName: 'मलाई पनीर', desc: 'काजू-टोमॅटोच्या मऊ ग्रेव्हीतील पनीर आणि आवडत्या भाताचा पर्याय.', label: 'खास' },
          ta: { name: 'பன்னீர் பட்டர் மசாலா', hindiName: 'பன்னீர் மசாலா', desc: 'முந்திரி-தக்காளி கிரேவியில் பன்னீர், சாதம் விருப்பத்துடன்.', label: 'சிறப்பு' },
        },
      },
      {
        i18nKey: 'p-mkr-4',
        defaultPrice: 60,
        localized: {
          en: { name: 'Tawa Phulka Pack (5 Rotis)', hindiName: 'Pure Cow Ghee', desc: '100% chakki whole wheat rotis brushed with pure desi ghee.', label: 'Hot Pack' },
          hi: { name: 'तवा देसी घी फुल्का (5 रोटियां)', hindiName: 'चक्की आटा रोटी', desc: 'शुद्ध गेहूं आटे की नरम तवा रोटियां देसी घी के साथ।', label: 'ताज़ा' },
          hinglish: { name: 'Tawa Phulka Pack (5 Rotis)', hindiName: 'Desi Ghee Roti', desc: 'Whole wheat phulka rotis shuddh cow ghee ke saath.', label: 'Fresh' },
          mr: { name: 'तवा तूप पोळी (5 नग)', hindiName: 'गव्हाची पोळी', desc: 'गरम मऊ गव्हाच्या पोळ्या शुद्ध तुपासह.', label: 'ताजे' },
          ta: { name: 'தவா நெய் சப்பாத்தி (5)', hindiName: 'சப்பாத்தி பேக்', desc: 'சுத்தமான நெய் தடவிய 5 கோதுமை சப்பாத்திகள்.', label: 'சூடான பேக்' },
        },
      },
    ],
    'Street Food': [
      {
        i18nKey: 'p-sjs-1',
        defaultPrice: 40,
        localized: {
          en: { name: 'Crispy Khasta Samosa (2 Pcs)', hindiName: 'With Chutneys', desc: 'Spiced potato & cashew filling served with mint & sweet chutneys.', label: 'Crispy Hit' },
          hi: { name: 'काजू खस्ता समोसा (2 पीस)', hindiName: 'चटनी के साथ', desc: 'मसालेदार आलू-काजू समोसा हरी और मीठी चटनी के साथ।', label: 'ताज़ा' },
          hinglish: { name: 'Crispy Khasta Samosa (2 Pcs)', hindiName: 'Hari-Meethi Chutney', desc: 'Kaju-aloo bhara samosa taaza chutney ke saath.', label: 'Best Seller' },
          mr: { name: 'खस्ता समोसा (2 नग)', hindiName: 'चटणीसह', desc: 'काजू-बटाटा सारणाचा खुसखुशीत समोसा दोन चटण्यांसह.', label: 'खास' },
          ta: { name: 'கஸ்தா சமோசா (2)', hindiName: 'சட்னியுடன்', desc: 'மசாலா உருளை & முந்திரி சமோசா சட்னியுடன்.', label: 'பிரபலம்' },
        },
      },
      {
        i18nKey: 'p-sjs-2',
        defaultPrice: 80,
        localized: {
          en: { name: 'Bedmi Puri & Rasedar Aloo', hindiName: 'Breakfast Hit', desc: '4 puffed urad dal puris served hot with spicy potato subzi.', label: 'Morning Hit' },
          hi: { name: 'बेड़मी पूरी और रसेदार आलू', hindiName: 'नाश्ता स्पेशल', desc: '4 गरम खस्ता बेड़मी पूरी और चटपटी आलू सब्ज़ी।', label: 'सुबह स्पेशल' },
          hinglish: { name: 'Bedmi Puri & Aloo Subzi', hindiName: 'Subah ka Nashta', desc: '4 phooli bedmi puri aur chatpati aloo subzi.', label: 'Breakfast Hit' },
          mr: { name: 'बेडमी पुरी आणि बटाटा भाजी', hindiName: 'नाश्ता स्पेशल', desc: '4 गरमागरम बेडमी पुऱ्या आणि रस्सा बटाटा भाजी.', label: 'सकाळचा नाश्ता' },
          ta: { name: 'பெட்மி பூரி & உருளை கறி', hindiName: 'காலை சிற்றுண்டி', desc: '4 மொறுமொறு பூரிகள் மசாலா உருளை கறியுடன்.', label: 'சிறப்பு' },
        },
      },
      {
        i18nKey: 'p-sjs-3',
        defaultPrice: 25,
        localized: {
          en: { name: 'Adrak Elaichi Kulhad Chai', hindiName: 'Clay Cup Brew', desc: 'Fresh ginger and cardamom chai served hot in clay kulhad.', label: 'Favorite' },
          hi: { name: 'अदरक इलायची कुल्हड़ चाय', hindiName: 'मिट्टी कुल्हड़', desc: 'ताज़ा अदरक और इलायची की कड़क चाय मिट्टी के कुल्हड़ में।', label: 'लोकप्रिय' },
          hinglish: { name: 'Adrak Elaichi Kulhad Chai', hindiName: 'Garam Chai', desc: 'Fresh adrak elaichi kadak chai asli mitti ke kulhad mein.', label: 'Favorite' },
          mr: { name: 'आले-वेलची कुल्हड चहा', hindiName: 'मातीचा कुल्हड', desc: 'ताजे आले आणि वेलची घालून केलेला गरम कुल्हड चहा.', label: 'लोकप्रिय' },
          ta: { name: 'இஞ்சி ஏலக்காய் குல்ஹட் சாய்', hindiName: 'மண் கப் சாய்', desc: 'இஞ்சி ஏலக்காய் சேர்த்த சுடச்சுட மண் குல்ஹட் தேநீர்.', label: 'விருப்பம்' },
        },
      },
    ],
    'Pickles & Spices': [
      {
        i18nKey: 'p-gka-1',
        defaultPrice: 280,
        localized: {
          en: { name: 'Sun-Dried Mango Pickle (500g Jar)', hindiName: 'Zero Preservatives', desc: 'Raw mangoes cured in cold-pressed mustard oil and roasted spices.', label: 'Pure Batch' },
          hi: { name: 'धूप में पका आम का देसी अचार (500g)', hindiName: 'शुद्ध सरसों तेल', desc: 'कच्चे आम और शुद्ध सरसों के तेल में बिना केमिकल बना अचार।', label: '100% शुद्ध' },
          hinglish: { name: 'Dhoop Mein Paka Aam Achaar (500g)', hindiName: 'Zero Chemical', desc: 'Kacchi kairi aur pure sarson tel mein bana homemade achaar.', label: 'Best Seller' },
          mr: { name: 'उन्हात मुरवलेले आंब्याचे लोणचे (500g)', hindiName: 'शुद्ध मोहरी तेल', desc: 'कच्ची कैरी व मोहरीच्या तेलातील अस्सल गावरान लोणचे.', label: '100% शुद्ध' },
          ta: { name: 'வெயிலில் ஊறிய மாங்காய் ஊறுகாய் (500g)', hindiName: 'ரசாயனம் இல்லாதது', desc: 'கடுகு எண்ணெய் மற்றும் பாரம்பரிய மசாலாவில் செய்த ஊறுகாய்.', label: 'சிறப்பு' },
        },
      },
      {
        i18nKey: 'p-gka-2',
        defaultPrice: 240,
        localized: {
          en: { name: 'Stuffed Red Chilli Achaar (400g)', hindiName: 'Heritage Recipe', desc: 'Sun-dried red chillies stuffed with amchoor, fennel & mustard.', label: 'Tangy & Spicy' },
          hi: { name: 'भरवां लाल मिर्च अचार (400g)', hindiName: 'बनारसी स्वाद', desc: 'अमचूर, सौंफ और सरसों से भरी लाल मिर्च का पारंपरिक अचार।', label: 'खास स्वाद' },
          hinglish: { name: 'Bharwa Lal Mirch Achaar (400g)', hindiName: 'Banarasi Recipe', desc: 'Amchoor, saunf aur sarson masale se bhara mirch achaar.', label: 'Spicy Hit' },
          mr: { name: 'भरलेली लाल मिरची लोणचे (400g)', hindiName: 'पारंपरिक चव', desc: 'आमचूर व बडीशेप सारण भरलेली मिरचीचे लोणचे.', label: 'चटपटीत' },
          ta: { name: 'நிரப்பிய சிவப்பு மிளகாய் ஊறுகாய் (400g)', hindiName: 'பாரம்பரியம்', desc: 'பெருஞ்சீரகம் மற்றும் கடுகு மசாலா நிரப்பிய மிளகாய் ஊறுகாய்.', label: 'சிறப்பு' },
        },
      },
      {
        i18nKey: 'p-gka-1',
        defaultPrice: 150,
        localized: {
          en: { name: 'Stone-Ground Haldi & Garam Masala', hindiName: 'Weekly Fresh', desc: 'Aromatic stone-ground spices packed fresh in small batches.', label: '100% Pure' },
          hi: { name: 'चक्की पिसा हल्दी और गरम मसाला', hindiName: 'ताज़ा पैक', desc: 'शुद्ध हल्दी और खुशबूदार साबुत मसालों का चक्की पिसा मिश्रण।', label: 'शुद्ध मसाला' },
          hinglish: { name: 'Chakki Pisa Haldi & Garam Masala', hindiName: 'Taaza Spice', desc: 'Slow stone-ground haldi aur khushboodar garam masala.', label: '100% Pure' },
          mr: { name: 'दगडी गिरणीचे हळद व गरम मसाला', hindiName: 'ताजा मसाला', desc: 'दगडी गिरणीवर दळलेली शुद्ध हळद आणि गरम मसाला.', label: '100% शुद्ध' },
          ta: { name: 'கல்லில் அரைத்த மஞ்சள் & கரம் மசாலா', hindiName: 'புதிய மசாலா', desc: 'சுத்தமான மஞ்சள் மற்றும் நறுமண மசாலா பொடி.', label: '100% தூய்மை' },
        },
      },
    ],
    'Handicrafts & Art': [
      {
        i18nKey: 'p-kmb-1',
        defaultPrice: 320,
        localized: {
          en: { name: 'Hand-Thrown Terracotta Water Matka', hindiName: 'Natural Cooling', desc: 'Breathable earthen water pitcher handcrafted by local potters.', label: 'Eco Craft' },
          hi: { name: 'हाथ से बना मिट्टी का ठंडा घड़ा', hindiName: 'शुद्ध टेराकोटा', desc: 'स्थानीय कुम्हारों द्वारा हाथ से बना प्राकृतिक ठंडक देने वाला घड़ा।', label: 'इको फ्रेंडली' },
          hinglish: { name: 'Haath ka Bana Mitti Matka', hindiName: 'Natural Cooling', desc: 'Local kumhar ke haath se bana breathable terracotta ghada.', label: 'Eco Craft' },
          mr: { name: 'हाताने घडवलेला मातीचा थंड माठ', hindiName: 'नैसर्गिक थंडावा', desc: 'स्थानिक कुंभारांनी बनवलेला शुद्ध मातीचा माठ.', label: 'पर्यावरणपूरक' },
          ta: {
            name: 'கையால் செய்த மண் தண்ணீர் பானை',
            hindiName: 'இயற்கை குளிர்ச்சி',
            desc: 'உள்ளூர் கலைஞர்கள் கையால் செய்த மண் பானை.',
            label: 'இயற்கை',
          },
        },
      },
      {
        i18nKey: 'p-kmb-2',
        defaultPrice: 240,
        localized: {
          en: { name: 'Hand-Painted Terracotta Diya Set (6 Pcs)', hindiName: 'Festive Craft', desc: 'Wheel-thrown clay diyas painted with traditional folk motifs.', label: 'Artisan Made' },
          hi: { name: 'हाथ से सजे मिट्टी के दीये (6 पीस)', hindiName: 'उत्सव विशेष', desc: 'चाक पर बने और पारंपरिक लोक चित्रकला से सजे मिट्टी के दीये।', label: 'हस्तनिर्मित' },
          hinglish: { name: 'Hand-Painted Mitti Diya Set (6 Pcs)', hindiName: 'Festive Decor', desc: 'Chak par bane aur haath se paint kiye hue clay diyas.', label: 'Artisan Made' },
          mr: { name: 'हाताने रंगवलेल्या मातीच्या पणत्या (6 नग)', hindiName: 'सण विशेष', desc: 'पारंपरिक नक्षीकाम केलेल्या मातीच्या 6 पणत्यांचा संच.', label: 'हस्तकला' },
          ta: { name: 'கைவண்ண மண் அகல் விளக்குகள் (6)', hindiName: 'பண்டிகை சிறப்பு', desc: 'பாரம்பரிய ஓவியம் தீட்டப்பட்ட 6 மண் விளக்குகள்.', label: 'கைவினை' },
        },
      },
      {
        i18nKey: 'p-kmb-2',
        defaultPrice: 180,
        localized: {
          en: { name: 'Kiln-Fired Clay Kulhad Set (6 Pcs)', hindiName: 'Plastic-Free', desc: 'Reusable earthy clay cups finished smoothly for tea and serving.', label: 'Handmade' },
          hi: { name: 'मिट्टी के चाय कुल्हड़ सेट (6 पीस)', hindiName: 'सौंधी खुशबू', desc: 'चाय और लस्सी के लिए भट्ठे में पके चिकने मिट्टी के कुल्हड़।', label: 'देसी कला' },
          hinglish: { name: 'Clay Kulhad Set (6 Pcs)', hindiName: 'Zero Plastic', desc: 'Chai aur lassi ke liye bhatti mein pake smooth kulhads.', label: 'Handmade' },
          mr: { name: 'मातीच्या कुल्हडचा संच (6 नग)', hindiName: 'प्लास्टिक-मुक्त', desc: 'चहा आणि लस्सीसाठी भट्टीत भाजलेले 6 कुल्हड.', label: 'हस्तनिर्मित' },
          ta: { name: 'மண் தேநீர் குல்ஹட் செட் (6)', hindiName: 'பிளாஸ்டிக் இல்லை', desc: 'சாய் மற்றும் லஸ்ஸிக்கு ஏற்ற 6 மண் கப்புகள்.', label: 'கையால் செய்தது' },
        },
      },
    ],
    'Bakery & Sweets': [
      {
        i18nKey: 'p-bm-1',
        defaultPrice: 280,
        localized: {
          en: { name: 'Desi Ghee Besan Ladoo Box (500g)', hindiName: 'Pure Cow Ghee', desc: 'Slow-roasted gram flour with cardamom and crunchy pistachios.', label: 'Festive Hit' },
          hi: { name: 'देसी घी बेसन लड्डू बॉक्स (500g)', hindiName: 'शुद्ध गाय घी', desc: 'धीमी आंच पर भुने बेसन, इलायची और पिस्ता से बने ताज़े लड्डू।', label: 'त्योहार स्पेशल' },
          hinglish: { name: 'Desi Ghee Besan Ladoo Box (500g)', hindiName: 'Pure Ghee Mithai', desc: 'Slow-roasted besan, elaichi aur pista wale fresh ladoo.', label: 'Festive Hit' },
          mr: { name: 'गावरान तुपातील बेसन लाडू (500g)', hindiName: 'शुद्ध तूप', desc: 'मंद आचेवर भाजलेले बेसन, वेलची आणि पिस्त्याचे लाडू.', label: 'खास मिठाई' },
          ta: { name: 'நெய் பேசன் லட்டு பெட்டி (500g)', hindiName: 'சுத்தமான நெய்', desc: 'நெய், ஏலக்காய் மற்றும் பிஸ்தாவுடன் செய்த வீட்டு லட்டு.', label: 'பண்டிகை' },
        },
      },
      {
        i18nKey: 'p-bm-2',
        defaultPrice: 160,
        localized: {
          en: { name: 'Atta Jaggery Dry-Fruit Cookies (250g)', hindiName: 'No Refined Sugar', desc: 'Eggless whole-wheat cookies baked fresh with organic jaggery.', label: 'Healthy Bake' },
          hi: { name: 'आटा और गुड़ के बिस्कुट (250g)', hindiName: 'बिना चीनी', desc: 'गेहूं के आटे और जैविक गुड़ से बेक किए गए एगलेस बिस्कुट।', label: 'हेल्दी बेक' },
          hinglish: { name: 'Atta Gud Dry-Fruit Cookies (250g)', hindiName: 'Zero Maida', desc: 'Gehu atta aur organic gud se ghar par bake eggless biscuits.', label: 'Healthy Bake' },
          mr: { name: 'गव्हाच्या व गुळाच्या कुकीज (250g)', hindiName: 'साखर-रहित', desc: 'सेंद्रिय गूळ आणि गव्हाच्या पिठाची घरगुती बिस्किटे.', label: 'पौष्टिक' },
          ta: { name: 'கோதுமை & வெல்ல பிஸ்கட் (250g)', hindiName: 'சர்க்கரை இல்லை', desc: 'கோதுமை மாவு மற்றும் நாட்டு வெல்லத்தில் பேக் செய்த பிஸ்கட்.', label: 'ஆரோக்கியம்' },
        },
      },
      {
        i18nKey: 'p-mkr-5',
        defaultPrice: 260,
        localized: {
          en: { name: 'Desi Ghee Gajar Halwa Box (400g)', hindiName: 'Pure Khoya', desc: 'Slow-simmered farm milk khoya & carrots with saffron & nuts.', label: 'Fresh Batch' },
          hi: { name: 'शुद्ध खोया व गाजर हलवा बॉक्स (400g)', hindiName: 'ताज़ा बैच', desc: 'गाढ़े दूध के खोये, केसर और काजू-बादाम से बना गरम हलवा।', label: 'ताज़ा मिठाई' },
          hinglish: { name: 'Desi Ghee Gajar Halwa Box (400g)', hindiName: 'Farm Khoya', desc: 'Pure khoya, kesar aur dry fruits se bana fresh halwa box.', label: 'Fresh Batch' },
          mr: { name: 'शुद्ध खवा व गाजर हलवा बॉक्स (400g)', hindiName: 'ताजा खवा', desc: 'गावरान तूप, खवा आणि सुकामेवा घालून केलेला हलवा.', label: 'ताजे' },
          ta: { name: 'சுத்தமான பால்கோவா & கேரட் அல்வா (400g)', hindiName: 'புதிய பேட்ச்', desc: 'பால்கோவா, குங்குமப்பூ மற்றும் முந்திரியுடன் செய்த அல்வா.', label: 'புதியது' },
        },
      },
    ],
    'Traditional Clothing': [
      {
        i18nKey: 'p-shg-1',
        defaultPrice: 890,
        localized: {
          en: { name: 'Handloom Cotton Kurta Dupatta Set', hindiName: 'Pure Handloom', desc: 'Breathable hand-spun cotton fabric with delicate block prints.', label: 'Artisan Weave' },
          hi: { name: 'शुद्ध सूती हैंडलूम कुर्ता-दुपट्टा सेट', hindiName: 'हैंडलूम बुनाई', desc: 'मुलायम हाथ से बुने सूती कपड़े और ब्लॉक प्रिंट दुपट्टे का सेट।', label: 'शुद्ध सूती' },
          hinglish: { name: 'Handloom Cotton Kurta Dupatta Set', hindiName: 'Pure Cotton', desc: 'Breathable handspun cotton kurta block-printed dupatta ke saath.', label: 'Artisan Weave' },
          mr: { name: 'हातमाग सुती कुर्ता-दुपट्टा संच', hindiName: 'शुद्ध सुती', desc: 'हाताने विणलेला मऊ सुती कुर्ता आणि ब्लॉक-प्रिंट दुपट्टा.', label: 'कारागीर विणकाम' },
          ta: { name: 'கைத்தறி காட்டன் குர்த்தா & துப்பட்டா செட்', hindiName: 'தூய கைத்தறி', desc: 'கையால் நெய்த காட்டன் குர்த்தா மற்றும் பிளாக்-பிரிண்ட் துப்பட்டா.', label: 'கைத்தறி' },
        },
      },
      {
        i18nKey: 'p-shg-1',
        defaultPrice: 850,
        localized: {
          en: { name: 'Block-Print Cotton Heritage Saree', hindiName: 'Natural Dye', desc: 'Hand-printed with natural vegetable dyes by women weavers.', label: 'Women SHG' },
          hi: { name: 'ब्लॉक प्रिंट कॉटन हेरिटेज साड़ी', hindiName: 'प्राकृतिक रंग', desc: 'महिला बुनकरों द्वारा प्राकृतिक रंगों से तैयार पारंपरिक साड़ी।', label: 'SHG निर्मित' },
          hinglish: { name: 'Block-Print Cotton Heritage Saree', hindiName: 'Natural Dye', desc: 'Natural vegetable dye se mahila bunakaron dwara print ki gayi saree.', label: 'Women SHG' },
          mr: { name: 'ब्लॉक-प्रिंट कॉटन हेरिटेज साडी', hindiName: 'नैसर्गिक रंग', desc: 'महिला विणकरांनी नैसर्गिक रंगात छापलेली पारंपरिक साडी.', label: 'SHG निर्मित' },
          ta: { name: 'பிளாக்-பிரிண்ட் பாரம்பரிய காட்டன் புடவை', hindiName: 'இயற்கை சாயம்', desc: 'பெண் நெசவாளர்களால் இயற்கை சாயத்தில் அச்சிடப்பட்ட புடவை.', label: 'மகளிர் குழு' },
        },
      },
      {
        i18nKey: 'p-shg-2',
        defaultPrice: 420,
        localized: {
          en: { name: 'Khadi Woven Heritage Border Stole', hindiName: 'Handspun Khadi', desc: 'Lightweight breathable handspun cotton stole with classic borders.', label: 'Handcrafted' },
          hi: { name: 'खादी बुनाई हेरिटेज बॉर्डर दुपट्टा', hindiName: 'हाथ काता खादी', desc: 'पारंपरिक बॉर्डर के साथ हल्का और मुलायम हाथ से बना खादी स्टोल।', label: 'हस्तनिर्मित' },
          hinglish: { name: 'Khadi Woven Border Stole', hindiName: 'Handspun Khadi', desc: 'Classic border wala light aur breathable khadi cotton dupatta.', label: 'Handcrafted' },
          mr: { name: 'खादी विणलेला बॉर्डर स्टोल', hindiName: 'हातकाती खादी', desc: 'पारंपरिक काठ असलेला हलका व मऊ खादी स्टोल.', label: 'हस्तनिर्मित' },
          ta: { name: 'கதர் பாரம்பரிய பார்டர் சால்வை', hindiName: 'கைநூல் கதர்', desc: 'பாரம்பரிய பார்டருடன் கூடிய மென்மையான கதர் சால்வை.', label: 'கைவினை' },
        },
      },
    ],
  };

  const brandName = (brandMap[lang] || brandMap.en)[category];
  const tagline = (taglineMap[lang] || taglineMap.en)[category];
  const rawCatalog = catalogByCat[category] || catalogByCat['Home Kitchen'];

  const catalog = rawCatalog.map((item) => {
    const l = item.localized[lang] || item.localized.en;
    return {
      i18nKey: item.i18nKey,
      name: l.name,
      hindiName: l.hindiName,
      desc: l.desc,
      defaultPrice: item.defaultPrice,
      label: l.label,
      riceOptions: item.riceOptions,
      defaultRiceOption: item.defaultRiceOption,
    };
  });

  return { brandName, tagline, storyPrefix, catalog };
}

export interface ExtraUIStrings {
  restaurantOrBusinessLabel: string;
  restaurantPlaceholder: string;
  editRestaurantBtn: string;
  editRestaurantTitle: string;
  restaurantNameField: string;
  taglineField: string;
  storyField: string;
  locationField: string;
  saveProfileBtn: string;
  profileUpdatedToast: string;
  preferredPriceShort: string;
  preferredRiceShort: string;
  chooseRiceLabel: string;
  withRicePrefix: string;
  userUploadedBadge: string;
  sampleBadge: string;
  itemNameForPhoto: string;
  uploadPhotoBtn: string;
  replacePhotoTip: string;
  allAddedPhotosHint: string;
  uploadedSuccessfully: string;
  changePhotoBtn: string;
  riceChoicesLabel: string;
  dashboardsMenuLabel: string;
  dashboardsHubBadge: string;
  dashboardsHubTitle: string;
  dashboardsHubSub: string;
  openDashboardCta: string;
  vendorDashSummary: string;
  customerDashSummary: string;
  shgDashSummary: string;
  heroDashboardCta: string;
  firstPageTitle: string;
  firstPageDesc: string;
  vendorPoints: [string, string, string];
  customerPoints: [string, string, string];
  shgPoints: [string, string, string];
}

const EXTRA_UI: Record<Language, ExtraUIStrings> = {
  en: {
    restaurantOrBusinessLabel: 'Restaurant / Business Name',
    restaurantPlaceholder: 'e.g. Maa Ki Rasoi, Sharma Snacks, Priya Kitchen',
    editRestaurantBtn: 'Edit Restaurant / Store Name',
    editRestaurantTitle: 'Edit Restaurant / Business Profile',
    restaurantNameField: 'Restaurant / Business Name *',
    taglineField: 'Tagline / Specialty',
    storyField: 'About Your Kitchen / Craft',
    locationField: 'Neighborhood / Market Address',
    saveProfileBtn: 'Save Store Profile',
    profileUpdatedToast: 'Restaurant / Store details updated!',
    preferredPriceShort: 'Preferred Price (₹)',
    preferredRiceShort: 'Preferred Rice Option',
    chooseRiceLabel: 'Preferred Rice',
    withRicePrefix: 'Rice',
    userUploadedBadge: 'Your Photo',
    sampleBadge: 'Sample',
    itemNameForPhoto: 'Item Name',
    uploadPhotoBtn: 'Upload Photo from Device',
    replacePhotoTip: 'Upload your own photo — it appears first on your storefront & menu.',
    allAddedPhotosHint: 'Every photo below is added directly to your generated menu!',
    uploadedSuccessfully: 'Photo added!',
    changePhotoBtn: 'Upload Custom Photo',
    riceChoicesLabel: 'Enable Rice Choice (Jeera / Basmati / Pulao / Brown)',
    dashboardsMenuLabel: 'Dashboards',
    dashboardsHubBadge: 'Ghar Bazaar • Hyperlocal Commerce',
    dashboardsHubTitle: 'Choose Your Dashboard',
    dashboardsHubSub: 'Select a workspace below to open Vendor tools, Customer ordering, or SHG cooperative management.',
    openDashboardCta: 'Open Dashboard',
    vendorDashSummary: 'Manage your restaurant/shop storefront, menu & prices, live incoming orders, inventory, and UPI/cash ledger.',
    customerDashSummary: 'Discover nearby home kitchens & artisans, customize orders (including rice options), track delivery & reorder in 1 click.',
    shgDashSummary: 'Run women Self-Help Group shared catalogs, track every member’s production contribution, and manage group payouts.',
    heroDashboardCta: 'Open Vendor Dashboard',
    firstPageTitle: 'Welcome to Ghar Bazaar',
    firstPageDesc: 'Voice-first digital storefronts for home kitchens, street stalls, and artisans. Choose your dashboard below to continue.',
    vendorPoints: ['Storefront & AI Builder', 'Menu, Photos & Prices', 'Orders, Inventory & UPI'],
    customerPoints: ['Browse Nearby Sellers', 'Customize Dish & Rice', 'Live Orders & Reorder'],
    shgPoints: ['Women SHG Collective', 'Member Work Ledger', 'Shared Catalog & Payouts'],
  },
  hi: {
    restaurantOrBusinessLabel: 'रेस्टोरेंट / दुकान का नाम',
    restaurantPlaceholder: 'जैसे: माँ की रसोई, शर्मा स्नैक्स, प्रिया होम किचन',
    editRestaurantBtn: 'रेस्टोरेंट / दुकान का नाम बदलें',
    editRestaurantTitle: 'रेस्टोरेंट / व्यापार विवरण संपादित करें',
    restaurantNameField: 'रेस्टोरेंट / दुकान का नाम *',
    taglineField: 'टैगलाइन / खासियत',
    storyField: 'आपके किचन / काम के बारे में',
    locationField: 'इलाका / बाज़ार का पता',
    saveProfileBtn: 'नाम और विवरण सहेजें',
    profileUpdatedToast: 'रेस्टोरेंट / दुकान की जानकारी अपडेट हो गई!',
    preferredPriceShort: 'पसंदीदा कीमत (₹)',
    preferredRiceShort: 'पसंदीदा चावल विकल्प',
    chooseRiceLabel: 'पसंदीदा चावल चुनें',
    withRicePrefix: 'चावल',
    userUploadedBadge: 'आपकी फोटो',
    sampleBadge: 'नमूना',
    itemNameForPhoto: 'डिश / आइटम का नाम',
    uploadPhotoBtn: 'डिवाइस से फोटो अपलोड करें',
    replacePhotoTip: 'अपनी खुद की फोटो अपलोड करें — यह सीधे आपके स्टोर और मेन्यू में दिखेगी।',
    allAddedPhotosHint: 'नीचे दी गई हर फोटो आपके तैयार मेन्यू में शामिल होगी!',
    uploadedSuccessfully: 'फोटो जोड़ दी गई!',
    changePhotoBtn: 'नई फोटो अपलोड करें',
    riceChoicesLabel: 'चावल विकल्प जोड़ें (जीरा / बासमती / पुलाव / ब्राउन)',
    dashboardsMenuLabel: 'डैशबोर्ड',
    dashboardsHubBadge: 'घर बाज़ार • लोकल डिजिटल प्लेटफॉर्म',
    dashboardsHubTitle: 'अपना डैशबोर्ड चुनें',
    dashboardsHubSub: 'नीचे से Vendor, Customer या SHG डैशबोर्ड चुनकर सीधे संबंधित सेक्शन में जाएं।',
    openDashboardCta: 'डैशबोर्ड खोलें',
    vendorDashSummary: 'अपनी दुकान/रेस्टोरेंट, मेन्यू, पसंदीदा कीमतें, लाइव ऑर्डर, स्टॉक और UPI खाता प्रबंधित करें।',
    customerDashSummary: 'आस-पास के होम किचन व कारीगर खोजें, चावल व डिश विकल्प चुनें, ऑर्डर ट्रैक करें और रीऑर्डर करें।',
    shgDashSummary: 'महिला स्वयं सहायता समूह (SHG) का साझा कैटलॉग, सदस्य योगदान और सीधा भुगतान प्रबंधित करें।',
    heroDashboardCta: 'विक्रेता डैशबोर्ड खोलें',
    firstPageTitle: 'घर बाज़ार में आपका स्वागत है',
    firstPageDesc: 'होम किचन, स्ट्रीट फूड और स्थानीय कारीगरों के लिए सरल डिजिटल प्लेटफॉर्म। आगे बढ़ने के लिए अपना डैशबोर्ड चुनें।',
    vendorPoints: ['स्टोरफ्रंट व AI बिल्डर', 'मेन्यू, फोटो और कीमतें', 'ऑर्डर, स्टॉक और UPI खाता'],
    customerPoints: ['आस-पास की दुकानें देखें', 'डिश और चावल चुनें', 'लाइव ऑर्डर व रीऑर्डर'],
    shgPoints: ['महिला SHG समूह प्रबंधन', 'सदस्य कार्य लेखा', 'साझा कैटलॉग व भुगतान'],
  },
  hinglish: {
    restaurantOrBusinessLabel: 'Restaurant / Business Name',
    restaurantPlaceholder: 'Jaise: Maa Ki Rasoi, Sharma Snacks, Priya Kitchen',
    editRestaurantBtn: 'Restaurant / Store Name Edit Karein',
    editRestaurantTitle: 'Restaurant / Business Details Edit Karein',
    restaurantNameField: 'Restaurant / Store Name *',
    taglineField: 'Tagline / Khaasiyat',
    storyField: 'Aapke Kitchen / Kaam ke Baare Mein',
    locationField: 'Mohalla / Market Address',
    saveProfileBtn: 'Details Save Karein',
    profileUpdatedToast: 'Restaurant / Store name update ho gaya!',
    preferredPriceShort: 'Preferred Price (₹)',
    preferredRiceShort: 'Preferred Rice Option',
    chooseRiceLabel: 'Preferred Rice Chunein',
    withRicePrefix: 'Rice',
    userUploadedBadge: 'Aapki Photo',
    sampleBadge: 'Sample',
    itemNameForPhoto: 'Item / Dish Name',
    uploadPhotoBtn: 'Phone / Device se Photo Upload Karein',
    replacePhotoTip: 'Apni khud ki photo upload karein — yeh seedhe aapke storefront aur menu mein dikhegi.',
    allAddedPhotosHint: 'Niche dikhne wali har photo aapke menu aur storefront par show hogi!',
    uploadedSuccessfully: 'Photo add ho gayi!',
    changePhotoBtn: 'Khud ki Photo Upload Karein',
    riceChoicesLabel: 'Rice Option Enable Karein (Jeera / Basmati / Pulao / Brown)',
    dashboardsMenuLabel: 'Dashboards',
    dashboardsHubBadge: 'Ghar Bazaar • 3 Role Dashboards',
    dashboardsHubTitle: 'Apna Dashboard Choose Karein',
    dashboardsHubSub: 'Niche diye gaye Vendor, Customer ya SHG dashboard par click karke seedhe us section par jaayein.',
    openDashboardCta: 'Dashboard Kholein',
    vendorDashSummary: 'Apna restaurant/store, menu aur prices, live orders, inventory aur UPI hisaab manage karein.',
    customerDashSummary: 'Aas-paas ke sellers dekhein, dish aur rice choose karein, live order track aur 1-click reorder karein.',
    shgDashSummary: 'Mahila Self-Help Group (SHG) shared catalog, members ke kaam aur payouts ko manage karein.',
    heroDashboardCta: 'Vendor Dashboard Kholein',
    firstPageTitle: 'Ghar Bazaar Mein Swagat Hai',
    firstPageDesc: 'Home kitchens, street vendors aur local karigaron ke liye digital platform. Shuru karne ke liye apna dashboard chunein.',
    vendorPoints: ['Storefront & AI Builder', 'Menu, Photos & Price', 'Orders, Stock & UPI'],
    customerPoints: ['Local Sellers Explore', 'Dish & Rice Customize', 'Live Order & Reorder'],
    shgPoints: ['Women SHG Collective', 'Member Work Ledger', 'Shared Catalog & Payout'],
  },
  mr: {
    restaurantOrBusinessLabel: 'रेस्टॉरंट / दुकानाचे नाव',
    restaurantPlaceholder: 'उदा. आईची रसोई, शर्मा स्नॅक्स, प्रिया किचन',
    editRestaurantBtn: 'रेस्टॉरंट / दुकानाचे नाव बदला',
    editRestaurantTitle: 'रेस्टॉरंट / व्यवसाय तपशील संपादित करा',
    restaurantNameField: 'रेस्टॉरंट / दुकानाचे नाव *',
    taglineField: 'टॅगलाइन / खासियत',
    storyField: 'तुमच्या स्वयंपाकघर / कामाबद्दल',
    locationField: 'परिसर / बाजाराचा पत्ता',
    saveProfileBtn: 'माहिती जतन करा',
    profileUpdatedToast: 'रेस्टॉरंट / दुकानाची माहिती अद्यतनित झाली!',
    preferredPriceShort: 'पसंतीची किंमत (₹)',
    preferredRiceShort: 'पसंतीचा भात पर्याय',
    chooseRiceLabel: 'पसंतीचा भात निवडा',
    withRicePrefix: 'भात',
    userUploadedBadge: 'तुमचा फोटो',
    sampleBadge: 'नमुना',
    itemNameForPhoto: 'पदार्थाचे नाव',
    uploadPhotoBtn: 'डिव्हाइसवरून फोटो अपलोड करा',
    replacePhotoTip: 'तुमचा स्वतःचा फोटो अपलोड करा — तो थेट तुमच्या दुकानात व मेन्यूमध्ये दिसेल.',
    allAddedPhotosHint: 'खालील प्रत्येक फोटो तुमच्या तयार केलेल्या मेन्यूमध्ये दिसेल!',
    uploadedSuccessfully: 'फोटो जोडला गेला!',
    changePhotoBtn: 'नवीन फोटो अपलोड करा',
    riceChoicesLabel: 'भात पर्याय जोडा (जिरा / बासमती / पुलाव / ब्राऊन)',
    dashboardsMenuLabel: 'डॅशबोर्ड्स',
    dashboardsHubBadge: 'घर बाजार • ३ डॅशबोर्ड',
    dashboardsHubTitle: 'तुमचा डॅशबोर्ड निवडा',
    dashboardsHubSub: 'खालील Vendor, Customer किंवा SHG डॅशबोर्डवर क्लिक करून थेट त्या विभागाकडे जा.',
    openDashboardCta: 'डॅशबोर्ड उघडा',
    vendorDashSummary: 'तुमचे रेस्टॉरंट/दुकान, मेन्यू व दर, थेट ऑर्डर्स, साठा आणि UPI हिशोब व्यवस्थापित करा.',
    customerDashSummary: 'जवळचे विक्रेते शोधा, भात व पदार्थ निवडा, ऑर्डर ट्रॅक करा आणि त्वरित पुन्हा ऑर्डर करा.',
    shgDashSummary: 'महिला बचत गटाचा (SHG) सामायिक कॅटलॉग, सदस्य उत्पादन व पेआउट्स व्यवस्थापित करा.',
    heroDashboardCta: 'विक्रेता डॅशबोर्ड उघडा',
    firstPageTitle: 'घर बाजार मध्ये स्वागत आहे',
    firstPageDesc: 'घरगुती स्वयंपाकघर, स्ट्रीट फूड आणि स्थानिक कारागिरांसाठी सोपे डिजिटल व्यासपीठ. पुढे जाण्यासाठी डॅशबोर्ड निवडा.',
    vendorPoints: ['स्टोअर व AI बिल्डर', 'मेन्यू, फोटो व किंमत', 'ऑर्डर, साठा व UPI'],
    customerPoints: ['जवळचे विक्रेते पहा', 'पदार्थ व भात निवडा', 'थेट ऑर्डर ट्रॅकिंग'],
    shgPoints: ['महिला बचत गट हब', 'सदस्य काम नोंदणी', 'सामायिक कॅटलॉग व पेआउट'],
  },
  ta: {
    restaurantOrBusinessLabel: 'உணவகம் / கடை பெயர்',
    restaurantPlaceholder: 'எ.கா. மா கி ரசோய், சர்மா ஸ்நாக்ஸ்',
    editRestaurantBtn: 'உணவகம் / கடை பெயரை மாற்று',
    editRestaurantTitle: 'உணவகம் / வணிக விவரங்களைத் திருத்து',
    restaurantNameField: 'உணவகம் / கடை பெயர் *',
    taglineField: 'சிறப்பு வாசகம்',
    storyField: 'உங்கள் சமையலறை / தொழில் பற்றி',
    locationField: 'பகுதி / சந்தை முகவரி',
    saveProfileBtn: 'விவரங்களை சேமி',
    profileUpdatedToast: 'உணவகம் / கடை விவரம் புதுப்பிக்கப்பட்டது!',
    preferredPriceShort: 'விருப்ப விலை (₹)',
    preferredRiceShort: 'விருப்ப சாத வகை',
    chooseRiceLabel: 'விருப்ப சாதத்தைத் தேர்ந்தெடுக்கவும்',
    withRicePrefix: 'சாதம்',
    userUploadedBadge: 'உங்கள் படம்',
    sampleBadge: 'மாதிரி',
    itemNameForPhoto: 'உணவு / பொருள் பெயர்',
    uploadPhotoBtn: 'சாதனத்திலிருந்து படம் பதிவேற்று',
    replacePhotoTip: 'உங்கள் சொந்தப் படத்தைப் பதிவேற்றவும் — அது உங்கள் கடையில் நேரடியாகத் தெரியும்.',
    allAddedPhotosHint: 'கீழே உள்ள ஒவ்வொரு படமும் உங்கள் மெனு பட்டியலில் சேர்க்கப்படும்!',
    uploadedSuccessfully: 'படம் சேர்க்கப்பட்டது!',
    changePhotoBtn: 'சொந்த படம் பதிவேற்று',
    riceChoicesLabel: 'சாத வகை தேர்வு சேர்க்கவும் (சீரக / பாசுமதி / புலாவ்)',
    dashboardsMenuLabel: 'டாஷ்போர்டுகள்',
    dashboardsHubBadge: 'கர் பஜார் • 3 டாஷ்போர்டுகள்',
    dashboardsHubTitle: 'உங்கள் டாஷ்போர்டைத் தேர்ந்தெடுக்கவும்',
    dashboardsHubSub: 'நேரடியாக செல்ல கீழே உள்ள Vendor, Customer அல்லது SHG டாஷ்போர்டை கிளிக் செய்யவும்.',
    openDashboardCta: 'டாஷ்போர்டு திற',
    vendorDashSummary: 'உங்கள் உணவகம்/கடை, மெனு & விலை, நேரடி ஆர்டர்கள், இருப்பு மற்றும் UPI கணக்கை நிர்வகிக்கவும்.',
    customerDashSummary: 'அருகிலுள்ள விற்பனையாளர்களைக் கண்டறிந்து, சாத வகை தேர்வு செய்து ஆர்டரை கண்காணிக்கவும்.',
    shgDashSummary: 'மகளிர் சுயஉதவிக் குழு (SHG) பொது பட்டியல், உறுப்பினர் பங்களிப்பு மற்றும் கொடுப்பனவுகளை நிர்வகிக்கவும்.',
    heroDashboardCta: 'விற்பனையாளர் டாஷ்போர்டு',
    firstPageTitle: 'கர் பஜார் உங்களை வரவேற்கிறது',
    firstPageDesc: 'வீட்டு சமையலறைகள், தெரு உணவு கடைகள் மற்றும் கைவினைக் கலைஞர்களுக்கான எளிய தளம். தொடர டாஷ்போர்டைத் தேர்ந்தெடுக்கவும்.',
    vendorPoints: ['கடை & AI உருவாக்கி', 'மெனு, படம் & விலை', 'ஆர்டர், இருப்பு & UPI'],
    customerPoints: ['அருகிலுள்ள கடைகள்', 'உணவு & சாதம் தேர்வு', 'ஆர்டர் நிலை & மறுஆர்டர்'],
    shgPoints: ['மகளிர் குழு மையம்', 'உறுப்பினர் பங்களிப்பு', 'பொது பட்டியல் & வருவாய்'],
  },
};

export function getExtraUI(lang: Language): ExtraUIStrings {
  return EXTRA_UI[lang] || EXTRA_UI.en;
}
