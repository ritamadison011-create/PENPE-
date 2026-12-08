import React, { useState, useRef } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { CITIES } from '../data/categoriesData';
import penpeLogo from '../assets/images/penpe_official_logo_1789521085744.jpg';
import {
 Search,
 PlusCircle,
 MapPin,
 Heart,
 MessageSquare,
 LayoutDashboard,
 User,
 Shield,
 HelpCircle,
 Menu,
 X,
 Compass,
 MessageCircle,
 Sparkles,
 ChevronDown,
 Sun,
 Moon,
 Briefcase,
 Bell,
 ShoppingBag,
 PartyPopper,
 Flame,
 Check,
 LogIn,
 LogOut
} from 'lucide-react';

interface NavbarProps {
 onOpenCityModal: () => void;
}

interface DepartmentItem {
 name: string;
 category: string;
 subcategory: string;
 columns?: [string[], string[]];
}

const DEPARTMENTS: DepartmentItem[] = [
 { 
 name: 'All', 
 category: 'All', 
 subcategory: 'All' 
 },
 {
 name: 'Women',
 category: 'Women',
 subcategory: 'All',
 columns: [
 [
 'All Women',
 'Accessories',
 'Bags',
 'Dresses',
 'Intimates & Sleepwear',
 'Jackets & Coats',
 'Jeans',
 'Jewelry',
 'Makeup',
 'Pants & Jumpsuits'
 ],
 [
 'Shoes',
 'Shorts',
 'Skirts',
 'Sweaters',
 'Swim',
 'Tops',
 'Skincare',
 'Hair',
 'Bath & Body',
 'Other'
 ]
 ]
 },
 {
 name: 'Men',
 category: 'Men',
 subcategory: 'All',
 columns: [
 [
 'All Men',
 'Accessories',
 'Bags',
 'Jackets & Coats',
 'Jeans',
 'Pants',
 'Shirts'
 ],
 [
 'Shoes',
 'Shorts',
 'Suits & Blazers',
 'Sweaters',
 'Swim',
 'Underwear & Socks',
 'Grooming',
 'Other'
 ]
 ]
 },
 {
 name: 'Kids',
 category: 'Kids',
 subcategory: 'All',
 columns: [
 [
 'All Kids',
 'Girls Clothing',
 'Boys Clothing',
 'Baby & Toddler',
 'Shoes'
 ],
 [
 'Toys & Video Games',
 'Bath, Skin & Hair',
 'Feeding & Nursery',
 'Strollers & Gear',
 'Other'
 ]
 ]
 },
 {
 name: 'Home',
 category: 'Home',
 subcategory: 'All',
 columns: [
 [
 'All Home',
 'Accents & Decor',
 'Bedding',
 'Bath',
 'Dining & Entertaining'
 ],
 [
 'Kitchen',
 'Organization & Storage',
 'Furniture',
 'Lighting',
 'Other'
 ]
 ]
 },
 {
 name: 'Electronics',
 category: 'Electronics',
 subcategory: 'All',
 columns: [
 [
 'All Electronics',
 'Phones & Smartwatches',
 'Computers & Laptops',
 'Audio & Headphones'
 ],
 [
 'Cameras & Photography',
 'Video Games & Consoles',
 'Tech Accessories',
 'Other'
 ]
 ]
 },
 {
 name: 'Beauty',
 category: 'Beauty',
 subcategory: 'All',
 columns: [
 [
 'All Beauty',
 'Makeup',
 'Skincare',
 'Hair'
 ],
 [
 'Fragrance',
 'Bath & Body',
 'Beauty Tools',
 'Other'
 ]
 ]
 },
 {
 name: 'Pets',
 category: 'Local Services',
 subcategory: 'Pet Grooming & Dog Walking',
 columns: [
 [
 'All Pets',
 'Dog Supplies',
 'Cat Supplies',
 'Pet Beds & Furniture'
 ],
 [
 'Pet Apparel & Leashes',
 'Toys & Grooming',
 'Fish & Birds',
 'Other'
 ]
 ]
 },
 {
 name: 'Jobs & Careers',
 category: 'Jobs & Careers',
 subcategory: 'All',
 columns: [
 [
 'All Jobs',
 'Software, IT & Engineering',
 'Healthcare & Medical',
 'Skilled Trades & Construction'
 ],
 [
 'Food & Hospitality',
 'Admin & Office Support',
 'Marketing, PR & Design',
 'Education & Tutoring'
 ]
 ]
 },
 {
 name: 'Local Services',
 category: 'Local Services',
 subcategory: 'All',
 columns: [
 [
 'All Services',
 'Moving, Hauling & Delivery',
 'Handyman & Home Repair',
 'Automotive Repair & Detailing'
 ],
 [
 'Lessons, Music & Language',
 'Beauty & Wellness Services',
 'Pet Grooming & Dog Walking',
 'DJ, Event & Party Planning'
 ]
 ]
 },
 {
 name: '🎉 Posh Parties',
 category: 'Parties',
 subcategory: 'Live',
 columns: [
 [
 "Today's Live Parties",
 "Best in Jewelry Party",
 "Luxury Designer Showcase"
 ],
 [
 "Streetwear & Sneakers Party",
 "Everything Kids Party",
 "Host a Community Party"
 ]
 ]
 }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCityModal }) => {
 const {
 currentCity,
 activeView,
 navigateTo,
 favorites,
 messages,
 user,
 isAuthenticated,
 authReady,
 signInWithGoogle,
 signOutUser,
 filters,
 setFilters,
 addRecentSearch
 } = usePenpe();

 const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
 const [quickSearch, setQuickSearch] = useState('');
 const [selectedSearchCat, setSelectedSearchCat] = useState('All');
 const [userDropdownOpen, setUserDropdownOpen] = useState(false);
 const [activeDropdownDept, setActiveDropdownDept] = useState<DepartmentItem | null>(null);
 const hoverTimerRef = useRef<number | null>(null);

 const unreadMessagesCount = messages.filter(m => m.status === 'unread').length;

 const handleSearchSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!quickSearch.trim()) return;
 addRecentSearch(quickSearch.trim());
 setFilters(prev => ({
 ...prev,
 searchQuery: quickSearch.trim(),
 category: selectedSearchCat,
 subcategory: 'All'
 }));
 navigateTo('browse');
 setActiveDropdownDept(null);
 };

 const handleSubcategorySelect = (dept: DepartmentItem, subcategoryName: string) => {
 setActiveDropdownDept(null);
 if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
 
 if (dept.name === '🎉 Posh Parties') {
 navigateTo('forums');
 return;
 }

 const isAll = subcategoryName.startsWith('All ');
 setFilters(prev => ({
 ...prev,
 category: dept.category,
 subcategory: isAll ? 'All' : subcategoryName,
 searchQuery: ''
 }));
 navigateTo('browse');
 };

 const handleDepartmentClick = (dept: DepartmentItem) => {
 if (dept.name === '🎉 Posh Parties') {
 navigateTo('forums');
 setActiveDropdownDept(null);
 return;
 }
 
 // If user clicks on mobile or clicks tab, toggle or navigate
 if (activeDropdownDept?.name === dept.name) {
 // Toggle close
 setActiveDropdownDept(null);
 } else if (dept.columns && dept.columns.length > 0) {
 setActiveDropdownDept(dept);
 } else {
 setFilters(prev => ({
 ...prev,
 category: dept.category,
 subcategory: 'All',
 searchQuery: ''
 }));
 navigateTo('browse');
 setActiveDropdownDept(null);
 }
 };

 const isDeptActive = (dept: DepartmentItem) => {
 if (dept.name === 'All' && filters.category === 'All' && activeView === 'browse') return true;
 if (dept.name === 'Jobs & Careers' && filters.category === 'Jobs & Careers') return true;
 if (dept.name === 'Local Services' && filters.category === 'Local Services') return true;
 if (dept.name === '🎉 Posh Parties' && activeView === 'forums') return true;
 return filters.category === dept.category;
 };

 return (
 <header className="sticky top-0 z-40 bg-white text-slate-800 shadow-sm border-b border-slate-200 ">
 {/* Poshmark Top Promo & Utility Strip */}
 <div className="bg-[#FAF5F6] text-slate-600 text-[11px] py-1 px-4 sm:px-6 flex items-center justify-between border-b border-rose-100 ">
 <div className="flex items-center gap-3">
 <button
 onClick={onOpenCityModal}
 className="flex items-center gap-1.5 hover:text-[#7B112D] font-semibold transition-colors bg-white px-2.5 py-0.5 rounded-full border border-rose-200/80 shadow-2xs"
 >
 <MapPin className="w-3.5 h-3.5 text-[#7B112D] " />
 <span>{currentCity}</span>
 <ChevronDown className="w-3 h-3 text-slate-400" />
 </button>
 <span className="hidden md:inline text-rose-200 ">•</span>
 <span className="hidden md:inline text-slate-600 font-medium">
 Join the Party • Shop Curated Closets & Deals up to 70% Off
 </span>
 </div>

 <div className="flex items-center gap-4">
 <button
 onClick={() => navigateTo('safety')}
 className="hover:text-[#7B112D] flex items-center gap-1 transition-colors"
 >
 <Shield className="w-3 h-3 text-[#7B112D] " />
 <span className="hidden sm:inline">Posh Protect & Safety</span>
 </button>
 <button
 onClick={() => navigateTo('forums')}
 className="hover:text-[#7B112D] flex items-center gap-1 transition-colors"
 >
 <PartyPopper className="w-3 h-3 text-amber-500" />
 <span>Posh Parties</span>
 </button>
 </div>
 </div>

 {/* Main Poshmark Navigation Header */}
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
 {/* Brand Logo & Poshmark Typographic Setup */}
 <div className="flex items-center gap-3 flex-shrink-0">
 <button
 onClick={() => navigateTo('directory')}
 className="flex items-center gap-3 group text-left"
 >
 <div className="relative">
 <img
 src={penpeLogo}
 alt="PENPE Official Logo"
 referrerPolicy="no-referrer"
 className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-contain p-0.5 bg-white border-2 border-rose-200 shadow-sm group-hover:scale-105 group-hover:border-[#7B112D] transition-all"
 />
 <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#7B112D] rounded-full border-2 border-white flex items-center justify-center shadow-xs">
 <span className="text-[7px] font-black text-white leading-none">N</span>
 </div>
 </div>
 <div className="flex flex-col">
 <div className="flex items-baseline gap-1">
 <span className="font-sans text-2xl font-black tracking-wider text-[#7B112D] uppercase leading-none">
 PENPE
 </span>
 </div>
 <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase mt-0.5 font-semibold">
 Closets & Marketplace
 </span>
 </div>
 </button>
 </div>

 {/* Center Poshmark Wide Search Bar */}
 <form
 onSubmit={handleSearchSubmit}
 className="hidden md:flex items-center flex-1 max-w-2xl relative"
 >
 <div className="w-full bg-slate-50 border border-slate-300 rounded-full flex items-center overflow-hidden focus-within:border-[#7B112D] focus-within:ring-1 focus-within:ring-[#7B112D] transition-all shadow-inner">
 <select
 value={selectedSearchCat}
 onChange={(e) => setSelectedSearchCat(e.target.value)}
 className="bg-transparent text-slate-600 text-xs py-2 px-3.5 border-r border-slate-200 focus:outline-none font-medium cursor-pointer"
 >
 <option value="All">All Categories</option>
 <option value="For Sale">For Sale / Closets</option>
 <option value="Jobs & Careers">Jobs & Careers</option>
 <option value="Housing & Real Estate">Housing</option>
 <option value="Local Services">Services</option>
 </select>

 <div className="flex-1 relative flex items-center">
 <Search className="w-4 h-4 text-slate-400 absolute left-3" />
 <input
 type="text"
 value={quickSearch}
 onChange={(e) => setQuickSearch(e.target.value)}
 placeholder='Search for anything, brand, or closet...'
 className="w-full bg-transparent text-slate-900 placeholder-slate-400 pl-9 pr-4 py-2 text-xs focus:outline-none"
 />
 </div>

 <button
 type="submit"
 className="bg-[#7B112D] hover:bg-[#620D23] text-white px-5 py-2.5 text-xs font-bold transition-colors flex items-center gap-1"
 >
 <Search className="w-3.5 h-3.5" />
 <span className="hidden sm:inline">Search</span>
 </button>
 </div>
 </form>

 {/* Right Poshmark Action Controls */}
 <div className="hidden lg:flex items-center gap-3">
 {/* Sell on PENPE Primary Button (Signature Poshmark Burgundy Pill) */}
 <button
 onClick={() => navigateTo('post-ad')}
 className="bg-[#7B112D] hover:bg-[#640D23] text-white font-bold px-4.5 py-2 rounded-full text-xs flex items-center gap-1.5 shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5 active:scale-95"
 >
 <PlusCircle className="w-4 h-4" />
 <span>Sell on PENPE</span>
 </button>

 {/* Shop / Browse Direct Link */}
 <button
 onClick={() => {
 setFilters(prev => ({ ...prev, category: 'All', subcategory: 'All' }));
 navigateTo('browse');
 }}
 className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
 activeView === 'browse'
 ? 'bg-rose-50 text-[#7B112D] border border-rose-200 '
 : 'text-slate-600 hover:bg-slate-100 '
 }`}
 >
 <ShoppingBag className="w-4 h-4 text-[#7B112D] " />
 <span>Shop</span>
 </button>

 {/* Likes / Saved */}
 <button
 onClick={() => navigateTo('buyer-portal')}
 className={`p-2 rounded-full text-xs font-semibold flex items-center transition-colors relative ${
 activeView === 'buyer-portal'
 ? 'bg-rose-50 text-[#7B112D] '
 : 'text-slate-600 hover:bg-slate-100 '
 }`}
 title="My Likes"
 >
 <Heart className="w-5 h-5 text-rose-600" />
 {favorites.length > 0 && (
 <span className="absolute -top-1 -right-1 bg-[#7B112D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
 {favorites.length}
 </span>
 )}
 </button>

 {/* Messages Center */}
 <button
 onClick={() => navigateTo('messages')}
 className={`p-2 rounded-full text-xs font-semibold flex items-center transition-colors relative ${
 activeView === 'messages'
 ? 'bg-rose-50 text-[#7B112D] '
 : 'text-slate-600 hover:bg-slate-100 '
 }`}
 title="News & Inquiries"
 >
 <MessageSquare className="w-5 h-5 text-slate-600 " />
 {unreadMessagesCount > 0 && (
 <span className="absolute -top-1 -right-1 bg-[#7B112D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
 {unreadMessagesCount}
 </span>
 )}
 </button>

          {/* User Closet Profile Dropdown or Sign In */}
          {authReady && !isAuthenticated ? (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors border border-slate-200"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full object-cover border border-rose-200"
                />
                <span className="text-xs font-semibold text-slate-800 hidden xl:inline">
                  {user.name.split(' ')[0]}'s Closet
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 text-xs animate-fade-in">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email || `@${user.name.toLowerCase().replace(/\s+/g, '_')}`}</p>
                  </div>

                  <button
                    onClick={() => { navigateTo('seller-portal'); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-medium"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#7B112D]" />
                    <span>My Closet & Sales</span>
                  </button>

                  <button
                    onClick={() => { navigateTo('buyer-portal'); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-medium"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>My Likes ({favorites.length})</span>
                  </button>

                  <button
                    onClick={() => { navigateTo('messages'); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-medium"
                  >
                    <MessageSquare className="w-4 h-4 text-sky-500" />
                    <span>Messages ({messages.length})</span>
                  </button>

                  <button
                    onClick={() => { navigateTo('forums'); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-medium"
                  >
                    <PartyPopper className="w-4 h-4 text-amber-500" />
                    <span>Join Posh Parties</span>
                  </button>

                  <div className="border-t border-slate-100 my-1" />

                  <button
                    onClick={() => { signOutUser(); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-rose-50 flex items-center gap-2 text-rose-600 font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {authReady && !isAuthenticated && (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="px-2.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center gap-1"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          <button
            onClick={() => navigateTo('post-ad')}
            className="bg-[#7B112D] text-white font-bold px-3 py-1.5 rounded-full text-xs flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Sell</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

 {/* Poshmark Sub-Navigation Rail (Department Bar) */}
 <div 
 className="relative border-t border-b border-slate-200 bg-white shadow-2xs z-30"
 onMouseLeave={() => {
 hoverTimerRef.current = window.setTimeout(() => {
 setActiveDropdownDept(null);
 }, 250);
 }}
 onMouseEnter={() => {
 if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
 }}
 >
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 sm:gap-2 text-xs font-semibold text-slate-600 whitespace-nowrap overflow-x-auto no-scrollbar">
 {DEPARTMENTS.map(dept => {
 const active = isDeptActive(dept);
 const isHovered = activeDropdownDept?.name === dept.name;
 const hasSubcategories = dept.columns && dept.columns.length > 0;
 return (
 <div
 key={dept.name}
 className="relative shrink-0"
 onMouseEnter={() => {
 if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
 if (hasSubcategories) {
 setActiveDropdownDept(dept);
 } else {
 setActiveDropdownDept(null);
 }
 }}
 >
 <button
 type="button"
 onClick={() => handleDepartmentClick(dept)}
 className={`py-3 px-3.5 transition-colors flex items-center gap-1 text-[13px] relative font-medium ${
 active || isHovered
 ? 'text-slate-900 font-bold'
 : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 <span>{dept.name}</span>
 {/* Active/hovered solid underline matching the Poshmark website screenshot */}
 {(active || isHovered) && (
 <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-slate-900 rounded-full" />
 )}
 </button>
 </div>
 );
 })}
 </div>

 {/* Mega Filter Dropdown matching the user screenshot */}
 {activeDropdownDept && activeDropdownDept.columns && (
 <div 
 className="absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-xl z-50 animate-fade-in"
 onMouseEnter={() => {
 if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
 }}
 onMouseLeave={() => {
 hoverTimerRef.current = window.setTimeout(() => {
 setActiveDropdownDept(null);
 }, 250);
 }}
 >
 <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5">
 <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
 <div className="flex items-center gap-2">
 <span className="text-xs font-bold uppercase tracking-wider text-[#7B112D]">
 {activeDropdownDept.name} Department
 </span>
 <span className="text-xs text-slate-400">• Select a category filter to browse</span>
 </div>
 <button
 onClick={() => {
 handleSubcategorySelect(activeDropdownDept, `All ${activeDropdownDept.name}`);
 }}
 className="text-xs font-semibold text-[#7B112D] hover:underline"
 >
 View All {activeDropdownDept.name} &rarr;
 </button>
 </div>

 {/* 2 Columns of Subcategory Options exactly as depicted in the screenshot */}
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-2 max-w-xl">
 {/* Column 1 */}
 <div className="space-y-1.5">
 {activeDropdownDept.columns[0].map(item => {
 const isSelected = 
 (item === `All ${activeDropdownDept.name}` && filters.category === activeDropdownDept.category && filters.subcategory === 'All') ||
 (filters.category === activeDropdownDept.category && filters.subcategory === item);
 return (
 <button
 key={item}
 type="button"
 onClick={() => handleSubcategorySelect(activeDropdownDept, item)}
 className={`block w-full text-left text-[13px] py-1 transition-colors ${
 isSelected
 ? 'text-[#7B112D] font-bold'
 : 'text-slate-700 hover:text-[#7B112D] hover:font-medium'
 }`}
 >
 {item}
 </button>
 );
 })}
 </div>

 {/* Column 2 */}
 <div className="space-y-1.5">
 {activeDropdownDept.columns[1].map(item => {
 const isSelected = filters.category === activeDropdownDept.category && filters.subcategory === item;
 return (
 <button
 key={item}
 type="button"
 onClick={() => handleSubcategorySelect(activeDropdownDept, item)}
 className={`block w-full text-left text-[13px] py-1 transition-colors ${
 isSelected
 ? 'text-[#7B112D] font-bold'
 : 'text-slate-700 hover:text-[#7B112D] hover:font-medium'
 }`}
 >
 {item}
 </button>
 );
 })}
 </div>
 </div>
 </div>
 </div>
 )}
 </div>

 {/* Mobile Drawer Navigation */}
 {mobileMenuOpen && (
 <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 animate-fade-in shadow-lg">
 <form onSubmit={handleSearchSubmit} className="relative">
 <input
 type="text"
 value={quickSearch}
 onChange={(e) => setQuickSearch(e.target.value)}
 placeholder="Search for anything, brand, or closet..."
 className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 rounded-full pl-4 pr-10 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#7B112D]"
 />
 <button type="submit" className="absolute right-3.5 top-3 text-[#7B112D] ">
 <Search className="w-4 h-4" />
 </button>
 </form>

 <div className="grid grid-cols-2 gap-2 text-xs pt-2">
 <button
 onClick={() => { navigateTo('directory'); setMobileMenuOpen(false); }}
 className="bg-slate-50 p-2.5 rounded-xl flex items-center gap-2 text-slate-700 font-semibold border border-slate-200 "
 >
 <Compass className="w-4 h-4 text-[#7B112D]" />
 <span>Explore Closets</span>
 </button>

 <button
 onClick={() => { navigateTo('browse'); setMobileMenuOpen(false); }}
 className="bg-slate-50 p-2.5 rounded-xl flex items-center gap-2 text-slate-700 font-semibold border border-slate-200 "
 >
 <ShoppingBag className="w-4 h-4 text-[#7B112D]" />
 <span>Shop All Items</span>
 </button>

 <button
 onClick={() => {
 setFilters(prev => ({ ...prev, category: 'Jobs & Careers', subcategory: 'All' }));
 navigateTo('browse');
 setMobileMenuOpen(false);
 }}
 className="bg-rose-50 p-2.5 rounded-xl flex items-center gap-2 text-[#7B112D] font-semibold border border-rose-200 "
 >
 <Briefcase className="w-4 h-4 text-[#7B112D]" />
 <span>Jobs & Careers</span>
 </button>

 <button
 onClick={() => { navigateTo('seller-portal'); setMobileMenuOpen(false); }}
 className="bg-slate-50 p-2.5 rounded-xl flex items-center gap-2 text-slate-700 font-semibold border border-slate-200 "
 >
 <LayoutDashboard className="w-4 h-4 text-amber-500" />
 <span>Seller Closet</span>
 </button>

 <button
 onClick={() => { navigateTo('buyer-portal'); setMobileMenuOpen(false); }}
 className="bg-slate-50 p-2.5 rounded-xl flex items-center gap-2 text-slate-700 font-semibold border border-slate-200 "
 >
 <Heart className="w-4 h-4 text-rose-500" />
 <span>My Likes ({favorites.length})</span>
 </button>

 <button
 onClick={() => { navigateTo('messages'); setMobileMenuOpen(false); }}
 className="bg-slate-50 p-2.5 rounded-xl flex items-center gap-2 text-slate-700 font-semibold border border-slate-200 "
 >
 <MessageSquare className="w-4 h-4 text-sky-500" />
 <span>Messages</span>
 </button>

 <button
 onClick={() => { navigateTo('forums'); setMobileMenuOpen(false); }}
 className="col-span-2 bg-[#FAF5F6] p-2.5 rounded-xl flex items-center justify-center gap-2 text-[#7B112D] font-bold border border-rose-200 "
 >
 <PartyPopper className="w-4 h-4 text-[#7B112D]" />
 <span>Join Today's Posh Parties</span>
 </button>
 </div>
 </div>
 )}
 </header>
 );
};
