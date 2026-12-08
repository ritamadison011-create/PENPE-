import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  OperationType,
  handleFirestoreError,
  BLUEPRINT_LIMITS,
  sanitizeStr,
  sanitizeId,
  clampPrice
} from '../firebase';
import {
  Listing,
  FilterState,
  ActiveView,
  BuyerMessage,
  UserProfile,
  ForumPost
} from '../types';
import { INITIAL_LISTINGS } from '../data/initialListings';

interface ToastNotice {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

interface MessageParticipants {
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
}

interface PenpeContextType {
  listings: Listing[];
  isLoadingData: boolean;
  currentCity: string;
  setCurrentCity: (city: string) => void;
  activeView: ActiveView;
  selectedListing: Listing | null;
  setSelectedListing: (listing: Listing | null) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  user: UserProfile;
  firebaseUser: User | null;
  authReady: boolean;
  isAuthenticated: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  updateUserProfile: (updates: {
    name?: string;
    city?: string;
    phone?: string;
    zipCode?: string;
  }) => Promise<boolean>;
  favorites: string[];
  toggleFavorite: (listingId: string) => Promise<void>;
  isFavorite: (listingId: string) => boolean;
  messages: BuyerMessage[];
  sendMessage: (
    listingId: string,
    text: string,
    offerAmount?: number,
    participants?: MessageParticipants
  ) => Promise<boolean>;
  updateMessageStatus: (
    messageId: string,
    status: 'read' | 'accepted' | 'declined'
  ) => Promise<void>;
  navigateTo: (
    view: ActiveView,
    listing?: Listing | null,
    category?: string,
    subcategory?: string
  ) => void;
  addListing: (
    listingData: Omit<
      Listing,
      | 'id'
      | 'createdAt'
      | 'viewsCount'
      | 'status'
      | 'sellerId'
      | 'sellerName'
      | 'sellerEmail'
      | 'sellerPhone'
      | 'sellerRating'
      | 'sellerJoined'
    >
  ) => Promise<Listing | null>;
  updateListing: (id: string, updatedFields: Partial<Listing>) => Promise<void>;
  deleteListing: (id: string) => Promise<void>;
  markListingStatus: (
    id: string,
    status: 'active' | 'pending' | 'sold' | 'expired'
  ) => Promise<void>;
  toasts: ToastNotice[];
  showToast: (
    message: string,
    type?: 'success' | 'info' | 'warning' | 'error'
  ) => void;
  forumPosts: ForumPost[];
  addForumPost: (
    category: string,
    title: string,
    content: string
  ) => Promise<boolean>;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  removeRecentSearch: (query: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  subcategory: 'All',
  searchQuery: '',
  minPrice: 0,
  maxPrice: 100000,
  condition: 'All',
  hasImagesOnly: false,
  urgentOnly: false,
  city: 'New York / Tri-State',
  zipCode: '',
  radiusMiles: 25,
  sortBy: 'newest',
  viewMode: 'grid'
};

const GUEST_USER: UserProfile = {
  id: 'guest',
  name: 'Guest Shopper',
  email: '',
  phone: '',
  city: 'New York / Tri-State',
  zipCode: '',
  avatarUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  joinedDate: 'Guest',
  sellerRating: 5.0,
  totalReviews: 0,
  role: 'both'
};

const DEFAULT_FORUMS: ForumPost[] = [
  {
    id: 'fp-1',
    category: 'Local News & Events',
    title: 'Best vintage flea markets in Brooklyn this weekend?',
    author: 'BrooklynHunter99',
    content:
      'Looking for advice on vintage furniture and vinyl record markets in Williamsburg or Bushwick. Any recommendations for Saturday morning?',
    timestamp: '2 hours ago',
    createdAtIso: '2025-01-15T10:00:00.000Z',
    repliesCount: 14,
    likesCount: 22,
    status: 'published'
  },
  {
    id: 'fp-2',
    category: 'Housing & Renters',
    title: 'What to look out for during apartment walkthrough in SoHo?',
    author: 'FirstTimeRenterNY',
    content:
      'I have a walkthrough for a 1BR loft tomorrow. What hidden red flags should I test (water pressure, noise, outlets, heating)?',
    timestamp: '5 hours ago',
    createdAtIso: '2025-01-15T07:00:00.000Z',
    repliesCount: 29,
    likesCount: 45,
    status: 'published'
  },
  {
    id: 'fp-3',
    category: 'Tech & Electronics',
    title: 'MacBook Pro M2 vs M3 for video editing on the go',
    author: 'PixelCineNYC',
    content:
      'Is it worth buying a used M2 Max or waiting for M4 prices to drop on PENPE? Share your real-world experience!',
    timestamp: '1 day ago',
    createdAtIso: '2025-01-14T12:00:00.000Z',
    repliesCount: 18,
    likesCount: 31,
    status: 'published'
  }
];

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (val && typeof (val as { toDate?: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  if (!Number.isFinite(diffMs) || diffMs < 60_000) return 'Just now';
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function docToListing(id: string, data: Record<string, unknown>): Listing {
  return {
    id,
    title: String(data.title || 'Untitled Item'),
    price: Number(data.price ?? 0),
    originalPrice:
      typeof data.originalPrice === 'number' ? data.originalPrice : undefined,
    category: String(data.category || 'Women'),
    subcategory: String(data.subcategory || 'General'),
    brand: typeof data.brand === 'string' ? data.brand : undefined,
    size: typeof data.size === 'string' ? data.size : undefined,
    location: String(data.location || 'Local'),
    neighborhood:
      typeof data.neighborhood === 'string' ? data.neighborhood : undefined,
    city: String(data.city || 'New York / Tri-State'),
    description: String(data.description || ''),
    images: Array.isArray(data.images)
      ? data.images.map(String).filter(Boolean)
      : [],
    condition: (data.condition as Listing['condition']) || 'Good',
    sellerId: String(data.sellerId || ''),
    sellerName: String(data.sellerName || 'PENPE Seller'),
    sellerRating: Number(data.sellerRating ?? 5.0),
    sellerJoined: String(data.sellerJoined || '2025'),
    isVerifiedSeller: Boolean(data.isVerifiedSeller ?? true),
    viewsCount: Number(data.viewsCount ?? 0),
    likesCount: typeof data.likesCount === 'number' ? data.likesCount : undefined,
    sharesCount:
      typeof data.sharesCount === 'number' ? data.sharesCount : undefined,
    status: (data.status as Listing['status']) || 'active',
    isFeatured: Boolean(data.isFeatured),
    isUrgent: Boolean(data.isUrgent),
    hasDelivery: Boolean(data.hasDelivery),
    attributes: Array.isArray(data.attributes)
      ? (data.attributes as Listing['attributes'])
      : undefined,
    createdAt: timestampToIso(data.createdAt)
  };
}

function docToMessage(id: string, data: Record<string, unknown>): BuyerMessage {
  const createdIso = timestampToIso(data.createdAt);
  return {
    id,
    listingId: String(data.listingId || ''),
    listingTitle: String(data.listingTitle || 'Marketplace Item'),
    listingPrice: Number(data.listingPrice ?? 0),
    listingImage: String(data.listingImage || ''),
    sellerId: String(data.sellerId || ''),
    sellerName: String(data.sellerName || 'Seller'),
    buyerId: String(data.buyerId || ''),
    buyerName: String(data.buyerName || 'Buyer'),
    senderId: String(data.senderId || ''),
    text: String(data.text || ''),
    offerAmount:
      typeof data.offerAmount === 'number' ? data.offerAmount : undefined,
    timestamp: formatRelativeTime(createdIso),
    createdAtIso: createdIso,
    status: (data.status as BuyerMessage['status']) || 'unread'
  };
}

function docToForumPost(id: string, data: Record<string, unknown>): ForumPost {
  const createdIso = timestampToIso(data.createdAt);
  return {
    id,
    category: String(data.category || 'Local News & Events'),
    title: String(data.title || ''),
    author: String(data.author || 'Member'),
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    content: String(data.content || ''),
    timestamp: formatRelativeTime(createdIso),
    createdAtIso: createdIso,
    repliesCount: Number(data.repliesCount ?? 0),
    likesCount: Number(data.likesCount ?? 1),
    status: (data.status as ForumPost['status']) || 'published'
  };
}

const PenpeContext = createContext<PenpeContextType | undefined>(undefined);

export const PenpeProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<UserProfile>(GUEST_USER);

  const [firestoreListings, setFirestoreListings] = useState<Listing[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [currentCity, setCurrentCityState] = useState<string>(
    'New York / Tri-State'
  );
  const [activeView, setActiveView] = useState<ActiveView>('directory');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const toggleTheme = () => {
    setTheme('light');
    document.documentElement.classList.remove('dark');
  };

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('penpe_recent_searches');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore localStorage read issues
    }
    return ['MacBook Pro', 'E-Bike', 'Studio Sublet', 'Vintage Couch'];
  });

  const addRecentSearch = (queryStr: string) => {
    const trimmed = queryStr.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (q) => q.toLowerCase() !== trimmed.toLowerCase()
      );
      const updated = [trimmed, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('penpe_recent_searches', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('penpe_recent_searches');
    } catch {
      // ignore
    }
  };

  const removeRecentSearch = (queryStr: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((q) => q !== queryStr);
      try {
        localStorage.setItem('penpe_recent_searches', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('penpe_guest_favorites');
      return saved ? JSON.parse(saved) : ['cl-101', 'cl-105'];
    } catch {
      return ['cl-101', 'cl-105'];
    }
  });

  const [messages, setMessages] = useState<BuyerMessage[]>([]);
  const [firestoreForums, setFirestoreForums] = useState<ForumPost[]>([]);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const showToast = useCallback(
    (
      message: string,
      type: 'success' | 'info' | 'warning' | 'error' = 'info'
    ) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  // Combine live Firestore listings with curated catalog without auto-seeding
  const listings = React.useMemo(() => {
    const liveIds = new Set(firestoreListings.map((l) => l.id));
    const staticRemaining = INITIAL_LISTINGS.filter(
      (item) => !liveIds.has(item.id)
    );
    return [...firestoreListings, ...staticRemaining];
  }, [firestoreListings]);

  const forumPosts = React.useMemo(() => {
    const liveIds = new Set(firestoreForums.map((f) => f.id));
    const staticRemaining = DEFAULT_FORUMS.filter(
      (post) => !liveIds.has(post.id)
    );
    return [...firestoreForums, ...staticRemaining];
  }, [firestoreForums]);

  // 1. Auth Readiness Listener + User Profile Hydration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);

      if (!fbUser) {
        setUser(GUEST_USER);
        setMessages([]);
        try {
          const saved = localStorage.getItem('penpe_guest_favorites');
          setFavorites(saved ? JSON.parse(saved) : ['cl-101', 'cl-105']);
        } catch {
          setFavorites(['cl-101', 'cl-105']);
        }
        setAuthReady(true);
        return;
      }

      const uid = fbUser.uid;
      const publicPath = `users/${uid}`;
      const privatePath = `users/${uid}/private/info`;

      try {
        const publicRef = doc(db, 'users', uid);
        const publicSnap = await getDoc(publicRef);

        let displayName = sanitizeStr(
          fbUser.displayName || fbUser.email?.split('@')[0] || 'PENPE Member',
          BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
          'PENPE Member'
        );
        let avatarUrl = sanitizeStr(
          fbUser.photoURL || GUEST_USER.avatarUrl,
          BLUEPRINT_LIMITS.AVATAR_URL_MAX
        );
        let city = sanitizeStr(
          currentCity,
          BLUEPRINT_LIMITS.CITY_MAX,
          'New York / Tri-State'
        );
        let joinedDate = sanitizeStr(
          new Date().toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
          }),
          BLUEPRINT_LIMITS.JOINED_DATE_MAX
        );
        let sellerRating = 5.0;
        let totalReviews = 0;
        let role: UserProfile['role'] = 'both';

        if (publicSnap.exists()) {
          const d = publicSnap.data();
          displayName = String(d.displayName || displayName);
          avatarUrl = String(d.avatarUrl || avatarUrl);
          city = String(d.city || city);
          joinedDate = String(d.joinedDate || joinedDate);
          sellerRating = Number(d.sellerRating ?? 5.0);
          totalReviews = Number(d.totalReviews ?? 0);
          role = (d.role as UserProfile['role']) || 'both';
        } else if (fbUser.emailVerified) {
          const createPayload: Record<string, unknown> = {
            uid,
            displayName,
            city,
            joinedDate,
            sellerRating: 5,
            totalReviews: 0,
            role: 'both',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };
          if (avatarUrl) {
            createPayload.avatarUrl = avatarUrl;
          }
          try {
            await setDoc(publicRef, createPayload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, publicPath);
          }
        }

        let phone = '';
        let zipCode = '';
        let email = fbUser.email || '';

        const privateRef = doc(db, 'users', uid, 'private', 'info');
        try {
          const privateSnap = await getDoc(privateRef);
          if (privateSnap.exists()) {
            const p = privateSnap.data();
            email = String(p.email || email);
            phone = String(p.phone || '');
            zipCode = String(p.zipCode || '');
          } else if (fbUser.emailVerified && email) {
            try {
              await setDoc(privateRef, {
                uid,
                email: sanitizeStr(email, BLUEPRINT_LIMITS.EMAIL_MAX),
                updatedAt: serverTimestamp()
              });
            } catch (err) {
              handleFirestoreError(err, OperationType.CREATE, privatePath);
            }
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, privatePath);
        }

        setUser({
          id: uid,
          name: displayName,
          email,
          phone,
          city,
          zipCode,
          avatarUrl: avatarUrl || GUEST_USER.avatarUrl,
          joinedDate,
          sellerRating,
          totalReviews,
          role
        });

        // Load user's saved favorites from Firestore
        const favPath = `users/${uid}/favorites`;
        try {
          const favSnap = await getDocs(
            query(collection(db, 'users', uid, 'favorites'), limit(50))
          );
          const favIds = favSnap.docs.map((d) => d.id);
          setFavorites(favIds);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, favPath);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, publicPath);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Fetch Public Listings + Own Listings & Forum Posts (bounded single-field queries)
  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;

