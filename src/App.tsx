import React, { useState } from 'react';
import { PenpeProvider, usePenpe } from './context/PenpeContext';
import { Navbar } from './components/Navbar';
import { CitySelectorModal } from './components/CitySelectorModal';
import { ToastContainer } from './components/ToastContainer';
import { CategoryDirectory } from './components/CategoryDirectory';
import { BrowseListingsView } from './views/BrowseListingsView';
import { ListingDetailView } from './views/ListingDetailView';
import { PostListingView } from './views/PostListingView';
import { SellerPortalView } from './views/SellerPortalView';
import { BuyerPortalView } from './views/BuyerPortalView';
import { MessagesView } from './views/MessagesView';
import { ForumsView } from './views/ForumsView';
import { SafetyView } from './views/SafetyView';
import { ErrorBoundary } from './components/ErrorBoundary';
import penpeLogo from './assets/images/penpe_official_logo_1789521085744.jpg';
import { Shield, Heart, PlusCircle, LayoutDashboard, Compass, MessageCircle, MapPin } from 'lucide-react';

const PenpeAppContent: React.FC = () => {
  const { activeView, navigateTo, currentCity, setFilters } = usePenpe();
  const [cityModalOpen, setCityModalOpen] = useState(false);

  const renderCurrentView = () => {
    switch (activeView) {
      case 'directory':
        return <CategoryDirectory />;
      case 'browse':
        return <BrowseListingsView />;
      case 'listing-detail':
        return <ListingDetailView />;
      case 'post-ad':
        return <PostListingView />;
      case 'seller-portal':
        return <SellerPortalView />;
      case 'buyer-portal':
        return <BuyerPortalView />;
      case 'messages':
        return <MessagesView />;
      case 'forums':
        return <ForumsView />;
      case 'safety':
        return <SafetyView />;
      default:
        return <CategoryDirectory />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col justify-between selection:bg-rose-100 selection:text-[#7B112D]">
      {/* Top Navbar */}
      <Navbar onOpenCityModal={() => setCityModalOpen(true)} />

      {/* Main App Canvas Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
        {renderCurrentView()}
      </main>

      {/* City Switcher Modal */}
      <CitySelectorModal
        isOpen={cityModalOpen}
        onClose={() => setCityModalOpen(false)}
      />

      {/* Realtime Toast Notifications */}
      <ToastContainer />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 py-10 px-4 sm:px-6 text-xs">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3">
              <img
                src={penpeLogo}
                alt="PENPE Official Logo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-contain p-0.5 bg-white border border-rose-200 shadow-xs"
              />
              <div>
                <span className="font-sans text-xl font-black text-[#7B112D] block uppercase tracking-wider">PENPE</span>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest font-semibold">
                  {currentCity}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700">
              <button onClick={() => navigateTo('directory')} className="hover:text-[#7B112D] transition-colors">
                Directory
              </button>
              <button onClick={() => navigateTo('browse')} className="hover:text-[#7B112D] transition-colors">
                Browse Closets
              </button>
              <button onClick={() => navigateTo('post-ad')} className="hover:text-[#7B112D] transition-colors">
                Sell on PENPE
              </button>
              <button onClick={() => navigateTo('seller-portal')} className="hover:text-[#7B112D] transition-colors">
                Seller Closet
              </button>
              <button onClick={() => navigateTo('buyer-portal')} className="hover:text-[#7B112D] transition-colors">
                My Likes
              </button>
              <button onClick={() => navigateTo('forums')} className="hover:text-[#7B112D] transition-colors">
                Posh Parties
              </button>
              <button onClick={() => navigateTo('safety')} className="hover:text-[#7B112D] transition-colors">
                Posh Protect
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
            <p>© {new Date().getFullYear()} PENPE Marketplace • All rights reserved.</p>
            <p>Curated closets, verified luxury, peer-to-peer fashion, electronics & community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <PenpeProvider>
        <PenpeAppContent />
      </PenpeProvider>
    </ErrorBoundary>
  );
}
