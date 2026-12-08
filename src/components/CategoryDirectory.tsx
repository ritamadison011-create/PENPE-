import React, { useState } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { CATEGORIES } from '../data/categoriesData';
import { ListingCard } from './ListingCard';
import penpeLogo from '../assets/images/penpe_official_logo_1789521085744.jpg';
import {
  Search,
  PlusCircle,
  Sparkles,
  TrendingUp,
  MapPin,
  Tag,
  ArrowRight,
  Flame,
  Clock,
  Compass,
  MessageCircle,
  Zap,
  ShoppingBag,
  Home,
  Briefcase,
  Wrench,
  Users,
  ShieldCheck,
  CheckCircle2,
  PartyPopper,
  Radio,
  Star,
  Layers,
  Heart,
  Share2,
  ChevronRight
} from 'lucide-react';

const POSH_PARTIES = [
  {
    id: 'party-tech',
    title: 'Apple & Tech Obsession Party',
    theme: 'Electronics & Audio',
    category: 'For Sale',
    subcategory: 'Electronics & Audio',
    host: 'alex_closet',
    hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    sharesCount: '1,420',
    timeStatus: 'LIVE NOW',
    badgeColor: 'bg-rose-600',
    coverImg: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'party-designer',
    title: 'Designer, Vintage & Luxe Finds Party',
    theme: 'Clothing & Accessories',
    category: 'For Sale',
    subcategory: 'Clothing & Accessories',
    host: 'elena_style',
    hostAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    sharesCount: '980',
    timeStatus: 'LIVE NOW',
    badgeColor: 'bg-[#7B112D]',
    coverImg: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'party-home',
    title: 'Home, Studio & Mid-Century Decor Party',
    theme: 'Furniture & Decor',
    category: 'For Sale',
    subcategory: 'Furniture & Decor',
    host: 'soho_studio',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    sharesCount: '640',
    timeStatus: 'STARTS IN 45M',
    badgeColor: 'bg-amber-600',
    coverImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'party-jobs',
    title: 'Careers, Tech Roles & Pro Gear Party',
    theme: 'Jobs & Careers',
    category: 'Jobs & Careers',
    subcategory: 'All',
    host: 'metro_careers',
    hostAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    sharesCount: '410',
    timeStatus: 'LIVE NOW',
    badgeColor: 'bg-indigo-600',
    coverImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
  }
];

const DEPARTMENT_BUBBLES = [
  {
    name: 'Women',
    category: 'For Sale',
    subcategory: 'Clothing & Accessories',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Men',
    category: 'For Sale',
    subcategory: 'Clothing & Accessories',
    img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Electronics',
    category: 'For Sale',
    subcategory: 'Electronics & Audio',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Home & Decor',
    category: 'For Sale',
    subcategory: 'Furniture & Decor',
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Jobs & Careers',
    category: 'Jobs & Careers',
    subcategory: 'All',
    img: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Kids & Toys',
    category: 'For Sale',
    subcategory: 'Toys & Video Games',
    img: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Beauty',
    category: 'For Sale',
    subcategory: 'Beauty & Health',
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Local Services',
    category: 'Local Services',
    subcategory: 'All',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400&auto=format&fit=crop'
  }
];

const TRENDING_BRANDS = [
  'Apple',
  'Nike',
  'Lululemon',
  'Sony',
  'Patagonia',
  'Herman Miller',
  'West Elm',
  'Dell',
  'Chanel',
  'Levi\'s',
  'Bose',
  'Canon'
];

