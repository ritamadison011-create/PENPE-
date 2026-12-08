import React, { useState } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { ListingCard } from '../components/ListingCard';
import {
  MapPin,
  Heart,
  MessageSquare,
  Phone,
  Mail,
  ShieldCheck,
  AlertTriangle,
  Share2,
  Flag,
  ArrowLeft,
  Eye,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  Zap,
  Tag,
  DollarSign,
  Building,
  UserCheck,
  ShoppingBag,
  Package,
  Layers,
  Award,
  ChevronRight
} from 'lucide-react';

export const ListingDetailView: React.FC = () => {
  const {
    selectedListing,
    navigateTo,
    toggleFavorite,
    isFavorite,
    sendMessage,
    listings,
    currentCity,
    showToast,
    setFilters,
    isAuthenticated,
    signInWithGoogle
  } = usePenpe();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [offerInput, setOfferInput] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);

  if (!selectedListing) {
    return (
      <div className="p-12 text-center space-y-4">
        <p className="text-slate-400">No listing selected.</p>
        <button
          onClick={() => navigateTo('directory')}
          className="px-5 py-2.5 bg-[#7B112D] text-white font-bold rounded-full text-xs shadow"
        >
          Return to PENPE Closets
        </button>
      </div>
    );
  }

  const favorited = isFavorite(selectedListing.id);
  const formattedPrice =
    selectedListing.price === 0 ? 'FREE' : `$${selectedListing.price.toLocaleString()}`;

  const brandName =
    selectedListing.brand ||
    selectedListing.attributes?.find(a => a.label.toLowerCase() === 'brand')?.value ||
    (selectedListing.title.startsWith('20') ? selectedListing.title.split(' ')[1] : selectedListing.title.split(' ')[0]);

  const originalPrice =
    selectedListing.originalPrice ||
    (selectedListing.price > 0 ? Math.round(selectedListing.price * 1.38) : 0);

  const formattedOriginalPrice =
    originalPrice > 0 ? `$${originalPrice.toLocaleString()}` : null;

  const discountPercent =
    originalPrice > selectedListing.price && selectedListing.price > 0
      ? Math.round(((originalPrice - selectedListing.price) / originalPrice) * 100)
      : null;

  const likesCount = (selectedListing.likesCount || 24) + (favorited ? 1 : 0);
  const sizeTag = selectedListing.size || (selectedListing.condition.includes('New') ? 'NWT' : selectedListing.condition);

  const formattedDate = new Date(selectedListing.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const handleSendInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const noteText =
      messageInput.trim() ||
      (offerInput ? `Submitted an offer of $${Number(offerInput).toLocaleString()}.` : '');
    if (!noteText) return;

    if (!isAuthenticated) {
      const signedIn = await signInWithGoogle();
      if (!signedIn) return;
    }

    setIsSending(true);
    try {
      const ok = await sendMessage(
        selectedListing.id,
        noteText,
        offerInput ? Number(offerInput) : undefined
      );
      if (ok) {
        setMessageInput('');
        setOfferInput('');
        setShowOfferModal(false);
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Posh listing link copied to clipboard!', 'info');
    }
  };

  const handleFlag = () => {
    showToast('Listing reported to closet moderation.', 'warning');
  };

  const handleBrandClick = () => {
    setFilters(prev => ({
      ...prev,
      searchQuery: brandName,
      category: 'All',
      subcategory: 'All'
    }));
    navigateTo('browse');
  };

  // Related listings from same category
  const relatedListings = listings
    .filter(
      l => l.category === selectedListing.category && l.id !== selectedListing.id
    )
    .slice(0, 4);

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-6xl mx-auto">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigateTo('browse')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#7B112D] dark:hover:text-rose-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Closets Feed</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs flex items-center gap-1.5 transition-colors"
            title="Share to Followers / Parties"
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline font-medium">Share</span>
          </button>

          <button
            onClick={handleFlag}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-xs flex items-center gap-1 transition-colors"
            title="Report Listing"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Poshmark Product Presentation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Portrait/Square Image Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden p-4 shadow-sm space-y-4">
            {/* Primary Portrait Image Stage */}
            <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden relative group">
              {selectedListing.images[activeImageIdx] ? (
                <img
                  src={selectedListing.images[activeImageIdx]}
                  alt={selectedListing.title}
                  className="w-full h-full object-cover transition-all"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                  No Image Available
                </div>
              )}

              {/* Poshmark Tag Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {selectedListing.condition === 'New / Sealed' && (
                  <span className="bg-[#7B112D] text-white text-xs font-black tracking-wider uppercase px-3 py-1 rounded-md shadow-md">
                    NWT (New With Tags)
                  </span>
                )}
                {discountPercent && discountPercent >= 20 && (
                  <span className="bg-rose-600 text-white text-xs font-black uppercase px-3 py-1 rounded-md shadow-md">
                    {discountPercent}% OFF Retail
                  </span>
                )}
              </div>

              {/* Heart / Favorite Pill */}
              <button
                onClick={() => toggleFavorite(selectedListing.id)}
                className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg text-slate-700 dark:text-slate-200 hover:text-rose-600 transition-colors"
              >
                <Heart className={`w-4 h-4 ${favorited ? 'fill-rose-600 text-rose-600' : 'text-slate-500'}`} />
                <span className="text-xs font-bold">{likesCount}</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            {selectedListing.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {selectedListing.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImageIdx === idx
                        ? 'border-[#7B112D] shadow-md scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Item Description Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
              Listing Description
            </h3>
            <div className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-sans">
              {selectedListing.description}
            </div>

            {/* Item Specifications & Attributes Table */}
            {selectedListing.attributes && selectedListing.attributes.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  Product Details & Specifications
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-xs">
                  {selectedListing.attributes.map((attr, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-200/40 dark:border-slate-700/40 last:border-none">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{attr.label}:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{attr.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Pricing, Buy Actions, Closet Profile (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Pricing & Buy Action Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
            {/* Brand Link */}
            <div>
              <button
                onClick={handleBrandClick}
                className="text-xs font-black uppercase tracking-wider text-[#7B112D] dark:text-rose-400 hover:underline inline-flex items-center gap-1 mb-1"
              >
                <span>{brandName}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {selectedListing.title}
              </h1>

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1.5">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Size: {sizeTag}
                </span>
                <span>•</span>
                <span>Condition: {selectedListing.condition}</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-baseline justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {formattedPrice}
                </span>
                {formattedOriginalPrice && (
                  <span className="ml-2 text-sm text-slate-400 line-through">
                    {formattedOriginalPrice}
                  </span>
                )}
              </div>

              {discountPercent && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-1 rounded-md">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Poshmark Primary CTAs */}
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  showToast('Order initiated with Posh Protect buyer coverage!', 'success');
                }}
                className="w-full bg-[#7B112D] hover:bg-[#620D23] text-white font-bold py-3.5 rounded-full text-sm flex items-center justify-center gap-2 shadow-md transition-all transform active:scale-98"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Buy Now</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setShowOfferModal(true)}
                  className="w-full bg-white dark:bg-slate-900 hover:bg-rose-50 dark:hover:bg-slate-800 text-[#7B112D] dark:text-rose-400 font-bold py-2.5 rounded-full text-xs border-2 border-[#7B112D] dark:border-rose-400 transition-colors flex items-center justify-center gap-1.5"
                >
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Make An Offer</span>
                </button>

                <button
                  onClick={() => {
                    showToast('Item added to Bundle! Explore this seller’s closet to save on shipping.', 'info');
                  }}
                  className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2.5 rounded-full text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Add to Bundle</span>
                </button>
              </div>
            </div>

            {/* Seller Contact & Direct Message Form */}
            <form onSubmit={handleSendInquiry} className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Message Seller Directly
              </label>

              <textarea
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Ask about dimensions, condition, or pickup time..."
                rows={2}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#7B112D] resize-none"
                required
              />

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 font-bold py-2.5 rounded-full text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

          {/* Seller Closet Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#FAF5F6] text-[#7B112D] border border-rose-200 flex items-center justify-center font-extrabold text-base shadow-sm">
                {selectedListing.sellerName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm truncate">
                    {selectedListing.sellerName}
                  </h4>
                  {selectedListing.isVerifiedSeller && (
                    <UserCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" title="Posh Ambassador Verified" />
                  )}
                </div>
                <p className="text-xs text-slate-500 truncate">
                  @{selectedListing.sellerName.toLowerCase().replace(/\s+/g, '_')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center py-2 border-y border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="block font-bold text-slate-900 dark:text-white">
                  ★ {selectedListing.sellerRating}
                </span>
                <span className="text-[10px] text-slate-400">Rating</span>
              </div>
              <div>
                <span className="block font-bold text-slate-900 dark:text-white">
                  1 Day
                </span>
                <span className="text-[10px] text-slate-400">Avg Ship</span>
              </div>
              <div>
                <span className="block font-bold text-slate-900 dark:text-white">
                  {selectedListing.sellerJoined}
                </span>
                <span className="text-[10px] text-slate-400">Joined</span>
              </div>
            </div>

            <div className="space-y-2">
              {showPhone ? (
                <div className="bg-rose-50 dark:bg-slate-800 p-3 rounded-2xl text-center border border-rose-200">
                  <p className="text-[10px] text-[#7B112D] dark:text-rose-400 font-bold uppercase tracking-wider mb-1">
                    Direct Phone Number
                  </p>
                  <p className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                    {selectedListing.sellerPhone || '(212) 555-0199'}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => setShowPhone(true)}
                  className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reveal Phone Number</span>
                </button>
              )}
            </div>
          </div>

          {/* Posh Protect Guarantee Card */}
          <div className="bg-[#FAF5F6] dark:bg-slate-900/60 border border-rose-200/80 dark:border-rose-950 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#7B112D] dark:text-rose-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Posh Protect Buyer Policy</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Every purchase is protected. If your item never arrives or isn’t as described, you’ll get a full refund. Safe local handoffs and verified pre-paid trackable delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Make An Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Make a Private Offer
              </h3>
              <button
                onClick={() => setShowOfferModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              Submit an offer directly to @{selectedListing.sellerName.toLowerCase().replace(/\s+/g, '_')}. The seller has 24 hours to accept, decline, or counter.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Your Offer Amount ($)
                </label>
                <input
                  type="number"
                  value={offerInput}
                  onChange={(e) => setOfferInput(e.target.value)}
                  placeholder={`Asking: ${formattedPrice}`}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#7B112D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Private Note (Optional)
                </label>
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="I can pick up today in person..."
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#7B112D] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowOfferModal(false)}
                className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSendInquiry}
                disabled={!offerInput}
                className="flex-1 py-2.5 bg-[#7B112D] hover:bg-[#620D23] disabled:opacity-40 text-white rounded-full text-xs font-bold shadow transition-all"
              >
                Submit Offer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Similar Items in Same Category / Closet */}
      {relatedListings.length > 0 && (
        <div className="space-y-4 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              More From Closets in {selectedListing.category}
            </h3>
            <button
              onClick={() => {
                setFilters(prev => ({ ...prev, category: selectedListing.category, subcategory: 'All' }));
                navigateTo('browse');
              }}
              className="text-xs text-[#7B112D] dark:text-rose-400 font-bold hover:underline"
            >
              See All →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedListings.map(item => (
              <ListingCard key={item.id} listing={item} viewMode="grid" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
