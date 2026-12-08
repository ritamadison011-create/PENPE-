import React, { useState, useEffect } from 'react';
import { usePenpe } from '../context/PenpeContext';
import {
  LayoutDashboard,
  PlusCircle,
  Eye,
  CheckCircle2,
  Trash2,
  MessageSquare,
  UserCheck,
  LogIn,
  Settings,
  Save
} from 'lucide-react';

export const SellerPortalView: React.FC = () => {
  const {
    listings,
    user,
    isAuthenticated,
    signInWithGoogle,
    updateUserProfile,
    navigateTo,
    deleteListing,
    markListingStatus,
    messages
  } = usePenpe();

  const [activeTab, setActiveTab] = useState<'my-ads' | 'inquiries' | 'profile'>('my-ads');
  const [displayName, setDisplayName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [zipCode, setZipCode] = useState(user.zipCode);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    setDisplayName(user.name);
    setPhone(user.phone);
    setZipCode(user.zipCode);
  }, [user.name, user.phone, user.zipCode]);

  const sellerListings = listings.filter((l) => l.sellerId === user.id);
  const activeCount = sellerListings.filter((l) => l.status === 'active').length;
  const soldCount = sellerListings.filter((l) => l.status === 'sold').length;
  const totalViews = sellerListings.reduce((sum, l) => sum + l.viewsCount, 0);
  const sellerInquiries = messages.filter((m) => m.sellerId === user.id);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateUserProfile({
        name: displayName,
        phone,
        zipCode
      });
    } finally {
      setSavingProfile(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto py-12 animate-fade-in">
        <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF5F6] text-[#7B112D] border border-rose-200 flex items-center justify-center mx-auto">
            <LayoutDashboard className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Sign In to Access Your Seller Closet
          </h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Publish listings, track views, manage sold inventory, and respond to buyer offers securely with your Google account.
          </p>
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#7B112D] hover:bg-[#620D23] text-white font-bold rounded-full text-xs shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-6xl mx-auto">
      {/* Seller Header & Banner */}
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FAF5F6] text-[#7B112D] border border-rose-200 flex items-center justify-center font-bold text-2xl shadow-xs overflow-hidden">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              user.name.charAt(0)
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900">
                {user.name}'s Seller Closet
              </h1>
              <UserCheck
                className="w-5 h-5 text-emerald-500"
                title="Verified Seller"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Rating:{' '}
              <span className="text-[#7B112D] font-bold">
                ★ {user.sellerRating}
              </span>{' '}
              ({user.totalReviews} reviews) • Member since {user.joinedDate}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigateTo('post-ad')}
          className="bg-[#7B112D] hover:bg-[#620D23] text-white font-bold px-5 py-3 rounded-full text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Item to Closet</span>
        </button>
      </div>

      {/* Seller Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Active Ads
            </span>
            <LayoutDashboard className="w-4 h-4 text-[#7B112D]" />
          </div>
          <div className="text-2xl font-black text-slate-900">{activeCount}</div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Total Ad Views
            </span>
            <Eye className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-black text-slate-900">{totalViews}</div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Buyer Inquiries
            </span>
            <MessageSquare className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {sellerInquiries.length}
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Sold Items
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900">{soldCount}</div>
        </div>
      </div>

      {/* Dashboard Sub-Nav Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('my-ads')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'my-ads'
              ? 'bg-[#7B112D] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>My Posted Ads ({sellerListings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'inquiries'
              ? 'bg-[#7B112D] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Buyer Messages & Offers ({sellerInquiries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'bg-[#7B112D] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Closet Settings</span>
        </button>
      </div>

      {/* Tab Content: Posted Ads Management */}
      {activeTab === 'my-ads' && (
        <div className="space-y-4">
          {sellerListings.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4">
              <LayoutDashboard className="w-12 h-12 text-[#7B112D] mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">
                No active listings yet
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Post your first listing to start reaching local buyers in your city!
              </p>
              <button
                onClick={() => navigateTo('post-ad')}
                className="px-5 py-2.5 bg-[#7B112D] text-white font-bold rounded-full text-xs shadow hover:bg-[#620D23]"
              >
                Post an Ad Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {sellerListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0">
                      <img
                        src={listing.images[0]}
                        alt=""
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            listing.status === 'active'
                              ? 'bg-emerald-500/15 text-emerald-700'
                              : listing.status === 'sold'
                              ? 'bg-rose-500/15 text-rose-700'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {listing.status}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-500">
                          {listing.category}
                        </span>
                      </div>

                      <h4
                        onClick={() => navigateTo('listing-detail', listing)}
                        className="font-bold text-slate-900 text-sm hover:text-[#7B112D] cursor-pointer line-clamp-1"
                      >
                        {listing.title}
                      </h4>

                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="font-bold text-emerald-700">
                          ${listing.price}
                        </span>
                        <span>•</span>
                        <span>{listing.viewsCount} views</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions for Seller */}
                  <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                    {listing.status === 'active' ? (
                      <button
                        onClick={() => markListingStatus(listing.id, 'sold')}
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl text-xs font-bold border border-emerald-200"
                      >
                        Mark as SOLD
                      </button>
                    ) : (
                      <button
                        onClick={() => markListingStatus(listing.id, 'active')}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold border border-slate-200"
                      >
                        Re-activate Ad
                      </button>
                    )}

                    <button
                      onClick={() => deleteListing(listing.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Buyer Inquiries */}
      {activeTab === 'inquiries' && (
        <div className="space-y-3">
          {sellerInquiries.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
              <MessageSquare className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-xs text-slate-500">
                No buyer messages received yet.
              </p>
            </div>
          ) : (
            sellerInquiries.map((msg) => (
              <div
                key={msg.id}
                onClick={() => navigateTo('messages')}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-[#7B112D] cursor-pointer transition-all space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">
                    {msg.buyerName}
                  </span>
                  <span className="text-slate-400">{msg.timestamp}</span>
                </div>
                <p className="text-xs font-semibold text-[#7B112D]">
                  Re: {msg.listingTitle}
                </p>
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl italic">
                  "{msg.text}"
                </p>
                {msg.offerAmount !== undefined && (
                  <span className="inline-block bg-emerald-50 text-emerald-700 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-emerald-200">
                    Price Offer: ${msg.offerAmount}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Content: Closet Profile & Private Contact Info */}
      {activeTab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5 max-w-2xl"
        >
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Closet Profile & Private Contact Settings
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Your email, phone, and ZIP code are stored privately and never exposed publicly on marketplace listings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Public Closet Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Account Email (Private)
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Contact Phone (Private)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(212) 555-0199"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ZIP / Postal Code (Private)
              </label>
              <input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                placeholder="10012"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#7B112D] hover:bg-[#620D23] disabled:opacity-50 text-white font-bold rounded-full text-xs shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>{savingProfile ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </form>
      )}
    </div>
  );
};
