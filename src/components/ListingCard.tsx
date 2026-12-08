import React from 'react';
import { Listing } from '../types';
import { usePenpe } from '../context/PenpeContext';
import { Heart, MapPin, Share2, Sparkles, Tag, ShieldCheck, Zap, Star } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  viewMode?: 'grid' | 'list' | 'gallery' | 'classic';
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, viewMode = 'grid' }) => {
  const { navigateTo, toggleFavorite, isFavorite } = usePenpe();
  const favorited = isFavorite(listing.id);

  // Extract or derive brand
  const brandName =
    listing.brand ||
    listing.attributes?.find(a => a.label.toLowerCase() === 'brand')?.value ||
    (listing.title.startsWith('20') ? listing.title.split(' ')[1] : listing.title.split(' ')[0]);

  // Derive original retail price if not explicitly given
  const originalPrice =
    listing.originalPrice ||
    (listing.price > 0 ? Math.round(listing.price * 1.38) : 0);

  const discountPercent =
    originalPrice > listing.price && listing.price > 0
      ? Math.round(((originalPrice - listing.price) / originalPrice) * 100)
      : null;

  // Like & Share counts
  const likesCount = (listing.likesCount || 18) + (favorited ? 1 : 0);
  const sizeTag = listing.size || (listing.condition.includes('New') ? 'NWT' : listing.condition);

  const formattedPrice =
    listing.price === 0 ? 'FREE' : `$${listing.price.toLocaleString()}`;

  const formattedOriginalPrice =
    originalPrice > 0 ? `$${originalPrice.toLocaleString()}` : null;

  const formattedDate = new Date(listing.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `Check out ${listing.title} on PENPE Closets!`,
        url: window.location.href
      }).catch(() => {});
    }
  };

  if (viewMode === 'classic') {
    return (
      <div className="py-2.5 px-3.5 border-b border-slate-200 dark:border-slate-800 hover:bg-rose-50/50 dark:hover:bg-slate-800/60 transition-colors flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className="text-slate-400 text-[11px] font-mono flex-shrink-0">{formattedDate}</span>
          <span className="font-bold text-[11px] uppercase tracking-wider text-[#7B112D] dark:text-rose-400 flex-shrink-0">
            {brandName}
          </span>
          <button
            onClick={() => navigateTo('listing-detail', listing)}
            className="text-slate-900 dark:text-slate-100 hover:text-[#7B112D] dark:hover:text-rose-400 font-medium truncate text-left"
          >
            {listing.title}
          </button>
          <span className="text-[#7B112D] dark:text-rose-400 font-bold flex-shrink-0">
            {formattedPrice}
          </span>
          {formattedOriginalPrice && (
            <span className="text-slate-400 line-through text-[11px] hidden sm:inline">
              {formattedOriginalPrice}
            </span>
          )}
          <span className="text-slate-500 text-[11px] truncate hidden md:inline">
            ({listing.location})
          </span>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(listing.id);
            }}
            className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
            title="Like item"
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>
        </div>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div
        onClick={() => navigateTo('listing-detail', listing)}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-md hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer flex flex-col sm:flex-row group"
      >
        <div className="sm:w-52 aspect-square sm:aspect-auto sm:h-44 bg-slate-100 dark:bg-slate-800 relative flex-shrink-0 overflow-hidden">
          {listing.images[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
              No Photo
            </div>
          )}

          {listing.condition === 'New / Sealed' && (
            <div className="absolute top-2 left-2 bg-[#7B112D] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow">
              NWT
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(listing.id);
            }}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 shadow text-slate-600 dark:text-slate-300 hover:text-rose-600"
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-extrabold text-xs uppercase tracking-wider text-[#7B112D] dark:text-rose-400">
                {brandName}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Size: {sizeTag}
              </span>
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-[#7B112D] dark:group-hover:text-rose-400 transition-colors line-clamp-1 mb-1.5">
              {listing.title}
            </h3>

            <p className="text-slate-600 dark:text-slate-400 text-xs line-clamp-2 mb-3">
              {listing.description}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-black text-slate-900 dark:text-white">
                {formattedPrice}
              </span>
              {formattedOriginalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formattedOriginalPrice}
                </span>
              )}
              {discountPercent && (
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>@{listing.sellerName.toLowerCase().replace(/\s+/g, '_')}</span>
              <span>•</span>
              <span>{listing.location}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'gallery') {
    return (
      <div
        onClick={() => navigateTo('listing-detail', listing)}
        className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden relative group cursor-pointer aspect-square shadow-sm hover:shadow-lg transition-all border border-slate-200 dark:border-slate-800"
      >
        <img
          src={listing.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop'}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-85 transition-opacity" />

        <div className="absolute top-2.5 left-2.5 bg-[#7B112D] text-white text-xs font-black px-2.5 py-1 rounded shadow">
          {formattedPrice}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(listing.id);
          }}
          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:text-rose-600 shadow transition-colors"
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <span className="text-[10px] font-extrabold tracking-wider uppercase text-rose-200 block mb-0.5">
            {brandName}
          </span>
          <h3 className="font-bold text-xs sm:text-sm line-clamp-1 leading-snug mb-1">
            {listing.title}
          </h3>
          <div className="flex items-center justify-between text-[11px] text-slate-200">
            <span>Size: {sizeTag}</span>
            <span>{likesCount} likes</span>
          </div>
        </div>
      </div>
    );
  }

  // Poshmark Grid Mode (Default Iconic Portrait/Square Listing Card)
  return (
    <div
      onClick={() => navigateTo('listing-detail', listing)}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer flex flex-col group relative"
    >
      {/* Product Image Stage (Poshmark 1:1 or 4:5 presentation) */}
      <div className="aspect-square bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
        {listing.images[0] ? (
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
            No Photo Available
          </div>
        )}

        {/* Poshmark Tags (Top Left) */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {listing.condition === 'New / Sealed' && (
            <span className="bg-[#7B112D] text-white text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded shadow">
              NWT
            </span>
          )}
          {listing.isFeatured && (
            <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded shadow flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Party Pick</span>
            </span>
          )}
          {discountPercent && discountPercent >= 30 && (
            <span className="bg-rose-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Favorite & Like Pill (Top Right) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(listing.id);
          }}
          className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded-full text-slate-700 dark:text-slate-300 hover:text-rose-600 shadow transition-all group/btn"
          title="Like this listing"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              favorited ? 'fill-rose-600 text-rose-600' : 'text-slate-500 group-hover/btn:text-rose-600'
            }`}
          />
          <span className="text-[11px] font-bold">{likesCount}</span>
        </button>

        {/* Quick Share Overlay (Bottom Right on Hover) */}
        <button
          onClick={handleShare}
          className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-600 dark:text-slate-300 hover:text-[#7B112D] opacity-0 group-hover:opacity-100 transition-all shadow"
          title="Share to followers"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Poshmark Metadata Section */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand Name (Prominent Bold Uppercase) */}
          <div className="flex items-center justify-between mb-0.5">
            <span className="font-extrabold text-[11px] uppercase tracking-wider text-[#7B112D] dark:text-rose-400 truncate">
              {brandName}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium flex-shrink-0">
              Size: {sizeTag}
            </span>
          </div>

          {/* Listing Title */}
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-xs sm:text-sm group-hover:text-[#7B112D] dark:group-hover:text-rose-400 transition-colors line-clamp-1 mb-1.5 leading-snug">
            {listing.title}
          </h3>

          {/* Pricing Row: Bold Sale Price & Original Strikethrough Price */}
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {formattedPrice}
            </span>
            {formattedOriginalPrice && (
              <span className="text-xs text-slate-400 dark:text-slate-500 line-through">
                {formattedOriginalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Seller Info & Location Footer */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
            <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
              @{listing.sellerName.toLowerCase().replace(/\s+/g, '_')}
            </span>
          </div>

          <span className="truncate text-slate-400 text-[10px]">{listing.location}</span>
        </div>
      </div>
    </div>
  );
};
