import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Package,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  BadgeIndianRupee,
  ExternalLink,
  Check,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language } from '../types';
import { getUI } from '../utils/i18n';
import { getLocalizedStore } from '../utils/localizedCatalog';

const STORAGE_KEY = 'gharbazaar_guidance_checklist_v1';

const FSSAI_ITEMS_BY_LANG: Record<Language, Array<{ id: string; title: string; detail: string }>> = {
  en: [
    { id: 'fssai-1', title: 'Verify Annual Turnover Below ₹12 Lakh', detail: 'Home kitchens, street stalls & small makers qualify for Basic FSSAI Registration (Form A) at ₹100/year.' },
    { id: 'fssai-2', title: 'Keep Aadhaar Card & Photo Ready', detail: 'Only Aadhaar, address proof, and kitchen/workspace photo are required.' },
    { id: 'fssai-3', title: 'Apply Directly on FoSCoS Portal', detail: 'Apply at foscos.fssai.gov.in directly and avoid paying middlemen ₹2,000–₹5,000.' },
    { id: 'fssai-4', title: 'Print 14-Digit FSSAI Number on Labels', detail: 'Builds neighbor trust and unlocks ONDC and office orders.' },
  ],
  hi: [
    { id: 'fssai-1', title: 'सालाना टर्नओवर ₹12 लाख से कम की पुष्टि करें', detail: 'होम किचन और ठेले केवल ₹100/वर्ष में बेसिक FSSAI पंजीकरण (फॉर्म A) के पात्र हैं।' },
    { id: 'fssai-2', title: 'आधार कार्ड व पासपोर्ट फोटो तैयार रखें', detail: 'सिर्फ पहचान पत्र, पते का प्रमाण और रसोई की फोटो चाहिए।' },
    { id: 'fssai-3', title: 'सीधे आधिकारिक FoSCoS पोर्टल से आवेदन करें', detail: 'foscos.fssai.gov.in से स्वयं आवेदन करें और बिचौलियों के ₹2,000–₹5,000 शुल्क से बचें।' },
    { id: 'fssai-4', title: 'पैकेट और टिफिन पर 14 अंकों का FSSAI नंबर लगाएं', detail: 'ग्राहकों का भरोसा बढ़ता है और ONDC व कॉर्पोरेट ऑर्डर मिलते हैं।' },
  ],
  hinglish: [
    { id: 'fssai-1', title: 'Annual Turnover ₹12 Lakh Se Kam Verify Karein', detail: 'Home kitchens & thelas sirf ₹100/saal mein Basic FSSAI Registration (Form A) le sakte hain.' },
    { id: 'fssai-2', title: 'Aadhaar Card & Photo Ready Rakhein', detail: 'Sirf Aadhaar, address proof aur kitchen/stall photo ki zaroorat hoti hai.' },
    { id: 'fssai-3', title: 'Seedhe Official FoSCoS Portal Se Apply Karein', detail: 'foscos.fssai.gov.in par khud apply karein aur agents ko ₹2,000–₹5,000 dene se bachein.' },
    { id: 'fssai-4', title: 'Labels Par 14-Digit FSSAI Number Lagayein', detail: 'Neighbor trust badhta hai aur ONDC & office tiffin orders milte hain.' },
  ],
  mr: [
    { id: 'fssai-1', title: 'वार्षिक उलाढाल ₹१२ लाखांपेक्षा कमी असल्याची खात्री करा', detail: 'घरगुती रसोई व हातगाड्या ₹१००/वर्ष मध्ये बेसिक FSSAI नोंदणीस पात्र आहेत.' },
    { id: 'fssai-2', title: 'आधार कार्ड व फोटो तयार ठेवा', detail: 'फक्त ओळखपत्र, पत्ता पुरावा आणि स्वयंपाकघराचा फोटो पुरेसा आहे.' },
    { id: 'fssai-3', title: 'थेट अधिकृत FoSCoS पोर्टलवर अर्ज करा', detail: 'foscos.fssai.gov.in वर स्वतः अर्ज करून मध्यस्थांचे जास्त शुल्क वाचवा.' },
    { id: 'fssai-4', title: 'पॅकेटवर १४ अंकी FSSAI क्रमांक छापा', detail: 'ग्राहकांचा विश्वास वाढतो आणि ONDC ऑर्डर मिळण्यास मदत होते.' },
  ],
  ta: [
    { id: 'fssai-1', title: 'ஆண்டு வருமானம் ₹12 லட்சத்திற்குள் இருப்பதை உறுதி செய்க', detail: 'வீட்டு சமையலறைகள் & தள்ளுவண்டிகள் ₹100/ஆண்டுக்கு அடிப்படை FSSAI பதிவு பெறலாம்.' },
    { id: 'fssai-2', title: 'ஆதார் அட்டை & புகைப்படம் தயாராக வைக்கவும்', detail: 'அடையாளச் சான்று, முகவரிச் சான்று மற்றும் சமையலறைப் படம் போதும்.' },
    { id: 'fssai-3', title: 'அதிகாரப்பூர்வ FoSCoS தளத்தில் நேரடியாக விண்ணப்பிக்கவும்', detail: 'foscos.fssai.gov.in மூலம் நேரடியாக விண்ணப்பித்து இடைத்தரகர் கட்டணத்தைத் தவிர்க்கவும்.' },
    { id: 'fssai-4', title: 'பொருட்களின் மேல் 14 இலக்க FSSAI எண்ணை அச்சிடவும்', detail: 'வாடிக்கையாளர் நம்பிக்கையும் ONDC ஆர்டர்களும் அதிகரிக்கும்.' },
  ],
};

