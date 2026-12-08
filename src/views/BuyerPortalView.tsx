import React, { useState } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { ListingCard } from '../components/ListingCard';
import {
  Heart,
  MessageSquare,
  Search,
  Compass,
  ShoppingBag,
  ArrowRight,
  Clock,
  Trash2,
  LogIn
} from 'lucide-react';

export const BuyerPortalView: React.FC = () => {
  const {
    favorites,
    listings,
    messages,
    user,
    isAuthenticated,
    signInWithGoogle,
    navigateTo
  } = usePenpe();

  const [activeTab, setActiveTab] = useState<'favorites' | 'sent-offers'>('favorites');

  // Favorite listings objects
  const savedListings = listings.filter(l => favorites.includes(l.id));

  // Offers sent by buyer
  const buyerMessages = messages.filter(m => m.buyerId === user.id);

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[#7B112D] border border-rose-200 text-xs font-semibold mb-2">
            <Heart className="w-3.5 h-3.5 fill-[#7B112D]" />
            <span>Buyer Portal • Saved Closets & Sent Offers</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Buyer Dashboard & Favorites
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track your favorited closet items, active price offers, and messages sent to sellers
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isAuthenticated && (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-full text-xs flex items-center gap-1.5 shadow-sm"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sync Account</span>
            </button>
          )}
          <button
            onClick={() => navigateTo('browse')}
            className="bg-[#7B112D] hover:bg-[#620D23] text-white font-bold px-5 py-2.5 rounded-full text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Compass className="w-4 h-4" />
            <span>Browse All Closets</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'favorites'
              ? 'bg-[#7B112D] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Saved Favorites ({savedListings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('sent-offers')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'sent-offers'
              ? 'bg-[#7B112D] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Sent Messages & Offers ({buyerMessages.length})</span>
        </button>
      </div>

      {/* Tab: Favorites */}
      {activeTab === 'favorites' && (
        <div className="space-y-4">
          {savedListings.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <Heart className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100">
                No saved ads in your Buyer Portal
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Click the heart icon on any classified listing while browsing to save it here for quick access later.
              </p>
              <button
                onClick={() => navigateTo('browse')}
                className="px-5 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-full text-xs shadow hover:bg-amber-600"
              >
                Browse Marketplace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedListings.map(listing => (
                <ListingCard key={listing.id} listing={listing} viewMode="grid" />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Sent Offers */}
      {activeTab === 'sent-offers' && (
        <div className="space-y-3">
          {buyerMessages.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
              <MessageSquare className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-xs text-slate-400">You haven't sent any seller inquiries yet.</p>
            </div>
          ) : (
            buyerMessages.map(msg => (
              <div
                key={msg.id}
                onClick={() => navigateTo('messages')}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-amber-400 cursor-pointer transition-all space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 dark:text-slate-100">To Seller: {msg.sellerName}</span>
                  <span className="text-slate-400">{msg.timestamp}</span>
                </div>
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  Item: {msg.listingTitle} (${msg.listingPrice})
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
                  "{msg.text}"
                </p>
                {msg.offerAmount && (
                  <span className="inline-block bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-extrabold px-2.5 py-1 rounded-lg">
                    Offer Amount: ${msg.offerAmount}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
