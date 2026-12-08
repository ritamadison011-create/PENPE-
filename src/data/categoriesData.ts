import { Category } from '../types';

export const CITIES = [
  'New York / Tri-State',
  'San Francisco Bay Area',
  'Los Angeles, CA',
  'Chicago, IL',
  'Austin, TX',
  'Seattle, WA',
  'Boston, MA',
  'Miami, FL',
  'London, UK',
  'Tokyo, JP'
];

export const CATEGORIES: Category[] = [
  {
    id: 'women',
    name: 'Women',
    slug: 'women',
    iconName: 'ShoppingBag',
    colorHex: '#7B112D',
    subcategories: [
      { id: 'all-women', name: 'All Women' },
      { id: 'accessories', name: 'Accessories' },
      { id: 'bags', name: 'Bags' },
      { id: 'dresses', name: 'Dresses' },
      { id: 'intimates-sleepwear', name: 'Intimates & Sleepwear' },
      { id: 'jackets-coats', name: 'Jackets & Coats' },
      { id: 'jeans', name: 'Jeans' },
      { id: 'jewelry', name: 'Jewelry' },
      { id: 'makeup', name: 'Makeup' },
      { id: 'pants-jumpsuits', name: 'Pants & Jumpsuits' },
      { id: 'shoes', name: 'Shoes' },
      { id: 'shorts', name: 'Shorts' },
      { id: 'skirts', name: 'Skirts' },
      { id: 'sweaters', name: 'Sweaters' },
      { id: 'swim', name: 'Swim' },
      { id: 'tops', name: 'Tops' },
      { id: 'skincare', name: 'Skincare' },
      { id: 'hair', name: 'Hair' },
      { id: 'bath-body', name: 'Bath & Body' },
      { id: 'other', name: 'Other' }
    ]
  },
  {
    id: 'men',
    name: 'Men',
    slug: 'men',
    iconName: 'User',
    colorHex: '#1E293B',
    subcategories: [
      { id: 'all-men', name: 'All Men' },
      { id: 'accessories-men', name: 'Accessories' },
      { id: 'bags-men', name: 'Bags' },
      { id: 'jackets-coats-men', name: 'Jackets & Coats' },
      { id: 'jeans-men', name: 'Jeans' },
      { id: 'pants-men', name: 'Pants' },
      { id: 'shirts', name: 'Shirts' },
      { id: 'shoes-men', name: 'Shoes' },
      { id: 'shorts-men', name: 'Shorts' },
      { id: 'suits-blazers', name: 'Suits & Blazers' },
      { id: 'sweaters-men', name: 'Sweaters' },
      { id: 'swim-men', name: 'Swim' },
      { id: 'underwear-socks', name: 'Underwear & Socks' },
      { id: 'grooming', name: 'Grooming' },
      { id: 'other-men', name: 'Other' }
    ]
  },
  {
    id: 'kids',
    name: 'Kids',
    slug: 'kids',
    iconName: 'Smile',
    colorHex: '#E11D48',
    subcategories: [
      { id: 'all-kids', name: 'All Kids' },
      { id: 'girls-clothing', name: 'Girls Clothing' },
      { id: 'boys-clothing', name: 'Boys Clothing' },
      { id: 'baby-toddler', name: 'Baby & Toddler' },
      { id: 'shoes-kids', name: 'Shoes' },
      { id: 'toys-games-kids', name: 'Toys & Video Games' },
      { id: 'bath-skin-kids', name: 'Bath, Skin & Hair' },
      { id: 'feeding-nursery', name: 'Feeding & Nursery' },
      { id: 'strollers-gear', name: 'Strollers & Gear' },
      { id: 'other-kids', name: 'Other' }
    ]
  },
  {
    id: 'home',
    name: 'Home',
    slug: 'home',
    iconName: 'Home',
    colorHex: '#047857',
    subcategories: [
      { id: 'all-home', name: 'All Home' },
      { id: 'accents-decor', name: 'Accents & Decor' },
      { id: 'bedding', name: 'Bedding' },
      { id: 'bath-home', name: 'Bath' },
      { id: 'dining-entertaining', name: 'Dining & Entertaining' },
      { id: 'kitchen', name: 'Kitchen' },
      { id: 'organization-storage', name: 'Organization & Storage' },
      { id: 'furniture-home', name: 'Furniture' },
      { id: 'lighting', name: 'Lighting' },
      { id: 'other-home', name: 'Other' }
    ]
  },
  {
    id: 'beauty',
    name: 'Beauty',
    slug: 'beauty',
    iconName: 'Sparkles',
    colorHex: '#DB2777',
    subcategories: [
      { id: 'all-beauty', name: 'All Beauty' },
      { id: 'makeup-beauty', name: 'Makeup' },
      { id: 'skincare-beauty', name: 'Skincare' },
      { id: 'hair-beauty', name: 'Hair' },
      { id: 'bath-body-beauty', name: 'Bath & Body' },
      { id: 'fragrance', name: 'Fragrance' },
      { id: 'beauty-tools', name: 'Beauty Tools' },
      { id: 'other-beauty', name: 'Other' }
    ]
  },
  {
    id: 'for-sale',
    name: 'For Sale',
    slug: 'for-sale',
    iconName: 'ShoppingBag',
    colorHex: '#1D4ED8',
    subcategories: [
      { id: 'all-for-sale', name: 'All For Sale' },
      { id: 'antiques', name: 'Antiques & Collectibles' },
      { id: 'appliances', name: 'Appliances' },
      { id: 'arts-crafts', name: 'Arts & Crafts' },
      { id: 'auto-parts', name: 'Auto Parts & Tires' },
      { id: 'beauty-health', name: 'Beauty & Health' },
      { id: 'bikes', name: 'Bicycles & Gear' },
      { id: 'books', name: 'Books & Magazines' },
      { id: 'cars-trucks', name: 'Cars & Trucks' },
      { id: 'cell-phones', name: 'Cell Phones & Accessories' },
      { id: 'clothing', name: 'Clothing & Accessories' },
      { id: 'computers', name: 'Computers & Laptops' },
      { id: 'electronics', name: 'Electronics & Audio' },
      { id: 'furniture', name: 'Furniture & Decor' },
      { id: 'general', name: 'General / Everything Else' },
      { id: 'heavy-equipment', name: 'Heavy Equipment' },
      { id: 'jewelry', name: 'Jewelry & Watches' },
      { id: 'musical-instruments', name: 'Musical Instruments' },
      { id: 'photo-video', name: 'Photo & Video' },
      { id: 'sporting-goods', name: 'Sporting Goods & Fitness' },
      { id: 'tickets', name: 'Tickets & Events' },
      { id: 'tools', name: 'Tools & Hardware' },
      { id: 'toys-games', name: 'Toys & Video Games' },
      { id: 'free-stuff', name: 'Free Stuff' }
    ]
  },
  {
    id: 'housing',
    name: 'Housing & Real Estate',
    slug: 'housing',
    iconName: 'Home',
    colorHex: '#047857',
    subcategories: [
      { id: 'all-housing', name: 'All Housing' },
      { id: 'apts-housing', name: 'Apartments / Housing Rentals' },
      { id: 'rooms-shares', name: 'Rooms & Shared Flats' },
      { id: 'sublets-temporary', name: 'Sublets & Temporary' },
      { id: 'real-estate-for-sale', name: 'Real Estate / Homes for Sale' },
      { id: 'office-commercial', name: 'Office & Commercial Space' },
      { id: 'parking-storage', name: 'Parking & Storage Units' },
      { id: 'vacation-rentals', name: 'Vacation Rentals' }
    ]
  },
  {
    id: 'jobs',
    name: 'Jobs & Careers',
    slug: 'jobs',
    iconName: 'Briefcase',
    colorHex: '#B45309',
    subcategories: [
      { id: 'all-jobs', name: 'All Jobs' },
      { id: 'software-tech', name: 'Software, IT & Engineering' },
      { id: 'admin-office', name: 'Admin & Office Support' },
      { id: 'customer-service', name: 'Customer Service' },
      { id: 'food-hospitality', name: 'Food & Hospitality' },
      { id: 'skilled-trades', name: 'Skilled Trades & Construction' },
      { id: 'healthcare', name: 'Healthcare & Medical' },
      { id: 'marketing-pr', name: 'Marketing, PR & Design' },
      { id: 'finance-accounting', name: 'Finance & Accounting' },
      { id: 'education-teaching', name: 'Education & Tutoring' }
    ]
  },
  {
    id: 'gigs',
    name: 'Gigs & Freelance',
    slug: 'gigs',
    iconName: 'Zap',
    colorHex: '#6D28D9',
    subcategories: [
      { id: 'all-gigs', name: 'All Gigs' },
      { id: 'computer-gigs', name: 'Computer & Web Development' },
      { id: 'creative-gigs', name: 'Creative, Photo & Video' },
      { id: 'event-gigs', name: 'Events, Catering & Promo' },
      { id: 'labor-moving', name: 'Labor & Moving Assistance' },
      { id: 'talent-modeling', name: 'Talent & Acting' },
      { id: 'writing-translation', name: 'Writing, Editing & Translation' }
    ]
  },
  {
    id: 'services',
    name: 'Local Services',
    slug: 'services',
    iconName: 'Wrench',
    colorHex: '#C026D3',
    subcategories: [
      { id: 'all-services', name: 'All Services' },
      { id: 'auto-services', name: 'Automotive Repair & Detailing' },
      { id: 'computer-tech-services', name: 'Computer & Tech Repair' },
      { id: 'handyman-home', name: 'Handyman & Home Repair' },
      { id: 'moving-hauling', name: 'Moving, Hauling & Trash Removal' },
      { id: 'lessons-tutoring', name: 'Lessons, Music & Language' },
      { id: 'beauty-wellness', name: 'Beauty & Wellness Services' },
      { id: 'event-services', name: 'DJ, Event & Party Planning' },
      { id: 'pet-services', name: 'Pet Grooming & Dog Walking' }
    ]
  },
  {
    id: 'community',
    name: 'Community & Discussion',
    slug: 'community',
    iconName: 'Users',
    colorHex: '#0369A1',
    subcategories: [
      { id: 'all-community', name: 'All Community' },
      { id: 'activities-events', name: 'Activities & Meetups' },
      { id: 'artists-musicians', name: 'Artists & Musicians Wanted' },
      { id: 'childcare', name: 'Childcare & Playgroups' },
      { id: 'groups-clubs', name: 'Groups, Hobbies & Gaming' },
      { id: 'local-news', name: 'Local Announcements & News' },
      { id: 'lost-found', name: 'Lost & Found' },
      { id: 'volunteers', name: 'Volunteers Needed' }
    ]
  }
];