const PACKAGING_OPTIONS = [
  { item: 'Food-Grade Kraft Containers (500ml)', cost: '₹4.50 – ₹6.50 / pc', bestFor: 'Home Kitchens' },
  { item: 'Butter Paper & Snack Sleeves', cost: '₹1.20 – ₹2.00 / pc', bestFor: 'Street Food' },
  { item: 'Tamper-Seal Glass Jars', cost: '₹14 – ₹22 / jar', bestFor: 'Pickles & Spices' },
  { item: 'Stamped Cotton Potli / Kraft Box', cost: '₹8 – ₹18 / unit', bestFor: 'SHG Crafts & Sweets' },
];

const FRAUD_QUIZ_BY_LANG: Record<Language, Array<{ id: string; scenario: string; safeAction: string }>> = {
  en: [
    { id: 'q1', scenario: 'A caller says: "Enter your UPI PIN to receive ₹500 for your order."', safeAction: 'Decline immediately. You NEVER enter a UPI PIN to receive money.' },
    { id: 'q2', scenario: 'A buyer shows a payment screenshot without any SMS or bank alert.', safeAction: 'Verify in your own UPI app transaction history before handing over items.' },
    { id: 'q3', scenario: 'An unknown agent demands ₹1,500 upfront fee for PM SVANidhi approval.', safeAction: 'Hang up. Official PM SVANidhi loans never charge upfront agent fees.' },
  ],
  hi: [
    { id: 'q1', scenario: 'कोई कॉल पर कहे: "ऑर्डर के ₹500 पाने के लिए अपना UPI PIN डालें।"', safeAction: 'तुरंत मना करें। पैसे पाने के लिए कभी भी UPI PIN नहीं डाला जाता।' },
    { id: 'q2', scenario: 'खरीदार स्क्रीनशॉट दिखाए, लेकिन आपके बैंक या साउंडबॉक्स में अलर्ट न आए।', safeAction: 'सामान देने से पहले अपने UPI ऐप में Transaction History ज़रूर जांचें।' },
    { id: 'q3', scenario: 'कोई अनजान व्यक्ति पीएम स्वनिधि पास कराने के नाम पर ₹1,500 अग्रिम मांगे।', safeAction: 'कॉल काट दें। सरकारी योजना में किसी एजेंट को अग्रिम पैसे नहीं दिए जाते।' },
  ],
  hinglish: [
    { id: 'q1', scenario: 'Caller bole: "Order ke ₹500 receive karne ke liye apna UPI PIN daalein."', safeAction: 'Turant mana karein. Paisa lene ke liye kabhi UPI PIN nahi lagta.' },
    { id: 'q2', scenario: 'Customer payment screenshot dikhaye par aapke phone par bank SMS na aaye.', safeAction: 'Apne UPI app mein Transaction History check kiye bina order na dein.' },
    { id: 'q3', scenario: 'Anjaan caller PM SVANidhi approval ke liye ₹1,500 processing fee maange.', safeAction: 'Phone kaat dein. Sarkari loan ke liye agents ko advance paise kabhi na dein.' },
  ],
  mr: [
    { id: 'q1', scenario: 'कॉलर म्हणतो: "ऑर्डरचे ₹५०० मिळवण्यासाठी तुमचा UPI PIN टाका."', safeAction: 'तात्काळ नकार द्या. पैसे मिळवण्यासाठी कधीही UPI PIN लागत नाही.' },
    { id: 'q2', scenario: 'ग्राहक स्क्रीनशॉट दाखवतो पण बँकेचा SMS आलेला नाही.', safeAction: 'वस्तू देण्यापूर्वी तुमच्या UPI ॲपमधील व्यवहार इतिहास तपासा.' },
    { id: 'q3', scenario: 'अनोळखी एजंट पीएम स्वनिधी मंजुरीसाठी ₹१,५०० आगाऊ फी मागतो.', safeAction: 'फोन बंद करा. शासकीय कर्जासाठी कोणतीही आगाऊ फी भरू नका.' },
  ],
  ta: [
    { id: 'q1', scenario: 'அழைப்பவர் கூறுகிறார்: "ஆர்டர் ₹500 பெற உங்கள் UPI PIN உள்ளிடவும்."', safeAction: 'உடனே மறுக்கவும். பணம் பெற ஒருபோதும் UPI PIN தேவையில்லை.' },
    { id: 'q2', scenario: 'வாடிக்கையாளர் ஸ்கிரீன்ஷாட் காட்டுகிறார், ஆனால் வங்கி SMS வரவில்லை.', safeAction: 'பொருளைக் கொடுக்கும் முன் உங்கள் UPI செயலியில் பரிவர்த்தனை வரலாற்றைச் சரிபார்க்கவும்.' },
    { id: 'q3', scenario: 'அடையாளம் தெரியாத நபர் PM SVANidhi கடன் பெற ₹1,500 முன்பணம் கேட்கிறார்.', safeAction: 'அழைப்பைத் துண்டிக்கவும். அரசு கடன்களுக்கு முன்பணம் செலுத்த வேண்டாம்.' },
  ],
};