    const loadPublicData = async () => {
      setIsLoadingData(true);
      try {
        const activeSnap = await getDocs(
          query(
            collection(db, 'listings'),
            where('status', '==', 'active'),
            limit(50)
          )
        );
        const merged = new Map<string, Listing>();
        activeSnap.docs.forEach((d) => {
          merged.set(d.id, docToListing(d.id, d.data()));
        });

        if (firebaseUser?.uid) {
          const mySnap = await getDocs(
            query(
              collection(db, 'listings'),
              where('sellerId', '==', firebaseUser.uid),
              limit(50)
            )
          );
          mySnap.docs.forEach((d) => {
            merged.set(d.id, docToListing(d.id, d.data()));
          });
        }

        const sortedListings = Array.from(merged.values()).sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        const forumSnap = await getDocs(
          query(
            collection(db, 'forumPosts'),
            where('status', '==', 'published'),
            limit(30)
          )
        );
        const sortedForums = forumSnap.docs
          .map((d) => docToForumPost(d.id, d.data()))
          .sort(
            (a, b) =>
              new Date(b.createdAtIso || 0).getTime() -
              new Date(a.createdAtIso || 0).getTime()
          );

        if (!cancelled) {
          setFirestoreListings(sortedListings);
          setFirestoreForums(sortedForums);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'listings');
      } finally {
        if (!cancelled) setIsLoadingData(false);
      }
    };

