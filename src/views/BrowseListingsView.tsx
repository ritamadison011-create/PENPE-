import React, { useState, useMemo, useEffect } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { CATEGORIES } from '../data/categoriesData';
import { ListingCard } from '../components/ListingCard';
import {
 Search,
 Filter,
 Grid,
 List,
 Image as GalleryIcon,
 FileText,
 SlidersHorizontal,
 X,
 RotateCcw,
 Sparkles,
 Zap,
 MapPin,
 ArrowUpDown,
 History,
 Clock,
 Trash2,
 ChevronLeft,
 ChevronRight,
 Briefcase,
 ShoppingBag
} from 'lucide-react';

const ListingSkeletonCard: React.FC<{ viewMode: string }> = ({ viewMode }) => {
 if (viewMode === 'list') {
 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 animate-pulse shadow-sm">
 <div className="w-full sm:w-36 h-28 bg-slate-200 rounded-xl flex-shrink-0" />
 <div className="flex-1 space-y-2.5 py-1">
 <div className="flex justify-between items-center">
 <div className="h-4 bg-slate-200 rounded w-1/4" />
 <div className="h-4 bg-slate-200 rounded w-16" />
 </div>
 <div className="h-5 bg-slate-200 rounded w-3/4" />
 <div className="h-3 bg-slate-200 rounded w-1/2" />
 <div className="pt-2 flex justify-between">
 <div className="h-3 bg-slate-200 rounded w-1/3" />
 <div className="h-3 bg-slate-200 rounded w-12" />
 </div>
 </div>
 </div>
 );
 }

 if (viewMode === 'gallery') {
 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-3 animate-pulse space-y-2 shadow-sm">
 <div className="aspect-square bg-slate-200 rounded-xl w-full" />
 <div className="h-4 bg-slate-200 rounded w-2/3" />
 <div className="h-3 bg-slate-200 rounded w-1/2" />
 </div>
 );
 }

 if (viewMode === 'classic') {
 return (
 <div className="p-3 bg-white border-b border-slate-100 animate-pulse flex items-center justify-between gap-4">
 <div className="h-4 bg-slate-200 rounded w-2/3" />
 <div className="h-4 bg-slate-200 rounded w-20" />
 </div>
 );
 }

 // Default Grid Mode
 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-4 animate-pulse space-y-3.5 shadow-sm">
 <div className="aspect-[4/3] bg-slate-200 rounded-xl w-full" />
 <div className="flex justify-between items-center">
 <div className="h-6 bg-slate-200 rounded w-1/3" />
 <div className="h-5 bg-slate-200 rounded-full w-16" />
 </div>
 <div className="h-4 bg-slate-200 rounded w-4/5" />
 <div className="h-3 bg-slate-200 rounded w-2/3" />
 <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
 <div className="h-3 bg-slate-200 rounded w-1/3" />
 <div className="h-3 bg-slate-200 rounded w-12" />
 </div>
 </div>
 );
};