export const BusinessGuidancePage: React.FC = () => {
  const { currentStore, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : ['fssai-1'];
  });
  const [revealedQuiz, setRevealedQuiz] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'fssai' | 'packaging' | 'safety'>('fssai');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  }, [completedIds]);

  const fssaiChecklist = FSSAI_ITEMS_BY_LANG[userLanguage] || FSSAI_ITEMS_BY_LANG.en;
  const fraudQuiz = FRAUD_QUIZ_BY_LANG[userLanguage] || FRAUD_QUIZ_BY_LANG.en;

  const toggleItem = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round((completedIds.length / fssaiChecklist.length) * 100);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <BookOpen className="w-3.5 h-3.5 text-forest-700" />
            <span>{ui.guidance.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.guidance.titlePrefix} {getLocalizedStore(currentStore, userLanguage).name}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
            {ui.guidance.subtitle}
          </p>
        </div>

        <div className="bg-forest-900 text-white px-5 py-3.5 rounded-2xl shrink-0 text-center">
          <div className="text-[10px] uppercase tracking-wider text-gold-300 font-bold">
            {ui.guidance.complianceLabel}
          </div>
          <div className="text-2xl font-black mt-0.5">
            {progressPct}% {ui.guidance.readySuffix}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'fssai', label: ui.guidance.tab1, icon: ShieldCheck },
          { id: 'packaging', label: ui.guidance.tab2, icon: Package },
          { id: 'safety', label: ui.guidance.tab3, icon: AlertTriangle },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition ${
                active
                  ? 'bg-forest-800 text-white border-forest-800 shadow-md'
                  : 'bg-white text-charcoal-700 border-sand-300 hover:bg-sand-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-gold-300' : 'text-forest-700'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'fssai' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-200 shadow-soft space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sand-200 pb-4">
            <div>
              <h2 className="font-bold text-lg text-forest-950">{ui.guidance.fssaiTitle}</h2>
              <p className="text-xs text-charcoal-500">{ui.guidance.fssaiSub}</p>
            </div>
            <a
              href="https://foscos.fssai.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <span>{ui.guidance.officialPortal}</span>
              <ExternalLink className="w-3.5 h-3.5 text-gold-300" />
            </a>
          </div>

          <div className="space-y-3">
            {fssaiChecklist.map((item) => {
              const checked = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                    checked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-sand-50 border-sand-200 hover:bg-sand-100'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                    checked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-sand-400 text-transparent'
                  }`}>
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-forest-950">{item.title}</div>
                    <p className="text-xs text-charcoal-600">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'packaging' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">
          {PACKAGING_OPTIONS.map((pkg, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 bg-forest-50 text-forest-800 border border-forest-200 rounded-md text-[10px] font-bold">
                    {pkg.bestFor}
                  </span>
                  <span className="text-xs font-black text-forest-900">{pkg.cost}</span>
                </div>
                <h3 className="font-bold text-base text-forest-950">{pkg.item}</h3>
              </div>

              <div className="pt-3 border-t border-sand-200 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                <span>{ui.guidance.qrRecommendation}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'safety' && (
        <div className="space-y-5 animate-fade-in">
          <div className="bg-forest-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gold-300 font-bold text-xs uppercase tracking-wider">
                <BadgeIndianRupee className="w-4 h-4" />
                <span>{ui.guidance.goldenRuleTag}</span>
              </div>
              <h3 className="font-bold text-lg">{ui.guidance.goldenRuleTitle}</h3>
              <p className="text-xs text-sage-200 max-w-xl">{ui.guidance.goldenRuleSub}</p>
            </div>
            <div className="px-4 py-3 bg-forest-800 rounded-2xl border border-forest-700 text-xs shrink-0">
              <div className="flex items-center gap-1.5 font-bold text-gold-300">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{ui.guidance.helplineLabel}</span>
              </div>
              <div className="text-xl font-black mt-0.5">{ui.guidance.dialLabel}</div>
            </div>
          </div>

          <div className="space-y-3">
            {fraudQuiz.map((q) => {
              const revealed = !!revealedQuiz[q.id];
              return (
                <div key={q.id} className="bg-white rounded-3xl p-5 border border-sand-200 shadow-soft space-y-3">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-bold text-forest-950">{q.scenario}</p>
                  </div>

                  {revealed ? (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{q.safeAction}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setRevealedQuiz((prev) => ({ ...prev, [q.id]: true }))}
                      className="px-4 py-2 bg-sand-100 hover:bg-forest-800 hover:text-white text-forest-900 rounded-xl text-xs font-bold transition"
                    >
                      {ui.guidance.checkSafeAction}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