    loadPublicData();
    return () => {
      cancelled = true;
    };
  }, [authReady, firebaseUser?.uid]);

  // 3. Real-time Scoped Messages Listeners (Buyer & Seller threads)
  useEffect(() => {
    const uid = firebaseUser?.uid;
    if (!authReady || !uid) return;

    let buyerMsgs: BuyerMessage[] = [];
    let sellerMsgs: BuyerMessage[] = [];

    const syncCombined = () => {
      const map = new Map<string, BuyerMessage>();
      [...buyerMsgs, ...sellerMsgs].forEach((m) => map.set(m.id, m));
      const sorted = Array.from(map.values()).sort(
        (a, b) =>
          new Date(b.createdAtIso || 0).getTime() -
          new Date(a.createdAtIso || 0).getTime()
      );
      setMessages(sorted);
    };

    const buyerQ = query(
      collection(db, 'messages'),
      where('buyerId', '==', uid),
      limit(50)
    );
    const sellerQ = query(
      collection(db, 'messages'),
      where('sellerId', '==', uid),
      limit(50)
    );

    const unsubBuyer = onSnapshot(
      buyerQ,
      (snap) => {
        buyerMsgs = snap.docs.map((d) => docToMessage(d.id, d.data()));
        syncCombined();
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'messages');
      }
    );

    const unsubSeller = onSnapshot(
      sellerQ,
      (snap) => {
        sellerMsgs = snap.docs.map((d) => docToMessage(d.id, d.data()));
        syncCombined();
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'messages');
      }
    );

    return () => {
      unsubBuyer();
      unsubSeller();
    };
  }, [authReady, firebaseUser?.uid]);

  const signInWithGoogle = async (): Promise<User | null> => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      showToast(
        `Welcome back, ${cred.user.displayName || 'PENPE Member'}!`,
        'success'
      );
      return cred.user;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        showToast('Sign-in popup closed before completing.', 'info');
        return null;
      }
      console.error('Google Sign-In error:', err);
      showToast('Unable to sign in with Google right now.', 'error');
      return null;
    }
  };

  const signOutUser = async (): Promise<void> => {
    try {
      await signOut(auth);
      showToast('Signed out of your PENPE Closet.', 'info');
    } catch (err) {
      console.error('Sign out error:', err);
      showToast('Failed to sign out.', 'error');
    }
  };

  const updateUserProfile = async (updates: {
    name?: string;
    city?: string;
    phone?: string;
    zipCode?: string;
  }): Promise<boolean> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to save profile settings.', 'warning');
      return false;
    }
    const uid = firebaseUser.uid;
    const nextName = sanitizeStr(
      updates.name ?? user.name,
      BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
      user.name
    );
    const nextCity = sanitizeStr(
      updates.city ?? user.city,
      BLUEPRINT_LIMITS.CITY_MAX,
      user.city
    );
    const nextPhone = sanitizeStr(updates.phone ?? user.phone, BLUEPRINT_LIMITS.PHONE_MAX);
    const nextZip = sanitizeStr(updates.zipCode ?? user.zipCode, BLUEPRINT_LIMITS.ZIP_MAX);

    const publicPath = `users/${uid}`;
    try {
      await updateDoc(doc(db, 'users', uid), {
        displayName: nextName,
        city: nextCity,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, publicPath);
    }

    const privatePath = `users/${uid}/private/info`;
    const privatePayload: Record<string, unknown> = {
      uid,
      email: sanitizeStr(
        firebaseUser.email || user.email,
        BLUEPRINT_LIMITS.EMAIL_MAX
      ),
      updatedAt: serverTimestamp()
    };
    if (nextPhone) privatePayload.phone = nextPhone;
    if (nextZip) privatePayload.zipCode = nextZip;

    try {
      await setDoc(doc(db, 'users', uid, 'private', 'info'), privatePayload);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, privatePath);
    }

    setUser((prev) => ({
      ...prev,
      name: nextName,
      city: nextCity,
      phone: nextPhone,
      zipCode: nextZip
    }));
    showToast('Profile settings saved!', 'success');
    return true;
  };

  const setCurrentCity = (city: string) => {
    setCurrentCityState(city);
    setFilters((prev) => ({ ...prev, city }));
    showToast(`Region updated to ${city}`, 'info');
  };

  const resetFilters = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      city: currentCity
    });
  };

  const toggleFavorite = async (listingId: string) => {
    const safeListingId = sanitizeId(listingId);
    const alreadyLiked = favorites.includes(listingId);

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const favPath = `users/${uid}/favorites/${safeListingId}`;
      if (alreadyLiked) {
        setFavorites((prev) => prev.filter((id) => id !== listingId));
        try {
          await deleteDoc(doc(db, 'users', uid, 'favorites', safeListingId));
          showToast('Removed item from Saved Favorites', 'info');
        } catch (err) {
          setFavorites((prev) => [...prev, listingId]);
          handleFirestoreError(err, OperationType.DELETE, favPath);
        }
      } else {
        setFavorites((prev) => [...prev, listingId]);
        try {
          await setDoc(doc(db, 'users', uid, 'favorites', safeListingId), {
            listingId: safeListingId,
            createdAt: serverTimestamp()
          });
          showToast('Saved to your Buyer Portal Favorites!', 'success');
        } catch (err) {
          setFavorites((prev) => prev.filter((id) => id !== listingId));
          handleFirestoreError(err, OperationType.CREATE, favPath);
        }
      }
      return;
    }

    // Guest local bookmark fallback
    const updated = alreadyLiked
      ? favorites.filter((id) => id !== listingId)
      : [...favorites, listingId];
    setFavorites(updated);
    try {
      localStorage.setItem('penpe_guest_favorites', JSON.stringify(updated));
    } catch {
      // ignore
    }
    showToast(
      alreadyLiked
        ? 'Removed item from Saved Favorites'
        : 'Saved locally (sign in with Google to sync across devices)',
      alreadyLiked ? 'info' : 'success'
    );
  };

  const isFavorite = (listingId: string) => favorites.includes(listingId);

  const navigateTo = (
    view: ActiveView,
    listing: Listing | null = null,
    category?: string,
    subcategory?: string
  ) => {
    setActiveView(view);
    if (listing) {
      setSelectedListing({ ...listing, viewsCount: listing.viewsCount + 1 });
    }
    if (category) {
      setFilters((prev) => ({
        ...prev,
        category,
        subcategory: subcategory || 'All'
      }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendMessage = async (
    listingId: string,
    text: string,
    offerAmount?: number,
    participants?: MessageParticipants
  ): Promise<boolean> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to message sellers or send offers.', 'warning');
      return false;
    }

    const uid = firebaseUser.uid;
    const targetListing = listings.find((l) => l.id === listingId);
    if (!targetListing && !participants) return false;

    const cleanText = sanitizeStr(text, BLUEPRINT_LIMITS.MSG_TEXT_MAX);
    if (!cleanText) return false;

    const safeListingId = sanitizeId(listingId);
    const sellerId = sanitizeId(
      participants?.sellerId || targetListing?.sellerId || uid
    );
    const sellerName = sanitizeStr(
      participants?.sellerName || targetListing?.sellerName || 'Seller',
      BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
      'Seller'
    );
    const buyerId = sanitizeId(participants?.buyerId || uid);
    const buyerName = sanitizeStr(
      participants?.buyerName || user.name,
      BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
      'Buyer'
    );

    const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const msgPath = `messages/${msgId}`;

    const payload: Record<string, unknown> = {
      listingId: safeListingId,
      listingTitle: sanitizeStr(
        targetListing?.title || 'Marketplace Listing',
        BLUEPRINT_LIMITS.TITLE_MAX,
        'Marketplace Listing'
      ),
      listingPrice: clampPrice(targetListing?.price ?? 0),
      sellerId,
      sellerName,
      buyerId,
      buyerName,
      senderId: uid,
      text: cleanText,
      status: 'unread',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    const img = sanitizeStr(
      targetListing?.images?.[0],
      BLUEPRINT_LIMITS.IMAGE_URL_MAX
    );
    if (img) payload.listingImage = img;

    if (
      typeof offerAmount === 'number' &&
      Number.isFinite(offerAmount) &&
      offerAmount >= 0
    ) {
      payload.offerAmount = clampPrice(offerAmount);
    }

    try {
      await setDoc(doc(db, 'messages', msgId), payload);
      showToast('Message sent directly!', 'success');
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, msgPath);
    }
  };

  const updateMessageStatus = async (
    messageId: string,
    status: 'read' | 'accepted' | 'declined'
  ): Promise<void> => {
    if (!firebaseUser || !firebaseUser.emailVerified) return;
    const msgPath = `messages/${messageId}`;
    try {
      await updateDoc(doc(db, 'messages', messageId), {
        status,
        updatedAt: serverTimestamp()
      });
      showToast(`Offer/message marked as ${status}.`, 'info');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, msgPath);
    }
  };

  const addListing = async (
    listingData: Omit<
      Listing,
      | 'id'
      | 'createdAt'
      | 'viewsCount'
      | 'status'
      | 'sellerId'
      | 'sellerName'
      | 'sellerEmail'
      | 'sellerPhone'
      | 'sellerRating'
      | 'sellerJoined'
    >
  ): Promise<Listing | null> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google before posting a listing.', 'warning');
      return null;
    }

    const title = sanitizeStr(listingData.title, BLUEPRINT_LIMITS.TITLE_MAX);
    const description = sanitizeStr(
      listingData.description,
      BLUEPRINT_LIMITS.DESCRIPTION_MAX
    );
    if (title.length < BLUEPRINT_LIMITS.TITLE_MIN) {
      showToast('Listing title must be at least 3 characters.', 'warning');
      return null;
    }
    if (description.length < BLUEPRINT_LIMITS.DESCRIPTION_MIN) {
      showToast('Description must be at least 5 characters.', 'warning');
      return null;
    }

    const uid = firebaseUser.uid;
    const newId = `cl-${Date.now()}`;
    const listingPath = `listings/${newId}`;

    const cleanImages = (listingData.images || [])
      .map((img) => sanitizeStr(img, BLUEPRINT_LIMITS.IMAGE_URL_MAX))
      .filter(Boolean)
      .slice(0, BLUEPRINT_LIMITS.IMAGES_MAX_COUNT);
    if (cleanImages.length === 0) {
      cleanImages.push(
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'
      );
    }

    const cleanAttributes = (listingData.attributes || [])
      .filter((a) => a.label.trim() && a.value.trim())
      .slice(0, BLUEPRINT_LIMITS.ATTR_MAX_COUNT)
      .map((a) => ({
        label: sanitizeStr(a.label, BLUEPRINT_LIMITS.ATTR_LABEL_MAX),
        value: sanitizeStr(a.value, BLUEPRINT_LIMITS.ATTR_VALUE_MAX)
      }));

    const category = sanitizeStr(
      listingData.category,
      BLUEPRINT_LIMITS.CATEGORY_MAX,
      'Women'
    );
    const subcategory = sanitizeStr(
      listingData.subcategory,
      BLUEPRINT_LIMITS.SUBCATEGORY_MAX,
      'General'
    );
    const location = sanitizeStr(
      listingData.location,
      BLUEPRINT_LIMITS.LOCATION_MAX,
      'Manhattan'
    );
    const city = sanitizeStr(
      listingData.city || currentCity,
      BLUEPRINT_LIMITS.CITY_MAX,
      'New York / Tri-State'
    );
    const condition = sanitizeStr(
      listingData.condition,
      BLUEPRINT_LIMITS.CONDITION_MAX,
      'Good'
    );
    const price = clampPrice(listingData.price);
    const sellerName = sanitizeStr(
      user.name,
      BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
      'PENPE Seller'
    );

    // Strip PII (sellerEmail, sellerPhone, zipCode) strictly per Pillar 6
    const firestorePayload: Record<string, unknown> = {
      id: newId,
      title,
      price,
      category,
      subcategory,
      location,
      city,
      description,
      images: cleanImages,
      condition,
      sellerId: uid,
      sellerName,
      sellerRating: Math.min(5, Math.max(0, user.sellerRating || 5)),
      sellerJoined: sanitizeStr(
        user.joinedDate,
        BLUEPRINT_LIMITS.JOINED_DATE_MAX,
        '2025'
      ),
      isVerifiedSeller: true,
      viewsCount: 0,
      status: 'active',
      isFeatured: Boolean(listingData.isFeatured),
      isUrgent: Boolean(listingData.isUrgent),
      hasDelivery: Boolean(listingData.hasDelivery),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    if (
      typeof listingData.originalPrice === 'number' &&
      listingData.originalPrice >= 0
    ) {
      firestorePayload.originalPrice = clampPrice(listingData.originalPrice);
    }
    if (listingData.brand?.trim()) {
      firestorePayload.brand = sanitizeStr(
        listingData.brand,
        BLUEPRINT_LIMITS.BRAND_MAX
      );
    }
    if (listingData.size?.trim()) {
      firestorePayload.size = sanitizeStr(
        listingData.size,
        BLUEPRINT_LIMITS.SIZE_MAX
      );
    }
    if (listingData.neighborhood?.trim()) {
      firestorePayload.neighborhood = sanitizeStr(
        listingData.neighborhood,
        BLUEPRINT_LIMITS.NEIGHBORHOOD_MAX
      );
    }
    if (cleanAttributes.length > 0) {
      firestorePayload.attributes = cleanAttributes;
    }

    try {
      await setDoc(doc(db, 'listings', newId), firestorePayload);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, listingPath);
    }

    const newListing: Listing = {
      id: newId,
      title,
      price,
      originalPrice: firestorePayload.originalPrice as number | undefined,
      category,
      subcategory,
      brand: firestorePayload.brand as string | undefined,
      size: firestorePayload.size as string | undefined,
      location,
      neighborhood: firestorePayload.neighborhood as string | undefined,
      city,
      description,
      images: cleanImages,
      condition,
      sellerId: uid,
      sellerName,
      sellerRating: Number(firestorePayload.sellerRating),
      sellerJoined: String(firestorePayload.sellerJoined),
      isVerifiedSeller: true,
      createdAt: new Date().toISOString(),
      viewsCount: 0,
      status: 'active',
      attributes: cleanAttributes,
      isFeatured: Boolean(listingData.isFeatured),
      isUrgent: Boolean(listingData.isUrgent),
      hasDelivery: Boolean(listingData.hasDelivery)
    };

    setFirestoreListings((prev) => [newListing, ...prev]);
    showToast('Your ad is live on PENPE!', 'success');
    return newListing;
  };

  const updateListing = async (
    id: string,
    updatedFields: Partial<Listing>
  ): Promise<void> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to update listings.', 'warning');
      return;
    }

    const allowedPayload: Record<string, unknown> = {
      updatedAt: serverTimestamp()
    };
    if (updatedFields.title !== undefined) {
      allowedPayload.title = sanitizeStr(
        updatedFields.title,
        BLUEPRINT_LIMITS.TITLE_MAX
      );
    }
    if (updatedFields.price !== undefined) {
      allowedPayload.price = clampPrice(updatedFields.price);
    }
    if (updatedFields.description !== undefined) {
      allowedPayload.description = sanitizeStr(
        updatedFields.description,
        BLUEPRINT_LIMITS.DESCRIPTION_MAX
      );
    }
    if (updatedFields.category !== undefined) {
      allowedPayload.category = sanitizeStr(
        updatedFields.category,
        BLUEPRINT_LIMITS.CATEGORY_MAX
      );
    }
    if (updatedFields.subcategory !== undefined) {
      allowedPayload.subcategory = sanitizeStr(
        updatedFields.subcategory,
        BLUEPRINT_LIMITS.SUBCATEGORY_MAX
      );
    }
    if (updatedFields.condition !== undefined) {
      allowedPayload.condition = sanitizeStr(
        updatedFields.condition,
        BLUEPRINT_LIMITS.CONDITION_MAX
      );
    }
    if (updatedFields.location !== undefined) {
      allowedPayload.location = sanitizeStr(
        updatedFields.location,
        BLUEPRINT_LIMITS.LOCATION_MAX
      );
    }
    if (updatedFields.city !== undefined) {
      allowedPayload.city = sanitizeStr(
        updatedFields.city,
        BLUEPRINT_LIMITS.CITY_MAX
      );
    }

    const listingPath = `listings/${id}`;
    try {
      await updateDoc(doc(db, 'listings', id), allowedPayload);
      setFirestoreListings((prev) =>
        prev.map((l) => (l.id === id ? { ...l, ...updatedFields } : l))
      );
      showToast('Listing updated successfully.', 'success');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, listingPath);
    }
  };

  const deleteListing = async (id: string): Promise<void> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to delete listings.', 'warning');
      return;
    }
    const listingPath = `listings/${id}`;
    try {
      await deleteDoc(doc(db, 'listings', id));
      setFirestoreListings((prev) => prev.filter((l) => l.id !== id));
      showToast('Listing deleted.', 'warning');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, listingPath);
    }
  };

  const markListingStatus = async (
    id: string,
    status: 'active' | 'pending' | 'sold' | 'expired'
  ): Promise<void> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to update listing status.', 'warning');
      return;
    }
    const listingPath = `listings/${id}`;
    try {
      await updateDoc(doc(db, 'listings', id), {
        status,
        updatedAt: serverTimestamp()
      });
      setFirestoreListings((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      showToast(`Listing status changed to ${status.toUpperCase()}`, 'info');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, listingPath);
    }
  };

  const addForumPost = async (
    category: string,
    title: string,
    content: string
  ): Promise<boolean> => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      showToast('Please sign in with Google to post in Community Forums.', 'warning');
      return false;
    }

    const cleanTitle = sanitizeStr(title, BLUEPRINT_LIMITS.TITLE_MAX);
    const cleanContent = sanitizeStr(
      content,
      BLUEPRINT_LIMITS.FORUM_CONTENT_MAX
    );
    if (
      cleanTitle.length < BLUEPRINT_LIMITS.TITLE_MIN ||
      cleanContent.length < BLUEPRINT_LIMITS.FORUM_CONTENT_MIN
    ) {
      showToast('Title and content must be at least 3 characters.', 'warning');
      return false;
    }

    const uid = firebaseUser.uid;
    const postId = `fp-${Date.now()}`;
    const postPath = `forumPosts/${postId}`;
    const cleanCategory = sanitizeStr(
      category,
      BLUEPRINT_LIMITS.CATEGORY_MAX,
      'Local News & Events'
    );
    const cleanAuthor = sanitizeStr(
      user.name,
      BLUEPRINT_LIMITS.DISPLAY_NAME_MAX,
      'PENPE Member'
    );

    try {
      await setDoc(doc(db, 'forumPosts', postId), {
        category: cleanCategory,
        title: cleanTitle,
        author: cleanAuthor,
        authorId: uid,
        content: cleanContent,
        repliesCount: 0,
        likesCount: 1,
        status: 'published',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, postPath);
    }

    const newPost: ForumPost = {
      id: postId,
      category: cleanCategory,
      title: cleanTitle,
      author: cleanAuthor,
      authorId: uid,
      content: cleanContent,
      timestamp: 'Just now',
      createdAtIso: new Date().toISOString(),
      repliesCount: 0,
      likesCount: 1,
      status: 'published'
    };
    setFirestoreForums((prev) => [newPost, ...prev]);
    showToast('Forum topic posted to community board!', 'success');
    return true;
  };

  return (
    <PenpeContext.Provider
      value={{
        listings,
        isLoadingData,
        currentCity,
        setCurrentCity,
        activeView,
        selectedListing,
        setSelectedListing,
        filters,
        setFilters,
        resetFilters,
        user,
        firebaseUser,
        authReady,
        isAuthenticated: Boolean(firebaseUser),
        signInWithGoogle,
        signOutUser,
        updateUserProfile,
        favorites,
        toggleFavorite,
        isFavorite,
        messages,
        sendMessage,
        updateMessageStatus,
        navigateTo,
        addListing,
        updateListing,
        deleteListing,
        markListingStatus,
        toasts,
        showToast,
        forumPosts,
        addForumPost,
        theme,
        toggleTheme,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        removeRecentSearch
      }}
    >
      {children}
    </PenpeContext.Provider>
  );
};

export const usePenpe = () => {
  const context = useContext(PenpeContext);
  if (!context) {
    throw new Error('usePenpe must be used within a PenpeProvider');
  }
  return context;
};

export const CraigslistProvider = PenpeProvider;
export const useCraigslist = usePenpe;
