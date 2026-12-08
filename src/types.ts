export type ActiveView = 
  | 'directory'      // Main PENPE Home Directory
  | 'browse'         // Category Browse / Search Results
  | 'listing-detail' // Individual Item Page
  | 'post-ad'        // Seller Portal: Post New Listing
  | 'seller-portal'  // Seller Portal: My Listings & Sales Dashboard
  | 'buyer-portal'   // Buyer Portal: Saved Ads, Offers & Purchases
  | 'messages'       // Direct Buyer <-> Seller Chat Center
  | 'safety'         // Safety & Avoid Scams
  | 'forums'         // Community Discussion Forums
  | 'about';         // About PENPE

export type ListingCondition = 
  | 'New' 
  | 'Like New' 
  | 'Good' 
  | 'Fair' 
  | 'For Parts / Salvage'
  | 'Full-time / Clinical'
  | 'Full-time / On-site'
  | 'Full-time / Field'
  | 'Full-time / Remote-First'
  | 'Full-time / Hybrid'
  | 'Full-time / Remote'
  | 'Full-time / School Calendar'
  | 'Full-time / Shop & Site'
  | 'Part-time / Flexible'
  | (string & {});

export interface ListingAttribute {
  label: string;
  value: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number; // 0 means Free or Contact
  category: string;
  subcategory: string;
  location: string;
  neighborhood?: string;
  zipCode?: string;
  description: string;
  images: string[];
  condition: ListingCondition;
  sellerId: string;
  sellerName: string;
  sellerEmail?: string;
  sellerPhone?: string;
  sellerRating: number;
  sellerJoined: string;
  isVerifiedSeller?: boolean;
  createdAt: string; // ISO date string
  viewsCount: number;
  status: 'active' | 'pending' | 'sold' | 'expired';
  attributes?: ListingAttribute[];
  isFeatured?: boolean;
  isUrgent?: boolean;
  hasDelivery?: boolean;
  city: string;
  brand?: string;
  originalPrice?: number;
  size?: string;
  likesCount?: number;
  sharesCount?: number;
}

export interface CategorySubitem {
  id: string;
  name: string;
  count?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  colorHex: string;
  subcategories: CategorySubitem[];
}

export interface BuyerMessage {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  listingImage: string;
  sellerId: string;
  sellerName: string;
  buyerId: string;
  buyerName: string;
  senderId: string;
  text: string;
  offerAmount?: number;
  timestamp: string;
  createdAtIso?: string;
  status?: 'unread' | 'read' | 'accepted' | 'declined';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  zipCode: string;
  avatarUrl: string;
  joinedDate: string;
  sellerRating: number;
  totalReviews: number;
  role: 'buyer' | 'seller' | 'both';
}

export interface ForumPost {
  id: string;
  category: string;
  title: string;
  author: string;
  authorId?: string;
  content: string;
  timestamp: string;
  createdAtIso?: string;
  repliesCount: number;
  likesCount: number;
  status?: 'published' | 'archived';
}

export interface FilterState {
  category: string;
  subcategory: string;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  condition: string;
  hasImagesOnly: boolean;
  urgentOnly: boolean;
  city: string;
  zipCode: string;
  radiusMiles: number;
  sortBy: 'newest' | 'price-low' | 'price-high' | 'popular';
  viewMode: 'grid' | 'list' | 'gallery' | 'classic';
}
