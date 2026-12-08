import React, { useState } from 'react';
import { usePenpe } from '../context/PenpeContext';
import { CATEGORIES } from '../data/categoriesData';
import { ListingCondition } from '../types';
import {
  PlusCircle,
  Image as ImageIcon,
  DollarSign,
  MapPin,
  Tag,
  CheckCircle,
  Eye,
  Sparkles,
  Zap,
  Trash2,
  Plus,
  ArrowRight,
  LogIn
} from 'lucide-react';

export const PostListingView: React.FC = () => {
  const {
    addListing,
    navigateTo,
    currentCity,
    showToast,
    isAuthenticated,
    signInWithGoogle
  } = usePenpe();

  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [subcategory, setSubcategory] = useState(CATEGORIES[0].subcategories[0]?.name || 'General');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [condition, setCondition] = useState<ListingCondition>('Good');
  const [location, setLocation] = useState('Manhattan / SoHo');
  const [zipCode, setZipCode] = useState('10012');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'
  ]);
  const [isUrgent, setIsUrgent] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [hasDelivery, setHasDelivery] = useState(true);

  // Dynamic Key-Value attributes
  const [attributes, setAttributes] = useState<{ label: string; value: string }[]>([
    { label: 'Brand', value: 'Original' }
  ]);

  const activeSubcats = CATEGORIES.find(c => c.name === category)?.subcategories || [];

  const handleAddImage = () => {
    if (!imageUrl.trim()) return;
    setImages(prev => [...prev, imageUrl.trim()]);
    setImageUrl('');
  };

  const handleRemoveImage = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleAddAttribute = () => {
    setAttributes(prev => [...prev, { label: '', value: '' }]);
  };

  const handleAttributeChange = (idx: number, field: 'label' | 'value', val: string) => {
    setAttributes(prev => {
      const copy = [...prev];
      copy[idx][field] = val;
      return copy;
    });
  };

  const handleRemoveAttribute = (idx: number) => {
    setAttributes(prev => prev.filter((_, i) => i !== idx));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      const signedInUser = await signInWithGoogle();
      if (!signedInUser) return;
    }

    if (title.trim().length < 3 || description.trim().length < 5) {
      showToast('Please provide a title (3+ chars) and description (5+ chars).', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await addListing({
        title: title.trim(),
        price: price === '' ? 0 : Number(price),
        category,
        subcategory,
        location: location.trim(),
        description: description.trim(),
        images:
          images.length > 0
            ? images
            : [
                'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'
              ],
        condition,
        attributes: attributes.filter((a) => a.label.trim() && a.value.trim()),
        isFeatured,
        isUrgent,
        hasDelivery,
        city: currentCity
      });

      if (created) {
        navigateTo('seller-portal');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[#7B112D] border border-rose-200 text-xs font-semibold mb-2">
            <PlusCircle className="w-3.5 h-3.5 text-[#7B112D]" />
            <span>Seller Closet • Post to PENPE Marketplace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            List an Item in Your Closet
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            List fashion, electronics, home goods, or vehicles for buyers in {currentCity}
          </p>
        </div>

        {!isAuthenticated && (
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-full text-xs flex items-center gap-2 shrink-0 shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google to Publish</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Category & Basic Info */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center">1</span>
            <span>Category & Title</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Primary Category
              </label>
              <select
                value={category}
                onChange={(e) => {
                  const newCat = e.target.value;
                  setCategory(newCat);
                  const subcats = CATEGORIES.find(c => c.name === newCat)?.subcategories || [];
                  setSubcategory(subcats[0]?.name || 'General');
                }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Subcategory
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
              >
                {activeSubcats.map(s => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Listing Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='e.g. "2023 Sony Alpha A7 camera body - like new condition"'
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Asking Price ($) [0 for Free]
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="0"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Item Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ListingCondition)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
              >
                <option value="New">Brand New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="For Parts / Salvage">For Parts / Salvage</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Neighborhood / ZIP Code
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. SoHo / 10012"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-medium dark:text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Description & Specifications */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center">2</span>
            <span>Item Details & Custom Attributes</span>
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Detailed Seller Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the condition, history, included accessories, reason for selling, and pickup preferences..."
              rows={5}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:border-amber-400"
              required
            />
          </div>

          {/* Key-Value Specs Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Custom Specifications (e.g., Brand, Year, RAM)
              </label>
              <button
                type="button"
                onClick={handleAddAttribute}
                className="text-xs text-amber-500 hover:underline font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Spec</span>
              </button>
            </div>

            <div className="space-y-2">
              {attributes.map((attr, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={attr.label}
                    onChange={(e) => handleAttributeChange(idx, 'label', e.target.value)}
                    placeholder="Spec Name (e.g. Brand)"
                    className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-xs dark:text-white"
                  />
                  <input
                    type="text"
                    value={attr.value}
                    onChange={(e) => handleAttributeChange(idx, 'value', e.target.value)}
                    placeholder="Value (e.g. Apple)"
                    className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-xs dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveAttribute(idx)}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Photos Upload */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center">3</span>
            <span>Listing Photos</span>
          </h3>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Enter Image URL (e.g. https://images.unsplash.com/...)"
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs dark:text-white"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold"
              >
                Add Image
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-video bg-slate-800 rounded-xl overflow-hidden border border-slate-700 group">
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-md opacity-80 hover:opacity-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step 4: Promotion & Submit */}
        <div className="bg-[#FAF5F6] border border-rose-200 rounded-3xl p-6 sm:p-8 shadow-sm text-slate-900 space-y-6">
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-[#7B112D]">Listing Highlights & Options</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex items-center gap-2 p-3 rounded-xl bg-white border border-rose-200/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="rounded text-[#7B112D] focus:ring-[#7B112D]"
                />
                <span className="font-bold flex items-center gap-1 text-rose-600">
                  <Zap className="w-3.5 h-3.5" />
                  Tag as "Urgent / Priced to Move"
                </span>
              </label>

              <label className="flex items-center gap-2 p-3 rounded-xl bg-white border border-rose-200/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-[#7B112D] focus:ring-[#7B112D]"
                />
                <span className="font-bold flex items-center gap-1 text-amber-600">
                  <Sparkles className="w-3.5 h-3.5" />
                  Highlight as "Featured Listing"
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#7B112D] hover:bg-[#620D23] disabled:opacity-50 text-white font-bold py-4 rounded-full text-sm shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <CheckCircle className="w-5 h-5" />
            <span>{isSubmitting ? 'Publishing to PENPE...' : 'Publish Ad Live to PENPE Marketplace'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
