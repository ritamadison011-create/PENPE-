import React, { useState } from 'react';
import { usePenpe } from '../context/PenpeContext';
import {
  MessageCircle,
  PlusCircle,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  Search,
  User,
  Clock
} from 'lucide-react';

export const ForumsView: React.FC = () => {
  const { forumPosts, addForumPost, currentCity, isAuthenticated, signInWithGoogle } = usePenpe();
  const [activeCategory, setActiveCategory] = useState('All');
  const [showNewTopicModal, setShowNewTopicModal] = useState(false);
  const [newTopicCategory, setNewTopicCategory] = useState('Local News & Events');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicContent, setNewTopicContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const categories = [
    'All',
    'Local News & Events',
    'Housing & Renters',
    'Tech & Electronics',
    'Musicians & Artists',
    'Gigs & Freelance'
  ];

  const filteredPosts = forumPosts.filter(
    p => activeCategory === 'All' || p.category === activeCategory
  );

  const handleSubmitTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim() || !newTopicContent.trim()) return;

    if (!isAuthenticated) {
      const signedIn = await signInWithGoogle();
      if (!signedIn) return;
    }

    setIsPosting(true);
    try {
      const ok = await addForumPost(
        newTopicCategory,
        newTopicTitle.trim(),
        newTopicContent.trim()
      );
      if (ok) {
        setNewTopicTitle('');
        setNewTopicContent('');
        setShowNewTopicModal(false);
      }
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[#7B112D] border border-rose-200 text-xs font-semibold mb-2">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Community Boards • {currentCity}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            PENPE Discussion Forums & Parties
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Local advice, neighborhood discussions, housing questions, tech help, and community events
          </p>
        </div>

        <button
          onClick={() => setShowNewTopicModal(true)}
          className="bg-[#7B112D] hover:bg-[#620D23] text-white font-bold px-5 py-2.5 rounded-full text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Discussion Topic</span>
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#7B112D] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Forum Topics Feed */}
      <div className="space-y-4">
        {filteredPosts.map(post => (
          <div
            key={post.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-3"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold px-2.5 py-1 rounded-lg">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-slate-400">
                <span>by {post.author}</span>
                <span>•</span>
                <span>{post.timestamp}</span>
              </div>
            </div>

            <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-slate-100">
              {post.title}
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {post.content}
            </p>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-amber-500" />
                  {post.likesCount} upvotes
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                  {post.repliesCount} replies
                </span>
              </div>

              <button className="text-amber-600 dark:text-amber-400 font-bold hover:underline">
                Reply to Topic →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Topic Modal */}
      {showNewTopicModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 w-full max-w-lg shadow-2xl text-slate-900 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Post New Community Discussion Topic</h3>

            <form onSubmit={handleSubmitTopic} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Forum Category</label>
                <select
                  value={newTopicCategory}
                  onChange={(e) => setNewTopicCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
                >
                  {categories.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Topic Title</label>
                <input
                  type="text"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="e.g. Advice on moving to Brooklyn..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Post Content</label>
                <textarea
                  value={newTopicContent}
                  onChange={(e) => setNewTopicContent(e.target.value)}
                  placeholder="Share details or ask a question..."
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewTopicModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPosting}
                  className="px-5 py-2 bg-[#7B112D] hover:bg-[#620D23] disabled:opacity-50 text-white text-xs font-bold rounded-full shadow"
                >
                  {isPosting ? 'Publishing...' : 'Publish Topic'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
