import React, { useState, useEffect } from 'react';
import { usePenpe } from '../context/PenpeContext';
import {
  MessageSquare,
  Send,
  DollarSign,
  LogIn,
  Check,
  X
} from 'lucide-react';

export const MessagesView: React.FC = () => {
  const {
    messages,
    listings,
    user,
    isAuthenticated,
    signInWithGoogle,
    sendMessage,
    updateMessageStatus,
    navigateTo
  } = usePenpe();

  const [selectedListingId, setSelectedListingId] = useState<string>(
    messages[0]?.listingId || ''
  );
  const [replyText, setReplyText] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!selectedListingId && messages.length > 0) {
      setSelectedListingId(messages[0].listingId);
    }
  }, [messages, selectedListingId]);

  const listingThreads = Array.from(new Set(messages.map((m) => m.listingId)));
  const activeMessages = messages.filter(
    (m) => m.listingId === selectedListingId
  );
  const threadMeta = activeMessages[0];
  const currentListingTitle = threadMeta?.listingTitle || 'Classified Item';
  const currentListingPrice = threadMeta?.listingPrice || 0;

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedListingId || !threadMeta) return;

    setIsSending(true);
    try {
      const ok = await sendMessage(
        selectedListingId,
        replyText.trim(),
        undefined,
        {
          buyerId: threadMeta.buyerId,
          buyerName: threadMeta.buyerName,
          sellerId: threadMeta.sellerId,
          sellerName: threadMeta.sellerName
        }
      );
      if (ok) setReplyText('');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF5F6] text-[#7B112D] border border-rose-200 flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Buyer-Seller Message Center
            </h1>
            <p className="text-xs text-slate-500">
              Direct local messaging for negotiating prices, offers, and closet inquiries
            </p>
          </div>
        </div>

        <button
          onClick={() => navigateTo('browse')}
          className="text-xs font-bold text-[#7B112D] hover:underline"
        >
          Back to Listings
        </button>
      </div>

      {!isAuthenticated ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-sm">
          <MessageSquare className="w-12 h-12 text-[#7B112D] mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">
            Sign in to view your private messages
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Direct buyer-seller conversations and private price offers are synced securely to your PENPE account.
          </p>
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7B112D] hover:bg-[#620D23] text-white font-bold rounded-full text-xs shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3 shadow-sm">
          <MessageSquare className="w-12 h-12 text-slate-400 mx-auto" />
          <p className="text-xs text-slate-500">
            No messages yet. Send an inquiry or offer on any listing to start chatting!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm min-h-[500px]">
          {/* Thread List Sidebar */}
          <div className="border-r border-slate-200 bg-slate-50 p-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">
              Conversations ({listingThreads.length})
            </h3>

            <div className="space-y-2">
              {listingThreads.map((id) => {
                const threadMsgs = messages.filter((m) => m.listingId === id);
                const lastMsg = threadMsgs[0];
                const isSelected = id === selectedListingId;

                return (
                  <button
                    key={id}
                    onClick={() => setSelectedListingId(id)}
                    className={`w-full p-3 rounded-2xl text-left transition-all border ${
                      isSelected
                        ? 'bg-rose-50 border-rose-300 text-slate-900 font-bold shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-bold text-[#7B112D] truncate max-w-[140px]">
                        {lastMsg?.listingTitle}
                      </span>
                      <span className="text-slate-500 font-mono">
                        ${lastMsg?.listingPrice}
                      </span>
                    </div>

                    <p className="text-xs line-clamp-1 italic text-slate-500">
                      "{lastMsg?.text}"
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Chat Conversation Pane */}
          <div className="md:col-span-2 flex flex-col justify-between p-6 bg-white">
            {/* Header */}
            <div className="border-b border-slate-100 pb-4 mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {currentListingTitle}
                </h3>
                <p className="text-xs text-emerald-600 font-bold">
                  Listed Price: ${currentListingPrice}
                </p>
              </div>

              <button
                onClick={() => {
                  const fullListing = listings.find(
                    (l) => l.id === selectedListingId
                  );
                  if (fullListing) {
                    navigateTo('listing-detail', fullListing);
                  } else {
                    navigateTo('browse');
                  }
                }}
                className="text-xs text-[#7B112D] hover:underline font-bold"
              >
                View Listing Details
              </button>
            </div>

            {/* Message Bubble Feed */}
            <div className="flex-1 space-y-4 overflow-y-auto max-h-[360px] pr-2">
              {activeMessages
                .slice()
                .reverse()
                .map((msg) => {
                  const isMe = msg.senderId === user.id;
                  const canRespondOffer =
                    msg.offerAmount !== undefined &&
                    msg.sellerId === user.id &&
                    msg.senderId !== user.id &&
                    (msg.status === 'unread' || msg.status === 'read');

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isMe ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed space-y-1 shadow-xs ${
                          isMe
                            ? 'bg-[#7B112D] text-white font-medium rounded-tr-none'
                            : 'bg-slate-100 text-slate-900 rounded-tl-none border border-slate-200'
                        }`}
                      >
                        <div
                          className={`flex items-center justify-between gap-3 text-[10px] pb-1 mb-1 border-b ${
                            isMe
                              ? 'border-white/20 text-rose-100'
                              : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          <span className="font-bold">
                            {isMe
                              ? 'You'
                              : msg.senderId === msg.sellerId
                              ? msg.sellerName
                              : msg.buyerName}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>

                        <p className="whitespace-pre-wrap">{msg.text}</p>

                        {msg.offerAmount !== undefined && (
                          <div className="mt-2 pt-1 border-t border-current/15 font-bold text-xs flex items-center justify-between gap-3">
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5" />
                              <span>Offer: ${msg.offerAmount}</span>
                            </span>
                            {msg.status === 'accepted' && (
                              <span className="bg-emerald-500 text-white px-2 py-0.5 rounded text-[10px]">
                                Accepted
                              </span>
                            )}
                            {msg.status === 'declined' && (
                              <span className="bg-rose-600 text-white px-2 py-0.5 rounded text-[10px]">
                                Declined
                              </span>
                            )}
                          </div>
                        )}

                        {canRespondOffer && (
                          <div className="flex items-center gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateMessageStatus(msg.id, 'accepted')
                              }
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" />
                              <span>Accept</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateMessageStatus(msg.id, 'declined')
                              }
                              className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1"
                            >
                              <X className="w-3 h-3" />
                              <span>Decline</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSendReply}
              className="mt-4 pt-4 border-t border-slate-100 flex gap-2"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your message or offer..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#7B112D]"
              />
              <button
                type="submit"
                disabled={isSending}
                className="px-5 py-2.5 bg-[#7B112D] hover:bg-[#620D23] disabled:opacity-50 text-white font-bold rounded-full text-xs flex items-center gap-1.5 shadow-xs"
              >
                <span>{isSending ? 'Sending...' : 'Send'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