export const BrowseListingsView: React.FC = () => {
 const {
 listings,
 filters,
 setFilters,
 resetFilters,
 currentCity,
 recentSearches,
 addRecentSearch,
 clearRecentSearches,
 removeRecentSearch
 } = usePenpe();

 const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
 const [isLoading, setIsLoading] = useState(true);
 const [currentPage, setCurrentPage] = useState(1);
 const [pageSize, setPageSize] = useState(6);

 // Trigger brief loading skeleton effect on filter/search change and reset page
 useEffect(() => {
 setIsLoading(true);
 setCurrentPage(1);
 const timer = setTimeout(() => {
 setIsLoading(false);
 }, 280);
 return () => clearTimeout(timer);
 }, [
 filters.category,
 filters.subcategory,
 filters.searchQuery,
 filters.minPrice,
 filters.maxPrice,
 filters.condition,
 filters.hasImagesOnly,
 filters.urgentOnly,
 filters.sortBy,
 pageSize
 ]);

 // Filter Logic
 const filteredListings = useMemo(() => {
 return listings.filter(l => {
 // Category match
 if (filters.category !== 'All') {
 const catLower = filters.category.toLowerCase();
 const itemCatLower = (l.category || '').toLowerCase();
 const isFashionDept = ['women', 'men', 'kids', 'home', 'beauty', 'electronics', 'pets'].includes(catLower);
 
 let matchesCategory = false;
 if (itemCatLower === catLower) {
 matchesCategory = true;
 } else if (catLower === 'for sale') {
 matchesCategory = ['for sale', 'women', 'men', 'kids', 'home', 'electronics', 'beauty'].includes(itemCatLower);
 } else if (isFashionDept && itemCatLower === 'for sale') {
 // If the item is marked as For Sale, see if subcategory or title matches department
 const sub = (l.subcategory || '').toLowerCase();
 const title = l.title.toLowerCase();
 if (catLower === 'women' && (sub.includes('clothing') || sub.includes('jewelry') || sub.includes('beauty') || title.includes('dress') || title.includes('women') || title.includes('bag') || title.includes('chanel') || title.includes('reformation') || title.includes('gucci') || title.includes('tiffany') || title.includes('lululemon'))) {
 matchesCategory = true;
 } else if (catLower === 'men' && (sub.includes('clothing') || title.includes('men') || title.includes('nike') || title.includes('patagonia') || title.includes('jacket') || title.includes('sweater'))) {
 matchesCategory = true;
 } else if (catLower === 'kids' && (sub.includes('toys') || title.includes('kid') || title.includes('baby'))) {
 matchesCategory = true;
 } else if (catLower === 'home' && (sub.includes('furniture') || sub.includes('decor') || title.includes('home') || title.includes('chair') || title.includes('table') || title.includes('sofa') || title.includes('bed') || title.includes('lamp'))) {
 matchesCategory = true;
 } else if (catLower === 'electronics' && (sub.includes('electronics') || sub.includes('computers') || sub.includes('photo') || title.includes('camera') || title.includes('sony') || title.includes('macbook') || title.includes('phone'))) {
 matchesCategory = true;
 } else if (catLower === 'beauty' && (sub.includes('beauty') || title.includes('hair') || title.includes('dyson') || title.includes('skin'))) {
 matchesCategory = true;
 }
 }
 if (!matchesCategory) {
 return false;
 }
 }

 // Subcategory match
 if (filters.subcategory !== 'All') {
 const subLower = filters.subcategory.toLowerCase();
 const itemSubLower = (l.subcategory || '').toLowerCase();
 const itemTitleLower = l.title.toLowerCase();
 const itemDescLower = l.description.toLowerCase();
 
 // Match exact or substring, or common clothing terms
 const matchesSub = 
 itemSubLower === subLower || 
 itemSubLower.includes(subLower) || 
 subLower.includes(itemSubLower) ||
 itemTitleLower.includes(subLower) ||
 (subLower === 'dresses' && (itemTitleLower.includes('dress') || itemDescLower.includes('dress'))) ||
 (subLower === 'shoes' && (itemTitleLower.includes('shoe') || itemTitleLower.includes('sneaker') || itemTitleLower.includes('mule') || itemTitleLower.includes('boot'))) ||
 (subLower === 'bags' && (itemTitleLower.includes('bag') || itemTitleLower.includes('purse') || itemTitleLower.includes('tote') || itemTitleLower.includes('flap'))) ||
 (subLower === 'jackets & coats' && (itemTitleLower.includes('jacket') || itemTitleLower.includes('coat') || itemTitleLower.includes('puffer'))) ||
 (subLower === 'jewelry' && (itemTitleLower.includes('jewelry') || itemTitleLower.includes('bracelet') || itemTitleLower.includes('necklace') || itemTitleLower.includes('ring'))) ||
 (subLower === 'sweaters' && (itemTitleLower.includes('sweater') || itemTitleLower.includes('pullover') || itemTitleLower.includes('cardigan') || itemTitleLower.includes('fleece'))) ||
 (subLower === 'pants & jumpsuits' && (itemTitleLower.includes('pant') || itemTitleLower.includes('jumpsuit') || itemTitleLower.includes('trouser') || itemTitleLower.includes('legging'))) ||
 (subLower === 'hair' && (itemTitleLower.includes('hair') || itemTitleLower.includes('dyson') || itemTitleLower.includes('airwrap'))) ||
 (subLower === 'skincare' && (itemTitleLower.includes('skin') || itemTitleLower.includes('serum') || itemTitleLower.includes('cream'))) ||
 itemDescLower.includes(subLower);
 
 if (!matchesSub) {
 return false;
 }
 }

 // Search Query
 if (filters.searchQuery) {
 const q = filters.searchQuery.toLowerCase();
 const titleMatch = l.title.toLowerCase().includes(q);
 const descMatch = l.description.toLowerCase().includes(q);
 const locationMatch = l.location.toLowerCase().includes(q);
 const categoryMatch = l.category.toLowerCase().includes(q);
 if (!titleMatch && !descMatch && !locationMatch && !categoryMatch) {
 return false;
 }
 }

 // Price Range
 if (l.price < filters.minPrice) return false;
 if (filters.maxPrice > 0 && l.price > filters.maxPrice) return false;

 // Condition
 if (filters.condition !== 'All' && l.condition !== filters.condition) {
 return false;
 }

 // Photos Only
 if (filters.hasImagesOnly && l.images.length === 0) return false;

 // Urgent Only
 if (filters.urgentOnly && !l.isUrgent) return false;

 return true;
 }).sort((a, b) => {
 if (filters.sortBy === 'price-low') return a.price - b.price;
 if (filters.sortBy === 'price-high') return b.price - a.price;
 if (filters.sortBy === 'popular') return b.viewsCount - a.viewsCount;
 // Default newest
 return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
 });
 }, [listings, filters]);

 const activeSubcategoryList = useMemo(() => {
 if (filters.category === 'All') return [];
 const cat = CATEGORIES.find(c => c.name === filters.category);
 return cat ? cat.subcategories : [];
 }, [filters.category]);

 const totalPages = Math.max(1, Math.ceil(filteredListings.length / pageSize));
 const paginatedListings = useMemo(() => {
 const start = (currentPage - 1) * pageSize;
 return filteredListings.slice(start, start + pageSize);
 }, [filteredListings, currentPage, pageSize]);

 return (
 <div className="space-y-6 pb-12 animate-fade-in">
 {/* Top Breadcrumb & Active Filter Bar */}
 <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
 <div>
 <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
 <span className="font-semibold text-slate-800 ">{currentCity}</span>
 <span>/</span>
 <span className="text-amber-600 font-bold">{filters.category}</span>
 {filters.subcategory !== 'All' && (
 <>
 <span>/</span>
 <span>{filters.subcategory}</span>
 </>
 )}
 </div>
 <h1 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
 <span>Marketplace Classifieds</span>
 <span className="text-xs font-mono font-normal text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
 {filteredListings.length} listings found
 </span>
 {totalPages > 1 && (
 <span className="text-xs font-semibold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-md">
 Page {currentPage} of {totalPages}
 </span>
 )}
 </h1>
 </div>

 {/* View Mode & Sort Controls */}
 <div className="flex items-center gap-3 self-end md:self-auto">
 {/* View Switcher buttons */}
 <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200 ">
 <button
 onClick={() => setFilters(prev => ({ ...prev, viewMode: 'grid' }))}
 className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
 filters.viewMode === 'grid'
 ? 'bg-[#7B112D] text-white font-bold shadow'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 title="Grid View"
 >
 <Grid className="w-4 h-4" />
 </button>

 <button
 onClick={() => setFilters(prev => ({ ...prev, viewMode: 'list' }))}
 className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
 filters.viewMode === 'list'
 ? 'bg-[#7B112D] text-white font-bold shadow'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 title="List View"
 >
 <List className="w-4 h-4" />
 </button>

 <button
 onClick={() => setFilters(prev => ({ ...prev, viewMode: 'gallery' }))}
 className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
 filters.viewMode === 'gallery'
 ? 'bg-[#7B112D] text-white font-bold shadow'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 title="Gallery View"
 >
 <GalleryIcon className="w-4 h-4" />
 </button>

 <button
 onClick={() => setFilters(prev => ({ ...prev, viewMode: 'classic' }))}
 className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
 filters.viewMode === 'classic'
 ? 'bg-[#7B112D] text-white font-bold shadow'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 title="Classic View"
 >
 <FileText className="w-4 h-4" />
 </button>
 </div>

 {/* Sort Dropdown */}
 <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
 <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
 <select
 value={filters.sortBy}
 onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
 className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer"
 >
 <option value="newest">Just Shared / Newest</option>
 <option value="price-low">Price: Low to High</option>
 <option value="price-high">Price: High to Low</option>
 <option value="popular">Most Liked / Popular</option>
 </select>
 </div>

 <button
 onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
 className="md:hidden bg-[#7B112D] text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1"
 >
 <Filter className="w-4 h-4" />
 <span>Filters</span>
 </button>
 </div>
 </div>

 {/* Quick Category Filter Bar */}
 <div className="space-y-2">
 <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
 {[
 { name: 'All', icon: null, badge: null },
 { name: 'Women', icon: ShoppingBag, badge: 'Popular' },
 { name: 'Men', icon: null, badge: null },
 { name: 'Kids', icon: null, badge: null },
 { name: 'Home', icon: null, badge: null },
 { name: 'Beauty', icon: Sparkles, badge: null },
 { name: 'Jobs & Careers', icon: Briefcase, badge: 'Hiring' },
 { name: 'Local Services', icon: null, badge: null },
 { name: 'For Sale', icon: null, badge: null },
 { name: 'Housing & Real Estate', icon: null, badge: null },
 { name: 'Community', icon: null, badge: null }
 ].map(cat => {
 const Icon = cat.icon;
 const isActive = filters.category === cat.name;
 return (
 <button
 key={cat.name}
 onClick={() => {
 setFilters(prev => ({ ...prev, category: cat.name, subcategory: 'All' }));
 }}
 className={`px-3.5 py-2 rounded-xl font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
 isActive
 ? 'bg-[#7B112D] text-white shadow-md font-bold'
 : 'bg-white text-slate-700 hover:bg-rose-50 hover:text-[#7B112D] border border-slate-200'
 }`}
 >
 {Icon && <Icon className="w-3.5 h-3.5" />}
 <span>{cat.name}</span>
 {cat.badge && (
 <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-rose-100 text-[#7B112D]'}`}>
 {cat.badge}
 </span>
 )}
 </button>
 );
 })}
 </div>

 {/* Subcategory Filter Pills matching selected Department */}
 {activeSubcategoryList.length > 0 && (
 <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs bg-slate-50/80 p-2 rounded-xl border border-slate-100">
 <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 pl-1 pr-1 shrink-0">
 {filters.category}:
 </span>
 <button
 onClick={() => setFilters(prev => ({ ...prev, subcategory: 'All' }))}
 className={`px-3 py-1 rounded-lg font-medium transition-all shrink-0 ${
 filters.subcategory === 'All'
 ? 'bg-slate-900 text-white font-bold shadow-xs'
 : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-slate-900'
 }`}
 >
 All {filters.category}
 </button>
 {activeSubcategoryList.map(sub => {
 // skip redundant all- category
 if (sub.name.toLowerCase().startsWith('all ')) return null;
 const isSubActive = filters.subcategory.toLowerCase() === sub.name.toLowerCase();
 return (
 <button
 key={sub.id}
 onClick={() => setFilters(prev => ({ ...prev, subcategory: sub.name }))}
 className={`px-3 py-1 rounded-lg font-medium transition-all shrink-0 whitespace-nowrap ${
 isSubActive
 ? 'bg-[#7B112D] text-white font-bold shadow-xs'
 : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#7B112D]'
 }`}
 >
 {sub.name}
 </button>
 );
 })}
 </div>
 )}
 </div>

 {/* Main Grid with Sidebar Filter Panel */}
 <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
 {/* Left Filter Sidebar */}
 <div className={`md:block space-y-6 ${mobileFilterOpen ? 'block' : 'hidden'}`}>
 <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
 <div className="flex items-center justify-between border-b border-slate-100 pb-3">
 <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
 <SlidersHorizontal className="w-4 h-4 text-[#7B112D] " />
 <span>Closet Filters</span>
 </h3>
 <button
 onClick={resetFilters}
 className="text-[11px] text-[#7B112D] hover:underline flex items-center gap-1 font-semibold"
 >
 <RotateCcw className="w-3 h-3" />
 <span>Reset</span>
 </button>
 </div>

 {/* Keyword Search */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-slate-700 ">
 Keyword Search
 </label>
 <form
 onSubmit={(e) => {
 e.preventDefault();
 if (filters.searchQuery.trim()) {
 addRecentSearch(filters.searchQuery.trim());
 }
 }}
 className="relative"
 >
 <input
 type="text"
 value={filters.searchQuery}
 onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
 onKeyDown={(e) => {
 if (e.key === 'Enter' && filters.searchQuery.trim()) {
 addRecentSearch(filters.searchQuery.trim());
 }
 }}
 placeholder="e.g. Sofa, Honda, M2..."
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-400 "
 />
 {filters.searchQuery && (
 <button
 type="button"
 onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
 className="absolute right-2 top-2 text-slate-400 hover:text-slate-600"
 >
 <X className="w-4 h-4" />
 </button>
 )}
 </form>
 </div>

 {/* Category Select */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-slate-700 ">
 Category
 </label>
 <select
 value={filters.category}
 onChange={(e) =>
 setFilters(prev => ({ ...prev, category: e.target.value, subcategory: 'All' }))
 }
 className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs font-medium focus:outline-none"
 >
 <option value="All">All Categories</option>
 {CATEGORIES.map(c => (
 <option key={c.id} value={c.name}>{c.name}</option>
 ))}
 </select>
 </div>

 {/* Subcategory Select (If category selected) */}
 {activeSubcategoryList.length > 0 && (
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-slate-700 ">
 Subcategory
 </label>
 <select
 value={filters.subcategory}
 onChange={(e) => setFilters(prev => ({ ...prev, subcategory: e.target.value }))}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs font-medium focus:outline-none"
 >
 <option value="All">All Subcategories</option>
 {activeSubcategoryList.map(s => (
 <option key={s.id} value={s.name}>{s.name}</option>
 ))}
 </select>
 </div>
 )}

 {/* Price Range Inputs */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-slate-700 ">
 Price Range ($)
 </label>
 <div className="grid grid-cols-2 gap-2">
 <input
 type="number"
 placeholder="Min $"
 value={filters.minPrice || ''}
 onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) || 0 }))}
 className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs focus:outline-none"
 />
 <input
 type="number"
 placeholder="Max $"
 value={filters.maxPrice === 100000 ? '' : filters.maxPrice}
 onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) || 100000 }))}
 className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs focus:outline-none"
 />
 </div>
 </div>

 {/* Item Condition */}
 <div className="space-y-1.5">
 <label className="text-xs font-bold text-slate-700 ">
 Item Condition
 </label>
 <select
 value={filters.condition}
 onChange={(e) => setFilters(prev => ({ ...prev, condition: e.target.value }))}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs font-medium focus:outline-none"
 >
 <option value="All">All Conditions</option>
 <option value="New">Brand New</option>
 <option value="Like New">Like New</option>
 <option value="Good">Good Condition</option>
 <option value="Fair">Fair / Usable</option>
 <option value="For Parts / Salvage">For Parts / Salvage</option>
 </select>
 </div>

 {/* Checkbox Toggles */}
 <div className="space-y-2.5 pt-2 border-t border-slate-100 ">
 <label className="flex items-center gap-2 text-xs text-slate-700 font-semibold cursor-pointer">
 <input
 type="checkbox"
 checked={filters.hasImagesOnly}
 onChange={(e) => setFilters(prev => ({ ...prev, hasImagesOnly: e.target.checked }))}
 className="rounded text-emerald-500 focus:ring-emerald-400"
 />
 <span>Has Photos Only</span>
 </label>

 <label className="flex items-center gap-2 text-xs text-slate-700 font-semibold cursor-pointer">
 <input
 type="checkbox"
 checked={filters.urgentOnly}
 onChange={(e) => setFilters(prev => ({ ...prev, urgentOnly: e.target.checked }))}
 className="rounded text-emerald-500 focus:ring-emerald-400"
 />
 <span className="flex items-center gap-1 text-rose-500 font-bold">
 <Zap className="w-3.5 h-3.5 fill-rose-500" />
 Urgent / Price Dropped
 </span>
 </label>
 </div>
 </div>

 {/* Recent Searches Sidebar Panel */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
 <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
 <h4 className="font-serif font-bold text-slate-900 text-xs flex items-center gap-1.5">
 <History className="w-3.5 h-3.5 text-emerald-500" />
 <span>Recent Searches</span>
 </h4>
 {recentSearches.length > 0 && (
 <button
 onClick={clearRecentSearches}
 className="text-[10px] text-slate-400 hover:text-rose-500 font-medium transition-colors flex items-center gap-1"
 title="Clear search history"
 >
 <Trash2 className="w-3 h-3" />
 <span>Clear</span>
 </button>
 )}
 </div>

 {recentSearches.length === 0 ? (
 <p className="text-[11px] text-slate-400 italic py-1">
 No recent search queries saved yet.
 </p>
 ) : (
 <div className="flex flex-wrap gap-1.5 pt-1">
 {recentSearches.map((query, idx) => (
 <div
 key={`${query}-${idx}`}
 className="group flex items-center gap-1 bg-slate-100 text-slate-700 hover:bg-emerald-500/10 hover:text-emerald-600 border border-slate-200 rounded-xl px-2.5 py-1 text-xs font-medium transition-all shadow-sm"
 >
 <button
 onClick={() => {
 setFilters(prev => ({ ...prev, searchQuery: query }));
 addRecentSearch(query);
 }}
 className="flex items-center gap-1.5 text-left"
 >
 <Clock className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 flex-shrink-0" />
 <span className="truncate max-w-[120px] font-medium">{query}</span>
 </button>
 <button
 onClick={(e) => {
 e.stopPropagation();
 removeRecentSearch(query);
 }}
 className="text-slate-400 hover:text-rose-500 p-0.5 rounded transition-colors ml-0.5"
 title="Remove search query"
 >
 <X className="w-3 h-3" />
 </button>
 </div>
 ))}
 </div>
 )}
 </div>
 </div>

 {/* Right Listings Results Grid */}
 <div className="md:col-span-3 space-y-4">
 {isLoading ? (
 <div
 className={
 filters.viewMode === 'classic'
 ? 'bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100 shadow-sm'
 : filters.viewMode === 'list'
 ? 'space-y-4'
 : filters.viewMode === 'gallery'
 ? 'grid grid-cols-2 sm:grid-cols-3 gap-4'
 : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
 }
 >
 {[1, 2, 3, 4, 5, 6].map(i => (
 <ListingSkeletonCard key={i} viewMode={filters.viewMode} />
 ))}
 </div>
 ) : filteredListings.length === 0 ? (
 <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4 shadow-sm">
 <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
 <Search className="w-8 h-8" />
 </div>
 <h3 className="text-lg font-serif font-bold text-slate-900 ">
 No Classified Ads Found
 </h3>
 <p className="text-xs text-slate-500 max-w-sm mx-auto">
 We couldn't find any listings matching your search parameters. Try clearing some filters or searching for broader terms.
 </p>
 <button
 onClick={resetFilters}
 className="px-5 py-2.5 bg-[#7B112D] hover:bg-[#620D23] text-white font-bold rounded-full text-xs shadow transition-colors inline-flex items-center gap-2"
 >
 <RotateCcw className="w-4 h-4" />
 <span>Reset All Filters</span>
 </button>
 </div>
 ) : (
 <div
 className={
 filters.viewMode === 'classic'
 ? 'bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100 shadow-sm'
 : filters.viewMode === 'list'
 ? 'space-y-4'
 : filters.viewMode === 'gallery'
 ? 'grid grid-cols-2 sm:grid-cols-3 gap-4'
 : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
 }
 >
 {paginatedListings.map(listing => (
 <ListingCard
 key={listing.id}
 listing={listing}
 viewMode={filters.viewMode}
 />
 ))}
 </div>
 )}

 {/* Pagination Controls Bar */}
 {!isLoading && filteredListings.length > 0 && totalPages > 1 && (
 <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
 <div className="text-xs text-slate-500 ">
 Showing <span className="font-bold text-slate-900 ">{(currentPage - 1) * pageSize + 1}</span> to{' '}
 <span className="font-bold text-slate-900 ">
 {Math.min(currentPage * pageSize, filteredListings.length)}
 </span>{' '}
 of <span className="font-bold text-slate-900 ">{filteredListings.length}</span> ads
 </div>

 {/* Page Buttons */}
 <div className="flex items-center gap-1.5">
 <button
 onClick={() => {
 setCurrentPage(p => Math.max(1, p - 1));
 window.scrollTo({ top: 140, behavior: 'smooth' });
 }}
 disabled={currentPage === 1}
 className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors flex items-center gap-1"
 >
 <ChevronLeft className="w-3.5 h-3.5" />
 <span>Prev</span>
 </button>

 <div className="flex items-center gap-1">
 {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
 <button
 key={page}
 onClick={() => {
 setCurrentPage(page);
 window.scrollTo({ top: 140, behavior: 'smooth' });
 }}
 className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${
 currentPage === page
 ? 'bg-[#7B112D] text-white shadow-sm'
 : 'border border-slate-200 text-slate-600 hover:bg-slate-100 '
 }`}
 >
 {page}
 </button>
 ))}
 </div>

 <button
 onClick={() => {
 setCurrentPage(p => Math.min(totalPages, p + 1));
 window.scrollTo({ top: 140, behavior: 'smooth' });
 }}
 disabled={currentPage === totalPages}
 className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors flex items-center gap-1"
 >
 <span>Next</span>
 <ChevronRight className="w-3.5 h-3.5" />
 </button>
 </div>

 {/* Page size toggle */}
 <div className="flex items-center gap-1 text-xs text-slate-500">
 <span>Show:</span>
 {[6, 9, 12].map(size => (
 <button
 key={size}
 onClick={() => setPageSize(size)}
 className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
 pageSize === size
 ? 'bg-[#7B112D] text-white'
 : 'text-slate-500 hover:text-slate-900 '
 }`}
 >
 {size}
 </button>
 ))}
 </div>
 </div>
 )}
 </div>
 </div>
 </div>
 );
};
