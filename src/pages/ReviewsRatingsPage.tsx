import React, { useState } from 'react';
import {
  Star,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  Send,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI } from '../utils/i18n';

export const ReviewsRatingsPage: React.FC = () => {
  const { currentStore, currentStoreReviews, replyToReview, addReview, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | 'all'>('all');
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [toastText, setToastText] = useState<string | null>(null);

  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustRating, setNewCustRating] = useState(5);
  const [newCustComment, setNewCustComment] = useState('');

  const totalReviews = currentStoreReviews.length;
  const averageRating = totalReviews > 0
    ? (currentStoreReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '5.0';

  const fiveStars = currentStoreReviews.filter(r => r.rating === 5).length;
  const fourStars = currentStoreReviews.filter(r => r.rating === 4).length;
  const threeStars = currentStoreReviews.filter(r => r.rating === 3).length;

  const filteredReviews = currentStoreReviews.filter(r => {
    if (selectedRatingFilter === 'all') return true;
    return r.rating === selectedRatingFilter;
  });

  const handleSendReply = (reviewId: string) => {
    if (!replyText.trim()) return;
    replyToReview(reviewId, replyText);
    setReplyingReviewId(null);
    setReplyText('');
    setToastText(ui.reviews.sendReply);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleGenerateAIReply = (customerName: string) => {
    const first = customerName.split(' ')[0];
    const replyByLang: Record<string, string> = {
      en: `Thank you so much ${first}! We always prepare fresh and hygienic orders for our neighbors.`,
      hi: `बहुत धन्यवाद ${first} जी! हम हमेशा शुद्ध और ताज़ा उत्पाद देने का प्रयास करते हैं।`,
      hinglish: `Bahut dhanyawad ${first} ji! Hum hamesha taaza aur shuddh saman dene ki koshish karte hain.`,
      mr: `खूप खूप धन्यवाद ${first} जी! आम्ही नेहमी ताजे आणि दर्जेदार उत्पादन देण्याचा प्रयत्न करतो.`,
      ta: `மிக்க நன்றி ${first}! நாங்கள் எப்போதும் தரமான மற்றும் புதிய பொருட்களை வழங்க முயற்சிக்கிறோம்.`,
    };
    setReplyText(replyByLang[userLanguage] || replyByLang.en);
  };

  const handleSimulateAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustComment) return;

    addReview({
      storeId: currentStore.id,
      customerName: newCustName,
      rating: newCustRating,
      comment: newCustComment,
      verifiedOrder: true
    });

    setToastText(ui.storefront.reviewPosted);
    setNewCustName('');
    setNewCustComment('');
    setShowAddReviewModal(false);
    setTimeout(() => setToastText(null), 3000);
  };

  return (
    <div className="space-y-6">
      {toastText && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastText}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
            <span>{ui.reviews.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {ui.reviews.title}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1">{ui.reviews.subtitle}</p>
        </div>

        <button
          onClick={() => setShowAddReviewModal(true)}
          className="px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition"
        >
          <MessageSquare className="w-4 h-4 text-gold-300" />
          <span>{ui.reviews.simulateBtn}</span>
        </button>
      </div>

      <DisclaimerBanner
        featureName={ui.reviews.title}
        backendNeeded="Google Business Reviews API & sentiment analysis"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft flex flex-col items-center justify-center text-center space-y-2">
          <span className="text-5xl font-black text-forest-950">{averageRating}</span>
          <div className="flex text-gold-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold-400" />
            ))}
          </div>
          <p className="text-xs text-charcoal-500 font-medium">
            {ui.reviews.basedOnPrefix} {totalReviews} {ui.reviews.verifiedReviewsSuffix}
          </p>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mt-1">
            {ui.reviews.topVendorBadge}
          </span>
        </div>

        <div className="md:col-span-2 bg-white rounded-3xl p-6 border border-sand-200 shadow-soft space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-forest-950">
            {ui.reviews.distributionTitle}
          </h4>

          <div className="space-y-2 text-xs">
            {[
              { label: '5 ★', count: fiveStars },
              { label: '4 ★', count: fourStars },
              { label: '3 ★', count: threeStars },
            ].map(row => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="w-12 font-bold text-charcoal-700">{row.label}</span>
                <div className="flex-1 h-2.5 bg-sand-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest-800 rounded-full"
                    style={{ width: `${totalReviews > 0 ? (row.count / totalReviews) * 100 : 0}%` }}
                  />
                </div>
                <span className="w-8 text-right font-bold text-charcoal-800">{row.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-sand-200 flex items-center justify-between">
          <h3 className="font-bold text-base text-forest-950">{ui.reviews.title}</h3>
          <div className="flex items-center gap-1.5 text-xs">
            <button
              onClick={() => setSelectedRatingFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                selectedRatingFilter === 'all' ? 'bg-forest-800 text-white' : 'bg-sand-100 text-charcoal-600'
              }`}
            >
              {ui.reviews.allRatings}
            </button>
            {[5, 4].map(st => (
              <button
                key={st}
                onClick={() => setSelectedRatingFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                  selectedRatingFilter === st ? 'bg-forest-800 text-white' : 'bg-sand-100 text-charcoal-600'
                }`}
              >
                {st} ★
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-sand-200 p-4 sm:p-6 space-y-4">
          {filteredReviews.map(rev => (
            <div key={rev.id} className="pt-4 first:pt-0 space-y-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-forest-950">{rev.customerName}</span>
                    {rev.verifiedOrder && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {ui.common.verified}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-gold-400 mt-1">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-charcoal-400">{rev.date}</span>
              </div>

              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>

              {rev.vendorReply ? (
                <div className="p-3 bg-forest-50 rounded-2xl border border-forest-200 text-xs text-forest-900 ml-3 space-y-1">
                  <div className="font-bold text-[10px] uppercase tracking-wider text-forest-800">
                    {ui.storefront.vendorReplyLabel}
                  </div>
                  <p>{rev.vendorReply}</p>
                </div>
              ) : replyingReviewId === rev.id ? (
                <div className="p-3.5 bg-sand-50 rounded-2xl border border-sand-300 ml-3 space-y-2 animate-fade-in text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-forest-950">{ui.reviews.replyBtn}</span>
                    <button
                      type="button"
                      onClick={() => handleGenerateAIReply(rev.customerName)}
                      className="px-2.5 py-1 bg-gold-400 hover:bg-gold-500 text-forest-950 rounded-lg text-[11px] font-bold flex items-center gap-1 transition"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{ui.reviews.aiAutoReply}</span>
                    </button>
                  </div>

                  <textarea
                    rows={2}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={ui.reviews.replyPlaceholder}
                    className="w-full p-2.5 bg-white rounded-xl border border-sand-300 focus:outline-none focus:border-forest-600"
                  />

                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => setReplyingReviewId(null)} className="px-3 py-1.5 rounded-lg border border-sand-300 text-charcoal-600 font-semibold">
                      {ui.common.cancel}
                    </button>
                    <button onClick={() => handleSendReply(rev.id)} className="px-4 py-1.5 bg-forest-800 text-white rounded-lg font-bold flex items-center gap-1">
                      <Send className="w-3 h-3" />
                      <span>{ui.reviews.sendReply}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setReplyingReviewId(rev.id);
                    setReplyText('');
                  }}
                  className="text-xs font-bold text-forest-800 hover:text-forest-900 underline ml-1"
                >
                  + {ui.reviews.replyBtn}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {showAddReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200">
            <div className="flex items-center justify-between pb-3 border-b border-sand-200 mb-4">
              <h3 className="font-bold text-base text-forest-950">{ui.reviews.modalTitle}</h3>
              <button onClick={() => setShowAddReviewModal(false)} className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSimulateAddReview} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.storefront.yourName}</label>
                <input type="text" required value={newCustName} onChange={(e) => setNewCustName(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.storefront.ratingLabel}</label>
                <select value={newCustRating} onChange={(e) => setNewCustRating(Number(e.target.value))} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300">
                  <option value={5}>5 ★</option>
                  <option value={4}>4 ★</option>
                  <option value={3}>3 ★</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.storefront.yourReview}</label>
                <textarea rows={3} required value={newCustComment} onChange={(e) => setNewCustComment(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button type="button" onClick={() => setShowAddReviewModal(false)} className="w-1/2 py-2 rounded-xl border border-sand-300 font-semibold text-charcoal-600">
                  {ui.common.cancel}
                </button>
                <button type="submit" className="w-1/2 py-2 rounded-xl bg-forest-800 text-white font-bold shadow-md">
                  {ui.reviews.postReviewBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