export const CategoryDirectory: React.FC = () => {
  const {
    currentCity,
    listings,
    navigateTo,
    setFilters
  } = usePenpe();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCatFilter, setSelectedCatFilter] = useState('All');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(prev => ({
      ...prev,
      searchQuery: searchQuery.trim(),
      category: selectedCatFilter
    }));
    navigateTo('browse');
  };

  const handleBrandClick = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      searchQuery: brand,
      category: 'All',
      subcategory: 'All'
    }));
    navigateTo('browse');
  };

  const handlePartyJoin = (party: typeof POSH_PARTIES[0]) => {
    setFilters(prev => ({
      ...prev,
      category: party.category,
      subcategory: party.subcategory,
      searchQuery: ''
    }));
    navigateTo('browse');
  };

  const handleBubbleClick = (bubble: typeof DEPARTMENT_BUBBLES[0]) => {
    setFilters(prev => ({
      ...prev,
      category: bubble.category,
      subcategory: bubble.subcategory,
      searchQuery: ''
    }));
    navigateTo('browse');
  };

  const featuredListings = listings.filter(l => l.isFeatured || l.isUrgent).slice(0, 4);
  const recentListings = listings.slice(0, 8);
  const jobListings = listings.filter(l => l.category === 'Jobs & Careers').slice(0, 4);

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Poshmark Signature Hero Showcase */}
      <div className="relative bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm overflow-hidden">
        {/* Subtle Decorative Backdrop Pattern */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-50/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-rose-50/30 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
          {/* PENPE Official Logo Emblem */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-rose-100 rounded-full blur-xs group-hover:bg-rose-200 transition duration-300"></div>
              <img
                src={penpeLogo}
                alt="PENPE Official Brand Logo"
                referrerPolicy="no-referrer"
                className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full object-contain p-1 bg-white shadow-md border-2 border-rose-200 transform group-hover:scale-105 transition-all duration-300"
              />
            </div>
          </div>

          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 text-[#7B112D] border border-rose-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#7B112D]" />
            <span>PENPE • Shop Closets, Careers & Local Deals</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tight text-slate-900 leading-tight uppercase">
            Shop Closets & <span className="text-[#7B112D]">Save Up to 70% Off</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-normal">
            Buy and sell fashion, tech, home decor, jobs, and community treasures in {currentCity}. Join virtual Posh Parties, share listings, and make offers.
          </p>

          {/* Poshmark Search Box */}
          <form onSubmit={handleSearchSubmit} className="pt-2">
            <div className="bg-slate-50 border border-slate-300 p-2 rounded-2xl sm:rounded-full shadow-xs flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto focus-within:border-[#7B112D] focus-within:ring-1 focus-within:ring-[#7B112D] transition-all">
              <select
                value={selectedCatFilter}
                onChange={(e) => setSelectedCatFilter(e.target.value)}
                className="bg-white text-slate-800 text-xs rounded-xl sm:rounded-l-full px-4 py-3 focus:outline-none border-b sm:border-b-0 sm:border-r border-slate-200 font-semibold cursor-pointer"
              >
                <option value="All">All Departments</option>
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>

              <div className="flex-1 relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder='Search by brand, item, or closet e.g. "Apple", "Nike", "Lululemon"'
                  className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-xs pl-10 pr-3 py-3 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#7B112D] hover:bg-[#620D23] text-white font-bold px-7 py-3 rounded-xl sm:rounded-full text-xs transition-all shadow-md flex items-center justify-center gap-2 transform active:scale-95"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => navigateTo('post-ad')}
              className="px-4 py-2 rounded-full bg-[#7B112D] hover:bg-[#620D23] text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell in My Closet</span>
            </button>
            <button
              onClick={() => {
                setFilters(prev => ({ ...prev, category: 'All', subcategory: 'All' }));
                navigateTo('browse');
              }}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
            >
              <span>Explore All Feed</span>
            </button>
            <button
              onClick={() => navigateTo('forums')}
              className="px-4 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-[#7B112D] font-bold text-xs transition-colors flex items-center gap-1.5 border border-rose-200"
            >
              <PartyPopper className="w-4 h-4 text-[#7B112D]" />
              <span>Join Live Parties</span>
            </button>
          </div>
        </div>
      </div>

      {/* Poshmark "Shop by Department" Circular Visual Rail */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#7B112D] dark:text-rose-400" />
              <span>Shop by Department</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Browse top categories across closets in {currentCity}
            </p>
          </div>
          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: 'All', subcategory: 'All' }));
              navigateTo('browse');
            }}
            className="text-xs text-[#7B112D] dark:text-rose-400 font-bold hover:underline"
          >
            See All →
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
          {DEPARTMENT_BUBBLES.map((bubble) => (
            <button
              key={bubble.name}
              onClick={() => handleBubbleClick(bubble)}
              className="group flex flex-col items-center text-center space-y-2 focus:outline-none"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden p-0.5 border-2 border-slate-200 dark:border-slate-700 group-hover:border-[#7B112D] dark:group-hover:border-rose-400 transition-all shadow-sm group-hover:scale-105">
                <img
                  src={bubble.img}
                  alt={bubble.name}
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#7B112D] dark:group-hover:text-rose-400 transition-colors line-clamp-1">
                {bubble.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Poshmark "Trending Brands" Filter Ticker */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 mr-2">
            <Tag className="w-3.5 h-3.5 text-[#7B112D]" />
            Trending Brands:
          </span>
          {TRENDING_BRANDS.map(brand => (
            <button
              key={brand}
              onClick={() => handleBrandClick(brand)}
              className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-[#7B112D] dark:hover:bg-slate-700 dark:hover:text-rose-400 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all border border-slate-200/80 dark:border-slate-700"
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Iconic Posh Parties Happening Now Section */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/40 text-[#7B112D] dark:text-rose-400 border border-rose-200 dark:border-rose-900">
              <PartyPopper className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  PENPE Parties Happening Now
                </h2>
                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400 text-[10px] font-black uppercase px-2 py-0.5 rounded-full animate-pulse">
                  <Radio className="w-2.5 h-2.5" />
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Join virtual shopping parties, share listings with attendees, and shop exclusive party discounts
              </p>
            </div>
          </div>

          <button
            onClick={() => navigateTo('forums')}
            className="text-xs text-[#7B112D] dark:text-rose-400 font-bold hover:underline"
          >
            All Parties Calendar →
          </button>
        </div>

        {/* Party Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POSH_PARTIES.map((party) => (
            <div
              key={party.id}
              onClick={() => handlePartyJoin(party)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer flex flex-col group"
            >
              <div className="h-36 relative overflow-hidden bg-slate-800">
                <img
                  src={party.coverImg}
                  alt={party.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute top-2.5 left-2.5">
                  <span className={`${party.badgeColor} text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full shadow`}>
                    {party.timeStatus}
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={party.hostAvatar}
                      alt={party.host}
                      className="w-5 h-5 rounded-full object-cover border border-white"
                    />
                    <span className="font-semibold text-[11px]">@{party.host}</span>
                  </div>
                  <span className="text-[11px] text-rose-200 font-bold">
                    {party.sharesCount} items
                  </span>
                </div>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#7B112D] dark:text-rose-400 uppercase tracking-wider block mb-1">
                    {party.theme}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-[#7B112D] dark:group-hover:text-rose-400 transition-colors line-clamp-1 mb-2">
                    {party.title}
                  </h3>
                </div>

                <button
                  className="w-full bg-[#FAF5F6] dark:bg-slate-800 hover:bg-[#7B112D] hover:text-white text-[#7B112D] dark:text-rose-400 font-bold text-xs py-2 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <PartyPopper className="w-3.5 h-3.5" />
                  <span>Join & Share</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Closets & Urgent Picks */}
      {featuredListings.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-rose-50 dark:bg-slate-800 text-[#7B112D] dark:text-rose-400 border border-rose-200 dark:border-slate-700">
                <Flame className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Featured Closets & Just Reduced
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Top verified sellers and price-drop items in {currentCity}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setFilters(prev => ({ ...prev, urgentOnly: true }));
                navigateTo('browse');
              }}
              className="text-xs text-[#7B112D] dark:text-rose-400 font-bold hover:underline"
            >
              See All Deals →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} viewMode="grid" />
            ))}
          </div>
        </div>
      )}

      {/* Hot Jobs & Illustrated Careers Showcase */}
      {jobListings.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-slate-800 text-amber-600 border border-amber-200 dark:border-slate-700">
                <Briefcase className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <span>Jobs & Careers Showcase</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                    Hiring Now
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tech, healthcare, culinary, trades, and creative roles in {currentCity}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setFilters(prev => ({ ...prev, category: 'Jobs & Careers', subcategory: 'All' }));
                navigateTo('browse');
              }}
              className="text-xs text-[#7B112D] dark:text-rose-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>View All Job Openings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {jobListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} viewMode="grid" />
            ))}
          </div>
        </div>
      )}

      {/* Main Categories & Departments Directory Matrix */}
      <div className="space-y-5 pt-2">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#7B112D] dark:text-rose-400" />
              <span>Explore All Departments & Subcategories</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Browse organized closets, services, and community listings
            </p>
          </div>

          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: 'All', subcategory: 'All' }));
              navigateTo('browse');
            }}
            className="text-xs text-[#7B112D] dark:text-rose-400 hover:underline font-bold"
          >
            Open Filter Grid →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-rose-300 dark:hover:border-rose-900"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-rose-50 dark:bg-slate-800 text-[#7B112D] dark:text-rose-400">
                      <ShoppingBag className="w-4 h-4 text-[#7B112D] dark:text-rose-400" />
                    </div>
                    <div>
                      <button
                        onClick={() => {
                          setFilters(prev => ({ ...prev, category: cat.name, subcategory: 'All' }));
                          navigateTo('browse');
                        }}
                        className="font-bold text-slate-900 dark:text-slate-100 text-sm hover:text-[#7B112D] dark:hover:text-rose-400 transition-colors text-left"
                      >
                        {cat.name}
                      </button>
                      <span className="text-[10px] text-slate-400 block">
                        {cat.subcategories.length} sub-departments
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setFilters(prev => ({ ...prev, category: cat.name, subcategory: 'All' }));
                      navigateTo('browse');
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#7B112D]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs">
                  {cat.subcategories.slice(0, 8).map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setFilters(prev => ({
                          ...prev,
                          category: cat.name,
                          subcategory: sub.name === 'All ' + cat.name ? 'All' : sub.name
                        }));
                        navigateTo('browse');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#FAF5F6] hover:text-[#7B112D] dark:hover:bg-slate-700 dark:hover:text-rose-400 text-[11px] font-medium transition-colors border border-slate-200/60 dark:border-slate-700"
                    >
                      {sub.name}
                    </button>
                  ))}
                  {cat.subcategories.length > 8 && (
                    <button
                      onClick={() => {
                        setFilters(prev => ({ ...prev, category: cat.name, subcategory: 'All' }));
                        navigateTo('browse');
                      }}
                      className="px-2 py-1 text-[11px] font-bold text-[#7B112D] dark:text-rose-400 hover:underline"
                    >
                      +{cat.subcategories.length - 8} more
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Updated today</span>
                <button
                  onClick={() => {
                    setFilters(prev => ({ ...prev, category: cat.name, subcategory: 'All' }));
                    navigateTo('browse');
                  }}
                  className="font-bold text-[#7B112D] dark:text-rose-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Shop {cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Poshmark Trust & Buyer Protection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-3 shadow-2xs">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-slate-800 text-[#7B112D] dark:text-rose-400 flex-shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#7B112D] dark:text-rose-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
              Posh Protect Guarantee
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Shop with confidence. If an item never arrives or isn’t as described, you’ll receive a 100% full refund.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-3 shadow-2xs">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-slate-800 text-[#7B112D] dark:text-rose-400 flex-shrink-0">
            <MessageCircle className="w-6 h-6 text-[#7B112D] dark:text-rose-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
              Social Shopping & Parties
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Connect with closet owners, bundle items for special shipping discounts, and join daily virtual theme parties.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-3 shadow-2xs">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-slate-800 text-[#7B112D] dark:text-rose-400 flex-shrink-0">
            <PlusCircle className="w-6 h-6 text-[#7B112D] dark:text-rose-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
              Sell in Less Than 60 Seconds
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Snap photos on your phone or laptop, set your price, and start selling. Zero listing fees to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
