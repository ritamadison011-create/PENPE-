(function () {
  'use strict';

  /* =========================================================================
     1. STATIC DATA & CATALOG CONSTANTS
     ========================================================================= */
  const CITIES = [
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

  const CATEGORIES = [
    {
      id: 'women',
      name: 'Women',
      subcategories: [
        'All Women', 'Accessories', 'Bags', 'Dresses', 'Intimates & Sleepwear',
        'Jackets & Coats', 'Jeans', 'Jewelry', 'Makeup', 'Pants & Jumpsuits',
        'Shoes', 'Shorts', 'Skirts', 'Sweaters', 'Swim', 'Tops',
        'Skincare', 'Hair', 'Bath & Body', 'Other'
      ]
    },
    {
      id: 'men',
      name: 'Men',
      subcategories: [
        'All Men', 'Accessories', 'Bags', 'Jackets & Coats', 'Jeans',
        'Pants', 'Shirts', 'Shoes', 'Shorts', 'Suits & Blazers',
        'Sweaters', 'Swim', 'Underwear & Socks', 'Grooming', 'Other'
      ]
    },
    {
      id: 'kids',
      name: 'Kids',
      subcategories: [
        'All Kids', 'Girls Clothing', 'Boys Clothing', 'Baby & Toddler',
        'Shoes', 'Toys & Video Games', 'Bath, Skin & Hair',
        'Feeding & Nursery', 'Strollers & Gear', 'Other'
      ]
    },
    {
      id: 'home',
      name: 'Home',
      subcategories: [
        'All Home', 'Accents & Decor', 'Bedding', 'Bath',
        'Dining & Entertaining', 'Kitchen', 'Organization & Storage',
        'Furniture', 'Lighting', 'Other'
      ]
    },
    {
      id: 'beauty',
      name: 'Beauty',
      subcategories: [
        'All Beauty', 'Makeup', 'Skincare', 'Hair',
        'Bath & Body', 'Fragrance', 'Beauty Tools', 'Other'
      ]
    },
    {
      id: 'electronics',
      name: 'Electronics',
      subcategories: [
        'All Electronics', 'Phones & Smartwatches', 'Computers & Laptops',
        'Audio & Headphones', 'Cameras & Photography', 'Video Games & Consoles',
        'Tech Accessories', 'Other'
      ]
    },
    {
      id: 'pets',
      name: 'Pets',
      subcategories: [
        'All Pets', 'Dog Supplies', 'Cat Supplies', 'Pet Beds & Furniture',
        'Pet Apparel & Leashes', 'Toys & Grooming', 'Fish & Birds', 'Other'
      ]
    },
    {
      id: 'for-sale',
      name: 'For Sale',
      subcategories: [
        'All For Sale', 'Antiques & Collectibles', 'Appliances', 'Arts & Crafts',
        'Auto Parts & Tires', 'Beauty & Health', 'Bicycles & Gear',
        'Books & Magazines', 'Cars & Trucks', 'Cell Phones & Accessories',
        'Clothing & Accessories', 'Computers & Laptops', 'Electronics & Audio',
        'Furniture & Decor', 'General / Everything Else', 'Heavy Equipment',
        'Jewelry & Watches', 'Musical Instruments', 'Photo & Video',
        'Sporting Goods & Fitness', 'Tickets & Events', 'Tools & Hardware',
        'Toys & Video Games', 'Free Stuff'
      ]
    },
    {
      id: 'housing',
      name: 'Housing & Real Estate',
      subcategories: [
        'All Housing', 'Apartments / Housing Rentals', 'Rooms & Shared Flats',
        'Sublets & Temporary', 'Real Estate / Homes for Sale',
        'Office & Commercial Space', 'Parking & Storage Units', 'Vacation Rentals'
      ]
    },
    {
      id: 'jobs',
      name: 'Jobs & Careers',
      subcategories: [
        'All Jobs', 'Software, IT & Engineering', 'Admin & Office Support',
        'Customer Service', 'Food & Hospitality', 'Skilled Trades & Construction',
        'Healthcare & Medical', 'Marketing, PR & Design',
        'Finance & Accounting', 'Education & Tutoring'
      ]
    },
    {
      id: 'gigs',
      name: 'Gigs & Freelance',
      subcategories: [
        'All Gigs', 'Computer & Web Development', 'Creative, Photo & Video',
        'Events, Catering & Promo', 'Labor & Moving Assistance',
        'Talent & Acting', 'Writing, Editing & Translation'
      ]
    },
    {
      id: 'services',
      name: 'Local Services',
      subcategories: [
        'All Services', 'Automotive Repair & Detailing', 'Computer & Tech Repair',
        'Handyman & Home Repair', 'Moving, Hauling & Trash Removal',
        'Lessons, Music & Language', 'Beauty & Wellness Services',
        'DJ, Event & Party Planning', 'Pet Grooming & Dog Walking'
      ]
    },
    {
      id: 'community',
      name: 'Community & Discussion',
      subcategories: [
        'All Community', 'Activities & Meetups', 'Artists & Musicians Wanted',
        'Childcare & Playgroups', 'Groups, Hobbies & Gaming',
        'Local Announcements & News', 'Lost & Found', 'Volunteers Needed'
      ]
    }
  ];

  const DEPARTMENTS = [
    { name: 'All', category: 'All', subcategory: 'All' },
    {
      name: 'Women',
      category: 'Women',
      subcategory: 'All',
      columns: [
        ['All Women', 'Accessories', 'Bags', 'Dresses', 'Intimates & Sleepwear', 'Jackets & Coats', 'Jeans', 'Jewelry', 'Makeup', 'Pants & Jumpsuits'],
        ['Shoes', 'Shorts', 'Skirts', 'Sweaters', 'Swim', 'Tops', 'Skincare', 'Hair', 'Bath & Body', 'Other']
      ]
    },
    {
      name: 'Men',
      category: 'Men',
      subcategory: 'All',
      columns: [
        ['All Men', 'Accessories', 'Bags', 'Jackets & Coats', 'Jeans', 'Pants', 'Shirts'],
        ['Shoes', 'Shorts', 'Suits & Blazers', 'Sweaters', 'Swim', 'Underwear & Socks', 'Grooming', 'Other']
      ]
    },
    {
      name: 'Kids',
      category: 'Kids',
      subcategory: 'All',
      columns: [
        ['All Kids', 'Girls Clothing', 'Boys Clothing', 'Baby & Toddler', 'Shoes'],
        ['Toys & Video Games', 'Bath, Skin & Hair', 'Feeding & Nursery', 'Strollers & Gear', 'Other']
      ]
    },
    {
      name: 'Home',
      category: 'Home',
      subcategory: 'All',
      columns: [
        ['All Home', 'Accents & Decor', 'Bedding', 'Bath', 'Dining & Entertaining'],
        ['Kitchen', 'Organization & Storage', 'Furniture', 'Lighting', 'Other']
      ]
    },
    {
      name: 'Electronics',
      category: 'Electronics',
      subcategory: 'All',
      columns: [
        ['All Electronics', 'Phones & Smartwatches', 'Computers & Laptops', 'Audio & Headphones'],
        ['Cameras & Photography', 'Video Games & Consoles', 'Tech Accessories', 'Other']
      ]
    },
    {
      name: 'Beauty',
      category: 'Beauty',
      subcategory: 'All',
      columns: [
        ['All Beauty', 'Makeup', 'Skincare', 'Hair'],
        ['Fragrance', 'Bath & Body', 'Beauty Tools', 'Other']
      ]
    },
    {
      name: 'Pets',
      category: 'Pets',
      subcategory: 'All',
      columns: [
        ['All Pets', 'Dog Supplies', 'Cat Supplies', 'Pet Beds & Furniture'],
        ['Pet Apparel & Leashes', 'Toys & Grooming', 'Fish & Birds', 'Other']
      ]
    },
    {
      name: 'Jobs & Careers',
      category: 'Jobs & Careers',
      subcategory: 'All',
      columns: [
        ['All Jobs', 'Software, IT & Engineering', 'Healthcare & Medical', 'Skilled Trades & Construction'],
        ['Food & Hospitality', 'Admin & Office Support', 'Marketing, PR & Design', 'Education & Tutoring']
      ]
    },
    {
      name: 'Local Services',
      category: 'Local Services',
      subcategory: 'All',
      columns: [
        ['All Services', 'Moving, Hauling & Trash Removal', 'Handyman & Home Repair', 'Automotive Repair & Detailing'],
        ['Lessons, Music & Language', 'Beauty & Wellness Services', 'Pet Grooming & Dog Walking', 'DJ, Event & Party Planning']
      ]
    },
    {
      name: '🎉 Posh Parties',
      category: 'Parties',
      subcategory: 'Live',
      columns: [
        ["Today's Live Parties", 'Best in Jewelry Party', 'Luxury Designer Showcase'],
        ['Streetwear & Sneakers Party', 'Everything Kids Party', 'Host a Community Party']
      ]
    }
  ];

  const POSH_PARTIES = [
    {
      id: 'party-tech',
      title: 'Apple & Tech Obsession Party',
      theme: 'Electronics & Audio',
      category: 'Electronics',
      subcategory: 'All',
      host: 'alex_closet',
      hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      sharesCount: '1,420',
      timeStatus: 'LIVE NOW',
      badgeClass: 'party-badge-rose',
      coverImg: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'party-designer',
      title: 'Designer, Vintage & Luxe Finds Party',
      theme: 'Women & Designer',
      category: 'Women',
      subcategory: 'All',
      host: 'elena_style',
      hostAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
      sharesCount: '980',
      timeStatus: 'LIVE NOW',
      badgeClass: 'party-badge-burgundy',
      coverImg: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'party-home',
      title: 'Home, Studio & Mid-Century Decor Party',
      theme: 'Home & Decor',
      category: 'Home',
      subcategory: 'All',
      host: 'soho_studio',
      hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      sharesCount: '640',
      timeStatus: 'STARTS IN 45M',
      badgeClass: 'party-badge-amber',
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
      badgeClass: 'party-badge-indigo',
      coverImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const DEPARTMENT_BUBBLES = [
    { name: 'Women', category: 'Women', subcategory: 'All', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop' },
    { name: 'Men', category: 'Men', subcategory: 'All', img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=400&auto=format&fit=crop' },
    { name: 'Electronics', category: 'Electronics', subcategory: 'All', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' },
    { name: 'Home & Decor', category: 'Home', subcategory: 'All', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=400&auto=format&fit=crop' },
    { name: 'Jobs & Careers', category: 'Jobs & Careers', subcategory: 'All', img: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=400&auto=format&fit=crop' },
    { name: 'Kids & Toys', category: 'Kids', subcategory: 'All', img: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=400&auto=format&fit=crop' },
    { name: 'Beauty', category: 'Beauty', subcategory: 'All', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400&auto=format&fit=crop' },
    { name: 'Local Services', category: 'Local Services', subcategory: 'All', img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400&auto=format&fit=crop' }
  ];

  const TRENDING_BRANDS = [
    'Apple', 'Nike', 'Lululemon', 'Sony', 'Patagonia', 'Herman Miller',
    'West Elm', 'Dell', 'Chanel', "Levi's", 'Bose', 'Canon'
  ];

  const DEFAULT_FORUMS = [
    {
      id: 'fp-1',
      category: 'Local News & Events',
      title: 'Best vintage flea markets in Brooklyn this weekend?',
      author: 'BrooklynHunter99',
      content: 'Looking for advice on vintage furniture and vinyl record markets in Williamsburg or Bushwick. Any recommendations for Saturday morning?',
      timestamp: '2 hours ago',
      repliesCount: 14,
      likesCount: 22
    },
    {
      id: 'fp-2',
      category: 'Housing & Renters',
      title: 'What to look out for during apartment walkthrough in SoHo?',
      author: 'FirstTimeRenterNY',
      content: 'I have a walkthrough for a 1BR loft tomorrow. What hidden red flags should I test (water pressure, noise, outlets, heating)?',
      timestamp: '5 hours ago',
      repliesCount: 29,
      likesCount: 45
    },
    {
      id: 'fp-3',
      category: 'Tech & Electronics',
      title: 'MacBook Pro M2 vs M3 for video editing on the go',
      author: 'PixelCineNYC',
      content: 'Is it worth buying a used M2 Max or waiting for M4 prices to drop on PENPE? Share your real-world experience!',
      timestamp: '1 day ago',
      repliesCount: 18,
      likesCount: 31
    }
  ];

  const DEFAULT_USER = {
    id: 'local-member',
    name: 'Alex Morgan',
    email: 'alex.morgan@penpe.local',
    phone: '(212) 555-0148',
    city: 'New York / Tri-State',
    zipCode: '10012',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    joinedDate: 'March 2024',
    sellerRating: 5.0,
    totalReviews: 18
  };

  const DEFAULT_MESSAGES = [
    {
      id: 'msg-seed-1',
      listingId: 'cl-101',
      listingTitle: '2023 Apple MacBook Pro 16" M2 Max (32GB RAM, 1TB SSD) - Like New',
      listingPrice: 1850,
      listingImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      sellerId: 'usr-901',
      sellerName: 'Marcus Vance',
      buyerId: 'local-member',
      buyerName: 'Alex Morgan',
      senderId: 'usr-901',
      text: 'Hi! Yes, the MacBook Pro is still available and battery health is 98%. Happy to meet in SoHo anytime this week.',
      timestamp: '1h ago',
      status: 'read'
    }
  ];

  const INITIAL_LISTINGS = [
    {"id":"cl-101","title":"2023 Apple MacBook Pro 16\" M2 Max (32GB RAM, 1TB SSD) - Like New","price":1850,"category":"For Sale","subcategory":"Computers & Laptops","location":"SoHo / Tribeca","neighborhood":"Manhattan","zipCode":"10012","description":"Selling my barely used 2023 MacBook Pro 16-inch Space Black. Battery health is at 98% with only 34 cycle counts. Comes with original Apple Magsafe braided cable, 140W USB-C brick, and original box. Zero scratches or dent marks. Clean iCloud log out. Cash or Zelle upon local pickup at SoHo police station or bank lobby.","images":["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-901","sellerName":"Marcus Vance","sellerEmail":"m.vance88@gmail.com","sellerPhone":"(212) 555-0182","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-09T14:30:00Z","viewsCount":342,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Apple"},{"label":"Processor","value":"M2 Max 12-Core"},{"label":"RAM","value":"32GB"},{"label":"Storage","value":"1TB NVMe"},{"label":"Screen Size","value":"16.2 inch Liquid Retina XDR"}]},
    {"id":"cl-102","title":"Mid-Century Modern Velvet L-Shape Sectional Sofa - Emerald Green","price":650,"category":"For Sale","subcategory":"Furniture & Decor","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Beautiful emerald green velvet sectional sofa with walnut tapered legs. Super comfortable high-density foam cushions with removable washable covers. Non-smoking home, no pets. Dimensions: 102\" W x 62\" Chaise Depth. Moving to Los Angeles next week so priced to move quickly. Can help load into your van/truck or arrange curbside delivery!","images":["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-902","sellerName":"Elena Rostova","sellerEmail":"elena.rostova@design.co","sellerPhone":"(718) 555-0144","sellerRating":4.8,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T08:15:00Z","viewsCount":188,"status":"active","isFeatured":true,"isUrgent":true,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Color","value":"Emerald Green"},{"label":"Material","value":"Performance Velvet & Walnut"},{"label":"Dimensions","value":"102\" W x 62\" D x 32\" H"},{"label":"Style","value":"Mid-Century Modern"}]},
    {"id":"cl-103","title":"2019 Honda Civic Sport Hatchback - 42k Miles - Clean Title - Single Owner","price":18900,"category":"For Sale","subcategory":"Cars & Trucks","location":"Queens / Astoria","neighborhood":"Queens","zipCode":"11102","description":"PRISTINE 2019 Honda Civic Sport Hatchback in Sonic Gray Pearl. 42,100 original miles. 1.5L Turbo engine with smooth CVT transmission. Apple CarPlay / Android Auto touchscreen, backup camera, Honda Sensing safety suite, paddle shifters, dark alloy wheels. Always garage parked and serviced exclusively at Paragon Honda. Clean CARFAX report available upon request.","images":["https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-903","sellerName":"David K. Miller","sellerEmail":"davem.civic@yahoo.com","sellerPhone":"(917) 555-0921","sellerRating":5,"sellerJoined":"June 2017","isVerifiedSeller":true,"createdAt":"2026-08-08T11:00:00Z","viewsCount":610,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Make & Model","value":"2019 Honda Civic Sport"},{"label":"Mileage","value":"42,100 miles"},{"label":"Engine","value":"1.5L 4-Cyl Turbo"},{"label":"Transmission","value":"Automatic CVT"},{"label":"Exterior Color","value":"Sonic Gray Pearl"}]},
    {"id":"cl-104","title":"Sony Alpha A7 IV Mirrorless Camera Body + SEL 24-70mm F2.8 GM Lens","price":2450,"category":"For Sale","subcategory":"Photo & Video","location":"Bushwick","neighborhood":"Brooklyn","zipCode":"11237","description":"Complete photography setup! Sony A7 IV 33MP Full-Frame camera body with G-Master FE 24-70mm f/2.8 lens. Low shutter count of 4,200. Comes with 2x Sony NPFZ100 original batteries, dual battery charger, SanDisk Extreme Pro 128GB SD Card, and Peak Design camera strap. Lens element is crystal clear with zero dust or fungal marks. Selling to upgrade to cine setup.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-904","sellerName":"Lucas Chen (Studio Film)","sellerEmail":"lucas.chen.photo@gmail.com","sellerPhone":"(347) 555-0112","sellerRating":4.9,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T18:20:00Z","viewsCount":295,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Sony"},{"label":"Sensor","value":"33MP Full-Frame Exmor R"},{"label":"Shutter Count","value":"4,200"},{"label":"Included Lens","value":"Sony FE 24-70mm F2.8 GM"}]},
    {"id":"cl-105","title":"Spacious Sun-Drenched 1BR Loft Apartment - Doorman, Elevator, In-Unit W/D","price":3200,"category":"Housing & Real Estate","subcategory":"Apartments / Housing Rentals","location":"West Village / Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Available September 1st! Stunning 1 Bedroom / 1 Bath loft apartment with 11ft high ceilings and exposed brick wall. Features floor-to-ceiling southern exposure windows, chef kitchen with Bosch stainless appliances, quartz island, marble bathroom, and in-unit washer/dryer. Full service 24-hr doorman building with rooftop terrace and fitness studio. Pet friendly! Rent includes heat and hot water.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-905","sellerName":"Hudson Real Estate Group","sellerEmail":"rentals@hudsonwestvillage.com","sellerPhone":"(212) 555-0390","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-10T06:45:00Z","viewsCount":1120,"status":"active","isFeatured":true,"isUrgent":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Layout","value":"1 Bed / 1 Bath"},{"label":"Square Feet","value":"780 sq ft"},{"label":"Amenities","value":"Doorman, Gym, Rooftop, W/D"},{"label":"Pet Policy","value":"Cats & Dogs Allowed"}]},
    {"id":"cl-106","title":"Vintage Fender Telecaster 1978 Butterscotch Blonde (Made in USA) + Hardcase","price":2900,"category":"For Sale","subcategory":"Musical Instruments","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Iconic 1978 Fender Telecaster in natural Butterscotch Blonde finish over heavy ash body. All original pickups and electronics with incredible resonant sustain and classic Tele twang tone. Maple neck with comfortable C profile. Includes vintage black hard shell case. Tested and set up by main street luthiers with fresh Ernie Ball 10s.","images":["https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1550985616-10810253b84d?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-906","sellerName":"Sammy \"Strings\" O’Connor","sellerEmail":"sammy.vintageguitars@gmail.com","sellerPhone":"(347) 555-0811","sellerRating":4.9,"sellerJoined":"April 2016","isVerifiedSeller":true,"createdAt":"2026-08-07T16:10:00Z","viewsCount":450,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Year","value":"1978"},{"label":"Brand","value":"Fender"},{"label":"Finish","value":"Butterscotch Blonde"},{"label":"Origin","value":"Corona, California USA"}]},
    {"id":"cl-107","title":"FREE Heavy-Duty Wooden Moving Pallets & Sturdy Cardboard Boxes (Take All!)","price":0,"category":"For Sale","subcategory":"Free Stuff","location":"Long Island City","neighborhood":"Queens","zipCode":"11101","description":"Curbside free pickup! 12 clean heavy duty heat-treated wooden pallets and approximately 35 large double-walled wardrobe & moving boxes. Great for furniture DIY projects, storage, or moving house. First come first serve at loading dock on 44th Drive. No holds!","images":["https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-907","sellerName":"Warehouse Manager Tim","sellerEmail":"tim.licshipping@gmail.com","sellerPhone":"(718) 555-0199","sellerRating":4.7,"sellerJoined":"September 2022","isVerifiedSeller":false,"createdAt":"2026-08-10T10:00:00Z","viewsCount":520,"status":"active","isFeatured":true,"isUrgent":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Price","value":"FREE ($0)"},{"label":"Pickup Type","value":"Curbside / Loading Dock"},{"label":"Quantity","value":"12 Pallets + 35 Boxes"}]},
    {"id":"cl-108","title":"Herman Miller Aeron Ergonomic Chair - Size B - Fully Loaded (Pellicle Mesh)","price":520,"category":"For Sale","subcategory":"Furniture & Decor","location":"Financial District","neighborhood":"Manhattan","zipCode":"10005","description":"Fully loaded Herman Miller Aeron Chair Size B (Medium). Features PostureFit SL lumbar support, fully adjustable armrests with tilt lock and forward tilt, graphite frame, and heavy-duty smooth carpet casters. Cleaned and lubricated. Highly comfortable for 10+ hour remote work days. Pickup near Wall St.","images":["https://images.unsplash.com/photo-1580481072645-022f9a6d1270?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-908","sellerName":"Jason W.","sellerEmail":"jason.w.fidi@gmail.com","sellerPhone":"(212) 555-0844","sellerRating":5,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T09:30:00Z","viewsCount":230,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Herman Miller"},{"label":"Model","value":"Aeron Size B"},{"label":"Color","value":"Graphite Black"},{"label":"Ergonomics","value":"PostureFit SL + Fully Adjustable"}]},
    {"id":"cl-109","title":"Senior Frontend React / TypeScript Engineer (Full-Time Remote or Hybrid NYC)","price":165000,"category":"Jobs & Careers","subcategory":"Software, IT & Engineering","location":"Flatiron District / Remote","neighborhood":"Manhattan","zipCode":"10010","description":"We are seeking an experienced Senior React / TypeScript Developer to join our high-growth fintech startup! Compensation: $150k - $175k Base + Equity + Full Health/Dental + 401(k) Match. Key skills required: React 18, Next.js, TypeScript, Tailwind CSS, GraphQL/REST API architecture. Apply with resume link or portfolio Github.","images":["./assets/job_tech_dev_1789518350991.jpg","https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-909","sellerName":"Apex Financial Tech Recruiting","sellerEmail":"careers@apexfintech.io","sellerPhone":"(212) 555-0700","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-08T15:00:00Z","viewsCount":890,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Senior Frontend Engineer"},{"label":"Salary","value":"$150k - $175k / Year"},{"label":"Job Type","value":"Full-time / Hybrid"},{"label":"Tech Stack","value":"React, TypeScript, Next.js"}]},
    {"id":"cl-110","title":"Professional Hauling, Apartment Moving & Furniture Delivery - 16ft Box Truck","price":75,"category":"Local Services","subcategory":"Moving, Hauling & Trash Removal","location":"All 5 Boroughs + NJ/CT","neighborhood":"New York Metro","zipCode":"10001","description":"Reliable, insured 2-man moving team with clean 16ft box truck! Rates start at $75/hr including fuel, moving blankets, hand trucks, shrink wrap, and straps. No hidden staircase fees. We haul furniture, IKEA pickups, estate cleanouts, and full apartment moves. Over 500 5-star reviews across NY. Call or text for instant photo quote!","images":["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-910","sellerName":"Metro Movers Express","sellerEmail":"booking@metromoversnyc.com","sellerPhone":"(347) 555-MOVE","sellerRating":5,"sellerJoined":"March 2015","isVerifiedSeller":true,"createdAt":"2026-08-10T07:10:00Z","viewsCount":410,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Service Rate","value":"$75 / hour"},{"label":"Vehicle","value":"16ft Box Truck + Ramp"},{"label":"Insurance","value":"Full Commercial Liability"},{"label":"Coverage Area","value":"NYC, Long Island, NJ, CT"}]},
    {"id":"cl-111","title":"Sony PlayStation 5 Disc Console + 2 DualSense Controllers + 3 Games","price":380,"category":"For Sale","subcategory":"Toys & Video Games","location":"Lower East Side","neighborhood":"Manhattan","zipCode":"10002","description":"PS5 Disc Edition console in excellent working condition. Quiet fan, clean optical drive. Includes 1 White DualSense controller, 1 Midnight Black DualSense controller, power chord, HDMI 2.1 cable, and 3 physical game discs: Spider-Man 2, God of War Ragnarok, and Horizon Forbidden West. Factory reset ready for buyer test run!","images":["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-911","sellerName":"Bryan G.","sellerEmail":"bryan.gaming@gmail.com","sellerPhone":"(917) 555-0322","sellerRating":4.8,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T20:15:00Z","viewsCount":310,"status":"active","isFeatured":false,"isUrgent":true,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Platform","value":"Sony PS5"},{"label":"Edition","value":"Disc Drive"},{"label":"Controllers","value":"2x DualSense Wireless"}]},
    {"id":"cl-112","title":"Custom Event Photographer for Weddings, Parties, Portraits & Corporate","price":150,"category":"Gigs & Freelance","subcategory":"Creative, Photo & Video","location":"Bay Area / San Francisco","neighborhood":"Mission District","zipCode":"94110","description":"San Francisco based freelance photographer specializing in candidate portraits, corporate events, birthday parties, engagement shoots, and fashion lookbooks. Rate is $150/hr including color correction and 50+ high resolution edited digital files delivered within 48 hours via private web gallery. Check out my portfolio link!","images":["https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-912","sellerName":"Maya Lin Photography","sellerEmail":"maya@mayalinphoto.com","sellerPhone":"(415) 555-0909","sellerRating":5,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-08-10T09:00:00Z","viewsCount":215,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"San Francisco Bay Area","attributes":[{"label":"Rate","value":"$150 / hour"},{"label":"Turnaround","value":"48 Hours Digital Delivery"},{"label":"Gear","value":"Sony A7S III Dual Cameras"}]},
    {"id":"cl-job-201","title":"Registered Nurse (RN) - Acute Care & Surgical Inpatient Pavilion","price":112000,"category":"Jobs & Careers","subcategory":"Healthcare & Medical","location":"Upper East Side Medical District","neighborhood":"Manhattan","zipCode":"10021","description":"Leading academic medical center seeks compassionate, skilled Registered Nurses (RN) for our state-of-the-art Acute Care and Surgical Recovery Pavilion. Responsibilities include comprehensive patient assessment, IV medication administration, multidisciplinary care rounds, and Epic EHR documentation. $15,000 sign-on bonus available for experienced clinical candidates. 100% employer-covered health and pension.","images":["./assets/job_health_med_1789518363244.jpg","https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Clinical","sellerId":"rec-health-01","sellerName":"MetroHealth University Hospital Center","sellerEmail":"nursing-careers@metrohealthny.org","sellerPhone":"(212) 555-0344","sellerRating":4.9,"sellerJoined":"March 2017","isVerifiedSeller":true,"createdAt":"2026-08-11T10:15:00Z","viewsCount":620,"status":"active","isFeatured":true,"isUrgent":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Registered Nurse (RN)"},{"label":"Salary","value":"$105,000 - $120,000 / Year"},{"label":"Schedule","value":"3x 12-Hour Shifts / Week"},{"label":"License","value":"NYS RN License, BLS/ACLS"},{"label":"Sign-On Bonus","value":"$15,000 Retention Bonus"}]},
    {"id":"cl-job-301","title":"Executive Sous Chef & Culinary Operations Manager","price":82000,"category":"Jobs & Careers","subcategory":"Food & Hospitality","location":"West Village / Meatpacking","neighborhood":"Manhattan","zipCode":"10014","description":"Critically acclaimed farm-to-table dining establishment is seeking an Executive Sous Chef to co-lead our culinary brigade. You will oversee daily line prep, seasonal tasting menu execution highlighting regional Hudson Valley organic purveyors, inventory management, kitchen safety compliance, and line cook mentorship. Fast-paced, supportive kitchen culture with competitive pay and growth path to Executive Chef.","images":["./assets/job_culinary_1789518374545.jpg","https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / On-site","sellerId":"rec-food-01","sellerName":"The Hearth & Orchard Culinary Group","sellerEmail":"chef-careers@hearthorchardnyc.com","sellerPhone":"(212) 555-0923","sellerRating":4.9,"sellerJoined":"August 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T11:30:00Z","viewsCount":510,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Executive Sous Chef"},{"label":"Salary","value":"$80,000 - $88,000 / Year"},{"label":"Culinary Style","value":"Farm-to-Table Contemporary"},{"label":"Benefits","value":"Full Health, Dining Stipend, Bonus"},{"label":"Work Week","value":"5 Days / Evenings"}]},
    {"id":"cl-job-401","title":"Licensed Journeyman Electrician & Commercial Solar Specialist","price":92000,"category":"Jobs & Careers","subcategory":"Skilled Trades & Construction","location":"Brooklyn Navy Yard & Greater NYC","neighborhood":"Brooklyn","zipCode":"11205","description":"Rapidly expanding renewable energy and electrical contracting firm seeking licensed Journeyman Electricians to lead commercial conduit, electrical service panel upgrades, EV fast-charging hubs, and rooftop solar grid installations throughout the NY metro area. We provide fully equipped company van, Milwaukee power tools, safety gear, 401(k) with 5% match, and ongoing certification training.","images":["./assets/job_trades_1789518385100.jpg","https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Field","sellerId":"rec-trades-01","sellerName":"Apex Grid Electrical & Solar Contractors","sellerEmail":"work@apexgridelectric.com","sellerPhone":"(718) 555-0678","sellerRating":5,"sellerJoined":"May 2018","isVerifiedSeller":true,"createdAt":"2026-08-11T12:45:00Z","viewsCount":475,"status":"active","isFeatured":true,"isUrgent":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Journeyman Electrician"},{"label":"Hourly Rate","value":"$42 - $48 / Hour ($88k - $100k)"},{"label":"Perks","value":"Company Van, Gas Card, Tool Allowance"},{"label":"Required","value":"OSHA-30, NYC Journeyman License"},{"label":"Overtime","value":"Time & a Half (1.5x)"}]},
    {"id":"cl-job-501","title":"Lead UI/UX Product Designer & Visual Brand Strategist","price":138000,"category":"Jobs & Careers","subcategory":"Marketing, PR & Design","location":"DUMBO / Remote Flexible","neighborhood":"Brooklyn","zipCode":"11201","description":"Award-winning digital product studio is searching for an imaginative Lead UI/UX & Brand Designer. You will architect intuitive digital experiences, design responsive design systems in Figma, conduct user journey research, and craft bold visual identities for high-impact mobile and web platforms. Generous equity, yearly hardware upgrades, and flexible remote-first schedule.","images":["./assets/job_design_1789518396970.jpg","https://images.unsplash.com/photo-1581291518655-9523c932edcf?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Remote-First","sellerId":"rec-design-01","sellerName":"Studio Prism Interactive Design","sellerEmail":"talent@prismdesign.co","sellerPhone":"(718) 555-0812","sellerRating":5,"sellerJoined":"November 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T13:20:00Z","viewsCount":680,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Lead UI/UX Designer"},{"label":"Salary","value":"$130,000 - $145,000 / Year"},{"label":"Toolstack","value":"Figma, Tokens Studio, Adobe CC"},{"label":"Work Mode","value":"Remote / NYC DUMBO Hub"},{"label":"Equity","value":"Stock Incentive Package"}]},
    {"id":"cl-job-601","title":"Executive Assistant & Corporate Operations Manager to Partners","price":76000,"category":"Jobs & Careers","subcategory":"Admin & Office Support","location":"Rockefeller Plaza / Midtown","neighborhood":"Manhattan","zipCode":"10111","description":"Preeminent venture capital and advisory firm seeks an exceptionally organized, proactive Executive Assistant to support Managing Partners. Duties include complex calendar choreography, international travel logistics, board meeting preparation, executive correspondence, and team offsites. Excellent verbal communication, discretion, and Google Workspace mastery required.","images":["https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Hybrid","sellerId":"rec-admin-01","sellerName":"Rockefeller Partners Capital Group","sellerEmail":"admin-careers@rockefellercap.com","sellerPhone":"(212) 555-0155","sellerRating":4.8,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T14:10:00Z","viewsCount":390,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Executive Assistant to Partners"},{"label":"Salary","value":"$72,000 - $80,000 / Year"},{"label":"Work Model","value":"Hybrid (3 Days Midtown, 2 Remote)"},{"label":"Perks","value":"Annual Performance Bonus, Transit Pass"},{"label":"Skills","value":"Google Workspace, Notion, Travel Desk"}]},
    {"id":"cl-job-701","title":"Senior Financial Analyst & Corporate FP&A Controller","price":130000,"category":"Jobs & Careers","subcategory":"Finance & Accounting","location":"Financial District / Wall Street","neighborhood":"Manhattan","zipCode":"10005","description":"High-growth fintech platform seeks a Senior Financial Analyst to drive our multi-entity financial modeling, monthly P&L forecasts, cash flow analytics, and audit preparation. The ideal candidate possesses a bachelor in Finance/Accounting, 4+ years of FP&A or public accounting experience, and advanced financial modeling in Excel and NetSuite. Competitive bonus structure and rapid advancement path.","images":["https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Hybrid","sellerId":"rec-fin-01","sellerName":"Beacon Financial Partners LLC","sellerEmail":"careers@beaconfinpartners.com","sellerPhone":"(212) 555-0941","sellerRating":5,"sellerJoined":"February 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T15:00:00Z","viewsCount":560,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Senior Financial Analyst (FP&A)"},{"label":"Salary","value":"$120,000 - $135,000 + 15% Bonus"},{"label":"Software","value":"NetSuite, Advanced Excel / VBA, Tableau"},{"label":"Work Model","value":"Hybrid (Financial District Office)"},{"label":"Career Growth","value":"Path to Director of Finance"}]},
    {"id":"cl-job-801","title":"Customer Success Manager & Client Experience Lead","price":68000,"category":"Jobs & Careers","subcategory":"Customer Service","location":"Union Square / Remote","neighborhood":"Manhattan","zipCode":"10003","description":"Join our customer delight team at an innovative local logistics and marketplace tech company! As Customer Success Lead, you will serve as the primary advocate for merchant partners and consumers, managing onboarding, handling tier-2 escalations via chat and voice, troubleshooting workflows, and compiling user feedback. We value empathy, active listening, and high emotional intelligence.","images":["https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / Remote","sellerId":"rec-cs-01","sellerName":"SwiftDrop Logistics Co.","sellerEmail":"people@swiftdrop.io","sellerPhone":"(646) 555-0188","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-11T15:45:00Z","viewsCount":340,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Customer Success Manager"},{"label":"Salary","value":"$65,000 - $72,000 / Year"},{"label":"Toolstack","value":"Zendesk, Intercom, Slack, Notion"},{"label":"Schedule","value":"Monday - Friday (Standard Hours)"},{"label":"Perks","value":"Home Office Budget, Wellness Reimbursement"}]},
    {"id":"cl-job-901","title":"High School Computer Science & STEM Robotics Educator","price":78000,"category":"Jobs & Careers","subcategory":"Education & Tutoring","location":"Brooklyn Heights / Downtown Brooklyn","neighborhood":"Brooklyn","zipCode":"11201","description":"Progressive independent college preparatory school invites passionate educators to join our faculty as Computer Science & Robotics Teacher for grades 9-12. Curriculum covers Python programming fundamentals, web applications, robotics competitions (FIRST Tech Challenge), and computational thinking. Average class size under 15 students, maker lab, and comprehensive pension.","images":["https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop"],"condition":"Full-time / School Calendar","sellerId":"rec-edu-01","sellerName":"Brooklyn Academy of Science & Arts","sellerEmail":"faculty-hiring@brooklynacademy.edu","sellerPhone":"(718) 555-0299","sellerRating":5,"sellerJoined":"April 2017","isVerifiedSeller":true,"createdAt":"2026-08-11T16:20:00Z","viewsCount":420,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"High School CS & STEM Teacher"},{"label":"Salary","value":"$75,000 - $82,000 / 10-Month Year"},{"label":"Class Size","value":"Average 14 Students per Section"},{"label":"Calendar","value":"Summers Off + Winter/Spring Breaks"},{"label":"Credentials","value":"Degree in CS, Engineering or Education"}]},
    {"id":"cl-job-102","title":"Mobile iOS & Android Engineer (React Native & Swift)","price":155000,"category":"Jobs & Careers","subcategory":"Software, IT & Engineering","location":"Williamsburg / Hybrid NYC","neighborhood":"Brooklyn","zipCode":"11249","description":"Fast-scaling consumer lifestyle mobile app is hiring a Senior Mobile Engineer. You will spearhead architectural redesign of our flagship iOS and Android applications using React Native, TypeScript, native Swift/Kotlin bridge modules, and offline SQLite caching. Experience publishing apps with 100k+ downloads, clean animations, and App Store guidelines required.","images":["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop","./assets/job_tech_dev_1789518350991.jpg"],"condition":"Full-time / Hybrid","sellerId":"rec-tech-02","sellerName":"Nova Mobile Labs NYC","sellerEmail":"engineering@novamobile.io","sellerPhone":"(347) 555-0419","sellerRating":4.9,"sellerJoined":"September 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T16:45:00Z","viewsCount":490,"status":"active","isFeatured":false,"isUrgent":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Senior Mobile Engineer"},{"label":"Salary","value":"$145,000 - $160,000 / Year"},{"label":"Tech Stack","value":"React Native, TypeScript, Swift, Jest"},{"label":"Work Mode","value":"Hybrid (2 Days Williamsburg Studio)"},{"label":"Benefits","value":"Health, Dental, 401(k) Match, MacBook Pro M3"}]},
    {"id":"cl-job-202","title":"Lead Physical Therapist (DPT) & Sports Rehabilitation Specialist","price":98000,"category":"Jobs & Careers","subcategory":"Healthcare & Medical","location":"Chelsea / Flatiron","neighborhood":"Manhattan","zipCode":"10011","description":"Premier private orthopedic & sports physical therapy practice seeking a Doctor of Physical Therapy (DPT) to treat marathoners, competitive dancers, and orthopedic patients. Dedicated 1-on-1, 45-minute treatment sessions (no double-booking). State-of-the-art facility featuring AlterG anti-gravity treadmill, Biodex isokinetic testing, and dry needling suites.","images":["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop","./assets/job_health_med_1789518363244.jpg"],"condition":"Full-time / Clinical","sellerId":"rec-health-02","sellerName":"Chelsea Orthopedic & Sports Physio","sellerEmail":"director@chelseaphysio.com","sellerPhone":"(212) 555-0455","sellerRating":5,"sellerJoined":"September 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T17:10:00Z","viewsCount":380,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Physical Therapist (DPT)"},{"label":"Salary","value":"$92,000 - $102,000 / Year"},{"label":"Model","value":"1-on-1 Sessions (No Double Booking)"},{"label":"License Required","value":"NYS Physical Therapy License"},{"label":"Allowance","value":"$2,500 Annual CEU Stipend"}]},
    {"id":"cl-job-402","title":"Master Architectural Woodworker & Custom Cabinetmaker","price":86000,"category":"Jobs & Careers","subcategory":"Skilled Trades & Construction","location":"Long Island City Millwork Studio","neighborhood":"Queens","zipCode":"11101","description":"Luxury architectural millwork and historic brownstone restoration company seeks an experienced Custom Cabinetmaker and Woodworker. Work spans custom walnut library paneling, curved staircases, hidden bookcase doors, and luxury residential cabinetry across Manhattan and Brooklyn. Climate-controlled 9,000 sq ft CNC shop equipped with Festool and SawStop equipment.","images":["https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=1200&auto=format&fit=crop","./assets/job_trades_1789518385100.jpg"],"condition":"Full-time / Shop & Site","sellerId":"rec-trades-02","sellerName":"Heritage Millwork Artisans LLC","sellerEmail":"shopjobs@heritagemillworknyc.com","sellerPhone":"(718) 555-0833","sellerRating":4.9,"sellerJoined":"October 2018","isVerifiedSeller":true,"createdAt":"2026-08-11T17:35:00Z","viewsCount":310,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Master Cabinetmaker"},{"label":"Pay Rate","value":"$38 - $44 / Hour ($80k - $92k)"},{"label":"Projects","value":"Custom High-End Millwork & Historic Restorations"},{"label":"Shop Equipment","value":"SawStop, Festool, 5-Axis CNC"},{"label":"Benefits","value":"Health Plan, Paid Holidays, Tool Allowance"}]},
    {"id":"cl-job-302","title":"Head Roaster & Specialty Coffee Cafe Operations Director","price":58000,"category":"Jobs & Careers","subcategory":"Food & Hospitality","location":"Greenpoint / Williamsburg","neighborhood":"Brooklyn","zipCode":"11222","description":"Award-winning third-wave specialty roastery seeks a passionate Head Roaster and Operations Director. You will oversee production roasting on our Loring S15 Kestrel, manage direct-trade green coffee sourcing from Ethiopia and Colombia, calibrate daily espresso extraction recipes, and mentor our barista squad across 2 flagship cafes. Sensory cupping and SCA certifications preferred.","images":["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop","./assets/job_culinary_1789518374545.jpg"],"condition":"Full-time / On-site","sellerId":"rec-food-02","sellerName":"Equinox Artisan Coffee Roasters","sellerEmail":"roastery@equinoxcoffeebk.com","sellerPhone":"(347) 555-0771","sellerRating":4.8,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T18:00:00Z","viewsCount":290,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Head Roaster & Cafe Director"},{"label":"Salary","value":"$55,000 - $62,000 / Year + Profit Share"},{"label":"Equipment","value":"Loring S15, La Marzocco KB90, Mahlkönig EK43"},{"label":"Perks","value":"Origin Farm Travel, Unlimited Coffee, Health Plan"},{"label":"Schedule","value":"Tuesday - Saturday Morning Shift"}]},
    {"id":"cl-job-902","title":"Private AP Calculus, Physics & SAT Prep Academic Tutor","price":65,"category":"Jobs & Careers","subcategory":"Education & Tutoring","location":"Upper West Side / Online","neighborhood":"Manhattan","zipCode":"10024","description":"Prestigious academic tutoring collective seeks inspiring STEM specialists to coach high school students in AP Calculus BC, AP Physics 1/C, and SAT Math. Rates start at $65 - $85 / hour with flexible after-school and weekend schedules. Ideal candidate holds an advanced degree in Mathematics, Physics, or Engineering and demonstrates infectious enthusiasm for mentoring young minds.","images":["https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"],"condition":"Part-time / Flexible","sellerId":"rec-edu-02","sellerName":"IvySTEM Collegiate Tutors","sellerEmail":"tutoring@ivystemprep.com","sellerPhone":"(212) 555-0610","sellerRating":5,"sellerJoined":"August 2018","isVerifiedSeller":true,"createdAt":"2026-08-11T18:20:00Z","viewsCount":310,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Position","value":"Lead STEM Academic Tutor"},{"label":"Compensation","value":"$65 - $85 / Hour"},{"label":"Subjects","value":"AP Calc BC, AP Physics, SAT/ACT Prep"},{"label":"Hours","value":"10 - 25 Hours / Week (Flexible)"},{"label":"Format","value":"In-Person (UWS) or 1-on-1 Virtual"}]},
    {"id":"cl-fash-101","title":"Reformation Twilight Floral Silk Georgette Midi Dress - Size 4","price":138,"originalPrice":298,"category":"Women","subcategory":"Dresses","brand":"Reformation","size":"4 (S)","location":"SoHo / Manhattan","neighborhood":"Manhattan","zipCode":"10012","description":"Stunning Reformation Twilight silk georgette dress with sweetheart neckline, tie straps, and flattering smocked back. Worn once to a summer garden wedding. Dry-cleaned and in immaculate condition. Smoke-free closet.","images":["https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-01","sellerName":"Camille Dubois","sellerEmail":"camille.closet@poshmail.com","sellerRating":5,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-12T10:00:00Z","viewsCount":640,"likesCount":89,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Reformation"},{"label":"Style","value":"Twilight Midi Dress"},{"label":"Material","value":"100% Silk"},{"label":"Color","value":"Vintage Floral Ivory"}]},
    {"id":"cl-fash-102","title":"Chanel Classic Medium Double Flap Lambskin with Gold Hardware","price":4950,"originalPrice":10200,"category":"Women","subcategory":"Bags","brand":"Chanel","size":"Medium","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Authentic Chanel Classic Double Flap in supple black quilted lambskin with 24k gold plated hardware. Series 14 microchip and NFC chip authenticated. Includes magnetic box, dustbag, camellia flower ribbon, and Entrupy certificate of authenticity.","images":["https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-02","sellerName":"Victoria Sterling","sellerEmail":"v.sterling.nyc@gmail.com","sellerRating":5,"sellerJoined":"January 2018","isVerifiedSeller":true,"createdAt":"2026-08-12T11:30:00Z","viewsCount":1420,"likesCount":245,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Chanel"},{"label":"Model","value":"Classic Medium Double Flap"},{"label":"Hardware","value":"Gold Plated"},{"label":"Leather","value":"Quilted Lambskin"}]},
    {"id":"cl-fash-103","title":"Gucci Princetown Leather Horsebit Mules / Slippers - Size 38 (US 8)","price":440,"originalPrice":890,"category":"Women","subcategory":"Shoes","brand":"Gucci","size":"38 (US 8)","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Classic Gucci Princetown mules in black calfskin leather featuring signature antique gold horsebit detail. Soles have been professionally vibram-protected. Comes with original green Gucci box and twin dustbags.","images":["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-fash-03","sellerName":"Isabella Rossi","sellerEmail":"isabella.closet@yahoo.com","sellerRating":4.9,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-08-12T12:00:00Z","viewsCount":780,"likesCount":112,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Gucci"},{"label":"Style","value":"Princetown Mule"},{"label":"Color","value":"Nero Black"},{"label":"Material","value":"Smooth Calfskin"}]},
    {"id":"cl-fash-104","title":"The North Face 1996 Retro Nuptse 700-Fill Down Jacket - Black - Size M","price":185,"originalPrice":330,"category":"Women","subcategory":"Jackets & Coats","brand":"The North Face","size":"M","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Iconic 1996 Retro Nuptse puffer jacket in classic TNF Black. 700-fill certified goose down warmth with stowable hood and water-repellent DWR finish. Zero rips or feathers leaking. Freshly laundered with Nikwax down wash.","images":["https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-04","sellerName":"Maya Thorne","sellerEmail":"maya.thorne@gmail.com","sellerRating":4.9,"sellerJoined":"November 2021","isVerifiedSeller":true,"createdAt":"2026-08-12T13:10:00Z","viewsCount":520,"likesCount":95,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"The North Face"},{"label":"Model","value":"1996 Retro Nuptse"},{"label":"Insulation","value":"700 Fill Goose Down"}]},
    {"id":"cl-fash-105","title":"Tiffany & Co. Return to Tiffany Heart Tag Bead Bracelet in Sterling Silver","price":220,"originalPrice":475,"category":"Women","subcategory":"Jewelry","brand":"Tiffany & Co.","size":"Small (7 in)","location":"Midtown East","neighborhood":"Manhattan","zipCode":"10022","description":"Authentic Return to Tiffany 4mm silver bead bracelet with engraved mini heart tag. Stamped 925 on tag. Polished at Fifth Ave flagship store. Includes signature robin egg blue pouch and box.","images":["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-05","sellerName":"Claire Vanderbilt","sellerEmail":"claire.v@icloud.com","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-12T14:00:00Z","viewsCount":890,"likesCount":160,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Tiffany & Co."},{"label":"Material","value":"925 Sterling Silver"},{"label":"Length","value":"7 inches (4mm beads)"}]},
    {"id":"cl-fash-106","title":"Lululemon Align High-Rise Pant 25\" in Sonic Pink - Size 6","price":52,"originalPrice":98,"category":"Women","subcategory":"Pants & Jumpsuits","brand":"Lululemon","size":"6","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Authentic buttery-soft Nulu fabric Align pants in vibrant Sonic Pink. 25-inch inseam, weightless buttery feel, hidden waistband pocket. Rip tag intact. No pilling or flaws.","images":["https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-06","sellerName":"Hannah Kim","sellerEmail":"hannah.fit@gmail.com","sellerRating":4.9,"sellerJoined":"June 2022","isVerifiedSeller":true,"createdAt":"2026-08-12T15:20:00Z","viewsCount":410,"likesCount":78,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Lululemon"},{"label":"Fabric","value":"Nulu"},{"label":"Inseam","value":"25 inches"}]},
    {"id":"cl-fash-107","title":"Nike Dunk Low Retro Panda Black/White - Men Size 10.5 / Women 12","price":105,"originalPrice":125,"category":"Men","subcategory":"Shoes","brand":"Nike","size":"10.5 M / 12 W","location":"Lower East Side","neighborhood":"Manhattan","zipCode":"10002","description":"Nike Dunk Low \"Panda\" in White/Black. Brand new with original box (NIB). Purchased directly from Nike SNKRS app with digital receipt proof. Never worn.","images":["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-fash-07","sellerName":"Marcus Vance","sellerEmail":"m.vance88@gmail.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-12T16:15:00Z","viewsCount":960,"likesCount":180,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Nike"},{"label":"Silhouette","value":"Dunk Low"},{"label":"Colorway","value":"White / Black Panda"}]},
    {"id":"cl-fash-108","title":"Patagonia Better Sweater 1/4-Zip Fleece Pullover - Stonewash Gray - Large","price":78,"originalPrice":149,"category":"Men","subcategory":"Sweaters","brand":"Patagonia","size":"L","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Cozy Patagonia Better Sweater quarter-zip pullover in classic Stonewash Gray heather. 100% recycled polyester knitted fleece with raglan sleeves and zippered chest security pocket. Excellent condition.","images":["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-08","sellerName":"Sammy \"Strings\" O’Connor","sellerEmail":"sammy.vintageguitars@gmail.com","sellerRating":4.9,"sellerJoined":"April 2016","isVerifiedSeller":true,"createdAt":"2026-08-12T17:00:00Z","viewsCount":380,"likesCount":65,"status":"active","isFeatured":false,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Patagonia"},{"label":"Model","value":"Better Sweater 1/4 Zip"},{"label":"Fabric","value":"Recycled Polyester Fleece"}]},
    {"id":"cl-fash-109","title":"Dyson Airwrap Multi-Styler Complete Long - Nickel/Copper Edition","price":395,"originalPrice":599,"category":"Beauty","subcategory":"Hair","brand":"Dyson","size":"Complete Long Set","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Dyson Airwrap Multi-Styler Complete Long in special edition Nickel & Rich Copper. Powered by Dyson V9 digital motor with Coanda airflow. Includes all 6 re-engineered attachments, filter cleaning brush, and Prussian blue storage case. Tested and works perfectly.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-fash-09","sellerName":"Elena Rostova","sellerEmail":"elena.rostova@design.co","sellerRating":4.8,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-12T17:45:00Z","viewsCount":1100,"likesCount":220,"status":"active","isFeatured":true,"isUrgent":false,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Brand","value":"Dyson"},{"label":"Edition","value":"Airwrap Complete Long"},{"label":"Motor","value":"Dyson V9 Digital"}]},
    {"id":"wm-101","title":"Reformation Floral Midi Silk Dress in Cherry Blossom","price":145,"originalPrice":278,"category":"Women","subcategory":"Dresses","brand":"Reformation","size":"S / 4","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Stunning 100% georgette silk midi dress with delicate cherry blossom print. Square neckline, slight puff sleeves, and romantic thigh slit. Worn once to a summer wedding and professionally dry-cleaned.","images":["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-801","sellerName":"Chloe Moreau","sellerEmail":"chloe.m@nyfashion.io","sellerRating":4.9,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-11T12:00:00Z","viewsCount":218,"likesCount":42,"sharesCount":15,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Fabric","value":"100% Silk"},{"label":"Occasion","value":"Cocktail & Party"}]},
    {"id":"wm-102","title":"Chanel Classic Medium Double Flap Bag in Caviar Quilted Leather","price":5400,"originalPrice":10200,"category":"Women","subcategory":"Bags","brand":"Chanel","size":"Medium (10 x 6 in)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Authentic Chanel Classic Double Flap in durable black caviar calfskin with 24k gold-plated hardware. Series 28 microchip era. Includes authenticity card, original magnetic box, camellia ribbon, and dustbag.","images":["https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-802","sellerName":"Genevieve Ward","sellerEmail":"gward.luxury@gmail.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T09:30:00Z","viewsCount":580,"likesCount":115,"sharesCount":38,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State","attributes":[{"label":"Hardware","value":"Gold-plated"},{"label":"Leather","value":"Caviar Calfskin"}]},
    {"id":"wm-103","title":"Hermès Oran Leather Slide Sandals in Gold Box Calf","price":490,"originalPrice":760,"category":"Women","subcategory":"Shoes","brand":"Hermès","size":"IT 38 / US 7.5","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Iconic H-cutout Oran flat sandals in signature Gold Epsom leather. Worn carefully 2-3 times with Vibram protective half-soles applied by master cobbler in Nolita. Comes with dustbags and orange box.","images":["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-803","sellerName":"Sienna Blair","sellerEmail":"sienna.b@outlook.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T16:20:00Z","viewsCount":310,"likesCount":54,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-104","title":"Tiffany & Co. T Smile 18K Yellow Gold Pendant Necklace","price":680,"originalPrice":1250,"category":"Women","subcategory":"Jewelry","brand":"Tiffany & Co.","size":"16-18 in adjustable","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Authentic Tiffany & Co. T Smile pendant in solid 18 karat yellow gold. Hallmarked 'T&Co. 750'. Pristine condition, polished recently at Tiffany 5th Avenue flagship. Comes with original teal box, pouch, and ribbon.","images":["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-804","sellerName":"Elena Rostova","sellerEmail":"elena.r@gmail.com","sellerRating":4.9,"sellerJoined":"May 2022","isVerifiedSeller":true,"createdAt":"2026-08-10T11:45:00Z","viewsCount":245,"likesCount":68,"sharesCount":20,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-105","title":"Totême Signature Double-Breasted Wool & Cashmere Trench Coat","price":620,"originalPrice":1150,"category":"Women","subcategory":"Jackets & Coats","brand":"Totême","size":"M / 6-8","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Luxurious heavyweight wool-cashmere drape coat in dark camel. Minimalist draped lapels, oversized dropped shoulders, and self-tie belt. Impeccable Scandinavian tailoring. Worn three times.","images":["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-805","sellerName":"Freja Lindqvist","sellerEmail":"freja.lind@studio.se","sellerRating":5,"sellerJoined":"February 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T18:00:00Z","viewsCount":190,"likesCount":47,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-106","title":"Agolde Riley High Rise Straight Crop Jeans in Washed Black","price":85,"originalPrice":198,"category":"Women","subcategory":"Jeans","brand":"Agolde","size":"27 Waist","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Classic 100% organic cotton rigid denim with button fly and signature distressed hem. High rise with straight crop leg. Perfectly broken in, no stains or thinning.","images":["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-806","sellerName":"Mia Zhang","sellerEmail":"mia.z@gmail.com","sellerRating":4.8,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T15:10:00Z","viewsCount":160,"likesCount":29,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-107","title":"Khaite Cashmere Ribbed Sweetheart Sweater in Ivory","price":520,"originalPrice":1280,"category":"Women","subcategory":"Sweaters","brand":"Khaite","size":"XS / S","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Iconic Maddy ribbed knit sweater from Khaite NY. Features the sculptured sweetheart neckline, elongated sleeves, and thick architectural knit. 100% Mongolian Cashmere.","images":["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-807","sellerName":"Aria Montgomery","sellerEmail":"aria.m@tribecamedia.com","sellerRating":4.9,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-08T11:20:00Z","viewsCount":380,"likesCount":89,"sharesCount":31,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-108","title":"Dior Saddle Bag in Blue Dior Oblique Jacquard","price":2400,"originalPrice":4400,"category":"Women","subcategory":"Bags","brand":"Dior","size":"Medium","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Maria Grazia Chiuri's iconic Saddle bag in classic blue jacquard canvas with gold-finish metal 'CD' hardware on handle and 'D' stirrup clasp. Mint condition.","images":["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-802","sellerName":"Genevieve Ward","sellerEmail":"gward.luxury@gmail.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:15:00Z","viewsCount":420,"likesCount":94,"sharesCount":26,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-109","title":"Christian Louboutin So Kate 120 Patent Pumps in Nude","price":380,"originalPrice":795,"category":"Women","subcategory":"Shoes","brand":"Christian Louboutin","size":"IT 37.5 / US 7","location":"Flatiron","neighborhood":"Manhattan","zipCode":"10010","description":"Iconic stiletto pump in glossy nude patent calfskin with red lacquered sole. 120mm heel. Worn once indoors for a photography shoot. Comes with spare heel taps and dustbag.","images":["https://images.unsplash.com/photo-1581101767113-1677fc2beaa8?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-808","sellerName":"Camille Dupont","sellerEmail":"camille.d@parisfashion.com","sellerRating":4.9,"sellerJoined":"July 2022","isVerifiedSeller":true,"createdAt":"2026-08-07T10:00:00Z","viewsCount":290,"likesCount":63,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-110","title":"Aritzia Wilfred The Melina Vegan Leather Pant in Black","price":75,"originalPrice":148,"category":"Women","subcategory":"Pants & Jumpsuits","brand":"Aritzia Wilfred","size":"4 / 27W","location":"Greenwich Village","neighborhood":"Manhattan","zipCode":"10012","description":"The viral Melina high-waisted straight leg pant in buttery Japanese vegan leather. Contour waistband, five-pocket styling. Like new condition with no creasing or peeling.","images":["https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-809","sellerName":"Harper Lee","sellerEmail":"harper.lee@columbia.edu","sellerRating":4.8,"sellerJoined":"September 2023","isVerifiedSeller":false,"createdAt":"2026-08-06T13:40:00Z","viewsCount":210,"likesCount":51,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-111","title":"Charlotte Tilbury Pillow Talk Lip & Cheek Luxury Palette Bundle","price":60,"originalPrice":115,"category":"Women","subcategory":"Makeup","brand":"Charlotte Tilbury","size":"Full Size 4-Shade","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Brand new in box Charlotte Tilbury Pillow Talk Luxury Eyeshadow Palette + Matte Revolution Pillow Talk Lipstick. Untouched, purchased from Sephora SoHo last month.","images":["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-810","sellerName":"Zoe Kravitz","sellerEmail":"zoe.k@nybeauty.com","sellerRating":5,"sellerJoined":"November 2022","isVerifiedSeller":true,"createdAt":"2026-08-06T09:15:00Z","viewsCount":175,"likesCount":38,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-112","title":"Skims Soft Lounge Long Slip Dress in Onyx Black","price":55,"originalPrice":88,"category":"Women","subcategory":"Intimates & Sleepwear","brand":"Skims","size":"Medium","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Ultra-soft modal ribbed maxi slip dress that hugs curves comfortably. Adjustable spaghetti straps, floor-skimming length. Flattering and versatile. Freshly laundered.","images":["https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-811","sellerName":"Maya Lin","sellerEmail":"maya.lin@gmail.com","sellerRating":4.9,"sellerJoined":"June 2023","isVerifiedSeller":false,"createdAt":"2026-08-05T17:30:00Z","viewsCount":195,"likesCount":44,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-113","title":"Prada Re-Edition 2005 Re-Nylon Shoulder Bag in Desert Beige","price":950,"originalPrice":1950,"category":"Women","subcategory":"Bags","brand":"Prada","size":"Small","location":"Meatpacking District","neighborhood":"Manhattan","zipCode":"10014","description":"Authentic Prada Re-Edition with detachable Saffiano leather trim, chain handle, and webbed nylon crossbody strap with removable coin pouch. Includes authenticity card.","images":["https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-803","sellerName":"Sienna Blair","sellerEmail":"sienna.b@outlook.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T11:10:00Z","viewsCount":360,"likesCount":78,"sharesCount":22,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-114","title":"Zimmermann High Tide Silk Linen Halter Midi Dress","price":490,"originalPrice":995,"category":"Women","subcategory":"Dresses","brand":"Zimmermann","size":"1 (US 4-6)","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Breathtaking Zimmermann nautical print halter dress crafted in structured linen-silk organza with shell button accents and belted waist. Perfect for resort and vacation.","images":["https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-812","sellerName":"Claire Sterling","sellerEmail":"claire.s@uptownny.org","sellerRating":5,"sellerJoined":"May 2019","isVerifiedSeller":true,"createdAt":"2026-08-04T15:40:00Z","viewsCount":270,"likesCount":59,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-115","title":"Gucci Horsebit 1953 Black Leather Loafers","price":450,"originalPrice":920,"category":"Women","subcategory":"Shoes","brand":"Gucci","size":"IT 38 / US 8","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Timeless Gucci 1953 loafers in supple black Italian calfskin with iconic gold horsebit buckle. Crafted in Florence. Very gentle sole wear, leather uppers are immaculate.","images":["https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-801","sellerName":"Chloe Moreau","sellerEmail":"chloe.m@nyfashion.io","sellerRating":4.9,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T10:20:00Z","viewsCount":310,"likesCount":65,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-116","title":"Lululemon Define Jacket Luon in Strawberry Milkshake Pink","price":68,"originalPrice":118,"category":"Women","subcategory":"Jackets & Coats","brand":"Lululemon","size":"Size 6","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Rare sold-out colorway Strawberry Milkshake. Slim fit Luon four-way stretch fabric with thumbholes and fold-over Cuffins. Excellent condition, washed gently on cold and hung dry.","images":["https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-813","sellerName":"Jessica Taylor","sellerEmail":"jtaylor.athleisure@gmail.com","sellerRating":4.7,"sellerJoined":"December 2022","isVerifiedSeller":false,"createdAt":"2026-08-03T16:50:00Z","viewsCount":198,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-117","title":"Sézane Gaspard Cardigan in Vintage Ecru / Rose Pearl","price":85,"originalPrice":145,"category":"Women","subcategory":"Sweaters","brand":"Sézane","size":"S","location":"NoLita","neighborhood":"Manhattan","zipCode":"10012","description":"Parisian iconic soft-touch mohair-blend cardigan with mother-of-pearl buttons that can be worn front or back. In pristine condition from Paris flagship.","images":["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-808","sellerName":"Camille Dupont","sellerEmail":"camille.d@parisfashion.com","sellerRating":4.9,"sellerJoined":"July 2022","isVerifiedSeller":true,"createdAt":"2026-08-03T12:15:00Z","viewsCount":240,"likesCount":55,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-118","title":"Hunza G Domino Swimsuit in Bubblegum Pink Seersucker","price":110,"originalPrice":225,"category":"Women","subcategory":"Swim","brand":"Hunza G","size":"One Size Fits Most (US 2-10)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Seamless crinkle seersucker one-piece with tortoiseshell ring detailing on straps. Scoop neckline and low back. Brand new with hygiene liner still attached.","images":["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-804","sellerName":"Elena Rostova","sellerEmail":"elena.r@gmail.com","sellerRating":4.9,"sellerJoined":"May 2022","isVerifiedSeller":true,"createdAt":"2026-08-02T14:40:00Z","viewsCount":180,"likesCount":39,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-119","title":"Realisation Par The Naomi Wild Things Leopard Silk Skirt","price":95,"originalPrice":180,"category":"Women","subcategory":"Skirts","brand":"Realisation Par","size":"S","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"100% silk satin slip midi skirt with elasticized waistband and classic leopard print. Flows beautifully and pairs with everything from sneakers to boots.","images":["https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-806","sellerName":"Mia Zhang","sellerEmail":"mia.z@gmail.com","sellerRating":4.8,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-02T09:30:00Z","viewsCount":215,"likesCount":48,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-120","title":"Ganni Cotton Poplin Exaggerated Collar Blouse in Crisp White","price":80,"originalPrice":165,"category":"Women","subcategory":"Tops","brand":"Ganni","size":"EU 36 / US 4","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Certified organic cotton poplin top featuring signature ruffled Peter Pan collar and tortoiseshell front button closure. Freshly dry-cleaned.","images":["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-814","sellerName":"Astrid Lind","sellerEmail":"astrid.l@scandistyle.com","sellerRating":4.9,"sellerJoined":"October 2022","isVerifiedSeller":true,"createdAt":"2026-08-01T15:20:00Z","viewsCount":165,"likesCount":36,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-121","title":"Augustinus Bader The Rich Cream (50ml) - Sealed & Unopened","price":190,"originalPrice":290,"category":"Women","subcategory":"Skincare","brand":"Augustinus Bader","size":"50 ml / 1.7 oz","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Award-winning cellular renewal moisturizer with TFC8 technology. Brand new in original cellophane wrap with batch code verified. Purchased from Saks Fifth Ave.","images":["https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-802","sellerName":"Genevieve Ward","sellerEmail":"gward.luxury@gmail.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-01T11:00:00Z","viewsCount":210,"likesCount":49,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-122","title":"Dyson Airwrap Multi-Styler Complete Long in Nickel & Copper","price":420,"originalPrice":599,"category":"Women","subcategory":"Hair","brand":"Dyson","size":"Complete Long Set","location":"Midtown East","neighborhood":"Manhattan","zipCode":"10022","description":"Authentic Dyson Airwrap special edition in Prussian Blue & Rich Copper with all 6 original attachments, storage case, and filter cleaning brush. Tested and works perfectly.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-810","sellerName":"Zoe Kravitz","sellerEmail":"zoe.k@nybeauty.com","sellerRating":5,"sellerJoined":"November 2022","isVerifiedSeller":true,"createdAt":"2026-07-31T17:30:00Z","viewsCount":490,"likesCount":112,"sharesCount":41,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-123","title":"Le Labo Santal 33 Eau de Parfum (100ml / 3.4 oz)","price":195,"originalPrice":320,"category":"Women","subcategory":"Bath & Body","brand":"Le Labo","size":"100 ml / 3.4 oz (95% full)","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Iconic sandalwood, cedarwood, cardamom and violet scent bottled at Le Labo Williamsburg boutique. Sprayed only a handful of times, bottle is 95% full.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-807","sellerName":"Aria Montgomery","sellerEmail":"aria.m@tribecamedia.com","sellerRating":4.9,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-07-31T13:00:00Z","viewsCount":260,"likesCount":58,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-124","title":"Celine Triomphe Oval Acetate Sunglasses in Shiny Black","price":280,"originalPrice":520,"category":"Women","subcategory":"Accessories","brand":"Celine","size":"52-22-145","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Signature Celine oval frames with gold Triomphe hinge motif and smoky grey UV protection lenses. Comes with leather case and microfiber cloth.","images":["https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-801","sellerName":"Chloe Moreau","sellerEmail":"chloe.m@nyfashion.io","sellerRating":4.9,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-07-30T16:15:00Z","viewsCount":230,"likesCount":49,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"wm-125","title":"Saint Laurent Tribute 105 Leather Mules in Cognac Brown","price":320,"originalPrice":775,"category":"Women","subcategory":"Shoes","brand":"Saint Laurent","size":"IT 39 / US 8.5","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Signature woven-strap tribute mule sandal in rich cognac calfskin leather with square stiletto heel. Includes original box and extra heel caps.","images":["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-805","sellerName":"Freja Lindqvist","sellerEmail":"freja.lind@studio.se","sellerRating":5,"sellerJoined":"February 2021","isVerifiedSeller":true,"createdAt":"2026-07-30T10:45:00Z","viewsCount":195,"likesCount":41,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-201","title":"Arc'teryx Beta AR Gore-Tex Pro Shell Jacket in Black Sapphire","price":380,"originalPrice":650,"category":"Men","subcategory":"Jackets & Coats","brand":"Arc'teryx","size":"Men's L","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Authentic Arc'teryx Beta AR hardshell featuring waterproof, windproof Gore-Tex Pro Most Rugged membrane, Cohaesive cordlock hood, and pit zips. Immaculate condition, seam tape 100% intact.","images":["https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-820","sellerName":"Julian Thorne","sellerEmail":"julian.t@outdoorlabs.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-11T14:20:00Z","viewsCount":310,"likesCount":62,"sharesCount":18,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-202","title":"Alden 975 Color 8 Shell Cordovan Longwing Bluchers","price":540,"originalPrice":920,"category":"Men","subcategory":"Shoes","brand":"Alden","size":"US 10.5 D (Barrie Last)","location":"Financial District","neighborhood":"Manhattan","zipCode":"10005","description":"Legendary Alden longwing bluchers made from Horween genuine Color 8 Shell Cordovan with double oak leather soles and storm welt. Rich eggplant patina, brushed with horsehair brush after every wear.","images":["https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-821","sellerName":"Arthur Pendelton","sellerEmail":"arthur.p@wallst.org","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-10T17:40:00Z","viewsCount":260,"likesCount":48,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-203","title":"Barbour Classic Bedale Waxed Cotton Jacket in Olive","price":210,"originalPrice":415,"category":"Men","subcategory":"Jackets & Coats","brand":"Barbour","size":"Size 40 (US Medium)","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Made in South Shields, England. Classic 6oz Sylkoil waxed cotton with corduroy collar, tartan lining, and double rear vents. Rewaxed last autumn at Barbour Brooklyn store.","images":["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-822","sellerName":"Niall Gallagher","sellerEmail":"niall.g@gmail.com","sellerRating":4.8,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T12:10:00Z","viewsCount":195,"likesCount":35,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-204","title":"Common Projects Original Achilles Low in White Leather","price":195,"originalPrice":440,"category":"Men","subcategory":"Shoes","brand":"Common Projects","size":"EU 43 / US 10","location":"NoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Italian smooth nappa leather minimalist sneakers with crisp gold foil serial stamp on heel. Clean rubber margom cupsole with light wear. Comes with original dustbag and spare laces.","images":["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-823","sellerName":"Kenzo Tanaka","sellerEmail":"kenzo.t@creative.studio","sellerRating":4.9,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T15:30:00Z","viewsCount":280,"likesCount":59,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-205","title":"Iron Heart 21oz Extra Heavy Selvedge Denim Jeans (IH-634S)","price":240,"originalPrice":395,"category":"Men","subcategory":"Jeans","brand":"Iron Heart","size":"32 x 34","location":"Bushwick","neighborhood":"Brooklyn","zipCode":"11237","description":"Japanese heavyweight 21oz indigo selvedge denim in straight cut. Red selvedge ID, lined rear pockets, thick leather patch. Chainstitch hemmed at Self Edge NYC. Beginning to show subtle whisker fades.","images":["https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-824","sellerName":"Derrick Cole","sellerEmail":"derrick.c@brooklyndenim.com","sellerRating":4.9,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T11:00:00Z","viewsCount":210,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-206","title":"Suitsupply Napoli Wool & Silk Suit in Navy Herringbone","price":290,"originalPrice":699,"category":"Men","subcategory":"Suits & Blazers","brand":"Suitsupply","size":"40R Jacket / 33W Pant","location":"Midtown","neighborhood":"Manhattan","zipCode":"10017","description":"Italian Vitale Barberis Canonico pure wool fabric with half-canvas construction, notch lapels, and horn buttons. Trousers have side adjusters. Worn only twice for interviews.","images":["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-821","sellerName":"Arthur Pendelton","sellerEmail":"arthur.p@wallst.org","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-08T16:45:00Z","viewsCount":185,"likesCount":38,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-207","title":"Patagonia Better Sweater 1/4-Zip Fleece in Stonewash Heather","price":65,"originalPrice":139,"category":"Men","subcategory":"Sweaters","brand":"Patagonia","size":"Men's M","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"100% recycled polyester fleece knit with sweater-knit aesthetic and fleece interior. Quarter zip with zip-through stand-up collar. No pilling or wear.","images":["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-825","sellerName":"Evan Brooks","sellerEmail":"evan.b@parkslope.org","sellerRating":4.8,"sellerJoined":"April 2022","isVerifiedSeller":false,"createdAt":"2026-08-08T10:15:00Z","viewsCount":170,"likesCount":31,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-208","title":"Filson Rugged Twill Original Briefcase in Tan / Bridle Leather","price":280,"originalPrice":495,"category":"Men","subcategory":"Bags","brand":"Filson","size":"One Size (16 x 12.5 x 4 in)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Water-resistant industrial-weight rugged twill with vegetable-tanned saddle-grade Bridle Leather handles and shoulder strap. Solid brass zipper. Built to last a lifetime.","images":["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-820","sellerName":"Julian Thorne","sellerEmail":"julian.t@outdoorlabs.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-07T13:30:00Z","viewsCount":240,"likesCount":51,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-209","title":"Taylor Stitch The Jack Oxford Shirt in Everyday White","price":55,"originalPrice":125,"category":"Men","subcategory":"Shirts","brand":"Taylor Stitch","size":"Size 40 (Medium)","location":"Greenwich Village","neighborhood":"Manhattan","zipCode":"10012","description":"Heavyweight organic cotton oxford cloth with natural mother-of-pearl buttons. Tailored fit with single chest pocket. Washed cold and hung dry.","images":["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-823","sellerName":"Kenzo Tanaka","sellerEmail":"kenzo.t@creative.studio","sellerRating":4.9,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T09:40:00Z","viewsCount":140,"likesCount":26,"sharesCount":5,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-210","title":"Nike Dunk Low Retro in White Black 'Panda'","price":115,"originalPrice":115,"category":"Men","subcategory":"Shoes","brand":"Nike","size":"US Men's 10.5","location":"Lower East Side","neighborhood":"Manhattan","zipCode":"10002","description":"100% authentic Panda Dunks verified by Sneaker Con NYC. Clean leather upper, padded collar, pristine traction stars on outsole. Original box included.","images":["https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-826","sellerName":"Tariq Owens","sellerEmail":"tariq.kicks@gmail.com","sellerRating":5,"sellerJoined":"December 2020","isVerifiedSeller":true,"createdAt":"2026-08-06T15:20:00Z","viewsCount":330,"likesCount":74,"sharesCount":21,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-211","title":"Acne Studios 1996 Straight Leg Jeans in Mid Blue Trash","price":175,"originalPrice":360,"category":"Men","subcategory":"Jeans","brand":"Acne Studios","size":"31 x 32","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Mid-rise, straight leg 5-pocket denim from Acne Studios Stockholm in vintage stonewash blue. Pink leather back patch, button fly.","images":["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-823","sellerName":"Kenzo Tanaka","sellerEmail":"kenzo.t@creative.studio","sellerRating":4.9,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-08-06T11:15:00Z","viewsCount":210,"likesCount":44,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-212","title":"Red Wing Heritage Iron Ranger 8111 Amber Harness Boots","price":220,"originalPrice":350,"category":"Men","subcategory":"Shoes","brand":"Red Wing Heritage","size":"US 10 D","location":"Red Hook","neighborhood":"Brooklyn","zipCode":"11231","description":"Made in Red Wing, Minnesota. Full-grain oil-tanned Amber Harness leather with 430 Mini-lug Vibram sole and Goodyear welt construction. Conditioned with Red Wing boot oil.","images":["https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-824","sellerName":"Derrick Cole","sellerEmail":"derrick.c@brooklyndenim.com","sellerRating":4.9,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T16:10:00Z","viewsCount":275,"likesCount":56,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-213","title":"Schott NYC 618 Classic Perfecto Steerhide Motorcycle Leather Jacket","price":550,"originalPrice":995,"category":"Men","subcategory":"Jackets & Coats","brand":"Schott NYC","size":"Size 42","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"The quintessential American leather jacket made in Union, New Jersey. Heavyweight U.S. steerhide, asymmetrical front zip, snapped lapels, and half belt with nickel buckle.","images":["https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-826","sellerName":"Tariq Owens","sellerEmail":"tariq.kicks@gmail.com","sellerRating":5,"sellerJoined":"December 2020","isVerifiedSeller":true,"createdAt":"2026-08-05T12:00:00Z","viewsCount":390,"likesCount":86,"sharesCount":25,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-214","title":"Lululemon Commission Slim-Fit Pant 32L in Obsidian Grey","price":70,"originalPrice":128,"category":"Men","subcategory":"Pants","brand":"Lululemon","size":"32W x 32L","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Warpstreme fabric with four-way stretch, shape retention, and breathable feel. Hidden zippered passport pocket. Ideal for daily commuting and travel.","images":["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-825","sellerName":"Evan Brooks","sellerEmail":"evan.b@parkslope.org","sellerRating":4.8,"sellerJoined":"April 2022","isVerifiedSeller":false,"createdAt":"2026-08-04T14:50:00Z","viewsCount":160,"likesCount":28,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-215","title":"Barton Perreira Norton Titanium Round Optical Eyeglasses","price":240,"originalPrice":490,"category":"Men","subcategory":"Accessories","brand":"Barton Perreira","size":"50-21-145","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Handmade in Japan from featherlight matte antique gold titanium with zyl acetate temple inserts. Currently has demo non-prescription lenses. Hard case included.","images":["https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-820","sellerName":"Julian Thorne","sellerEmail":"julian.t@outdoorlabs.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T10:10:00Z","viewsCount":150,"likesCount":32,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-216","title":"Inverallan 1A Hand Knit Heavy Cable Crewneck in Natural Oatmeal","price":260,"originalPrice":475,"category":"Men","subcategory":"Sweaters","brand":"Inverallan","size":"Size 40 (Medium)","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Hand-knitted in Scotland from 100% pure untreated Scottish wool. Intricate traditional Aran cable pattern taking over 70 hours of hand knitting. Substantial and warm.","images":["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-822","sellerName":"Niall Gallagher","sellerEmail":"niall.g@gmail.com","sellerRating":4.8,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-03T16:00:00Z","viewsCount":180,"likesCount":45,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-217","title":"Tom Ford Private Blend Oud Wood Eau de Parfum (100ml)","price":220,"originalPrice":395,"category":"Men","subcategory":"Grooming","brand":"Tom Ford","size":"100 ml / 3.4 oz","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Exotic rosewood and cardamom blended with rare oud wood, sandalwood and vetiver. Authentic with batch code A92. Approx 90% full in original dark architectural flacon.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-821","sellerName":"Arthur Pendelton","sellerEmail":"arthur.p@wallst.org","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-03T11:40:00Z","viewsCount":290,"likesCount":65,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-218","title":"Outlier New Way Tailored Swim & Walk Shorts in Cobalt Blue","price":75,"originalPrice":148,"category":"Men","subcategory":"Shorts","brand":"Outlier","size":"32 Waist","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"F.Cloth 200gsm canvas with water-repellent FMAR finish and flow-through mesh pockets. Wear them all day on the street or jump straight into the ocean.","images":["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-820","sellerName":"Julian Thorne","sellerEmail":"julian.t@outdoorlabs.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-02T15:20:00Z","viewsCount":165,"likesCount":31,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-219","title":"Tanner Goods Classic Full-Grain Saddle Leather Belt in Natural","price":60,"originalPrice":120,"category":"Men","subcategory":"Accessories","brand":"Tanner Goods","size":"Size 34","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Heavyweight 10-11oz vegetable-tanned Meridian English bridle leather with solid stainless steel roller buckle. Developing rich golden caramel patina.","images":["https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-824","sellerName":"Derrick Cole","sellerEmail":"derrick.c@brooklyndenim.com","sellerRating":4.9,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-02T10:15:00Z","viewsCount":140,"likesCount":27,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-220","title":"Todd Snyder + Champion Midweight French Terry Crew Sweatshirt","price":65,"originalPrice":148,"category":"Men","subcategory":"Sweaters","brand":"Todd Snyder","size":"Medium","location":"Gramercy","neighborhood":"Manhattan","zipCode":"10003","description":"Vintage Canadian french terry fleece with classic V-stitch inset at neck, raglan sleeves, and Champion C logo patch on left cuff. Washed black color.","images":["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-825","sellerName":"Evan Brooks","sellerEmail":"evan.b@parkslope.org","sellerRating":4.8,"sellerJoined":"April 2022","isVerifiedSeller":false,"createdAt":"2026-08-01T14:30:00Z","viewsCount":180,"likesCount":36,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-221","title":"Orlebar Brown Bulldog Classic Tailored Swim Shorts in Navy","price":120,"originalPrice":275,"category":"Men","subcategory":"Swim","brand":"Orlebar Brown","size":"32 Waist","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Based on traditional men's trouser pattern with signature engraved side fasteners. Quick-drying polyamide with mesh lining. Made in Portugal.","images":["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-821","sellerName":"Arthur Pendelton","sellerEmail":"arthur.p@wallst.org","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-01T09:00:00Z","viewsCount":175,"likesCount":39,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-222","title":"Boglioli K-Jacket Unstructured Garment-Dyed Wool Blazer","price":340,"originalPrice":980,"category":"Men","subcategory":"Suits & Blazers","brand":"Boglioli","size":"IT 50 / US 40","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Unlined, deconstructed Italian wool blazer in slate charcoal. Double vent, patch pockets, natural horn buttons. Drapes effortlessly over tees or knitwear.","images":["https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-823","sellerName":"Kenzo Tanaka","sellerEmail":"kenzo.t@creative.studio","sellerRating":4.9,"sellerJoined":"May 2020","isVerifiedSeller":true,"createdAt":"2026-07-31T15:10:00Z","viewsCount":220,"likesCount":47,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-223","title":"Mack Weldon 18-Hour Jersey Boxer Briefs (Bundle of 3, New)","price":45,"originalPrice":84,"category":"Men","subcategory":"Underwear & Socks","brand":"Mack Weldon","size":"Men's Large","location":"Financial District","neighborhood":"Manhattan","zipCode":"10004","description":"Pack of 3 brand new, unopened Mack Weldon 18-hour jersey boxers in Black, Navy, and Charcoal Heather. Mesh cooling zones and stay-put waistband.","images":["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-825","sellerName":"Evan Brooks","sellerEmail":"evan.b@parkslope.org","sellerRating":4.8,"sellerJoined":"April 2022","isVerifiedSeller":false,"createdAt":"2026-07-31T11:00:00Z","viewsCount":120,"likesCount":19,"sharesCount":4,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"mn-224","title":"Norse Projects Anton Light Cotton Oxford Button Down Shirt","price":68,"originalPrice":160,"category":"Men","subcategory":"Shirts","brand":"Norse Projects","size":"Medium","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Copenhagen design, woven in Portugal from fine pinpoint Oxford cloth. Classic button-down collar with mother-of-pearl buttons in soft pale sky blue.","images":["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-820","sellerName":"Julian Thorne","sellerEmail":"julian.t@outdoorlabs.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-07-30T13:45:00Z","viewsCount":160,"likesCount":32,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-301","title":"UPPAbaby Vista V2 Stroller System with Bassinet in Gregory Blue","price":580,"originalPrice":1099,"category":"Kids","subcategory":"Strollers & Gear","brand":"UPPAbaby","size":"Single / Expandable to Double","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Includes stroller frame with leather handlebar, toddler rumble seat with bumper bar, overnight sleep certified bassinet with bug shield and rain cover. Meticulously maintained, smooth all-wheel suspension.","images":["https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T11:00:00Z","viewsCount":410,"likesCount":85,"sharesCount":24,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-302","title":"Stokke Tripp Trapp High Chair with Baby Set in Oak Natural","price":220,"originalPrice":399,"category":"Kids","subcategory":"Feeding & Nursery","brand":"Stokke","size":"Standard Adjustable","location":"Brooklyn Heights","neighborhood":"Brooklyn","zipCode":"11201","description":"Norwegian solid oak wood ergonomic high chair that grows with the child. Includes beige Baby Set with 5-point harness and tray table. Clean and sanitized.","images":["https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-831","sellerName":"Emily Thornton","sellerEmail":"emily.t@gmail.com","sellerRating":4.9,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T16:30:00Z","viewsCount":320,"likesCount":68,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-303","title":"Bonpoint Paris Liberty Print Smocked Dress (Girls 4Y)","price":95,"originalPrice":265,"category":"Kids","subcategory":"Girls Clothing","brand":"Bonpoint","size":"4 Years","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Quintessential Bonpoint hand-smocked bodice in exclusive London Liberty floral tana lawn cotton. Pearl button back. Worn once for family portraits.","images":["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-832","sellerName":"Charlotte de Vigny","sellerEmail":"c.devigny@uptown.org","sellerRating":5,"sellerJoined":"October 2019","isVerifiedSeller":true,"createdAt":"2026-08-10T13:15:00Z","viewsCount":180,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-304","title":"Patagonia Kids' Retro-X Deep Pile Fleece Jacket in Natural (Boys 5T)","price":60,"originalPrice":129,"category":"Kids","subcategory":"Boys Clothing","brand":"Patagonia","size":"Boys 5T","location":"Prospect Heights","neighborhood":"Brooklyn","zipCode":"11238","description":"Windproof membrane bonded between 100% recycled polyester fleece exterior and warp-knit mesh lining. Contrast nylon chest pocket with zip. Clean and warm.","images":["https://images.unsplash.com/photo-1503944547408-b6559a445e0f?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T14:40:00Z","viewsCount":195,"likesCount":38,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-305","title":"Kyte Baby Bamboo Rayon Zipper Footies Bundle of 3 in Sage, Oat & Cloud","price":55,"originalPrice":114,"category":"Kids","subcategory":"Baby & Toddler","brand":"Kyte Baby","size":"3-6 Months","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Three buttery soft 97% bamboo rayon breathable one-piece footies with dual two-way zippers and fold-over mitts. Hypoallergenic, perfect for sensitive baby skin.","images":["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-833","sellerName":"Hannah Abbott","sellerEmail":"hannah.a@gmail.com","sellerRating":4.9,"sellerJoined":"June 2022","isVerifiedSeller":false,"createdAt":"2026-08-09T09:20:00Z","viewsCount":230,"likesCount":49,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-306","title":"Magna-Tiles 100-Piece Clear Colors Magnetic Building Set","price":65,"originalPrice":119,"category":"Kids","subcategory":"Toys & Video Games","brand":"Magna-Tiles","size":"100 Tiles Complete","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Original authentic Magna-Tiles STEM architectural 3D building set. Complete 100 piece set with all squares, right triangles, and isosceles pieces. Comes in storage bin.","images":["https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-834","sellerName":"Rebecca Klein","sellerEmail":"rklein.pediatrics@nyu.edu","sellerRating":5,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T15:10:00Z","viewsCount":260,"likesCount":54,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-307","title":"Golden Goose Kids Old School Leather Sneakers in White & Sparkle Silver","price":140,"originalPrice":345,"category":"Kids","subcategory":"Shoes","brand":"Golden Goose","size":"EU 28 / US Little Kid 11","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Handmade in Venice, Italy with distressed calfskin leather, glitter star applique, and hook-and-loop velcro straps with printed logo. Very gentle wear on rubber soles.","images":["https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-832","sellerName":"Charlotte de Vigny","sellerEmail":"c.devigny@uptown.org","sellerRating":5,"sellerJoined":"October 2019","isVerifiedSeller":true,"createdAt":"2026-08-08T11:45:00Z","viewsCount":170,"likesCount":35,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-308","title":"BabyBjörn Bouncer Bliss in Anthracite Cotton Petal Quilt","price":110,"originalPrice":210,"category":"Kids","subcategory":"Strollers & Gear","brand":"BabyBjörn","size":"Birth to 29 lbs","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Natural ergonomic rocking motion powered by baby's own movements. Folds completely flat for storage and travel. Machine washable quilted cotton cover in immaculate condition.","images":["https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:10:00Z","viewsCount":290,"likesCount":61,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-309","title":"Nuna RAVA Convertible All-in-One Car Seat in Caviar Black","price":280,"originalPrice":550,"category":"Kids","subcategory":"Strollers & Gear","brand":"Nuna","size":"5 to 65 lbs (Rear/Forward)","location":"Hoboken","neighborhood":"Hudson","zipCode":"07030","description":"Steel frame with side impact protection pods, no-rethread harness, dual flip-open cup holders, and bamboo blend fabric naturally flame resistant. Never in any accident, verified clean history.","images":["https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-835","sellerName":"Marcus Vance","sellerEmail":"m.vance88@gmail.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-07T09:30:00Z","viewsCount":340,"likesCount":72,"sharesCount":20,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-310","title":"Lalo The Play Table & Two Chairs Set in Coconut & Sage","price":140,"originalPrice":275,"category":"Kids","subcategory":"Feeding & Nursery","brand":"Lalo","size":"Toddler / Kid (Ages 1-5)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Sustainably sourced FSC-certified solid beech wood legs with non-toxic matte polymer top and stackable chairs. Wipe-clean surface, beautiful Scandinavian aesthetic.","images":["https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-831","sellerName":"Emily Thornton","sellerEmail":"emily.t@gmail.com","sellerRating":4.9,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T16:20:00Z","viewsCount":210,"likesCount":44,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-311","title":"Tubby Todd All Over Ointment & Bubble Bath Sensitive Set (New)","price":32,"originalPrice":58,"category":"Kids","subcategory":"Bath, Skin & Hair","brand":"Tubby Todd","size":"8 oz Cream + 16 oz Wash","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Dermatologist and pediatrician tested miracle cream for baby eczema and sensitive dry skin with colloidal oatmeal and jojoba. Brand new, factory safety seals intact.","images":["https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-833","sellerName":"Hannah Abbott","sellerEmail":"hannah.a@gmail.com","sellerRating":4.9,"sellerJoined":"June 2022","isVerifiedSeller":false,"createdAt":"2026-08-06T11:00:00Z","viewsCount":150,"likesCount":29,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-312","title":"LEGO Star Wars Millennium Falcon 75257 Building Starship Set","price":105,"originalPrice":169,"category":"Kids","subcategory":"Toys & Video Games","brand":"LEGO","size":"1,351 Pieces","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Complete 1,351-piece Starship model with 7 characters including Finn, Chewbacca, Lando Calrissian, and C-3PO. Includes original instruction manual and box.","images":["https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-834","sellerName":"Rebecca Klein","sellerEmail":"rklein.pediatrics@nyu.edu","sellerRating":5,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T15:45:00Z","viewsCount":310,"likesCount":67,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-313","title":"Hunter Kids First Classic Waterproof Rain Boots in Yellow","price":35,"originalPrice":75,"category":"Kids","subcategory":"Shoes","brand":"Hunter","size":"US Kids 10 / EU 27","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Handcrafted natural vulcanised rubber rain boots with flatter sole and rounder toe specially designed for little feet. Reflector patches on back. Barely worn.","images":["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-831","sellerName":"Emily Thornton","sellerEmail":"emily.t@gmail.com","sellerRating":4.9,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T10:15:00Z","viewsCount":140,"likesCount":26,"sharesCount":5,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-314","title":"Boden Festive Velvet Embroidered Party Dress (Girls 6Y)","price":45,"originalPrice":98,"category":"Kids","subcategory":"Girls Clothing","brand":"Mini Boden","size":"6-7 Years","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10025","description":"Plush forest green cotton velvet with metallic celestial star embroidery and twirly gathered skirt. Fully cotton lined. Worn for holiday concert only.","images":["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-834","sellerName":"Rebecca Klein","sellerEmail":"rklein.pediatrics@nyu.edu","sellerRating":5,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T13:40:00Z","viewsCount":165,"likesCount":34,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-315","title":"Polo Ralph Lauren Cable-Knit Cotton Cardigan Sweater in Red (Boys 4T)","price":38,"originalPrice":85,"category":"Kids","subcategory":"Boys Clothing","brand":"Polo Ralph Lauren","size":"Boys 4T","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Combed cotton cable-knit with signature embroidered Pony on left chest and dark horn buttons. Rib-knit cuffs and hem. Immaculate condition.","images":["https://images.unsplash.com/photo-1503944547408-b6559a445e0f?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-04T09:00:00Z","viewsCount":150,"likesCount":28,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-316","title":"Pikler Triangle Foldable Wooden Climbing Gym with Slide Ramp","price":120,"originalPrice":240,"category":"Kids","subcategory":"Toys & Video Games","brand":"Montessori Home","size":"Ages 6m - 5y","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Handcrafted solid birch wood climbing triangle with safety locking pins and reversible dual-sided ramp (smooth slide on one side, climbing rocks on other).","images":["https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-833","sellerName":"Hannah Abbott","sellerEmail":"hannah.a@gmail.com","sellerRating":4.9,"sellerJoined":"June 2022","isVerifiedSeller":false,"createdAt":"2026-08-03T15:20:00Z","viewsCount":280,"likesCount":63,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-317","title":"Babyzen YOYO2 Ultra-Compact Lightweight Stroller in Toffee / Black","price":310,"originalPrice":499,"category":"Kids","subcategory":"Strollers & Gear","brand":"Babyzen YOYO","size":"Airline Overhead Cabin Approved","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"The gold standard travel stroller folds with one hand and fits inside overhead airplane bins or subway turnstiles. Faux leather handlebar and padded carry strap.","images":["https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-835","sellerName":"Marcus Vance","sellerEmail":"m.vance88@gmail.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-03T11:15:00Z","viewsCount":350,"likesCount":76,"sharesCount":21,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-318","title":"Beaba Babycook Neo 4-in-1 Glass Steam Cooker & Blender","price":130,"originalPrice":260,"category":"Kids","subcategory":"Feeding & Nursery","brand":"Beaba","size":"Glass Bowl (5.2 cups)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Eco-friendly baby food maker with thermal glass bowl and stainless steel steam basket. Steams, blends, warms, and defrosts homemade purées in under 15 minutes.","images":["https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-832","sellerName":"Charlotte de Vigny","sellerEmail":"c.devigny@uptown.org","sellerRating":5,"sellerJoined":"October 2019","isVerifiedSeller":true,"createdAt":"2026-08-02T16:00:00Z","viewsCount":190,"likesCount":41,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-319","title":"Nintendo Switch OLED Model + Mario Kart 8 Deluxe Bundle","price":260,"originalPrice":410,"category":"Kids","subcategory":"Toys & Video Games","brand":"Nintendo","size":"64GB OLED System","location":"Bay Ridge","neighborhood":"Brooklyn","zipCode":"11209","description":"Vibrant 7-inch OLED screen model with white Joy-Cons, dock with wired LAN port, and AC adapter. Includes physical Mario Kart 8 Deluxe cartridge. Flawless condition with glass screen protector.","images":["https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-835","sellerName":"Marcus Vance","sellerEmail":"m.vance88@gmail.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-02T10:45:00Z","viewsCount":380,"likesCount":82,"sharesCount":23,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-320","title":"See Kai Run Russell Waterproof Winter Snow Boots (Toddler Size 8)","price":32,"originalPrice":72,"category":"Kids","subcategory":"Shoes","brand":"See Kai Run","size":"Toddler 8","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"APMA approved healthy foot development waterproof insulated snow boots with thermal fleece lining and lugged rubber traction outsole. Elastic lace and velcro strap.","images":["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-08-01T15:00:00Z","viewsCount":130,"likesCount":24,"sharesCount":5,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-321","title":"Burt's Bees Baby 100% Organic Cotton Crib Sheets (Set of 2, Cloud & Star)","price":25,"originalPrice":48,"category":"Kids","subcategory":"Feeding & Nursery","brand":"Burt's Bees Baby","size":"Standard Crib (28 x 52 in)","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"GOTS certified breathable combed ring-spun organic jersey cotton fitted sheets with 360-degree elastic band. Super soft, washed in fragrance-free detergent.","images":["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-833","sellerName":"Hannah Abbott","sellerEmail":"hannah.a@gmail.com","sellerRating":4.9,"sellerJoined":"June 2022","isVerifiedSeller":false,"createdAt":"2026-08-01T09:30:00Z","viewsCount":145,"likesCount":31,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-322","title":"HABA Kullerbü Musical Track Marble Ball Run Construction Toy","price":48,"originalPrice":95,"category":"Kids","subcategory":"Toys & Video Games","brand":"HABA","size":"Ages 2-8 Years","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"German engineered beechwood and ABS track system with musical chimes and momentum balls. Complete in original box with all interlocking track connectors.","images":["https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-834","sellerName":"Rebecca Klein","sellerEmail":"rklein.pediatrics@nyu.edu","sellerRating":5,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T14:40:00Z","viewsCount":160,"likesCount":33,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-323","title":"Lovevery The Play Gym Organic Cotton Stage-Based Sensory Mat","price":85,"originalPrice":140,"category":"Kids","subcategory":"Strollers & Gear","brand":"Lovevery","size":"Infant 0-12 Months","location":"Brooklyn Heights","neighborhood":"Brooklyn","zipCode":"11201","description":"Sustainably harvested FSC certified wooden arches with five developmental sensory zones that can be concealed or revealed. Includes high contrast black-and-white cards and teether.","images":["https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-831","sellerName":"Emily Thornton","sellerEmail":"emily.t@gmail.com","sellerRating":4.9,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T10:00:00Z","viewsCount":270,"likesCount":59,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"kd-324","title":"OshKosh B'gosh Classic Denim Overalls (Unisex 3T)","price":20,"originalPrice":44,"category":"Kids","subcategory":"Boys Clothing","brand":"OshKosh B'gosh","size":"3T","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"The timeless heritage hickory stripe denim overalls with clover green label, adjustable shoulder buckles, and genuine brass hardware. Excellent condition.","images":["https://images.unsplash.com/photo-1503944547408-b6559a445e0f?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-830","sellerName":"Sarah Jenkins","sellerEmail":"s.jenkins@brooklynmoms.org","sellerRating":5,"sellerJoined":"March 2020","isVerifiedSeller":true,"createdAt":"2026-07-30T15:30:00Z","viewsCount":140,"likesCount":27,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-401","title":"Herman Miller Eames Lounge Chair & Ottoman in Walnut & Black Leather","price":3800,"originalPrice":6495,"category":"Home","subcategory":"Furniture","brand":"Herman Miller","size":"Classic Size (32.75 x 32.75 x 32 in)","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Authentic Herman Miller production with black metal medallion badge and certificate of authenticity. Oiled walnut molded plywood shells with supple MCL black leather cushions. Museum condition, smoke-free home.","images":["https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-11T13:00:00Z","viewsCount":620,"likesCount":145,"sharesCount":52,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-402","title":"Restoration Hardware Cloud Modular Sofa 3-Piece in White Belgian Linen","price":2600,"originalPrice":5800,"category":"Home","subcategory":"Furniture","brand":"Restoration Hardware","size":"120 in Width (3 Modules)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Authentic RH Cloud sectional comprising Left-Arm, Corner, and Right-Arm chairs in Classic 40-inch depth with Perennials Performance Textured Linen in White. 100% hypoallergenic down fill, slipcovers professionally dry-cleaned.","images":["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-841","sellerName":"Victoria Vance","sellerEmail":"victoria.vance@gmail.com","sellerRating":4.9,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-10T17:15:00Z","viewsCount":510,"likesCount":120,"sharesCount":38,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-403","title":"Le Creuset Enameled Cast Iron Round Dutch Oven (5.5 Qt, Cerise Red)","price":240,"originalPrice":420,"category":"Home","subcategory":"Kitchen","brand":"Le Creuset","size":"5.5 Quart / 26 cm","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Made in France. Iconic enameled cast iron Dutch oven with stainless steel lid knob, sand-colored interior enamel with zero chips or crazing. Handled with supreme care.","images":["https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-842","sellerName":"Chef Matteo Rossi","sellerEmail":"m.rossi@cucinany.com","sellerRating":5,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T11:30:00Z","viewsCount":310,"likesCount":68,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-404","title":"Flos Arco Floor Lamp in White Carrara Marble & Polished Aluminum","price":1450,"originalPrice":3495,"category":"Home","subcategory":"Lighting","brand":"Flos","size":"95 in Height x 86 in Depth","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Designed by Achille and Pier Giacomo Castiglioni in 1962. Solid Carrara marble block base (weighs 140 lbs) with chamfered corners and hole for broomstick carrying. Telescopic stainless steel arch. Stamped Flos Italy.","images":["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-09T16:20:00Z","viewsCount":380,"likesCount":89,"sharesCount":26,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-405","title":"Cultiver 100% Pure European Flax Linen Duvet Cover Set in Cedar","price":180,"originalPrice":395,"category":"Home","subcategory":"Bedding","brand":"Cultiver","size":"Queen Bed (Includes 2 Pillowcases)","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Pre-washed European flax linen with button closures. Earthy rich terracotta cedar shade. Incredibly soft, breathable, and temperature-regulating. Washed with organic wool balls.","images":["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-843","sellerName":"Maya Lin","sellerEmail":"maya.lin@gmail.com","sellerRating":4.9,"sellerJoined":"June 2023","isVerifiedSeller":false,"createdAt":"2026-08-09T10:45:00Z","viewsCount":220,"likesCount":51,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-406","title":"CB2 Dondra Teak Solid Wood Queen Bed Frame with Headboard","price":520,"originalPrice":1099,"category":"Home","subcategory":"Furniture","brand":"CB2","size":"Queen Bed","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"FSC-certified solid reclaimed teak wood with beautiful honey grain variations. Solid wood slat system requires no box spring. Disassembled with all hardware labeled.","images":["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-841","sellerName":"Victoria Vance","sellerEmail":"victoria.vance@gmail.com","sellerRating":4.9,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-08T15:00:00Z","viewsCount":310,"likesCount":64,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-407","title":"Breville the Barista Touch Impress Espresso Machine in Brushed Steel","price":680,"originalPrice":1499,"category":"Home","subcategory":"Kitchen","brand":"Breville","size":"13 x 15 x 16 in","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Touchscreen automated espresso machine with assisted tamping, intelligent dosing, and automatic microfoam milk texturing. Descaled regularly with Breville filters. Includes knock box and portafilter.","images":["https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-842","sellerName":"Chef Matteo Rossi","sellerEmail":"m.rossi@cucinany.com","sellerRating":5,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T11:20:00Z","viewsCount":420,"likesCount":98,"sharesCount":31,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-408","title":"West Elm Mid-Century Pop-Up Storage Coffee Table in Acorn","price":280,"originalPrice":799,"category":"Home","subcategory":"Furniture","brand":"West Elm","size":"48 x 24 x 17.5 in (Opens to 25 in H)","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Eucalyptus wood with acacia veneer in rich acorn finish. Hydraulic pop-up mechanism reveals spacious interior storage compartment ideal for work-from-home.","images":["https://images.unsplash.com/photo-1533779283484-84e14c8e7090?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-844","sellerName":"Gabriel Scott","sellerEmail":"g.scott@designnyc.com","sellerRating":4.8,"sellerJoined":"November 2021","isVerifiedSeller":true,"createdAt":"2026-08-07T14:40:00Z","viewsCount":260,"likesCount":54,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-409","title":"Baccarat Crystal Vega Wine Glasses (Set of 6 in Original Red Box)","price":540,"originalPrice":1200,"category":"Home","subcategory":"Dining & Entertaining","brand":"Baccarat","size":"Set of 6 (7.2 in H)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Handcrafted French crystal stemware designed by Savinel & Rozé. Geometric stacked beveled beads stem. Pristine condition with red presentation box and booklet.","images":["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-845","sellerName":"Beatrice Montgomery","sellerEmail":"bmontgomery@manhattan.org","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-07T10:15:00Z","viewsCount":290,"likesCount":62,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-410","title":"Miyabi Birchwood SG2 Japanese 8-Inch Chef's Gyutoh Knife","price":195,"originalPrice":340,"category":"Home","subcategory":"Kitchen","brand":"Miyabi","size":"8 Inch Blade","location":"NoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Handcrafted in Seki, Japan. SG2 micro-carbide powder steel core clad in 100 layers of Damascus flower pattern with Karelian birch handle. Razor-sharp Honbazuke hone.","images":["https://images.unsplash.com/photo-1593618998160-e34014e67546?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-842","sellerName":"Chef Matteo Rossi","sellerEmail":"m.rossi@cucinany.com","sellerRating":5,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T15:30:00Z","viewsCount":230,"likesCount":49,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-411","title":"Menu Afteroom Counter Stools in Black Steel & Cognac Leather (Set of 2)","price":340,"originalPrice":750,"category":"Home","subcategory":"Dining & Entertaining","brand":"Audo Copenhagen (Menu)","size":"Counter Height (25.6 in Seat H)","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Minimalist Bauhaus-inspired architectural steel counter stools with round aniline cognac leather seats. Sleek, sturdy, and sculptural.","images":["https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-06T11:00:00Z","viewsCount":275,"likesCount":58,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-412","title":"Brooklinen Super-Plush Turkish Cotton Bath Towel Bundle in Smoke Grey","price":65,"originalPrice":128,"category":"Home","subcategory":"Bath","brand":"Brooklinen","size":"2 Bath Towels + 2 Hand Towels","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Heavyweight 820 GSM 100% Turkish cotton plush towels. Luxuriously thick and absorbent. Unused guest bathroom set, washed once.","images":["https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-843","sellerName":"Maya Lin","sellerEmail":"maya.lin@gmail.com","sellerRating":4.9,"sellerJoined":"June 2023","isVerifiedSeller":false,"createdAt":"2026-08-05T16:10:00Z","viewsCount":180,"likesCount":38,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-413","title":"Vitra Noguchi Solid Walnut Coffee Table with 19mm Glass Top","price":1100,"originalPrice":2490,"category":"Home","subcategory":"Furniture","brand":"Vitra / Herman Miller","size":"50 x 36 x 15.75 in","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Designed by Isamu Noguchi in 1944. Two curved interlocking solid American walnut base elements with heavy 3/4-inch teardrop beveled glass top with Noguchi signature engraving.","images":["https://images.unsplash.com/photo-1533779283484-84e14c8e7090?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-05T12:20:00Z","viewsCount":460,"likesCount":105,"sharesCount":32,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-414","title":"Smeg 50's Retro Style 2-Slice Toaster in Pastel Mint Green","price":95,"originalPrice":200,"category":"Home","subcategory":"Kitchen","brand":"Smeg","size":"2-Slice Extra-Wide","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Powder-coated stainless steel body with polished chrome base, backlit control knob with 6 browning levels, bagel and defrost functions. Clean crumb tray, works like new.","images":["https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-844","sellerName":"Gabriel Scott","sellerEmail":"g.scott@designnyc.com","sellerRating":4.8,"sellerJoined":"November 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T15:00:00Z","viewsCount":210,"likesCount":47,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-415","title":"Artemide Tolomeo Classic Aluminum Task Desk Lamp with Base","price":190,"originalPrice":465,"category":"Home","subcategory":"Lighting","brand":"Artemide","size":"Standard Adjustable Arm (up to 51 in)","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Italian architectural icon designed by Michele De Lucchi and Giancarlo Fassina. Polished and matte aluminum with tension-spring cantilever system.","images":["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-04T10:30:00Z","viewsCount":185,"likesCount":42,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-416","title":"Elfa Mesh Storage Drawer Cart System with Hardwood Top","price":110,"originalPrice":240,"category":"Home","subcategory":"Organization & Storage","brand":"The Container Store / Elfa","size":"5-Drawer Wide (21 x 21 x 41 in)","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Heavy-duty epoxy-bonded platinum steel frame with smooth-gliding wire mesh drawers and solid birch wood work top. On locking casters.","images":["https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-841","sellerName":"Victoria Vance","sellerEmail":"victoria.vance@gmail.com","sellerRating":4.9,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-03T16:15:00Z","viewsCount":195,"likesCount":36,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-417","title":"Aesop Olous Aromatique Room Spray (100ml) + Resurrection Hand Soap","price":60,"originalPrice":105,"category":"Home","subcategory":"Accents & Decor","brand":"Aesop","size":"100 ml Room Spray + 500 ml Soap","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Galbanum, grapefruit, and cedar room fragrance spray together with citrus, woody, herbaceous hand wash with pumice. Brand new in Aesop amber bottles.","images":["https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-843","sellerName":"Maya Lin","sellerEmail":"maya.lin@gmail.com","sellerRating":4.9,"sellerJoined":"June 2023","isVerifiedSeller":false,"createdAt":"2026-08-03T11:45:00Z","viewsCount":240,"likesCount":58,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-418","title":"Dyson Purifier Hot+Cool Formaldehyde HP09 in Nickel & Gold","price":420,"originalPrice":769,"category":"Home","subcategory":"Accents & Decor","brand":"Dyson","size":"HEPA H13 Air Purifier + Heater + Fan","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Flagship Dyson purifier that detects and permanently destroys formaldehyde. Fast even whole-room heating and high-velocity cooling. Controlled via MyDyson app or magnetic remote.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-841","sellerName":"Victoria Vance","sellerEmail":"victoria.vance@gmail.com","sellerRating":4.9,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-02T14:30:00Z","viewsCount":380,"likesCount":85,"sharesCount":25,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-419","title":"Muuto Linear Steel Outdoor Dining Table in Off-White","price":550,"originalPrice":1250,"category":"Home","subcategory":"Dining & Entertaining","brand":"Muuto","size":"55 x 31.5 x 28.7 in","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Designed by Thomas Bentzen. Galvanized steel with weather-resistant deep matte powder coating and subtle water drainage gap. Kept on covered terrace.","images":["https://images.unsplash.com/photo-1533779283484-84e14c8e7090?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-08-02T10:00:00Z","viewsCount":230,"likesCount":48,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-420","title":"Parachute Home Cloud Cotton Quilt in Bone (Full/Queen)","price":140,"originalPrice":279,"category":"Home","subcategory":"Bedding","brand":"Parachute","size":"Full / Queen (92 x 96 in)","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Four-ply 100% long-staple Turkish cotton gauze with airy, cloud-like texture and garment-washed softness. Neutral bone beige tone. In clean guest bedroom condition.","images":["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-843","sellerName":"Maya Lin","sellerEmail":"maya.lin@gmail.com","sellerRating":4.9,"sellerJoined":"June 2023","isVerifiedSeller":false,"createdAt":"2026-08-01T15:20:00Z","viewsCount":210,"likesCount":44,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-421","title":"Diptyque Baies & Figuier Giant 5-Wick Scented Ceramic Candle (1500g)","price":190,"originalPrice":395,"category":"Home","subcategory":"Accents & Decor","brand":"Diptyque Paris","size":"1500g (Indoor/Outdoor Ceramic Pot)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Handmade Virebent terracotta pot containing 5 wicks with signature blackcurrant and rose bouquet. Burned for only 3 hours evenly. Wax surface is smooth.","images":["https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-845","sellerName":"Beatrice Montgomery","sellerEmail":"bmontgomery@manhattan.org","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-01T09:40:00Z","viewsCount":280,"likesCount":61,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-422","title":"Staub Cast Iron 3.5-Qt Pumpkin Cocotte in Burnt Orange","price":160,"originalPrice":320,"category":"Home","subcategory":"Kitchen","brand":"Staub","size":"3.5 Quart Cocotte","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Made in France. Beautiful heirloom sculptural pumpkin pot with brass stem handle and black matte enameled interior. Great for autumnal stews and tablescape presentation.","images":["https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-842","sellerName":"Chef Matteo Rossi","sellerEmail":"m.rossi@cucinany.com","sellerRating":5,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T16:00:00Z","viewsCount":250,"likesCount":55,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-423","title":"Menu Carrie Portable LED Table Lamp with Brass Handle","price":85,"originalPrice":185,"category":"Home","subcategory":"Lighting","brand":"Audo Copenhagen (Menu)","size":"9.6 in H x 6 in Dia","location":"NoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Danish rechargeable cordless opal glass globe lantern with brushed solid brass detachable arch handle. 3-step dimmer with USB magnetic charging cable.","images":["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-840","sellerName":"Oliver Hayes","sellerEmail":"oliver.h@architectural.design","sellerRating":5,"sellerJoined":"February 2018","isVerifiedSeller":true,"createdAt":"2026-07-31T11:20:00Z","viewsCount":210,"likesCount":46,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"hm-424","title":"Frette Hotel Classic White Sateen Queen Sheet Set","price":240,"originalPrice":595,"category":"Home","subcategory":"Bedding","brand":"Frette","size":"Queen Bed Set","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Pure cotton Italian luxury sateen with topstitched borders as found in the world's most prestigious luxury hotels. Pristine white condition.","images":["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-845","sellerName":"Beatrice Montgomery","sellerEmail":"bmontgomery@manhattan.org","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-07-30T14:10:00Z","viewsCount":270,"likesCount":59,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-501","title":"La Mer Crème de la Mer Moisturizing Cream (60ml / 2 oz) - Factory Sealed","price":240,"originalPrice":380,"category":"Beauty","subcategory":"Skincare","brand":"La Mer","size":"60 ml / 2 oz","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Authentic Crème de la Mer with cell-renewing Miracle Broth. Brand new in original cellophane with spatulita, batch code stamped A23. Purchased from Bergdorf Goodman.","images":["https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T15:00:00Z","viewsCount":480,"likesCount":110,"sharesCount":35,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-502","title":"Baccarat Rouge 540 Eau de Parfum by Maison Francis Kurkdjian (70ml)","price":220,"originalPrice":345,"category":"Beauty","subcategory":"Bath & Body","brand":"Maison Francis Kurkdjian","size":"70 ml / 2.4 oz (95% full)","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Iconic amber woody floral fragrance with jasmine, saffron, cedarwood, and ambergris accord. Sprayed only 4-5 times, level is at top shoulder. Includes original gold-embossed box.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-851","sellerName":"Siddharth Mehta","sellerEmail":"sid.mehta@gmail.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T18:20:00Z","viewsCount":540,"likesCount":130,"sharesCount":42,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-503","title":"NuFACE Trinity+ Advanced Facial Toning Device & Microcurrent Kit","price":190,"originalPrice":395,"category":"Beauty","subcategory":"Tools & Accessories","brand":"NuFACE","size":"Complete Kit with Booster Gel","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Smart microcurrent device clinically shown to lift, contour, and tighten skin tone. Includes charging cradle, Aqua Gel activator, and travel pouch. Sanitized and tested.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-852","sellerName":"Dr. Cynthia Cole","sellerEmail":"ccole.aesthetics@nyderm.com","sellerRating":5,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T12:00:00Z","viewsCount":310,"likesCount":68,"sharesCount":21,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-504","title":"Tom Ford Soleil Blanc Shimmering Body Oil & Travel EDP Set","price":85,"originalPrice":160,"category":"Beauty","subcategory":"Bath & Body","brand":"Tom Ford","size":"100ml Oil + 10ml EDP","location":"Flatiron","neighborhood":"Manhattan","zipCode":"10010","description":"Solar floral amber scent with decadent golden and platinum shimmer suspended in silky, lightweight moisturizing oil. Both items brand new in gold gift set box.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T17:10:00Z","viewsCount":260,"likesCount":59,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-505","title":"SkinCeuticals C E Ferulic Combination Antioxidant Serum (30ml)","price":120,"originalPrice":182,"category":"Beauty","subcategory":"Skincare","brand":"SkinCeuticals","size":"30 ml / 1 fl oz","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Gold standard vitamin C serum with 15% pure L-ascorbic acid, 1% alpha tocopherol, and 0.5% ferulic acid. Fresh pale champagne color (not oxidized). Unopened dropper bottle.","images":["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-852","sellerName":"Dr. Cynthia Cole","sellerEmail":"ccole.aesthetics@nyderm.com","sellerRating":5,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T11:30:00Z","viewsCount":390,"likesCount":92,"sharesCount":27,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-506","title":"Pat McGrath Labs Mothership V: Bronze Seduction Eyeshadow Palette","price":85,"originalPrice":128,"category":"Beauty","subcategory":"Makeup","brand":"Pat McGrath Labs","size":"10 Shades Full Palette","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Couture ten-pan eyeshadow palette with Astral Luna Gold and Rose Gold 005. Black lacquered compact with beveled glass mirror. Swatched only once on clean arm.","images":["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-853","sellerName":"Gia Carbone","sellerEmail":"gia.makeup@glamnyc.com","sellerRating":4.9,"sellerJoined":"February 2022","isVerifiedSeller":true,"createdAt":"2026-08-08T16:00:00Z","viewsCount":280,"likesCount":64,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-507","title":"Oribe Gold Lust Repair & Restore Shampoo, Conditioner & Hair Oil Trio","price":110,"originalPrice":196,"category":"Beauty","subcategory":"Hair","brand":"Oribe","size":"250ml Shampoo + 200ml Mask + 100ml Oil","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Award-winning bio-restorative complex with Mediterranean cypress extract and argan oil. Salon purchased, brand new and never opened.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-854","sellerName":"Lara Croft","sellerEmail":"lara.c@salonseven.com","sellerRating":4.9,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T10:45:00Z","viewsCount":340,"likesCount":78,"sharesCount":22,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-508","title":"Byredo Gypsy Water Eau de Parfum (100ml / 3.4 oz)","price":180,"originalPrice":320,"category":"Beauty","subcategory":"Bath & Body","brand":"Byredo","size":"100 ml / 3.4 oz","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Stockholm fragrance icon with bergamot, lemon, pepper, juniper berries, incense, pine needles and amber. 90% remaining in original minimalist glass flacon.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-851","sellerName":"Siddharth Mehta","sellerEmail":"sid.mehta@gmail.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-07T15:20:00Z","viewsCount":310,"likesCount":71,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-509","title":"Dior Lip Glow & Lip Maximizer Plumping Gloss Duo in 001 Pink (New)","price":55,"originalPrice":88,"category":"Beauty","subcategory":"Makeup","brand":"Dior","size":"Full Size Duo","location":"Midtown","neighborhood":"Manhattan","zipCode":"10022","description":"Viral color-reviving lip balm and hyaluronic acid-infused plumping gloss in universal sheer pink. Brand new in silver packaging.","images":["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T09:40:00Z","viewsCount":270,"likesCount":62,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-510","title":"Dr. Dennis Gross Skincare DRx SpectraLite FaceWare Pro LED Mask","price":280,"originalPrice":455,"category":"Beauty","subcategory":"Tools & Accessories","brand":"Dr. Dennis Gross","size":"Full Face Red & Blue Light","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"FDA-cleared 3-minute LED mask featuring 100 red LED lights to stimulate collagen and 62 blue lights to target blemish-causing bacteria. Sanitize with alcohol, works flawlessly.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-852","sellerName":"Dr. Cynthia Cole","sellerEmail":"ccole.aesthetics@nyderm.com","sellerRating":5,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T14:30:00Z","viewsCount":380,"likesCount":89,"sharesCount":28,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-511","title":"Hermès Les Mains Hermès Complete Nail Enamel Trio in Rouge H & Orange","price":85,"originalPrice":165,"category":"Beauty","subcategory":"Makeup","brand":"Hermès","size":"3 x 15ml","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Luxury bio-sourced pigment nail lacquer bottles designed by Pierre Hardy with white-and-gold caps. Unused in signature orange mini boxes.","images":["https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-06T10:15:00Z","viewsCount":190,"likesCount":43,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-512","title":"Kérastase Chronologiste Regenerating Hair Care Caviar Mask (200ml)","price":48,"originalPrice":78,"category":"Beauty","subcategory":"Hair","brand":"Kérastase Paris","size":"200 ml / 6.8 fl oz","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Youth revitalizing hair mask enriched with hyaluronic acid, abyssine, and vitamin E for intensive nourishment and shine. Sealed, fresh batch.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-854","sellerName":"Lara Croft","sellerEmail":"lara.c@salonseven.com","sellerRating":4.9,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T15:40:00Z","viewsCount":175,"likesCount":38,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-513","title":"Kilian Paris Love, Don't Be Shy Eau de Parfum (50ml Refillable)","price":195,"originalPrice":295,"category":"Beauty","subcategory":"Bath & Body","brand":"Kilian Paris","size":"50 ml / 1.7 oz","location":"Meatpacking District","neighborhood":"Manhattan","zipCode":"10014","description":"Famous marshmallow gourmand with orange blossom and luscious honeysuckle. White and gold lacquer bottle in white coffret with gold snake talisman.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-851","sellerName":"Siddharth Mehta","sellerEmail":"sid.mehta@gmail.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T11:00:00Z","viewsCount":330,"likesCount":75,"sharesCount":20,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-514","title":"Tatcha The Dewy Skin Cream Rich Moisturizer (75ml Jumbo Size)","price":62,"originalPrice":92,"category":"Beauty","subcategory":"Skincare","brand":"Tatcha","size":"75 ml / 2.5 fl oz","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Japanese purple rice antioxidant moisturizer that plumps skin with dewy radiance. Includes gold application spoon. Unopened with foil seal intact.","images":["https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-853","sellerName":"Gia Carbone","sellerEmail":"gia.makeup@glamnyc.com","sellerRating":4.9,"sellerJoined":"February 2022","isVerifiedSeller":true,"createdAt":"2026-08-04T16:10:00Z","viewsCount":240,"likesCount":54,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-515","title":"Hourglass Ambient Lighting Edit Unlocked Face Palette in Jellyfish","price":68,"originalPrice":90,"category":"Beauty","subcategory":"Makeup","brand":"Hourglass Cosmetics","size":"6 Ambient Powders","location":"Greenwich Village","neighborhood":"Manhattan","zipCode":"10012","description":"Limited holiday edition with artwork by Katie Scott. Includes finishing powders, bronzer, blush, and strobe highlighter. Very light use.","images":["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-853","sellerName":"Gia Carbone","sellerEmail":"gia.makeup@glamnyc.com","sellerRating":4.9,"sellerJoined":"February 2022","isVerifiedSeller":true,"createdAt":"2026-08-04T09:50:00Z","viewsCount":215,"likesCount":49,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-516","title":"Artis Elite Mirror 10-Brush Complete Makeup Application Set","price":140,"originalPrice":360,"category":"Beauty","subcategory":"Tools & Accessories","brand":"Artis","size":"10 Brushes + Case","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Ergonomic cosmeFibre dense synthetic bristles that deliver airbrushed complexion finishes. Washed and sanitized with Cinema Secrets cleaner.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-08-03T14:40:00Z","viewsCount":180,"likesCount":39,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-517","title":"Biologique Recherche Lotion P50 1970 Balancing Exfoliator (250ml)","price":95,"originalPrice":140,"category":"Beauty","subcategory":"Skincare","brand":"Biologique Recherche","size":"250 ml / 8.4 oz","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Cult French chemical exfoliator with poly-, alpha-, and beta-hydroxy acids, vinegar, and sulfur. Brand new with security cap seal unbroken.","images":["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-852","sellerName":"Dr. Cynthia Cole","sellerEmail":"ccole.aesthetics@nyderm.com","sellerRating":5,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-03T10:10:00Z","viewsCount":320,"likesCount":73,"sharesCount":21,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-518","title":"Jo Malone Wood Sage & Sea Salt Cologne (100ml / 3.4 oz)","price":85,"originalPrice":165,"category":"Beauty","subcategory":"Bath & Body","brand":"Jo Malone London","size":"100 ml / 3.4 oz","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Mineral notes of rugged cliffs mingles with woody earthiness of sage. 95% full bottle with silver cap and cream box with black grosgrain ribbon.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-851","sellerName":"Siddharth Mehta","sellerEmail":"sid.mehta@gmail.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-08-02T15:00:00Z","viewsCount":220,"likesCount":49,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-519","title":"Gisou Honey Infused Hair Care Ritual Set (Shampoo, Mask, Oil)","price":70,"originalPrice":125,"category":"Beauty","subcategory":"Hair","brand":"Gisou by Negin Mirsalehi","size":"Full Size 3-Piece Set","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Formulated with Mirsalehi honey from the family bee garden to intensely hydrate and nourish dull hair. Brand new in pastel pink presentation set.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-854","sellerName":"Lara Croft","sellerEmail":"lara.c@salonseven.com","sellerRating":4.9,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-02T09:30:00Z","viewsCount":195,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-520","title":"Westman Atelier Petite Lit Up Highlight Stick in Nectar & Brûlée","price":42,"originalPrice":72,"category":"Beauty","subcategory":"Makeup","brand":"Westman Atelier","size":"Set of 2 Sticks","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Clean, translucent glassy gel highlighter that creates fresh radiant skin with Ayurvedic oils. Brand new in signature matte black cylindrical tubes.","images":["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-853","sellerName":"Gia Carbone","sellerEmail":"gia.makeup@glamnyc.com","sellerRating":4.9,"sellerJoined":"February 2022","isVerifiedSeller":true,"createdAt":"2026-08-01T14:15:00Z","viewsCount":170,"likesCount":36,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-521","title":"Sunday Riley Good Genes All-In-One Lactic Acid Treatment (50ml)","price":68,"originalPrice":122,"category":"Beauty","subcategory":"Skincare","brand":"Sunday Riley","size":"50 ml / 1.7 oz Super Size","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Purified lactic acid exfoliating treatment clarifying pores, evening dark spots, and boosting radiance. Brand new, pump dispenser sealed.","images":["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-852","sellerName":"Dr. Cynthia Cole","sellerEmail":"ccole.aesthetics@nyderm.com","sellerRating":5,"sellerJoined":"April 2021","isVerifiedSeller":true,"createdAt":"2026-08-01T09:00:00Z","viewsCount":210,"likesCount":47,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-522","title":"Frederic Malle Portrait of a Lady Eau de Parfum (100ml)","price":260,"originalPrice":445,"category":"Beauty","subcategory":"Bath & Body","brand":"Editions de Parfums Frédéric Malle","size":"100 ml / 3.4 oz","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Dominique Ropion masterpiece containing 400 Turkish roses per bottle over patchouli, sandalwood, frankincense, and clove. 95% full with retail cylinder.","images":["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-851","sellerName":"Siddharth Mehta","sellerEmail":"sid.mehta@gmail.com","sellerRating":4.9,"sellerJoined":"October 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T16:30:00Z","viewsCount":360,"likesCount":84,"sharesCount":25,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-523","title":"ghd Platinum+ 1-Inch Styler Smart Ceramic Flat Iron Hair Straightener","price":140,"originalPrice":279,"category":"Beauty","subcategory":"Tools & Accessories","brand":"ghd","size":"1-Inch Floating Plates","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Ultra-zone predictive technology predicting hair needs and constant 365°F optimum styling temperature. Swivel cord and silicone heat-resistant guard.","images":["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-854","sellerName":"Lara Croft","sellerEmail":"lara.c@salonseven.com","sellerRating":4.9,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T11:00:00Z","viewsCount":190,"likesCount":41,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"bt-524","title":"Sulwhasoo First Care Activating Serum VI (90ml Jumbo)","price":58,"originalPrice":96,"category":"Beauty","subcategory":"Skincare","brand":"Sulwhasoo","size":"90 ml / 3.04 fl oz","location":"Lower East Side","neighborhood":"Manhattan","zipCode":"10002","description":"Sixth generation Korean herbal booster serum with Ginsenomics and JAUM Balancing Complex. Absorbs quickly to awaken skin luminosity. Sealed packaging.","images":["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-850","sellerName":"Valerie Dupont","sellerEmail":"valerie.d@luxuryglow.com","sellerRating":5,"sellerJoined":"August 2020","isVerifiedSeller":true,"createdAt":"2026-07-30T13:20:00Z","viewsCount":165,"likesCount":35,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-601","title":"Apple MacBook Pro 16-inch M3 Max (36GB RAM / 1TB SSD) Space Black","price":2450,"originalPrice":3499,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Apple","size":"16-inch Liquid Retina XDR","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Apple M3 Max chip with 14-core CPU and 30-core GPU, 36GB unified memory, 1TB high-speed SSD. Pristine Space Black anodization with AppleCare+ coverage through late 2027. Battery cycle count: 24, 100% capacity.","images":["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T13:45:00Z","viewsCount":680,"likesCount":160,"sharesCount":48,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-602","title":"Sony Alpha a7 IV Full-Frame Mirrorless Camera with FE 24-70mm f/2.8 GM","price":2600,"originalPrice":3998,"category":"Electronics","subcategory":"Cameras & Photography","brand":"Sony","size":"33MP Full Frame + GM Lens","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Sony A7 IV 33MP body with BIONZ XR processing engine and 4K 60p 10-bit video. Bundled with Sony G Master 24-70mm f/2.8 zoom lens with B+W UV filter. Shutter count under 4,200.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-861","sellerName":"Lucas Silva","sellerEmail":"lucas.photo@brooklynlens.com","sellerRating":4.9,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T17:00:00Z","viewsCount":520,"likesCount":125,"sharesCount":36,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-603","title":"Apple iPhone 15 Pro Max 256GB Natural Titanium (Unlocked)","price":820,"originalPrice":1199,"category":"Electronics","subcategory":"Cell Phones & Accessories","brand":"Apple","size":"256GB Storage","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Factory unlocked for all carriers worldwide. Pristine grade A condition, always kept in Apple silicone case with sapphire screen protector. 97% battery health.","images":["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-10T11:15:00Z","viewsCount":590,"likesCount":140,"sharesCount":42,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-604","title":"Sony WH-1000XM5 Wireless Noise-Canceling Headphones in Silver","price":240,"originalPrice":399,"category":"Electronics","subcategory":"Audio & Headphones","brand":"Sony","size":"Over-Ear Wireless","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Industry-leading noise cancelation with Auto NC Optimizer, 30-hour battery life, and crystal-clear hands-free calling. Complete in zippered travel case with auxiliary cable and USB charger.","images":["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T16:40:00Z","viewsCount":380,"likesCount":85,"sharesCount":24,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-605","title":"Sonos Era 300 Spatial Audio Smart Speaker in Matte Black","price":310,"originalPrice":449,"category":"Electronics","subcategory":"Audio & Headphones","brand":"Sonos","size":"Six Driver Dolby Atmos","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Breakthrough acoustic design with Dolby Atmos spatial audio, Trueplay room tuning, WiFi 6, and AirPlay 2 support. Flawless condition, original power cord.","images":["https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T10:20:00Z","viewsCount":290,"likesCount":63,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-606","title":"Apple iPad Pro 11-inch M4 256GB Wi-Fi in Space Black with Apple Pencil Pro","price":840,"originalPrice":1128,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Apple","size":"11-inch Ultra Retina XDR OLED","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Ultra-thin 5.1mm design with breakthrough Tandem OLED display and M4 silicon speed. Bundled with the new Apple Pencil Pro with haptic feedback and barrel roll.","images":["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-08T15:30:00Z","viewsCount":440,"likesCount":98,"sharesCount":29,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-607","title":"Fujifilm X100V Digital Camera in Silver / Black (Shutter: 1,800)","price":1250,"originalPrice":1399,"category":"Electronics","subcategory":"Cameras & Photography","brand":"Fujifilm","size":"26.1MP X-Trans APS-C","location":"Lower East Side","neighborhood":"Manhattan","zipCode":"10002","description":"Cult street photography camera with 23mm F2 lens, hybrid optical/electronic viewfinder, film simulations (Classic Neg, etc.). Includes square metal lens hood, thumb grip, and extra NP-W126S battery.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-861","sellerName":"Lucas Silva","sellerEmail":"lucas.photo@brooklynlens.com","sellerRating":4.9,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T11:00:00Z","viewsCount":580,"likesCount":135,"sharesCount":46,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-608","title":"Sony PlayStation 5 Disc Edition + DualSense Wireless Controller Bundle","price":380,"originalPrice":569,"category":"Electronics","subcategory":"Video Games & Consoles","brand":"Sony PlayStation","size":"825GB Ultra-High Speed SSD","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"PS5 disc version with ultra-fast loading SSD, ray tracing, and 3D audio. Includes two original DualSense controllers (White + Midnight Black) and HDMI 2.1 cable.","images":["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-863","sellerName":"Mateo Gomez","sellerEmail":"mateo.g@gamersnyc.com","sellerRating":4.9,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T16:15:00Z","viewsCount":490,"likesCount":115,"sharesCount":38,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-609","title":"Apple Watch Ultra 2 (49mm Titanium Case with Ocean Band in Blue)","price":540,"originalPrice":799,"category":"Electronics","subcategory":"Wearables & Smartwatches","brand":"Apple","size":"49mm GPS + Cellular","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Precision dual-frequency GPS, 3000-nit display, depth gauge, and water resistance to 100m. Battery health at 99%. Comes with magnetic fast charger braided cable.","images":["https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-07T10:45:00Z","viewsCount":370,"likesCount":82,"sharesCount":23,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-610","title":"LG C3 55-inch 4K OLED evo Smart TV (OLED55C3PUA)","price":780,"originalPrice":1499,"category":"Electronics","subcategory":"TV & Home Theater","brand":"LG","size":"55-inch OLED evo Panel","location":"Long Island City","neighborhood":"Queens","zipCode":"11101","description":"α9 AI Processor Gen6, infinite contrast with true pixel-level dimming, 120Hz native refresh rate, 4 HDMI 2.1 ports for 4K gaming, Dolby Vision & Atmos. Zero burn-in, pristine panel.","images":["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-864","sellerName":"Alex Chen","sellerEmail":"alex.chen@licstudios.com","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T15:00:00Z","viewsCount":420,"likesCount":94,"sharesCount":27,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-611","title":"Bose QuietComfort Ultra Wireless Earbuds in White Smoke","price":185,"originalPrice":299,"category":"Electronics","subcategory":"Audio & Headphones","brand":"Bose","size":"Spatial Audio + Noise Canceling","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"World-class active noise cancellation with CustomTune personalized audio technology. Includes 3 sizes of ear tips and stability bands. Sanitized and tested.","images":["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T09:30:00Z","viewsCount":240,"likesCount":51,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-612","title":"DJI Mini 4 Pro Drone with DJI RC 2 Controller & Fly More Combo","price":690,"originalPrice":1099,"category":"Electronics","subcategory":"Cameras & Photography","brand":"DJI","size":"Under 249g Ultralight","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Omnidirectional active obstacle sensing, 4K/60fps HDR true vertical shooting, 20km FHD video transmission. Includes 3 intelligent flight batteries, two-way charging hub, and shoulder bag.","images":["https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-861","sellerName":"Lucas Silva","sellerEmail":"lucas.photo@brooklynlens.com","sellerRating":4.9,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T16:20:00Z","viewsCount":390,"likesCount":88,"sharesCount":25,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-613","title":"Dell UltraSharp 32-inch 4K USB-C Hub Monitor (U3223QE)","price":490,"originalPrice":880,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Dell","size":"31.5 in IPS Black 4K","location":"Financial District","neighborhood":"Manhattan","zipCode":"10005","description":"Brilliant IPS Black technology with 2000:1 contrast ratio, 98% DCI-P3 color gamut, and integrated 90W USB-C hub with RJ45 Ethernet and daisy-chain capability. Dead pixel test 100% clean.","images":["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-05T11:40:00Z","viewsCount":280,"likesCount":64,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-614","title":"Leica Q2 47.3MP Compact Full-Frame Camera with Summilux 28mm f/1.7","price":3200,"originalPrice":5795,"category":"Electronics","subcategory":"Cameras & Photography","brand":"Leica","size":"Full Frame Fixed Lens","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Handcrafted in Wetzlar, Germany. Weather-sealed magnesium body, razor-sharp Leica Summilux 28mm f/1.7 ASPH prime lens, and OLED electronic viewfinder. Includes Leica leather strap and lens hood.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-861","sellerName":"Lucas Silva","sellerEmail":"lucas.photo@brooklynlens.com","sellerRating":4.9,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T14:30:00Z","viewsCount":510,"likesCount":118,"sharesCount":39,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-615","title":"Kindle Oasis 32GB Waterproof E-Reader with Adjustable Warm Light","price":140,"originalPrice":279,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Amazon Kindle","size":"7-inch 300 ppi Paperwhite","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Ergonomic champagne gold aluminum chassis with physical page-turn buttons, IPX8 waterproof rating, and adjustable amber warm light. Includes premium leather folding cover.","images":["https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-864","sellerName":"Alex Chen","sellerEmail":"alex.chen@licstudios.com","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T09:10:00Z","viewsCount":210,"likesCount":47,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-616","title":"Sennheiser HD 660S2 Open-Back High-End Audiophile Headphones","price":320,"originalPrice":599,"category":"Electronics","subcategory":"Audio & Headphones","brand":"Sennheiser","size":"Open-Back Dynamic 300-Ohm","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Refined sub-bass response with plush velour earpads and aluminum voice coils for supreme micro-detail. Includes 6.3mm and 4.4mm balanced cables and 3.5mm adapter.","images":["https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-08-03T15:45:00Z","viewsCount":260,"likesCount":58,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-617","title":"Keychron Q1 Pro Wireless Custom Mechanical Keyboard (Red Switches)","price":130,"originalPrice":210,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Keychron","size":"75% Layout CNC Aluminum","location":"Bushwick","neighborhood":"Brooklyn","zipCode":"11237","description":"Double-gasket mount design with solid CNC machined aluminum chassis, hot-swappable PCB, QMK/VIA support, and Bluetooth 5.1. PBT double-shot keycaps.","images":["https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-863","sellerName":"Mateo Gomez","sellerEmail":"mateo.g@gamersnyc.com","sellerRating":4.9,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-03T11:20:00Z","viewsCount":230,"likesCount":51,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-618","title":"Garmin Fenix 7 Pro Sapphire Solar Multi-Sport GPS Smartwatch","price":490,"originalPrice":799,"category":"Electronics","subcategory":"Wearables & Smartwatches","brand":"Garmin","size":"47mm Titanium / DLC Black","location":"Prospect Heights","neighborhood":"Brooklyn","zipCode":"11238","description":"Solar charging Power Sapphire lens, built-in LED flashlight, endurance score, Hill score, and TopoActive multi-continent color maps. 22-day battery life.","images":["https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-860","sellerName":"Devin Vance","sellerEmail":"devin.vance@techlead.io","sellerRating":5,"sellerJoined":"July 2019","isVerifiedSeller":true,"createdAt":"2026-08-02T16:10:00Z","viewsCount":310,"likesCount":69,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-619","title":"Steam Deck OLED 512GB Handheld Gaming PC with Carrying Case","price":420,"originalPrice":549,"category":"Electronics","subcategory":"Video Games & Consoles","brand":"Valve","size":"7.4-inch 90Hz HDR OLED","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Vibrant 90Hz HDR OLED screen with deeper blacks and longer 50Wh battery life. Wi-Fi 6E connectivity. Includes original anti-glare carrying case, 45W charger, and thumb grips.","images":["https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-863","sellerName":"Mateo Gomez","sellerEmail":"mateo.g@gamersnyc.com","sellerRating":4.9,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-02T10:30:00Z","viewsCount":370,"likesCount":86,"sharesCount":24,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-620","title":"Anker 737 Power Bank (PowerCore 24K) 140W Ultra-Fast Portable Charger","price":75,"originalPrice":149,"category":"Electronics","subcategory":"Cell Phones & Accessories","brand":"Anker","size":"24,000mAh / 140W Output","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Two-way ultra-powerful fast charging capable of charging a MacBook Pro 16 at full speed. Smart digital display shows output wattage and remaining battery time.","images":["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-864","sellerName":"Alex Chen","sellerEmail":"alex.chen@licstudios.com","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-01T15:00:00Z","viewsCount":190,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-621","title":"Shure SM7B Cardioid Dynamic Studio Vocal Microphone + Cloudlifter CL-1","price":310,"originalPrice":548,"category":"Electronics","subcategory":"Audio & Headphones","brand":"Shure","size":"XLR Dynamic Mic + Preamp","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"The broadcast standard microphone for podcasts, vocals, and streaming. Bundled with genuine Cloudlifter CL-1 mic activator (+25dB ultra-clean gain).","images":["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-08-01T09:45:00Z","viewsCount":280,"likesCount":61,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-622","title":"Sonos Sub Mini Wireless Subwoofer in Matte White","price":290,"originalPrice":429,"category":"Electronics","subcategory":"TV & Home Theater","brand":"Sonos","size":"Dual 6-inch Force-Canceling Woofers","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Pairs seamlessly with Sonos Beam, Ray, or Era speakers to deliver punchy deep bass without cabinet rattle or vibration. Pristine condition.","images":["https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-862","sellerName":"Noah Bennett","sellerEmail":"noah.b@audiophile.fm","sellerRating":4.9,"sellerJoined":"March 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T16:15:00Z","viewsCount":240,"likesCount":53,"sharesCount":15,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-623","title":"Logitech MX Master 3S Wireless Performance Mouse in Pale Grey","price":60,"originalPrice":99,"category":"Electronics","subcategory":"Computers & Laptops","brand":"Logitech","size":"Ergonomic 8K DPI Sensor","location":"Midtown","neighborhood":"Manhattan","zipCode":"10017","description":"Quiet click switches, MagSpeed electromagnetic scroll wheel, and 8,000 DPI track-on-glass sensor. Includes USB-C charging cord and Logi Bolt receiver.","images":["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-864","sellerName":"Alex Chen","sellerEmail":"alex.chen@licstudios.com","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T11:30:00Z","viewsCount":185,"likesCount":39,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"el-624","title":"GoPro HERO12 Black Action Camera with Enduro Battery & Accessory Bundle","price":270,"originalPrice":449,"category":"Electronics","subcategory":"Cameras & Photography","brand":"GoPro","size":"5.3K60 / 4K120 Video","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"HyperSmooth 6.0 video stabilization, HDR video and photo, waterproof up to 33ft without housing. Includes floating hand grip, magnetic clip mount, and two Enduro cold-weather batteries.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-861","sellerName":"Lucas Silva","sellerEmail":"lucas.photo@brooklynlens.com","sellerRating":4.9,"sellerJoined":"January 2021","isVerifiedSeller":true,"createdAt":"2026-07-30T14:00:00Z","viewsCount":290,"likesCount":65,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-701","title":"Litter-Robot 4 Automatic Self-Cleaning Cat Litter Box in White","price":490,"originalPrice":699,"category":"Pets","subcategory":"Cats","brand":"Whisker / Litter-Robot","size":"Standard / Multi-Cat","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Whisker-app connected self-cleaning litter globe with SmartScale cat weight tracking and waste drawer monitoring. Includes step ramp and carbon filters. Fully cleaned, sanitized, and in mint operational shape.","images":["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-11T12:30:00Z","viewsCount":420,"likesCount":96,"sharesCount":31,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-702","title":"Ruffwear Float Coat Dog Life Jacket in Wave Orange (Size Medium)","price":55,"originalPrice":99,"category":"Pets","subcategory":"Dogs","brand":"Ruffwear","size":"Medium (27-32 in Girth)","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Premium buoyancy life vest with strategically placed foam panels for natural swimming position, heavy-duty low-profile handle, and reflective trim. Worn once on kayak trip.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-10T16:00:00Z","viewsCount":180,"likesCount":41,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-703","title":"Tuft & Paw Stellar Cat Bed in Suede & Natural Ash Wood","price":140,"originalPrice":249,"category":"Pets","subcategory":"Cats","brand":"Tuft & Paw","size":"19 in Diameter","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Modern Scandinavian elevated sphere cat bed with durable molded felt shell and plush removable faux fur interior pillow. Solid tapered ash wood legs.","images":["https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T11:45:00Z","viewsCount":240,"likesCount":58,"sharesCount":14,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-704","title":"Fluval Flex 15-Gallon Freshwater Aquarium Kit with LED Lighting","price":95,"originalPrice":189,"category":"Pets","subcategory":"Fish & Aquatics","brand":"Fluval","size":"15 Gallon Curved Front","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Contemporary curved glass front aquarium with hidden 3-stage filtration compartment and 7500K mobile-controlled LED light with RGB spectrum. Fully clean and leak-tested.","images":["https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-872","sellerName":"David Miller","sellerEmail":"d.miller@aquanewyork.com","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":false,"createdAt":"2026-08-09T15:20:00Z","viewsCount":210,"likesCount":44,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-705","title":"Wild One Everyday Travel Pet Carrier in Spruce Green","price":85,"originalPrice":145,"category":"Pets","subcategory":"Dogs","brand":"Wild One","size":"Up to 16 lbs (Airline Compliant)","location":"Greenwich Village","neighborhood":"Manhattan","zipCode":"10012","description":"TSA and airline compliant pet carrier with breathable mesh panels, shoulder strap that doubles as a leash, and fold-out plush washable fleece mat for comfort.","images":["https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-09T10:00:00Z","viewsCount":260,"likesCount":62,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-706","title":"Fable Pets The Crate Wooden Pet Den & End Table in Signature Walnut","price":280,"originalPrice":595,"category":"Pets","subcategory":"Dogs","brand":"Fable Pets","size":"Medium (34 x 24 x 25 in)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Bespoke bentwood dog crate that doubles as a chic mid-century side table. Features a sliding acrylic garage-door style gate and round ventilation holes.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-873","sellerName":"Grace Sterling","sellerEmail":"grace.s@brooklynlofts.org","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-08T16:30:00Z","viewsCount":380,"likesCount":89,"sharesCount":28,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-707","title":"Catit PIXI Smart Cat Fountain with Stainless Steel Top & UV-C Clarifier","price":38,"originalPrice":65,"category":"Pets","subcategory":"Cats","brand":"Catit","size":"2.5 Liters (84.5 fl oz)","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Silent pump with app notifications when water level is low, dual-action filter cartridge, and nose nightlight. Includes 3 spare filter packs.","images":["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T11:15:00Z","viewsCount":175,"likesCount":37,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-708","title":"Exo Terra Glass Terrarium 18 x 18 x 24 with Dual Doors & Screen Top","price":85,"originalPrice":169,"category":"Pets","subcategory":"Reptiles","brand":"Exo Terra","size":"18 x 18 x 24 in","location":"Bushwick","neighborhood":"Brooklyn","zipCode":"11237","description":"Tall naturalistic vivarium ideal for arboreal reptiles or amphibians (crested geckos, tree frogs). Front window ventilation, waterproof base, and natural rock background.","images":["https://images.unsplash.com/photo-1508873696983-2df5293cb32b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-872","sellerName":"David Miller","sellerEmail":"d.miller@aquanewyork.com","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":false,"createdAt":"2026-08-07T15:40:00Z","viewsCount":190,"likesCount":42,"sharesCount":9,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-709","title":"Barbour Waxed Cotton Tartan Lined Dog Coat in Olive Green (Size L)","price":45,"originalPrice":85,"category":"Pets","subcategory":"Dogs","brand":"Barbour","size":"Large (18-22 in Back Length)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Water-resistant waxed cotton shell with Barbour Classic Tartan cotton lining, corduroy turnback collar, and adjustable velcro waist and neck straps.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-873","sellerName":"Grace Sterling","sellerEmail":"grace.s@brooklynlofts.org","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T09:50:00Z","viewsCount":230,"likesCount":54,"sharesCount":13,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-710","title":"MidWest Critter Nation Double Unit Small Animal Habitat Cage","price":170,"originalPrice":349,"category":"Pets","subcategory":"Small Pets","brand":"MidWest Homes for Pets","size":"36 x 24 x 63 in (2 Tiers)","location":"Long Island City","neighborhood":"Queens","zipCode":"11101","description":"Multi-tier sturdy metal wire habitat for ferrets, chinchillas, or rats. Full-width double doors for easy cleaning, adjustable plastic pans, ramps with fleece covers. On roll-locking casters.","images":["https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=1200&auto=format&fit=crop"],"condition":"Good","sellerId":"usr-874","sellerName":"Kelly Robinson","sellerEmail":"k.robinson@licpets.org","sellerRating":4.8,"sellerJoined":"October 2021","isVerifiedSeller":false,"createdAt":"2026-08-06T14:20:00Z","viewsCount":210,"likesCount":45,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-711","title":"Mau Lifestyle Ivy 73-inch Real Natural Tree Branch Modern Cat Tree","price":220,"originalPrice":399,"category":"Pets","subcategory":"Cats","brand":"Mau Lifestyle","size":"73 in Height (Extra Tall)","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Handcrafted from real, sustainably harvested tree branches with plush woven wicker sleeping baskets, dangling pom-poms, and durable sisal scratching posts. Sturdy and sculptural.","images":["https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T10:30:00Z","viewsCount":310,"likesCount":72,"sharesCount":22,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-712","title":"Kurgo Tru-Fit Enhanced Strength Crash-Tested Dog Car Harness","price":32,"originalPrice":55,"category":"Pets","subcategory":"Dogs","brand":"Kurgo","size":"Large (Dog 50-80 lbs)","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Certified crash-tested up to 75 lbs at an established automotive testing facility. Steel nesting buckles, broad padded chest plate, and seatbelt carabiner tether.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-05T15:10:00Z","viewsCount":160,"likesCount":33,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-713","title":"Prevue Hendryx Wrought Iron Flight Cage for Parakeets & Finches","price":80,"originalPrice":150,"category":"Pets","subcategory":"Birds","brand":"Prevue Hendryx","size":"31 x 20.5 x 53 in","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Non-toxic wrought iron powder-coated flight cage with rolling stand, pull-out grille and debris tray, and wood perches. Tight 1/2-inch wire spacing safe for small birds.","images":["https://images.unsplash.com/photo-1552728089-57bdde30beb3?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-874","sellerName":"Kelly Robinson","sellerEmail":"k.robinson@licpets.org","sellerRating":4.8,"sellerJoined":"October 2021","isVerifiedSeller":false,"createdAt":"2026-08-05T11:00:00Z","viewsCount":150,"likesCount":29,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-714","title":"Orvis Memory Foam Bolster Dog Bed in Heathered Slate (Large)","price":140,"originalPrice":279,"category":"Pets","subcategory":"Dogs","brand":"Orvis","size":"Large (40 x 31 in)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Therapeutic open-cell memory foam with plush microfiber bolster support. Water-resistant liner and machine washable zip cover. Washed clean, no stains or odors.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-873","sellerName":"Grace Sterling","sellerEmail":"grace.s@brooklynlofts.org","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-04T16:45:00Z","viewsCount":220,"likesCount":51,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-715","title":"SureFeed Microchip Pet Feeder with Custom RFID Collar Tags","price":90,"originalPrice":169,"category":"Pets","subcategory":"Cats","brand":"Sure Petcare","size":"Single RFID Bowl","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Ideal for multi-pet homes with special prescription diets. Lid opens only when registered pet's microchip approaches, keeping food fresh and preventing food stealing.","images":["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T10:20:00Z","viewsCount":185,"likesCount":38,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-716","title":"CO2Art PRO-SE Dual Stage Aquarium CO2 Regulator with Solenoid","price":110,"originalPrice":195,"category":"Pets","subcategory":"Fish & Aquatics","brand":"CO2Art","size":"Dual-Stage Precision Needle Valve","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"Professional planted aquascaping CO2 injection system with high precision needle valve, integrated bubble counter, and 12V DC solenoid valve. Operates quietly.","images":["https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-872","sellerName":"David Miller","sellerEmail":"d.miller@aquanewyork.com","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":false,"createdAt":"2026-08-03T14:30:00Z","viewsCount":140,"likesCount":29,"sharesCount":6,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-717","title":"Chuckit! Pro Launcher + Ultra Squeaker Rubber Balls (Pack of 4)","price":18,"originalPrice":32,"category":"Pets","subcategory":"Dogs","brand":"Chuckit!","size":"26-inch Launcher","location":"Prospect Park South","neighborhood":"Brooklyn","zipCode":"11218","description":"Ergonomic ball launcher for high-flying fetch games without touching slobbery balls. Includes 4 durable high-bounce natural rubber balls.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-03T09:45:00Z","viewsCount":130,"likesCount":24,"sharesCount":5,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-718","title":"Omlet Maya Donut Faux Fur Cat Bed with Modern Metal Hairpin Legs","price":55,"originalPrice":98,"category":"Pets","subcategory":"Cats","brand":"Omlet","size":"Small / Medium","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Deep-filled donut cushion that cradles cats with soothing faux fur and orthopedic base. Raised on stylish black steel hairpin legs.","images":["https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-873","sellerName":"Grace Sterling","sellerEmail":"grace.s@brooklynlofts.org","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-02T15:20:00Z","viewsCount":190,"likesCount":42,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-719","title":"Zoo Med ReptiBreeze Open Air Screen Cage (24 x 24 x 48 in)","price":75,"originalPrice":145,"category":"Pets","subcategory":"Reptiles","brand":"Zoo Med","size":"Extra Large","location":"Bushwick","neighborhood":"Brooklyn","zipCode":"11237","description":"Black corrosion-resistant anodized aluminum screen cage optimal for chameleons requiring high cross-flow air circulation. Includes bottom tray for substrate.","images":["https://images.unsplash.com/photo-1508873696983-2df5293cb32b?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-872","sellerName":"David Miller","sellerEmail":"d.miller@aquanewyork.com","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":false,"createdAt":"2026-08-02T10:15:00Z","viewsCount":165,"likesCount":35,"sharesCount":8,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-720","title":"Outward Hound Granby Dog Life Jacket in High-Vis Teal (Size Small)","price":25,"originalPrice":45,"category":"Pets","subcategory":"Dogs","brand":"Outward Hound","size":"Small (15-19 lb dog)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Dual grab handles for quick lifting, front neck float to help keep dog's head above water, and side release buckles. Clean and buoyant.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-01T16:00:00Z","viewsCount":140,"likesCount":27,"sharesCount":5,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-721","title":"Oxbow Enriched Life Multi-Level Wooden Rabbit Play Castle","price":35,"originalPrice":68,"category":"Pets","subcategory":"Small Pets","brand":"Oxbow","size":"Large (Safe untreated wood)","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"100% pet-safe untreated kiln-dried pine wood castle with ramp and hideaway tunnel for bunnies or guinea pigs. Promotes natural foraging and physical exercise.","images":["https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-874","sellerName":"Kelly Robinson","sellerEmail":"k.robinson@licpets.org","sellerRating":4.8,"sellerJoined":"October 2021","isVerifiedSeller":false,"createdAt":"2026-08-01T09:30:00Z","viewsCount":170,"likesCount":36,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-722","title":"K&H Pet Products Thermo-Kitty Heated Indoor Cat Bed in Sage","price":38,"originalPrice":65,"category":"Pets","subcategory":"Cats","brand":"K&H Pet Products","size":"16-inch Round","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Energy-efficient 4-watt dual-thermostat internal heating unit warms to a cat's natural body temperature only when in use. Soft foam walls and machine washable fleece cover.","images":["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-870","sellerName":"Samantha Reed","sellerEmail":"sam.reed@bkvet.org","sellerRating":5,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T15:00:00Z","viewsCount":195,"likesCount":43,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-723","title":"Found My Animal Rope & Brass Adjustable Dog Leash in Prismatic Ombre","price":38,"originalPrice":68,"category":"Pets","subcategory":"Dogs","brand":"Found My Animal","size":"7 ft Adjustable (Hands-Free)","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Handcrafted in New York from marine-grade hand-spliced rope and solid brass hardware with numbered brass stamped tag. Wearable cross-body hands-free or around the waist.","images":["https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-07-31T10:15:00Z","viewsCount":210,"likesCount":49,"sharesCount":12,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"pt-724","title":"Vision II Model M02 Wire Bird Cage with High Seed Debris Guard","price":60,"originalPrice":119,"category":"Pets","subcategory":"Birds","brand":"Vision","size":"Medium / Tall (24.6 x 15.6 x 34.4 in)","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Innovative debris guard retains up to 80% of bird waste and seeds inside cage. Multi-grip perches promote blood circulation. Easy snap-off base for rapid cleaning.","images":["https://images.unsplash.com/photo-1552728089-57bdde30beb3?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-874","sellerName":"Kelly Robinson","sellerEmail":"k.robinson@licpets.org","sellerRating":4.8,"sellerJoined":"October 2021","isVerifiedSeller":false,"createdAt":"2026-07-30T13:40:00Z","viewsCount":160,"likesCount":31,"sharesCount":7,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"jb-801","title":"Lead Product Designer (FinTech / Hybrid Soho)","price":165000,"originalPrice":185000,"category":"Jobs","subcategory":"Software & Tech","brand":"Aura Capital","size":"Full-Time (Hybrid 2 Days)","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Leading Series B fintech platform seeking experienced Lead Product Designer to architect high-frequency trading dashboards and consumer wealth applications. Comprehensive medical, dental, 401(k) matching, and equity grant.","images":["https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-880","sellerName":"Aura Talent Group","sellerEmail":"careers@auracap.io","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-11T11:00:00Z","viewsCount":610,"likesCount":115,"sharesCount":42,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Role Type","value":"Full-Time"},{"label":"Experience","value":"5+ Years"}]},
    {"id":"jb-802","title":"Senior Specialty Coffee Barista & Shift Lead (Williamsburg)","price":26,"originalPrice":28,"category":"Jobs","subcategory":"Hospitality & Restaurant","brand":"Kinship Roasters","size":"Full-Time / 35-40 hrs","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Artisanal specialty coffee roastery looking for passionate barista with 2+ years dialed-in espresso extraction and latte art experience. $24-28/hr + generous tip pool averaging $8/hr. Health benefits for full-time staff.","images":["https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-881","sellerName":"Kinship Coffee Group","sellerEmail":"hello@kinshiproasters.com","sellerRating":4.9,"sellerJoined":"May 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T16:30:00Z","viewsCount":380,"likesCount":64,"sharesCount":18,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-803","title":"Creative Marketing Manager (Luxury Fashion & E-Commerce)","price":110000,"originalPrice":125000,"category":"Jobs","subcategory":"Marketing & Creative","brand":"Maison Studio NYC","size":"Full-Time (Flatiron)","location":"Flatiron","neighborhood":"Manhattan","zipCode":"10010","description":"Drive omni-channel global campaigns, influencer brand partnerships, and runway content distribution for our expanding contemporary womenswear label. Minimum 4 years in luxury DTC brand management.","images":["https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-882","sellerName":"Maison Studio HR","sellerEmail":"talent@maisonstudiony.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-08-10T12:15:00Z","viewsCount":490,"likesCount":89,"sharesCount":26,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-804","title":"Staff Full-Stack TypeScript / React / Node Engineer","price":195000,"originalPrice":220000,"category":"Jobs","subcategory":"Software & Tech","brand":"Nexus Data Cloud","size":"Full-Time (Remote / NYC HQ)","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10001","description":"Build high-throughput distributed data sync microservices and rich React data visualizers. Modern stack: TS, React 19, Node, Postgres, Docker, K8s. 0.25%-0.5% equity package and full executive healthcare.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-880","sellerName":"Aura Talent Group","sellerEmail":"careers@auracap.io","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-09T17:00:00Z","viewsCount":540,"likesCount":112,"sharesCount":35,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-805","title":"Sous Chef (Farm-to-Table Michelin Guide Restaurant)","price":78000,"originalPrice":85000,"category":"Jobs","subcategory":"Hospitality & Restaurant","brand":"Oakhaven Restaurant","size":"Full-Time Salaried","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Collaborate directly with Executive Chef on seasonal rotating tasting menus sourced from Hudson Valley organic growers. 3+ years fine-dining kitchen management required. Paid time off and culinary travel stipend.","images":["https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-883","sellerName":"Oakhaven Hospitality","sellerEmail":"kitchen@oakhavennyc.com","sellerRating":4.9,"sellerJoined":"February 2021","isVerifiedSeller":true,"createdAt":"2026-08-09T11:40:00Z","viewsCount":320,"likesCount":58,"sharesCount":15,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-806","title":"Licensed Real Estate Sales & Leasing Associate (Top Brooklyn Brokerage)","price":120000,"originalPrice":200000,"category":"Jobs","subcategory":"Sales & Business","brand":"Compass / Heights Team","size":"Commission / Mentorship","location":"Brooklyn Heights","neighborhood":"Brooklyn","zipCode":"11201","description":"Join the top-producing townhouse sales group in brownstone Brooklyn. Inbound qualified leads provided, proprietary transaction CRM, high commission splits, and dedicated marketing suite support.","images":["https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-884","sellerName":"Heights Realty Group","sellerEmail":"join@heightsteam.nyc","sellerRating":5,"sellerJoined":"August 2019","isVerifiedSeller":true,"createdAt":"2026-08-08T15:15:00Z","viewsCount":390,"likesCount":73,"sharesCount":21,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-807","title":"Certified Pilates & Lagree Reformer Instructor (Part-Time / Full-Time)","price":75,"originalPrice":95,"category":"Jobs","subcategory":"Healthcare & Fitness","brand":"Core & Form Studio","size":"Per Class ($65-$95 / hr)","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Boutique high-end studio looking for dynamic certified Pilates apparatus teachers. Morning and evening slots available across Tribeca and DUMBO locations. Continuing education credits covered.","images":["https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-885","sellerName":"Core & Form HR","sellerEmail":"instructors@coreformny.com","sellerRating":4.9,"sellerJoined":"March 2022","isVerifiedSeller":true,"createdAt":"2026-08-08T10:30:00Z","viewsCount":270,"likesCount":49,"sharesCount":12,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-808","title":"Editorial Producer & Video Content Creator (Arts & Culture Media)","price":85000,"originalPrice":95000,"category":"Jobs","subcategory":"Marketing & Creative","brand":"Gotham Review Media","size":"Full-Time (DUMBO Studio)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Lead short-form video documentary storytelling, TikTok/Reels programming, and artist interviews covering New York art, culinary, and architecture scenes. Premiere Pro and cinematography skills required.","images":["https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-882","sellerName":"Maison Studio HR","sellerEmail":"talent@maisonstudiony.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:50:00Z","viewsCount":350,"likesCount":68,"sharesCount":19,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-809","title":"Certified Veterinary Technician (LVT) for Fear-Free Animal Hospital","price":34,"originalPrice":38,"category":"Jobs","subcategory":"Healthcare & Fitness","brand":"Prospect Park Vet Clinic","size":"$32 - $38 / hr Full-Time","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Progressive AAHA-accredited hospital seeks licensed veterinary technician for surgical assistance, anesthesia monitoring, and client education. $3,000 signing bonus and 100% pet care discounts.","images":["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-886","sellerName":"Prospect Vet Medical","sellerEmail":"careers@prospectvet.org","sellerRating":5,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T09:20:00Z","viewsCount":240,"likesCount":42,"sharesCount":11,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-810","title":"Montessori Lead Toddler Guide (AMS / AMI Certified)","price":68000,"originalPrice":78000,"category":"Jobs","subcategory":"Education & Childcare","brand":"Brooklyn Montessori House","size":"Academic Year Contract","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Inspiring community school seeks passionate toddler guide for classroom of ages 18-36 months. Beautiful sun-drenched classroom, low student-teacher ratio, retirement benefits, and summers off.","images":["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-887","sellerName":"Brooklyn Montessori","sellerEmail":"admin@bkmontessori.org","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T15:30:00Z","viewsCount":210,"likesCount":39,"sharesCount":8,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-811","title":"Master Tailor & Sample Maker (High-End Atelier & Runway)","price":40,"originalPrice":48,"category":"Jobs","subcategory":"Trades & Craft","brand":"Atelier Vauthier NY","size":"$38 - $48 / hr (Garment District)","location":"Garment District","neighborhood":"Manhattan","zipCode":"10018","description":"Seeking master sample machinist and patternmaker with deep expertise in silk chiffon, fine wools, and tailored structure. Work with renowned designers on bridal and Met Gala custom creations.","images":["https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-888","sellerName":"Atelier Vauthier","sellerEmail":"studio@vauthiernyc.com","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-06T11:00:00Z","viewsCount":280,"likesCount":56,"sharesCount":16,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-812","title":"Sommelier & Wine Director for Award-Winning Greenwich Village Bistro","price":82000,"originalPrice":92000,"category":"Jobs","subcategory":"Hospitality & Restaurant","brand":"Cellar 14 NY","size":"Full-Time Salaried","location":"Greenwich Village","neighborhood":"Manhattan","zipCode":"10014","description":"Curate a dynamic 350-label biodynamic and low-intervention natural wine list. Manage inventory, staff cellar education, and evening tableside service. CMS or WSET Level 3 certification required.","images":["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-883","sellerName":"Oakhaven Hospitality","sellerEmail":"kitchen@oakhavennyc.com","sellerRating":4.9,"sellerJoined":"February 2021","isVerifiedSeller":true,"createdAt":"2026-08-05T16:15:00Z","viewsCount":310,"likesCount":63,"sharesCount":17,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-813","title":"Senior DevOps / Site Reliability Engineer (GCP & Kubernetes)","price":180000,"originalPrice":210000,"category":"Jobs","subcategory":"Software & Tech","brand":"Nexus Data Cloud","size":"Full-Time (Remote)","location":"Midtown","neighborhood":"Manhattan","zipCode":"10022","description":"Architect multi-region Kubernetes clusters, Terraform IaC pipelines, and 99.99% uptime observability. Excellent remote-first perks, unlimited PTO, and home office budget.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-880","sellerName":"Aura Talent Group","sellerEmail":"careers@auracap.io","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-08-05T10:45:00Z","viewsCount":420,"likesCount":84,"sharesCount":24,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-814","title":"Boutique Hotel General Manager (Historic Brooklyn Property)","price":125000,"originalPrice":145000,"category":"Jobs","subcategory":"Hospitality & Restaurant","brand":"The Cobblestone Inn","size":"Full-Time (48 Keys)","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Oversee guest experience, housekeeping, F&B activations, and P&L for an acclaimed 48-key design-forward hotel overlooking the East River. 5+ years boutique hospitality leadership experience.","images":["https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-883","sellerName":"Oakhaven Hospitality","sellerEmail":"kitchen@oakhavennyc.com","sellerRating":4.9,"sellerJoined":"February 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T14:30:00Z","viewsCount":360,"likesCount":71,"sharesCount":20,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-815","title":"Pediatric Physical Therapist (DPT) for Early Intervention Center","price":98000,"originalPrice":115000,"category":"Jobs","subcategory":"Healthcare & Fitness","brand":"Sprout Pediatric Therapy","size":"Full-Time (Park Slope)","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Provide compassionate clinical evaluations and developmental therapy for children ages 0-6 in sensory gym environment. Comprehensive CEU funding and supportive multidisciplinary team.","images":["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-886","sellerName":"Prospect Vet Medical","sellerEmail":"careers@prospectvet.org","sellerRating":5,"sellerJoined":"June 2020","isVerifiedSeller":true,"createdAt":"2026-08-04T09:15:00Z","viewsCount":190,"likesCount":37,"sharesCount":9,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-816","title":"Fine Jewelry Sales Consultant (Madison Avenue Flagship)","price":75000,"originalPrice":90000,"category":"Jobs","subcategory":"Sales & Business","brand":"Veritas Haute Joaillerie","size":"Base + Commission","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Represent museum-level high jewelry collections to VIP collectors and international clientele. GIA gemological certification preferred. Generous commission structure and luxury wardrobe allowance.","images":["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-884","sellerName":"Heights Realty Group","sellerEmail":"join@heightsteam.nyc","sellerRating":5,"sellerJoined":"August 2019","isVerifiedSeller":true,"createdAt":"2026-08-03T15:20:00Z","viewsCount":270,"likesCount":54,"sharesCount":14,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-817","title":"Private Chef & Nutritionist for Tribeca Family (3 Days / Week)","price":850,"originalPrice":1000,"category":"Jobs","subcategory":"Hospitality & Restaurant","brand":"Elite Household Placements","size":"Part-Time ($850 / day)","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Seeking private chef specializing in organic, gluten-free, anti-inflammatory cuisine to prepare dinners and batch lunches Monday, Wednesday, and Friday. High-end culinary background required.","images":["https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-885","sellerName":"Core & Form HR","sellerEmail":"instructors@coreformny.com","sellerRating":4.9,"sellerJoined":"March 2022","isVerifiedSeller":true,"createdAt":"2026-08-03T11:00:00Z","viewsCount":380,"likesCount":82,"sharesCount":27,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-818","title":"Lead Landscape Architect (Rooftop Gardens & Urban Green Spaces)","price":105000,"originalPrice":125000,"category":"Jobs","subcategory":"Trades & Craft","brand":"Verdant NYC Design","size":"Full-Time (Gowanus)","location":"Gowanus","neighborhood":"Brooklyn","zipCode":"11217","description":"Design transformative penthouse rooftop terraces, native perennial planting schemes, and stormwater management installations across New York City. AutoCAD and Rhino expertise required.","images":["https://images.unsplash.com/photo-1558904541-efa8c4a08931?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-888","sellerName":"Atelier Vauthier","sellerEmail":"studio@vauthiernyc.com","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-02T16:00:00Z","viewsCount":230,"likesCount":46,"sharesCount":12,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-819","title":"Senior Copywriter & Brand Strategist (Tech & DTC Studio)","price":115000,"originalPrice":130000,"category":"Jobs","subcategory":"Marketing & Creative","brand":"Siren Creative","size":"Full-Time (SoHo HQ)","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Shape tone-of-voice, naming, product narratives, and launch campaigns for breakout consumer electronics and sustainable lifestyle brands. Portfolio demonstrating sharp wit and clarity required.","images":["https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-882","sellerName":"Maison Studio HR","sellerEmail":"talent@maisonstudiony.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-08-02T10:15:00Z","viewsCount":290,"likesCount":61,"sharesCount":16,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-820","title":"Licensed Massage Therapist (LMT) for Luxury Day Spa in Nolita","price":65,"originalPrice":85,"category":"Jobs","subcategory":"Healthcare & Fitness","brand":"Sanctuary Nolita","size":"$65/hr + 100% Gratuities","location":"NoLita","neighborhood":"Manhattan","zipCode":"10012","description":"Join our serene botanical sanctuary performing deep tissue, prenatal, and lymphatic drainage therapies. Organic herbal oils provided, quiet environment, and flexible weekly scheduling.","images":["https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-885","sellerName":"Core & Form HR","sellerEmail":"instructors@coreformny.com","sellerRating":4.9,"sellerJoined":"March 2022","isVerifiedSeller":true,"createdAt":"2026-08-01T15:30:00Z","viewsCount":210,"likesCount":44,"sharesCount":11,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-821","title":"Bilingual French/English Nanny & Family Assistant (Upper East Side)","price":38,"originalPrice":45,"category":"Jobs","subcategory":"Education & Childcare","brand":"Private Estate Services","size":"45 hrs/week ($38-$45/hr)","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Loving family seeks experienced bilingual French-speaking nanny for 3-year-old child. Tasks include language immersion, museum outings, healthy meal prep, and light family organization. CPR certified.","images":["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-887","sellerName":"Brooklyn Montessori","sellerEmail":"admin@bkmontessori.org","sellerRating":4.9,"sellerJoined":"July 2021","isVerifiedSeller":true,"createdAt":"2026-08-01T09:40:00Z","viewsCount":260,"likesCount":52,"sharesCount":15,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-822","title":"Custom Architectural Woodworker & Cabinetmaker","price":38,"originalPrice":46,"category":"Jobs","subcategory":"Trades & Craft","brand":"Brooklyn Grain Millwork","size":"$36 - $46 / hr","location":"Navy Yard","neighborhood":"Brooklyn","zipCode":"11205","description":"Fabricate custom white oak built-ins, book-matched wall paneling, and commercial hospitality fixtures in our 10,000 sq ft CNC-equipped Brooklyn Navy Yard shop. 4+ years bench carpentry experience.","images":["https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-888","sellerName":"Atelier Vauthier","sellerEmail":"studio@vauthiernyc.com","sellerRating":5,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-07-31T14:50:00Z","viewsCount":240,"likesCount":49,"sharesCount":13,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-823","title":"Executive Assistant & Office Manager for Chelsea Venture Studio","price":90000,"originalPrice":105000,"category":"Jobs","subcategory":"Sales & Business","brand":"Beacon Studio Ventures","size":"Full-Time (Chelsea HQ)","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Manage calendar logistics for Founding Partners, board meetings, investor summits, and internal community culture. Flawless communication, discretion, and Google Workspace mastery required.","images":["https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-880","sellerName":"Aura Talent Group","sellerEmail":"careers@auracap.io","sellerRating":5,"sellerJoined":"January 2019","isVerifiedSeller":true,"createdAt":"2026-07-31T10:00:00Z","viewsCount":310,"likesCount":67,"sharesCount":18,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"jb-824","title":"Lead Acoustic Audio Engineer & Mixing Assistant (Greenpoint Studio)","price":65000,"originalPrice":75000,"category":"Jobs","subcategory":"Marketing & Creative","brand":"Waveform Brooklyn","size":"Salaried Studio Position","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Assist Grammy-nominated producer tracking live bands, indie vocal sessions, and Dolby Atmos mixing on SSL 4000G console. Pro Tools HD expert with solid signal routing fundamentals.","images":["https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-882","sellerName":"Maison Studio HR","sellerEmail":"talent@maisonstudiony.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-07-30T15:15:00Z","viewsCount":280,"likesCount":59,"sharesCount":17,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-901","title":"Editorial Portrait & Fashion Lookbook Photography (Half-Day Studio)","price":650,"originalPrice":950,"category":"Services","subcategory":"Creative & Design","brand":"Silvia Renzi Photography","size":"4-Hour Shoot + 25 Retouched","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"High-end studio or on-location editorial portrait session with Profoto lighting, moodboarding, art direction, and 25 color-graded retouched master files. Hasselblad & Sony full-frame equipment.","images":["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-890","sellerName":"Silvia Renzi","sellerEmail":"silvia@renzistudio.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-11T14:00:00Z","viewsCount":460,"likesCount":98,"sharesCount":32,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State","attributes":[{"label":"Duration","value":"4 Hours"},{"label":"Includes","value":"Lighting + 25 Retouches"}]},
    {"id":"sv-902","title":"White Glove Apartment Moving & Art Handling (NYC Tri-State)","price":140,"originalPrice":180,"category":"Services","subcategory":"Labor & Moving","brand":"Sovereign Movers NYC","size":"Per Hour (2 Men + Clean Truck)","location":"Long Island City","neighborhood":"Queens","zipCode":"11101","description":"Licensed and insured DOT mover specializing in antique furniture, mirror wrapping, custom TV crating, and spotless apartment moves. COI (Certificate of Insurance) issued within 2 hours for building management.","images":["https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-891","sellerName":"Captain Marco","sellerEmail":"ops@sovereignmovers.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-10T17:30:00Z","viewsCount":510,"likesCount":110,"sharesCount":36,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-903","title":"Ecological Deep House Cleaning & Post-Renovation Detailing","price":180,"originalPrice":250,"category":"Services","subcategory":"Household & Cleaning","brand":"Verde Pristine Cleaning","size":"Standard 1-2 Bedroom Service","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Thorough 50-point deep clean using non-toxic botanical disinfectants, HEPA microfiber filtration, inside-oven/refrigerator cleaning, and baseboard scrubbing. Pet-friendly and baby-safe.","images":["https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-892","sellerName":"Elena Solis","sellerEmail":"elena@verdepristine.com","sellerRating":5,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-10T11:50:00Z","viewsCount":390,"likesCount":85,"sharesCount":24,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-904","title":"Bespoke Interior Design Consultation & 3D Architectural Spatial Rendering","price":450,"originalPrice":800,"category":"Services","subcategory":"Creative & Design","brand":"Studio Kanso NYC","size":"Single Room Concept Package","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Comprehensive design package including in-person site measurements, 3D photorealistic render walkthrough, custom furniture sourcing list with trade discounts (20-40% off retail), and color palette swatches.","images":["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-893","sellerName":"Liam Fontaine","sellerEmail":"liam@studiokanso.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-08-09T16:15:00Z","viewsCount":420,"likesCount":94,"sharesCount":30,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-905","title":"Vintage Mechanical Watch Servicing, Overhaul & Ultrasonic Cleaning","price":280,"originalPrice":450,"category":"Services","subcategory":"Repair & Tech Support","brand":"Horology Atelier NYC","size":"Automatic / Manual Movements","location":"Diamond District","neighborhood":"Manhattan","zipCode":"10036","description":"Swiss-trained watchmaker providing complete movement teardown, ultrasonic part cleansing, Moebius synthetic lubrication, timing regulation on Witschi timing machine, and water resistance pressure testing.","images":["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-894","sellerName":"Master Horologist Anton","sellerEmail":"anton@horologyatelier.com","sellerRating":5,"sellerJoined":"June 2018","isVerifiedSeller":true,"createdAt":"2026-08-09T10:30:00Z","viewsCount":310,"likesCount":68,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-906","title":"Private In-Home French Language Immersion (Conversational / DELF)","price":75,"originalPrice":100,"category":"Services","subcategory":"Lessons & Tutoring","brand":"Parisian Dialogues","size":"60-Minute Session","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"Sorbonne-educated native French instructor offering tailored conversational fluency sessions, professional business French, or DELF/DALF exam preparation for adult learners and students.","images":["https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-895","sellerName":"Juliette Mercier","sellerEmail":"juliette@parisiandialogues.org","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-08T15:40:00Z","viewsCount":240,"likesCount":51,"sharesCount":12,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-907","title":"Sommelier Guided Natural Wine Tasting Experience for Private Events","price":350,"originalPrice":500,"category":"Services","subcategory":"Events & Entertainment","brand":"Terroir & Vine NYC","size":"Up to 8 Guests (2 Hours)","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Certified Sommelier brings 5 artisanal low-intervention biodynamic wines, Spiegelau crystal glassware, and artisanal cheese/charcuterie pairings to your apartment or corporate salon.","images":["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-896","sellerName":"Charles Moreau","sellerEmail":"charles@terroirvine.com","sellerRating":4.9,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-08T11:10:00Z","viewsCount":360,"likesCount":81,"sharesCount":25,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-908","title":"Custom Tailoring, Hemming, Bridal & Formalwear Alterations","price":45,"originalPrice":65,"category":"Services","subcategory":"Trades & Craft","brand":"SoHo Stitch Studio","size":"Fittings By Appointment","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Expert tailoring for men and women: trouser hems, waist tapering, sleeve adjustments, silk dress alterations, and couture bridal gown restructuring. 48-hour rush turnarounds available.","images":["https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-897","sellerName":"Mariana Ramos","sellerEmail":"mariana@sohostitch.com","sellerRating":5,"sellerJoined":"July 2020","isVerifiedSeller":true,"createdAt":"2026-08-07T16:00:00Z","viewsCount":290,"likesCount":63,"sharesCount":17,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-909","title":"Master Electrician: EV Charger, Recessed Lighting & Smart Panel Upgrades","price":125,"originalPrice":160,"category":"Services","subcategory":"Trades & Craft","brand":"VoltLine Electric NYC","size":"Licensed & Insured Master Electrician","location":"Astoria","neighborhood":"Queens","zipCode":"11102","description":"NYC DOB licensed electrician handling 200A panel upgrades, Level 2 Tesla/universal EV chargers, Lutron Caseta architectural lighting, and brownstone electrical code certifications.","images":["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-898","sellerName":"Dennis O'Connell","sellerEmail":"dennis@voltlineelectric.com","sellerRating":4.9,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-07T10:15:00Z","viewsCount":310,"likesCount":67,"sharesCount":18,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-910","title":"Audio Mastering & Analog Stem Processing for Vinyl / Streaming","price":85,"originalPrice":130,"category":"Services","subcategory":"Creative & Design","brand":"Prism Sound Mastering","size":"Per Track Master + 2 Revisions","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"High-end mastering chain featuring Manley Massive Passive tube EQ, Shadow Hills Mastering Compressor, and Lavry Gold converters. Tuned for Apple Digital Masters and Spotify LUFS standards.","images":["https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-899","sellerName":"Julian Cross","sellerEmail":"julian@prismmastering.com","sellerRating":5,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-06T15:20:00Z","viewsCount":260,"likesCount":54,"sharesCount":15,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-911","title":"Certified Dog Behaviorist & Positive Reinforcement Puppy Training","price":120,"originalPrice":175,"category":"Services","subcategory":"Lessons & Tutoring","brand":"Canine Harmony NYC","size":"75-Minute In-Home Session","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"KPA-CTP certified professional dog trainer specializing in leash reactivity, city subway desensitization, puppy crate training, and separation anxiety through science-based positive reinforcement.","images":["https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-871","sellerName":"Tyler Hayes","sellerEmail":"tyler.h@canineclub.com","sellerRating":4.9,"sellerJoined":"August 2022","isVerifiedSeller":true,"createdAt":"2026-08-06T10:45:00Z","viewsCount":280,"likesCount":61,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-912","title":"Custom Web & Mobile App Development (React, Next.js, Node, Cloud)","price":95,"originalPrice":140,"category":"Services","subcategory":"Repair & Tech Support","brand":"Hudson Dev Studio","size":"Hourly or Fixed Project SOW","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Senior full-stack engineering consultancy building scalable web applications, e-commerce storefronts, AI integrations, and mobile MVPs. Rapid deliverables with clean TypeScript code.","images":["https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-890","sellerName":"Silvia Renzi","sellerEmail":"silvia@renzistudio.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-05T16:30:00Z","viewsCount":350,"likesCount":78,"sharesCount":22,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-913","title":"Fine Art Framing & Archival Museum Conservation Mounting","price":160,"originalPrice":240,"category":"Services","subcategory":"Trades & Craft","brand":"Prospect Archival Framing","size":"Custom Hardwood Mouldings","location":"Gowanus","neighborhood":"Brooklyn","zipCode":"11217","description":"Custom hand-milled American walnut, maple, and bleached ash picture frames with Optium Museum Acrylic (99% UV protection, anti-reflective) and 100% cotton rag acid-free matting.","images":["https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-893","sellerName":"Liam Fontaine","sellerEmail":"liam@studiokanso.com","sellerRating":5,"sellerJoined":"October 2020","isVerifiedSeller":true,"createdAt":"2026-08-05T11:15:00Z","viewsCount":210,"likesCount":44,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-914","title":"Private Yoga & Sound Bath Therapy (Singing Bowls + Gong)","price":150,"originalPrice":225,"category":"Services","subcategory":"Events & Entertainment","brand":"Soma Sound Sanctuary","size":"75 Minutes (In-Home or Loft)","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Restorative gentle yoga flow paired with a meditative sound immersion using handcrafted Tibetan bronze singing bowls, symphonic gong, and Koshi wind chimes. Blankets and mats provided.","images":["https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-895","sellerName":"Juliette Mercier","sellerEmail":"juliette@parisiandialogues.org","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T15:00:00Z","viewsCount":270,"likesCount":59,"sharesCount":17,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-915","title":"Professional Closet Organization & Wardrobe Editing (KonMari Method)","price":220,"originalPrice":350,"category":"Services","subcategory":"Household & Cleaning","brand":"Curated Space NYC","size":"3-Hour Transformative Session","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10021","description":"Certified professional organizer audits your wardrobe, maximizes vertical closet real estate with matching velvet hangers and acrylic dividers, and coordinates consignment/donation drop-offs.","images":["https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-892","sellerName":"Elena Solis","sellerEmail":"elena@verdepristine.com","sellerRating":5,"sellerJoined":"August 2021","isVerifiedSeller":true,"createdAt":"2026-08-04T09:40:00Z","viewsCount":290,"likesCount":65,"sharesCount":19,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-916","title":"Classical Piano Lessons (Juilliard Alum / Concert Pianist)","price":90,"originalPrice":120,"category":"Services","subcategory":"Lessons & Tutoring","brand":"Manhattan Piano Academy","size":"60 Minutes (All Ages & Levels)","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Juilliard Master of Music graduate offering inspired piano instruction on a Steinway Model B grand piano or in the comfort of your home. Classical technique, sight reading, and music theory.","images":["https://images.unsplash.com/photo-1520523839898-50712b49e38d?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-895","sellerName":"Juliette Mercier","sellerEmail":"juliette@parisiandialogues.org","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-08-03T16:10:00Z","viewsCount":230,"likesCount":51,"sharesCount":13,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-917","title":"Certified CPA Tax Preparation & Small Business Accounting Bookkeeping","price":320,"originalPrice":480,"category":"Services","subcategory":"Financial & Legal","brand":"Apex Financial NYC","size":"Individual or LLC Tax Filing","location":"Financial District","neighborhood":"Manhattan","zipCode":"10004","description":"Licensed New York CPA providing comprehensive federal, state, and local tax return preparation, freelance 1099 deductions optimization, S-Corp elections, and year-round bookkeeping advisory.","images":["https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-898","sellerName":"Dennis O'Connell","sellerEmail":"dennis@voltlineelectric.com","sellerRating":4.9,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-08-03T10:30:00Z","viewsCount":380,"likesCount":77,"sharesCount":21,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-918","title":"Hardwood Floor Sanding, Staining & Water-Based Bona Traffic HD Refinishing","price":4,"originalPrice":6,"category":"Services","subcategory":"Labor & Moving","brand":"Heritage Hardwoods NYC","size":"Per Sq Ft ($3.50 - $4.50)","location":"Bed-Stuy","neighborhood":"Brooklyn","zipCode":"11216","description":"Restore historic oak, pine, and parquet floors with 99.8% dustless HEPA sanding equipment. Non-yellowing low-VOC commercial grade Bona Traffic HD satin finish.","images":["https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-891","sellerName":"Captain Marco","sellerEmail":"ops@sovereignmovers.com","sellerRating":4.9,"sellerJoined":"March 2019","isVerifiedSeller":true,"createdAt":"2026-08-02T15:45:00Z","viewsCount":270,"likesCount":58,"sharesCount":16,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-919","title":"Professional Drone Aerial 4K Cinematography (FAA Part 107 Licensed)","price":450,"originalPrice":650,"category":"Services","subcategory":"Creative & Design","brand":"AeroView Media NYC","size":"Half-Day Production Flight","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"FAA Part 107 certified commercial sUAS pilot with $5M aviation liability policy. Cinema DNG / ProRes raw aerial footage for real estate developers, music videos, and commercial brand spots.","images":["https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-890","sellerName":"Silvia Renzi","sellerEmail":"silvia@renzistudio.com","sellerRating":5,"sellerJoined":"January 2020","isVerifiedSeller":true,"createdAt":"2026-08-02T09:50:00Z","viewsCount":310,"likesCount":66,"sharesCount":20,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-920","title":"Bespoke Cocktail Catering & Mobile Speakeasy Bar for Intimate Weddings","price":850,"originalPrice":1200,"category":"Services","subcategory":"Events & Entertainment","brand":"Copper & Botanics NYC","size":"Up to 50 Guests (4 Hours)","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11211","description":"Craft cocktail pop-up with custom copper bar setup, crystal glassware, house-made botanical syrups, artisanal clear ice blocks, and two tuxedo bartenders.","images":["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-896","sellerName":"Charles Moreau","sellerEmail":"charles@terroirvine.com","sellerRating":4.9,"sellerJoined":"November 2020","isVerifiedSeller":true,"createdAt":"2026-08-01T16:20:00Z","viewsCount":390,"likesCount":87,"sharesCount":27,"status":"active","isFeatured":true,"hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-921","title":"Apple Mac & PC Data Recovery, SSD Upgrades & Logic Board Repair","price":95,"originalPrice":150,"category":"Services","subcategory":"Repair & Tech Support","brand":"Silicon Borough Lab","size":"Diagnostic & Micro-Soldering","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Component-level micro-soldering, liquid spill corrosion repair, NAND chip data extraction, and NVMe SSD upgrades for MacBooks, iMacs, and custom PC workstations.","images":["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-894","sellerName":"Master Horologist Anton","sellerEmail":"anton@horologyatelier.com","sellerRating":5,"sellerJoined":"June 2018","isVerifiedSeller":true,"createdAt":"2026-08-01T10:10:00Z","viewsCount":220,"likesCount":47,"sharesCount":11,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-922","title":"Private SAT & ACT Math / Science Tutoring (99th Percentile Tutor)","price":120,"originalPrice":180,"category":"Services","subcategory":"Lessons & Tutoring","brand":"Ivy Summit Prep","size":"75-Minute Lesson","location":"Upper East Side","neighborhood":"Manhattan","zipCode":"10028","description":"MIT graduate with 8 years test prep coaching experience. Average student SAT score increase of 210 points. Personalized diagnostic assessments and homework problem sets.","images":["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-895","sellerName":"Juliette Mercier","sellerEmail":"juliette@parisiandialogues.org","sellerRating":5,"sellerJoined":"September 2021","isVerifiedSeller":true,"createdAt":"2026-07-31T15:30:00Z","viewsCount":250,"likesCount":53,"sharesCount":14,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"sv-923","title":"Residential Plumbing: Water Filtration & Tankless Water Heater Installs","price":135,"originalPrice":175,"category":"Services","subcategory":"Trades & Craft","brand":"Gotham Master Plumbers","size":"NYC Licensed Master Plumber","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Licensed plumbing contractor specializing in whole-home reverse osmosis filtration systems, Navien tankless high-efficiency water heaters, and copper pipe re-piping.","images":["https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-898","sellerName":"Dennis O'Connell","sellerEmail":"dennis@voltlineelectric.com","sellerRating":4.9,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-07-31T09:20:00Z","viewsCount":210,"likesCount":42,"sharesCount":10,"status":"active","hasDelivery":true,"city":"New York / Tri-State"},
    {"id":"sv-924","title":"Immigration & Trademark Intellectual Property Legal Consultation","price":250,"originalPrice":400,"category":"Services","subcategory":"Financial & Legal","brand":"Vanguard Law NYC","size":"60-Minute Attorney Consultation","location":"Midtown","neighborhood":"Manhattan","zipCode":"10017","description":"Licensed NY State attorney advising tech startups and creative founders on USPTO trademark filings, copyright registration, O-1/EB-1 extraordinary ability visas, and corporate entity structuring.","images":["https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-898","sellerName":"Dennis O'Connell","sellerEmail":"dennis@voltlineelectric.com","sellerRating":4.9,"sellerJoined":"April 2019","isVerifiedSeller":true,"createdAt":"2026-07-30T14:45:00Z","viewsCount":330,"likesCount":71,"sharesCount":19,"status":"active","hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1001","title":"Sunlit Brooklyn Rooms & Shares with Private Terrace & City Views","price":2320,"originalPrice":2670,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"585 sq ft","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Architectural light-filled residence in prime Williamsburg. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-1","sellerName":"Property Partner Williamsburg","sellerEmail":"contact@nycliving1.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-09T12:00:00Z","viewsCount":365,"likesCount":63,"sharesCount":16,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1002","title":"Sunlit Manhattan Office & Commercial with Private Terrace & City Views","price":2440,"originalPrice":2790,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"620 sq ft","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Architectural light-filled residence in prime SoHo. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-2","sellerName":"Property Partner SoHo","sellerEmail":"contact@nycliving2.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-08T12:00:00Z","viewsCount":380,"likesCount":66,"sharesCount":17,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1003","title":"Sunlit Brooklyn Vacation Rentals with Private Terrace & City Views","price":2560,"originalPrice":2910,"category":"Housing","subcategory":"Vacation Rentals","brand":"Boutique NYC Living","size":"655 sq ft","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Architectural light-filled residence in prime DUMBO. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-3","sellerName":"Property Partner DUMBO","sellerEmail":"contact@nycliving3.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-07T12:00:00Z","viewsCount":395,"likesCount":69,"sharesCount":18,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1004","title":"Sunlit Manhattan Apartments with Private Terrace & City Views","price":2680,"originalPrice":3030,"category":"Housing","subcategory":"Apartments / Housing Rent","brand":"Boutique NYC Living","size":"690 sq ft","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Architectural light-filled residence in prime Upper West Side. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-4","sellerName":"Property Partner Upper West Side","sellerEmail":"contact@nycliving4.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-06T12:00:00Z","viewsCount":410,"likesCount":72,"sharesCount":19,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1005","title":"Sunlit Brooklyn Rooms & Shares with Private Terrace & City Views","price":2800,"originalPrice":3150,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"725 sq ft","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Architectural light-filled residence in prime Park Slope. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-5","sellerName":"Property Partner Park Slope","sellerEmail":"contact@nycliving5.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-05T12:00:00Z","viewsCount":425,"likesCount":75,"sharesCount":20,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1006","title":"Sunlit Manhattan Office & Commercial with Private Terrace & City Views","price":2920,"originalPrice":3270,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"760 sq ft","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Architectural light-filled residence in prime Tribeca. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-6","sellerName":"Property Partner Tribeca","sellerEmail":"contact@nycliving6.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-04T12:00:00Z","viewsCount":440,"likesCount":78,"sharesCount":21,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1007","title":"Sunlit Brooklyn Vacation Rentals with Private Terrace & City Views","price":3040,"originalPrice":3390,"category":"Housing","subcategory":"Vacation Rentals","brand":"Boutique NYC Living","size":"795 sq ft","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Architectural light-filled residence in prime Greenpoint. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-7","sellerName":"Property Partner Greenpoint","sellerEmail":"contact@nycliving7.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-03T12:00:00Z","viewsCount":455,"likesCount":81,"sharesCount":22,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1008","title":"Sunlit Manhattan Apartments with Private Terrace & City Views","price":3160,"originalPrice":3510,"category":"Housing","subcategory":"Apartments / Housing Rent","brand":"Boutique NYC Living","size":"830 sq ft","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Architectural light-filled residence in prime Chelsea. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-8","sellerName":"Property Partner Chelsea","sellerEmail":"contact@nycliving8.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-010T12:00:00Z","viewsCount":470,"likesCount":84,"sharesCount":23,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1009","title":"Sunlit Brooklyn Rooms & Shares with Private Terrace & City Views","price":3280,"originalPrice":3630,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"865 sq ft","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Architectural light-filled residence in prime Cobble Hill. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-9","sellerName":"Property Partner Cobble Hill","sellerEmail":"contact@nycliving9.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-09T12:00:00Z","viewsCount":485,"likesCount":87,"sharesCount":24,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1010","title":"Sunlit Manhattan Office & Commercial with Private Terrace & City Views","price":3400,"originalPrice":3750,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"900 sq ft","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Architectural light-filled residence in prime East Village. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-10","sellerName":"Property Partner East Village","sellerEmail":"contact@nycliving10.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-08T12:00:00Z","viewsCount":500,"likesCount":90,"sharesCount":25,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1011","title":"Sunlit Manhattan Vacation Rentals with Private Terrace & City Views","price":3520,"originalPrice":3870,"category":"Housing","subcategory":"Vacation Rentals","brand":"Boutique NYC Living","size":"935 sq ft","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Architectural light-filled residence in prime West Village. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-11","sellerName":"Property Partner West Village","sellerEmail":"contact@nycliving11.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-07T12:00:00Z","viewsCount":515,"likesCount":93,"sharesCount":26,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1012","title":"Sunlit Brooklyn Apartments with Private Terrace & City Views","price":3640,"originalPrice":3990,"category":"Housing","subcategory":"Apartments / Housing Rent","brand":"Boutique NYC Living","size":"970 sq ft","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Architectural light-filled residence in prime Williamsburg. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-12","sellerName":"Property Partner Williamsburg","sellerEmail":"contact@nycliving12.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-06T12:00:00Z","viewsCount":530,"likesCount":96,"sharesCount":27,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1013","title":"Sunlit Manhattan Rooms & Shares with Private Terrace & City Views","price":3760,"originalPrice":4110,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"1005 sq ft","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Architectural light-filled residence in prime SoHo. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-13","sellerName":"Property Partner SoHo","sellerEmail":"contact@nycliving13.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-05T12:00:00Z","viewsCount":545,"likesCount":99,"sharesCount":28,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1014","title":"Sunlit Brooklyn Office & Commercial with Private Terrace & City Views","price":3880,"originalPrice":4230,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"1040 sq ft","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Architectural light-filled residence in prime DUMBO. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-14","sellerName":"Property Partner DUMBO","sellerEmail":"contact@nycliving14.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-04T12:00:00Z","viewsCount":560,"likesCount":102,"sharesCount":29,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1015","title":"Sunlit Manhattan Vacation Rentals with Private Terrace & City Views","price":4000,"originalPrice":4350,"category":"Housing","subcategory":"Vacation Rentals","brand":"Boutique NYC Living","size":"1075 sq ft","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Architectural light-filled residence in prime Upper West Side. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-15","sellerName":"Property Partner Upper West Side","sellerEmail":"contact@nycliving15.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-03T12:00:00Z","viewsCount":575,"likesCount":105,"sharesCount":30,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1016","title":"Sunlit Brooklyn Apartments with Private Terrace & City Views","price":4120,"originalPrice":4470,"category":"Housing","subcategory":"Apartments / Housing Rent","brand":"Boutique NYC Living","size":"1110 sq ft","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Architectural light-filled residence in prime Park Slope. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-16","sellerName":"Property Partner Park Slope","sellerEmail":"contact@nycliving16.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-010T12:00:00Z","viewsCount":590,"likesCount":108,"sharesCount":31,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1017","title":"Sunlit Manhattan Rooms & Shares with Private Terrace & City Views","price":4240,"originalPrice":4590,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"1145 sq ft","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Architectural light-filled residence in prime Tribeca. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-17","sellerName":"Property Partner Tribeca","sellerEmail":"contact@nycliving17.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-09T12:00:00Z","viewsCount":605,"likesCount":111,"sharesCount":32,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1018","title":"Sunlit Brooklyn Office & Commercial with Private Terrace & City Views","price":4360,"originalPrice":4710,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"1180 sq ft","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Architectural light-filled residence in prime Greenpoint. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-18","sellerName":"Property Partner Greenpoint","sellerEmail":"contact@nycliving18.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-08T12:00:00Z","viewsCount":620,"likesCount":114,"sharesCount":33,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1019","title":"Sunlit Manhattan Vacation Rentals with Private Terrace & City Views","price":4480,"originalPrice":4830,"category":"Housing","subcategory":"Vacation Rentals","brand":"Boutique NYC Living","size":"1215 sq ft","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Architectural light-filled residence in prime Chelsea. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-19","sellerName":"Property Partner Chelsea","sellerEmail":"contact@nycliving19.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-07T12:00:00Z","viewsCount":635,"likesCount":117,"sharesCount":34,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1020","title":"Sunlit Brooklyn Apartments with Private Terrace & City Views","price":4600,"originalPrice":4950,"category":"Housing","subcategory":"Apartments / Housing Rent","brand":"Boutique NYC Living","size":"1250 sq ft","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Architectural light-filled residence in prime Cobble Hill. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-20","sellerName":"Property Partner Cobble Hill","sellerEmail":"contact@nycliving20.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-06T12:00:00Z","viewsCount":650,"likesCount":120,"sharesCount":35,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1021","title":"Sunlit Manhattan Rooms & Shares with Private Terrace & City Views","price":4720,"originalPrice":5070,"category":"Housing","subcategory":"Rooms & Shares","brand":"Boutique NYC Living","size":"1285 sq ft","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Architectural light-filled residence in prime East Village. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-21","sellerName":"Property Partner East Village","sellerEmail":"contact@nycliving21.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-05T12:00:00Z","viewsCount":665,"likesCount":123,"sharesCount":36,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"hs-1022","title":"Sunlit Manhattan Office & Commercial with Private Terrace & City Views","price":4840,"originalPrice":5190,"category":"Housing","subcategory":"Office & Commercial","brand":"Boutique NYC Living","size":"1320 sq ft","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Architectural light-filled residence in prime West Village. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.","images":["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"],"condition":"Like New","sellerId":"usr-hs-22","sellerName":"Property Partner West Village","sellerEmail":"contact@nycliving22.com","sellerRating":4.9,"sellerJoined":"2021","isVerifiedSeller":true,"createdAt":"2026-08-04T12:00:00Z","viewsCount":680,"likesCount":126,"sharesCount":37,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1101","title":"Brooklyn Artists & Musicians: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Artists & Musicians","brand":"Community Circle","size":"Open to Public","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Join our welcoming local community circle in Williamsburg. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-1","sellerName":"Community Lead Williamsburg","sellerEmail":"hello@bkcommunity1.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-09T14:00:00Z","viewsCount":292,"likesCount":52,"sharesCount":19,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1102","title":"Manhattan Volunteers: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Volunteers","brand":"Community Circle","size":"Open to Public","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Join our welcoming local community circle in SoHo. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-2","sellerName":"Community Lead SoHo","sellerEmail":"hello@bkcommunity2.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-08T14:00:00Z","viewsCount":304,"likesCount":54,"sharesCount":20,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1103","title":"Brooklyn Classes & Workshops: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Classes & Workshops","brand":"Community Circle","size":"Open to Public","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Join our welcoming local community circle in DUMBO. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-3","sellerName":"Community Lead DUMBO","sellerEmail":"hello@bkcommunity3.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:00:00Z","viewsCount":316,"likesCount":56,"sharesCount":21,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1104","title":"Manhattan Lost & Found: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Lost & Found","brand":"Community Circle","size":"Open to Public","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Join our welcoming local community circle in Upper West Side. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-4","sellerName":"Community Lead Upper West Side","sellerEmail":"hello@bkcommunity4.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-06T14:00:00Z","viewsCount":328,"likesCount":58,"sharesCount":22,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1105","title":"Brooklyn Activities & Groups: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Activities & Groups","brand":"Community Circle","size":"Open to Public","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Join our welcoming local community circle in Park Slope. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-5","sellerName":"Community Lead Park Slope","sellerEmail":"hello@bkcommunity5.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-05T14:00:00Z","viewsCount":340,"likesCount":60,"sharesCount":23,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1106","title":"Manhattan Artists & Musicians: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Artists & Musicians","brand":"Community Circle","size":"Open to Public","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Join our welcoming local community circle in Tribeca. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-6","sellerName":"Community Lead Tribeca","sellerEmail":"hello@bkcommunity6.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-04T14:00:00Z","viewsCount":352,"likesCount":62,"sharesCount":24,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1107","title":"Brooklyn Volunteers: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Volunteers","brand":"Community Circle","size":"Open to Public","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Join our welcoming local community circle in Greenpoint. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-7","sellerName":"Community Lead Greenpoint","sellerEmail":"hello@bkcommunity7.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-03T14:00:00Z","viewsCount":364,"likesCount":64,"sharesCount":25,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1108","title":"Manhattan Classes & Workshops: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Classes & Workshops","brand":"Community Circle","size":"Open to Public","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Join our welcoming local community circle in Chelsea. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-8","sellerName":"Community Lead Chelsea","sellerEmail":"hello@bkcommunity8.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-010T14:00:00Z","viewsCount":376,"likesCount":66,"sharesCount":26,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1109","title":"Brooklyn Lost & Found: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Lost & Found","brand":"Community Circle","size":"Open to Public","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Join our welcoming local community circle in Cobble Hill. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-9","sellerName":"Community Lead Cobble Hill","sellerEmail":"hello@bkcommunity9.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-09T14:00:00Z","viewsCount":388,"likesCount":68,"sharesCount":27,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1110","title":"Manhattan Activities & Groups: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Activities & Groups","brand":"Community Circle","size":"Open to Public","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Join our welcoming local community circle in East Village. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-10","sellerName":"Community Lead East Village","sellerEmail":"hello@bkcommunity10.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-08T14:00:00Z","viewsCount":400,"likesCount":70,"sharesCount":28,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1111","title":"Manhattan Artists & Musicians: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Artists & Musicians","brand":"Community Circle","size":"Open to Public","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Join our welcoming local community circle in West Village. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-11","sellerName":"Community Lead West Village","sellerEmail":"hello@bkcommunity11.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:00:00Z","viewsCount":412,"likesCount":72,"sharesCount":29,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1112","title":"Brooklyn Volunteers: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Volunteers","brand":"Community Circle","size":"Open to Public","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Join our welcoming local community circle in Williamsburg. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-12","sellerName":"Community Lead Williamsburg","sellerEmail":"hello@bkcommunity12.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-06T14:00:00Z","viewsCount":424,"likesCount":74,"sharesCount":30,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1113","title":"Manhattan Classes & Workshops: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Classes & Workshops","brand":"Community Circle","size":"Open to Public","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Join our welcoming local community circle in SoHo. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-13","sellerName":"Community Lead SoHo","sellerEmail":"hello@bkcommunity13.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-05T14:00:00Z","viewsCount":436,"likesCount":76,"sharesCount":31,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1114","title":"Brooklyn Lost & Found: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Lost & Found","brand":"Community Circle","size":"Open to Public","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Join our welcoming local community circle in DUMBO. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-14","sellerName":"Community Lead DUMBO","sellerEmail":"hello@bkcommunity14.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-04T14:00:00Z","viewsCount":448,"likesCount":78,"sharesCount":32,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1115","title":"Manhattan Activities & Groups: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Activities & Groups","brand":"Community Circle","size":"Open to Public","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Join our welcoming local community circle in Upper West Side. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-15","sellerName":"Community Lead Upper West Side","sellerEmail":"hello@bkcommunity15.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-03T14:00:00Z","viewsCount":460,"likesCount":80,"sharesCount":33,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1116","title":"Brooklyn Artists & Musicians: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Artists & Musicians","brand":"Community Circle","size":"Open to Public","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Join our welcoming local community circle in Park Slope. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-16","sellerName":"Community Lead Park Slope","sellerEmail":"hello@bkcommunity16.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-010T14:00:00Z","viewsCount":472,"likesCount":82,"sharesCount":34,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1117","title":"Manhattan Volunteers: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Volunteers","brand":"Community Circle","size":"Open to Public","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Join our welcoming local community circle in Tribeca. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-17","sellerName":"Community Lead Tribeca","sellerEmail":"hello@bkcommunity17.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-09T14:00:00Z","viewsCount":484,"likesCount":84,"sharesCount":35,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1118","title":"Brooklyn Classes & Workshops: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Classes & Workshops","brand":"Community Circle","size":"Open to Public","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Join our welcoming local community circle in Greenpoint. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-18","sellerName":"Community Lead Greenpoint","sellerEmail":"hello@bkcommunity18.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-08T14:00:00Z","viewsCount":496,"likesCount":86,"sharesCount":36,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1119","title":"Manhattan Lost & Found: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Lost & Found","brand":"Community Circle","size":"Open to Public","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Join our welcoming local community circle in Chelsea. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-19","sellerName":"Community Lead Chelsea","sellerEmail":"hello@bkcommunity19.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-07T14:00:00Z","viewsCount":508,"likesCount":88,"sharesCount":37,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1120","title":"Brooklyn Activities & Groups: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Activities & Groups","brand":"Community Circle","size":"Open to Public","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Join our welcoming local community circle in Cobble Hill. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-20","sellerName":"Community Lead Cobble Hill","sellerEmail":"hello@bkcommunity20.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-06T14:00:00Z","viewsCount":520,"likesCount":90,"sharesCount":38,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1121","title":"Manhattan Artists & Musicians: Weekend Collaborative Gathering & Exchange","price":15,"originalPrice":0,"category":"Community","subcategory":"Artists & Musicians","brand":"Community Circle","size":"Open to Public","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Join our welcoming local community circle in East Village. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-21","sellerName":"Community Lead East Village","sellerEmail":"hello@bkcommunity21.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-05T14:00:00Z","viewsCount":532,"likesCount":92,"sharesCount":39,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"cm-1122","title":"Manhattan Volunteers: Weekend Collaborative Gathering & Exchange","price":0,"originalPrice":25,"category":"Community","subcategory":"Volunteers","brand":"Community Circle","size":"Open to Public","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Join our welcoming local community circle in West Village. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.","images":["https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-cm-22","sellerName":"Community Lead West Village","sellerEmail":"hello@bkcommunity22.org","sellerRating":5,"sellerJoined":"2020","isVerifiedSeller":true,"createdAt":"2026-08-04T14:00:00Z","viewsCount":544,"likesCount":94,"sharesCount":40,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1201","title":"Event Gigs: One-Day Project in Williamsburg ($175 Compensation)","price":175,"originalPrice":215,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Immediate opening for talented individual in Williamsburg. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-1","sellerName":"Event Producer Williamsburg","sellerEmail":"gigs@nyceventcrew1.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-09T09:30:00Z","viewsCount":324,"likesCount":47,"sharesCount":13,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1202","title":"Labor Gigs: One-Day Project in SoHo ($200 Compensation)","price":200,"originalPrice":240,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Immediate opening for talented individual in SoHo. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-2","sellerName":"Event Producer SoHo","sellerEmail":"gigs@nyceventcrew2.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-08T09:30:00Z","viewsCount":338,"likesCount":49,"sharesCount":14,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1203","title":"Computer Gigs: One-Day Project in DUMBO ($225 Compensation)","price":225,"originalPrice":265,"category":"Gigs","subcategory":"Computer Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Immediate opening for talented individual in DUMBO. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-3","sellerName":"Event Producer DUMBO","sellerEmail":"gigs@nyceventcrew3.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-07T09:30:00Z","viewsCount":352,"likesCount":51,"sharesCount":15,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1204","title":"Creative & Media Gigs: One-Day Project in Upper West Side ($250 Compensation)","price":250,"originalPrice":290,"category":"Gigs","subcategory":"Creative & Media Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Immediate opening for talented individual in Upper West Side. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-4","sellerName":"Event Producer Upper West Side","sellerEmail":"gigs@nyceventcrew4.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-06T09:30:00Z","viewsCount":366,"likesCount":53,"sharesCount":16,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1205","title":"Event Gigs: One-Day Project in Park Slope ($275 Compensation)","price":275,"originalPrice":315,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Immediate opening for talented individual in Park Slope. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-5","sellerName":"Event Producer Park Slope","sellerEmail":"gigs@nyceventcrew5.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-05T09:30:00Z","viewsCount":380,"likesCount":55,"sharesCount":17,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1206","title":"Labor Gigs: One-Day Project in Tribeca ($300 Compensation)","price":300,"originalPrice":340,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Immediate opening for talented individual in Tribeca. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-6","sellerName":"Event Producer Tribeca","sellerEmail":"gigs@nyceventcrew6.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-04T09:30:00Z","viewsCount":394,"likesCount":57,"sharesCount":18,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1207","title":"Computer Gigs: One-Day Project in Greenpoint ($325 Compensation)","price":325,"originalPrice":365,"category":"Gigs","subcategory":"Computer Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Immediate opening for talented individual in Greenpoint. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-7","sellerName":"Event Producer Greenpoint","sellerEmail":"gigs@nyceventcrew7.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-03T09:30:00Z","viewsCount":408,"likesCount":59,"sharesCount":19,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1208","title":"Creative & Media Gigs: One-Day Project in Chelsea ($350 Compensation)","price":350,"originalPrice":390,"category":"Gigs","subcategory":"Creative & Media Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Immediate opening for talented individual in Chelsea. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-8","sellerName":"Event Producer Chelsea","sellerEmail":"gigs@nyceventcrew8.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-010T09:30:00Z","viewsCount":422,"likesCount":61,"sharesCount":20,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1209","title":"Event Gigs: One-Day Project in Cobble Hill ($375 Compensation)","price":375,"originalPrice":415,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Immediate opening for talented individual in Cobble Hill. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-9","sellerName":"Event Producer Cobble Hill","sellerEmail":"gigs@nyceventcrew9.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-09T09:30:00Z","viewsCount":436,"likesCount":63,"sharesCount":21,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1210","title":"Labor Gigs: One-Day Project in East Village ($400 Compensation)","price":400,"originalPrice":440,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Immediate opening for talented individual in East Village. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-10","sellerName":"Event Producer East Village","sellerEmail":"gigs@nyceventcrew10.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-08T09:30:00Z","viewsCount":450,"likesCount":65,"sharesCount":22,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1211","title":"Computer Gigs: One-Day Project in West Village ($425 Compensation)","price":425,"originalPrice":465,"category":"Gigs","subcategory":"Computer Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Immediate opening for talented individual in West Village. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-11","sellerName":"Event Producer West Village","sellerEmail":"gigs@nyceventcrew11.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-07T09:30:00Z","viewsCount":464,"likesCount":67,"sharesCount":23,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1212","title":"Creative & Media Gigs: One-Day Project in Williamsburg ($450 Compensation)","price":450,"originalPrice":490,"category":"Gigs","subcategory":"Creative & Media Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Williamsburg","neighborhood":"Brooklyn","zipCode":"11249","description":"Immediate opening for talented individual in Williamsburg. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-12","sellerName":"Event Producer Williamsburg","sellerEmail":"gigs@nyceventcrew12.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-06T09:30:00Z","viewsCount":478,"likesCount":69,"sharesCount":24,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1213","title":"Event Gigs: One-Day Project in SoHo ($475 Compensation)","price":475,"originalPrice":515,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"SoHo","neighborhood":"Manhattan","zipCode":"10012","description":"Immediate opening for talented individual in SoHo. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-13","sellerName":"Event Producer SoHo","sellerEmail":"gigs@nyceventcrew13.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-05T09:30:00Z","viewsCount":492,"likesCount":71,"sharesCount":25,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1214","title":"Labor Gigs: One-Day Project in DUMBO ($500 Compensation)","price":500,"originalPrice":540,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"DUMBO","neighborhood":"Brooklyn","zipCode":"11201","description":"Immediate opening for talented individual in DUMBO. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-14","sellerName":"Event Producer DUMBO","sellerEmail":"gigs@nyceventcrew14.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-04T09:30:00Z","viewsCount":506,"likesCount":73,"sharesCount":26,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1215","title":"Computer Gigs: One-Day Project in Upper West Side ($525 Compensation)","price":525,"originalPrice":565,"category":"Gigs","subcategory":"Computer Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Upper West Side","neighborhood":"Manhattan","zipCode":"10024","description":"Immediate opening for talented individual in Upper West Side. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-15","sellerName":"Event Producer Upper West Side","sellerEmail":"gigs@nyceventcrew15.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-03T09:30:00Z","viewsCount":520,"likesCount":75,"sharesCount":27,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1216","title":"Creative & Media Gigs: One-Day Project in Park Slope ($550 Compensation)","price":550,"originalPrice":590,"category":"Gigs","subcategory":"Creative & Media Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Park Slope","neighborhood":"Brooklyn","zipCode":"11215","description":"Immediate opening for talented individual in Park Slope. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-16","sellerName":"Event Producer Park Slope","sellerEmail":"gigs@nyceventcrew16.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-010T09:30:00Z","viewsCount":534,"likesCount":77,"sharesCount":28,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1217","title":"Event Gigs: One-Day Project in Tribeca ($575 Compensation)","price":575,"originalPrice":615,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Tribeca","neighborhood":"Manhattan","zipCode":"10013","description":"Immediate opening for talented individual in Tribeca. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-17","sellerName":"Event Producer Tribeca","sellerEmail":"gigs@nyceventcrew17.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-09T09:30:00Z","viewsCount":548,"likesCount":79,"sharesCount":29,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1218","title":"Labor Gigs: One-Day Project in Greenpoint ($600 Compensation)","price":600,"originalPrice":640,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Greenpoint","neighborhood":"Brooklyn","zipCode":"11222","description":"Immediate opening for talented individual in Greenpoint. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-18","sellerName":"Event Producer Greenpoint","sellerEmail":"gigs@nyceventcrew18.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-08T09:30:00Z","viewsCount":562,"likesCount":81,"sharesCount":30,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1219","title":"Computer Gigs: One-Day Project in Chelsea ($625 Compensation)","price":625,"originalPrice":665,"category":"Gigs","subcategory":"Computer Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Chelsea","neighborhood":"Manhattan","zipCode":"10011","description":"Immediate opening for talented individual in Chelsea. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-19","sellerName":"Event Producer Chelsea","sellerEmail":"gigs@nyceventcrew19.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-07T09:30:00Z","viewsCount":576,"likesCount":83,"sharesCount":31,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1220","title":"Creative & Media Gigs: One-Day Project in Cobble Hill ($650 Compensation)","price":650,"originalPrice":690,"category":"Gigs","subcategory":"Creative & Media Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"Cobble Hill","neighborhood":"Brooklyn","zipCode":"11201","description":"Immediate opening for talented individual in Cobble Hill. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-20","sellerName":"Event Producer Cobble Hill","sellerEmail":"gigs@nyceventcrew20.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-06T09:30:00Z","viewsCount":590,"likesCount":85,"sharesCount":32,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1221","title":"Event Gigs: One-Day Project in East Village ($675 Compensation)","price":675,"originalPrice":715,"category":"Gigs","subcategory":"Event Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"East Village","neighborhood":"Manhattan","zipCode":"10009","description":"Immediate opening for talented individual in East Village. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-21","sellerName":"Event Producer East Village","sellerEmail":"gigs@nyceventcrew21.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-05T09:30:00Z","viewsCount":604,"likesCount":87,"sharesCount":33,"status":"active","isFeatured":true,"hasDelivery":false,"city":"New York / Tri-State"},
    {"id":"gg-1222","title":"Labor Gigs: One-Day Project in West Village ($700 Compensation)","price":700,"originalPrice":740,"category":"Gigs","subcategory":"Labor Gigs","brand":"Direct Gigs NY","size":"Single Project / Shift","location":"West Village","neighborhood":"Manhattan","zipCode":"10014","description":"Immediate opening for talented individual in West Village. Same-day digital payout upon completion, friendly team environment, meal provided on-site.","images":["https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"],"condition":"New","sellerId":"usr-gg-22","sellerName":"Event Producer West Village","sellerEmail":"gigs@nyceventcrew22.com","sellerRating":4.9,"sellerJoined":"2022","isVerifiedSeller":true,"createdAt":"2026-08-04T09:30:00Z","viewsCount":618,"likesCount":89,"sharesCount":34,"status":"active","isFeatured":false,"hasDelivery":false,"city":"New York / Tri-State"}
  ];

  /* =========================================================================
     2. INLINE SVG ICONS
     ========================================================================= */
  const ICON_PATHS = {
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path>',
    search: '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>',
    arrowRight: '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
    arrowLeft: '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>',
    plusCircle: '<circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path>',
    partyPopper: '<path d="M5.8 11.3 2 22l10.7-3.79"></path><path d="M4 3h.01"></path><path d="M22 8h.01"></path><path d="M15 2h.01"></path><path d="M22 20h.01"></path><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"></path><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"></path><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"></path>',
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle>',
    radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"></path><circle cx="12" cy="12" r="2"></circle><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"></path><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"></path>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',
    compass: '<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
    chevronRight: '<path d="m9 18 6-6-6-6"></path>',
    chevronLeft: '<path d="m15 18-6-6 6-6"></path>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path>',
    messageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>',
    heartFilled: '<path fill="currentColor" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>',
    share2: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect>',
    list: '<line x1="8" x2="21" y1="6" y2="6"></line><line x1="8" x2="21" y1="12" y2="12"></line><line x1="8" x2="21" y1="18" y2="18"></line><line x1="3" x2="3.01" y1="6" y2="6"></line><line x1="3" x2="3.01" y1="12" y2="12"></line><line x1="3" x2="3.01" y1="18" y2="18"></line>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>',
    arrowUpDown: '<path d="m21 16-4 4-4-4"></path><path d="M17 20V4"></path><path d="m3 8 4-4 4 4"></path><path d="M7 4v16"></path>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"></line><line x1="4" x2="4" y1="10" y2="3"></line><line x1="12" x2="12" y1="21" y2="12"></line><line x1="12" x2="12" y1="8" y2="3"></line><line x1="20" x2="20" y1="21" y2="16"></line><line x1="20" x2="20" y1="12" y2="3"></line><line x1="2" x2="6" y1="14" y2="14"></line><line x1="10" x2="14" y1="8" y2="8"></line><line x1="18" x2="22" y1="16" y2="16"></line>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path>',
    trash2: '<path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>',
    clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" x2="4" y1="22" y2="15"></line>',
    dollarSign: '<line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',
    package: '<path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path>',
    messageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline>',
    plus: '<path d="M5 12h14"></path><path d="M12 5v14"></path>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
    layoutDashboard: '<rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle>',
    save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path><path d="M7 3v4a1 1 0 0 0 1 1h7"></path>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    thumbsUp: '<path d="M7 10v12"></path><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path>',
    shieldAlert: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path>',
    alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>',
    xCircle: '<circle cx="12" cy="12" r="10"></circle><path d="m15 9-6 6"></path><path d="m9 9 6 6"></path>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>',
    info: '<circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path>'
  };

  function icon(name, cls) {
    const d = ICON_PATHS[name] || '';
    const classes = cls ? 'icon-svg ' + cls : 'icon-svg icon-md';
    return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }

  /* =========================================================================
     3. UTILITIES & SAFE STORAGE
     ========================================================================= */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    const s = String(url || '').trim();
    if (!s) return './assets/penpe_official_logo_1789521085744.jpg';
    if (s.startsWith('./') || s.startsWith('https://') || s.startsWith('http://')) {
      return s;
    }
    return './assets/penpe_official_logo_1789521085744.jpg';
  }

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignore storage errors in strict privacy or file:// contexts
    }
  }

  /* =========================================================================
     4. APPLICATION STATE
     ========================================================================= */
  const state = {
    currentCity: loadStorage('penpe_city', 'New York / Tri-State'),
    activeView: 'directory',
    selectedListingId: null,
    activeImageIdx: 0,
    showPhone: false,
    mobileMenuOpen: false,
    mobileFilterOpen: false,
    searchDropdownOpen: false,
    userDropdownOpen: false,
    activeDropdownDept: null,
    hoverTimer: null,
    currentPage: 1,
    pageSize: 6,
    sellerTab: 'my-ads',
    buyerTab: 'favorites',
    forumCategory: 'All',
    selectedThreadListingId: '',
    user: loadStorage('penpe_user', DEFAULT_USER),
    favorites: loadStorage('penpe_favorites', ['cl-101', 'cl-105']),
    recentSearches: loadStorage('penpe_recent_searches', ['MacBook Pro', 'E-Bike', 'Studio Sublet', 'Vintage Couch']),
    customListings: loadStorage('penpe_custom_listings', []),
    statusOverrides: loadStorage('penpe_status_overrides', {}),
    deletedIds: loadStorage('penpe_deleted_ids', []),
    messages: loadStorage('penpe_messages', DEFAULT_MESSAGES),
    forumPosts: loadStorage('penpe_forum_posts', DEFAULT_FORUMS),
    likedForums: loadStorage('penpe_liked_forums', []),
    filters: {
      category: 'All',
      subcategory: 'All',
      searchQuery: '',
      minPrice: 0,
      maxPrice: null,
      condition: 'All',
      hasImagesOnly: false,
      urgentOnly: false,
      sortBy: 'newest',
      viewMode: 'grid'
    },
    postForm: {
      category: CATEGORIES[0].name,
      subcategory: CATEGORIES[0].subcategories[0],
      title: '',
      price: '',
      condition: 'Good',
      location: 'Manhattan / SoHo',
      description: '',
      images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'],
      imageInput: '',
      attributes: [{ label: 'Brand', value: 'Original' }],
      isUrgent: false,
      isFeatured: false
    },
    toasts: []
  };

  function getListings() {
    const deletedSet = new Set(state.deletedIds);
    const merged = [...state.customListings, ...INITIAL_LISTINGS].filter(function (item) {
      return !deletedSet.has(item.id);
    });
    return merged.map(function (item) {
      if (state.statusOverrides[item.id]) {
        return Object.assign({}, item, { status: state.statusOverrides[item.id] });
      }
      return item;
    });
  }

  function findListingById(id) {
    return getListings().find(function (l) { return l.id === id; }) || null;
  }

  function isFavorite(id) {
    return state.favorites.indexOf(id) !== -1;
  }

  /* =========================================================================
     5. TOAST NOTIFICATIONS
     ========================================================================= */
  function showToast(message, type) {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    state.toasts.push({ id: id, message: message, type: type || 'info' });
    renderToasts();
    window.setTimeout(function () {
      state.toasts = state.toasts.filter(function (t) { return t.id !== id; });
      renderToasts();
    }, 3400);
  }

  function renderToasts() {
    const el = document.getElementById('toast-container');
    if (!el) return;
    el.innerHTML = state.toasts.map(function (t) {
      let iconName = 'info';
      let cls = 'toast-info';
      let iconColor = 'style="color:#38BDF8"';
      if (t.type === 'success') {
        iconName = 'checkCircle';
        cls = 'toast-success';
        iconColor = 'style="color:#34D399"';
      } else if (t.type === 'warning') {
        iconName = 'alertTriangle';
        cls = 'toast-warning';
        iconColor = 'style="color:#FBBF24"';
      } else if (t.type === 'error') {
        iconName = 'xCircle';
        cls = 'toast-error';
        iconColor = 'style="color:#FB7185"';
      }
      return '<div class="toast-item ' + cls + '">' +
        '<span ' + iconColor + '>' + icon(iconName, 'icon-md') + '</span>' +
        '<span>' + escapeHtml(t.message) + '</span>' +
      '</div>';
    }).join('');
  }

  /* =========================================================================
     6. SEARCH & CATEGORY MATCHING LOGIC
     ========================================================================= */
  function matchesCategoryFilter(listing, targetCat) {
    if (!targetCat || targetCat === 'All') return true;
    const catLower = targetCat.toLowerCase();
    const itemCat = (listing.category || '').toLowerCase();
    const itemSub = (listing.subcategory || '').toLowerCase();
    const title = (listing.title || '').toLowerCase();

    if (itemCat === catLower) return true;
    if (catLower.includes('jobs') && itemCat.includes('jobs')) return true;
    if (catLower.includes('services') && itemCat.includes('services')) return true;
    if (catLower.includes('housing') && itemCat.includes('housing')) return true;
    if (catLower.includes('gigs') && itemCat.includes('gigs')) return true;
    if (catLower.includes('community') && itemCat.includes('community')) return true;
    if (catLower === 'pets' && (itemCat === 'pets' || itemSub.includes('pet'))) return true;
    if (catLower === 'electronics' && (itemCat.includes('electronics') || itemSub.includes('electronics') || itemSub.includes('computers') || itemSub.includes('photo') || itemSub.includes('cell phone'))) return true;
    if (catLower === 'for sale') {
      return ['for sale', 'women', 'men', 'kids', 'home', 'electronics', 'beauty', 'pets'].indexOf(itemCat) !== -1;
    }

    if (itemCat === 'for sale') {
      if (catLower === 'women' && (itemSub.includes('clothing') || itemSub.includes('jewelry') || itemSub.includes('beauty') || title.includes('dress') || title.includes('bag'))) return true;
      if (catLower === 'men' && (itemSub.includes('clothing') || title.includes('jacket') || title.includes('sneaker'))) return true;
      if (catLower === 'kids' && (itemSub.includes('toys') || title.includes('kid') || title.includes('baby'))) return true;
      if (catLower === 'home' && (itemSub.includes('furniture') || itemSub.includes('decor') || title.includes('sofa') || title.includes('chair'))) return true;
      if (catLower === 'beauty' && (itemSub.includes('beauty') || title.includes('dyson') || title.includes('hair'))) return true;
    }
    return false;
  }

  function matchesSubcategoryFilter(listing, targetSub) {
    if (!targetSub || targetSub === 'All' || targetSub.toLowerCase().startsWith('all ')) return true;
    const subLower = targetSub.toLowerCase();
    const itemSub = (listing.subcategory || '').toLowerCase();
    const title = (listing.title || '').toLowerCase();
    const desc = (listing.description || '').toLowerCase();

    if (itemSub === subLower || itemSub.includes(subLower) || subLower.includes(itemSub)) return true;
    if (title.includes(subLower) || desc.includes(subLower)) return true;
    if (subLower === 'dresses' && (title.includes('dress') || desc.includes('dress'))) return true;
    if (subLower === 'shoes' && (title.includes('shoe') || title.includes('sneaker') || title.includes('mule') || title.includes('boot'))) return true;
    if (subLower === 'bags' && (title.includes('bag') || title.includes('tote') || title.includes('flap'))) return true;
    if (subLower === 'jackets & coats' && (title.includes('jacket') || title.includes('coat') || title.includes('puffer'))) return true;
    if (subLower === 'jewelry' && (title.includes('jewelry') || title.includes('bracelet') || title.includes('ring') || title.includes('necklace'))) return true;
    if (subLower === 'sweaters' && (title.includes('sweater') || title.includes('pullover') || title.includes('fleece'))) return true;
    if (subLower === 'hair' && (title.includes('hair') || title.includes('dyson'))) return true;
    return false;
  }

  function matchesKeyword(listing, rawQuery) {
    const q = (rawQuery || '').trim().toLowerCase();
    if (!q) return true;
    if ((listing.title || '').toLowerCase().includes(q)) return true;
    if ((listing.description || '').toLowerCase().includes(q)) return true;
    if ((listing.location || '').toLowerCase().includes(q)) return true;
    if ((listing.city || '').toLowerCase().includes(q)) return true;
    if ((listing.category || '').toLowerCase().includes(q)) return true;
    if ((listing.subcategory || '').toLowerCase().includes(q)) return true;
    if ((listing.brand || '').toLowerCase().includes(q)) return true;
    if ((listing.sellerName || '').toLowerCase().includes(q)) return true;
    if (Array.isArray(listing.attributes)) {
      return listing.attributes.some(function (a) {
        return (a.label || '').toLowerCase().includes(q) || (a.value || '').toLowerCase().includes(q);
      });
    }
    return false;
  }

  function getFilteredListings() {
    const f = state.filters;
    return getListings()
      .filter(function (l) {
        if (!matchesCategoryFilter(l, f.category)) return false;
        if (!matchesSubcategoryFilter(l, f.subcategory)) return false;
        if (!matchesKeyword(l, f.searchQuery)) return false;
        if (l.price < f.minPrice) return false;
        if (f.maxPrice !== null && f.maxPrice > 0 && l.price > f.maxPrice) return false;
        if (f.condition !== 'All' && l.condition !== f.condition) return false;
        if (f.hasImagesOnly && (!l.images || l.images.length === 0)) return false;
        if (f.urgentOnly && !l.isUrgent) return false;
        return true;
      })
      .sort(function (a, b) {
        if (f.sortBy === 'price-low') return a.price - b.price;
        if (f.sortBy === 'price-high') return b.price - a.price;
        if (f.sortBy === 'popular') return (b.viewsCount || 0) - (a.viewsCount || 0);
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }

  function addRecentSearch(q) {
    const trimmed = (q || '').trim();
    if (!trimmed) return;
    state.recentSearches = [trimmed]
      .concat(state.recentSearches.filter(function (x) { return x.toLowerCase() !== trimmed.toLowerCase(); }))
      .slice(0, 5);
    saveStorage('penpe_recent_searches', state.recentSearches);
  }

  /* =========================================================================
     7. NAVIGATION & HEADER SYNCHRONIZATION
     ========================================================================= */
  function navigateTo(view, listingId, category, subcategory) {
    state.activeView = view;
    if (listingId) {
      state.selectedListingId = listingId;
      state.activeImageIdx = 0;
      state.showPhone = false;
    }
    if (category) {
      state.filters.category = category;
      state.filters.subcategory = subcategory || 'All';
      state.currentPage = 1;
    }
    state.activeDropdownDept = null;
    state.searchDropdownOpen = false;
    state.userDropdownOpen = false;
    state.mobileMenuOpen = false;
    syncHeaderState();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncHeaderState() {
    const cityLabel = document.getElementById('header-city-label');
    const footerCity = document.getElementById('footer-city-label');
    if (cityLabel) cityLabel.textContent = state.currentCity;
    if (footerCity) footerCity.textContent = state.currentCity;

    const likesBadge = document.getElementById('nav-likes-badge');
    if (likesBadge) {
      likesBadge.textContent = String(state.favorites.length);
      likesBadge.hidden = state.favorites.length === 0;
    }

    const unreadCount = state.messages.filter(function (m) { return m.status === 'unread'; }).length;
    const msgsBadge = document.getElementById('nav-messages-badge');
    if (msgsBadge) {
      msgsBadge.textContent = String(unreadCount);
      msgsBadge.hidden = unreadCount === 0;
    }

    const shopBtn = document.getElementById('nav-shop-btn');
    if (shopBtn) shopBtn.classList.toggle('is-active', state.activeView === 'browse');
    const likesBtn = document.getElementById('nav-likes-btn');
    if (likesBtn) likesBtn.classList.toggle('is-active', state.activeView === 'buyer-portal');
    const msgsBtn = document.getElementById('nav-messages-btn');
    if (msgsBtn) msgsBtn.classList.toggle('is-active', state.activeView === 'messages');

    const userAvatar = document.getElementById('nav-user-avatar');
    const closetLabel = document.getElementById('nav-user-closet-label');
    const ddName = document.getElementById('dropdown-user-name');
    const ddHandle = document.getElementById('dropdown-user-handle');
    const ddLikes = document.getElementById('dropdown-likes-count');
    const ddMsgs = document.getElementById('dropdown-msgs-count');
    if (userAvatar) userAvatar.src = safeUrl(state.user.avatarUrl);
    if (closetLabel) closetLabel.textContent = state.user.name.split(' ')[0] + "'s Closet";
    if (ddName) ddName.textContent = state.user.name;
    if (ddHandle) ddHandle.textContent = '@' + state.user.name.toLowerCase().replace(/\s+/g, '_');
    if (ddLikes) ddLikes.textContent = String(state.favorites.length);
    if (ddMsgs) ddMsgs.textContent = String(state.messages.length);

    const navCatSelect = document.getElementById('navbar-search-category');
    const mobCatSelect = document.getElementById('mobile-search-category');
    if (navCatSelect && navCatSelect.value !== state.filters.category) navCatSelect.value = state.filters.category;
    if (mobCatSelect && mobCatSelect.value !== state.filters.category) mobCatSelect.value = state.filters.category;

    const navInput = document.getElementById('navbar-search-input');
    const mobInput = document.getElementById('mobile-search-input');
    const navClear = document.getElementById('navbar-search-clear');
    const mobClear = document.getElementById('mobile-search-clear');
    if (navInput && document.activeElement !== navInput) navInput.value = state.filters.searchQuery;
    if (mobInput && document.activeElement !== mobInput) mobInput.value = state.filters.searchQuery;
    if (navClear) navClear.hidden = !(navInput && navInput.value);
    if (mobClear) mobClear.hidden = !(mobInput && mobInput.value);

    const userDd = document.getElementById('user-menu-dropdown');
    if (userDd) userDd.hidden = !state.userDropdownOpen;

    const drawer = document.getElementById('mobile-drawer');
    const openIcon = document.getElementById('mobile-menu-icon-open');
    const closeIcon = document.getElementById('mobile-menu-icon-close');
    if (drawer) drawer.hidden = !state.mobileMenuOpen;
    if (openIcon) openIcon.hidden = state.mobileMenuOpen;
    if (closeIcon) closeIcon.hidden = !state.mobileMenuOpen;

    renderDepartmentRail();
  }

  function renderDepartmentRail() {
    const rail = document.getElementById('dept-rail');
    const mega = document.getElementById('dept-mega-menu');
    if (!rail || !mega) return;

    rail.innerHTML = DEPARTMENTS.map(function (dept) {
      const isHovered = state.activeDropdownDept && state.activeDropdownDept.name === dept.name;
      const isActive = (dept.name === 'All' && state.filters.category === 'All' && state.activeView === 'browse') ||
        (dept.name === '🎉 Posh Parties' && state.activeView === 'forums') ||
        (dept.category !== 'All' && state.filters.category === dept.category);

      return '<button type="button" class="dept-tab ' + (isActive || isHovered ? 'dept-tab-active' : '') + '" data-dept-name="' + escapeHtml(dept.name) + '">' +
        '<span>' + escapeHtml(dept.name) + '</span>' +
        ((isActive || isHovered) ? '<span class="dept-tab-line"></span>' : '') +
      '</button>';
    }).join('');

    if (state.activeDropdownDept && state.activeDropdownDept.columns) {
      const d = state.activeDropdownDept;
      mega.hidden = false;
      mega.innerHTML =
        '<div class="mega-menu-inner animate-fade-in">' +
          '<div class="mega-menu-header">' +
            '<div><span class="mega-menu-title">' + escapeHtml(d.name) + ' Department</span> ' +
            '<span class="text-muted">• Select a category filter to browse</span></div>' +
            '<button type="button" class="section-link" data-mega-sub="All ' + escapeHtml(d.name) + '" data-mega-dept="' + escapeHtml(d.name) + '">View All ' + escapeHtml(d.name) + ' &rarr;</button>' +
          '</div>' +
          '<div class="mega-menu-cols">' +
            d.columns.map(function (col) {
              return '<div class="mega-menu-col">' + col.map(function (sub) {
                const selected = (sub.startsWith('All ') && state.filters.category === d.category && state.filters.subcategory === 'All') ||
                  (state.filters.category === d.category && state.filters.subcategory === sub);
                return '<button type="button" class="mega-menu-item ' + (selected ? 'mega-menu-item-active' : '') + '" data-mega-sub="' + escapeHtml(sub) + '" data-mega-dept="' + escapeHtml(d.name) + '">' + escapeHtml(sub) + '</button>';
              }).join('') + '</div>';
            }).join('') +
          '</div>' +
        '</div>';
    } else {
      mega.hidden = true;
      mega.innerHTML = '';
    }
  }

  function renderNavbarSearchDropdown() {
    const dd = document.getElementById('navbar-search-dropdown');
    const navInput = document.getElementById('navbar-search-input');
    const navCat = document.getElementById('navbar-search-category');
    if (!dd || !navInput || !navCat) return;

    if (!state.searchDropdownOpen) {
      dd.hidden = true;
      return;
    }

    const q = navInput.value.trim();
    const qLower = q.toLowerCase();
    const selectedCat = navCat.value || 'All';

    dd.hidden = false;

    if (!q) {
      let html = '<div style="padding:14px 16px; display:flex; flex-direction:column; gap:12px;">';
      if (state.recentSearches.length > 0) {
        html += '<div><p class="search-dd-heading">Recent Searches</p><div class="search-dd-chips">' +
          state.recentSearches.map(function (r) {
            return '<button type="button" class="search-dd-chip search-dd-chip-gray" data-quick-search="' + escapeHtml(r) + '">' +
              icon('clock', 'icon-xs text-muted') + '<span>' + escapeHtml(r) + '</span></button>';
          }).join('') + '</div></div>';
      }
      html += '<div><p class="search-dd-heading">Browse by Category</p><div class="search-dd-chips">' +
        ['Women', 'Men', 'Electronics', 'Home', 'Beauty', 'Jobs & Careers', 'Housing & Real Estate', 'Local Services'].map(function (cat) {
          return '<button type="button" class="search-dd-chip" style="border-color:#E2E8F0;color:#334155;" data-quick-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
        }).join('') +
      '</div></div></div>';
      dd.innerHTML = html;
      return;
    }

    const matchedListings = getListings().filter(function (l) {
      if (l.status !== 'active') return false;
      if (!matchesCategoryFilter(l, selectedCat)) return false;
      return matchesKeyword(l, qLower);
    });

    const catMatches = [];
    CATEGORIES.forEach(function (cat) {
      if (cat.name.toLowerCase().includes(qLower)) {
        catMatches.push({ category: cat.name, subcategory: 'All', label: cat.name });
      }
      cat.subcategories.forEach(function (sub) {
        if (!sub.toLowerCase().startsWith('all ') && sub.toLowerCase().includes(qLower)) {
          catMatches.push({ category: cat.name, subcategory: sub, label: cat.name + ' › ' + sub });
        }
      });
    });

    let out = '';
    if (catMatches.length > 0) {
      out += '<div class="search-dd-section search-dd-section-tint">' +
        '<p class="search-dd-heading">Matching Categories</p>' +
        '<div class="search-dd-chips">' +
        catMatches.slice(0, 4).map(function (m) {
          return '<button type="button" class="search-dd-chip" data-quick-cat="' + escapeHtml(m.category) + '" data-quick-sub="' + escapeHtml(m.subcategory) + '">' +
            icon('tag', 'icon-xs') + '<span>' + escapeHtml(m.label) + '</span></button>';
        }).join('') +
        '</div></div>';
    }

    if (matchedListings.length > 0) {
      out += '<div class="search-dd-list"><p class="search-dd-heading" style="padding:4px 8px;">Top Marketplace Matches (' + matchedListings.length + ')</p>' +
        matchedListings.slice(0, 5).map(function (item) {
          const priceStr = item.price === 0 ? 'FREE' : '$' + Number(item.price).toLocaleString();
          return '<button type="button" class="search-dd-item" data-open-listing="' + escapeHtml(item.id) + '">' +
            '<img src="' + safeUrl(item.images && item.images[0]) + '" alt="" class="search-dd-thumb" />' +
            '<div class="search-dd-info">' +
              '<p class="search-dd-title">' + escapeHtml(item.title) + '</p>' +
              '<p class="search-dd-sub">' + escapeHtml(item.category) + ' • ' + escapeHtml(item.subcategory) + ' • ' + escapeHtml(item.location) + '</p>' +
            '</div>' +
            '<span class="search-dd-price">' + priceStr + '</span>' +
          '</button>';
        }).join('') +
      '</div>';
    } else {
      out += '<div class="search-dd-empty">No instant matches for "' + escapeHtml(q) + '"' + (selectedCat !== 'All' ? ' in ' + escapeHtml(selectedCat) : '') + '. Press Search to browse all filters.</div>';
    }

    out += '<button type="button" id="dd-search-all-btn" class="search-dd-footer">' +
      '<span>Search all results for "' + escapeHtml(q) + '"' + (selectedCat !== 'All' ? ' in ' + escapeHtml(selectedCat) : '') + '</span>' +
      icon('arrowRight', 'icon-sm') +
    '</button>';

    dd.innerHTML = out;
  }

  /* =========================================================================
     8. LISTING CARD TEMPLATE
     ========================================================================= */
  function extractBrand(listing) {
    if (listing.brand) return listing.brand;
    if (Array.isArray(listing.attributes)) {
      const b = listing.attributes.find(function (a) { return (a.label || '').toLowerCase() === 'brand'; });
      if (b) return b.value;
    }
    const parts = (listing.title || '').split(' ');
    return parts[0] && parts[0].startsWith('20') && parts[1] ? parts[1] : (parts[0] || 'PENPE');
  }

  function renderListingCard(listing, viewMode) {
    const mode = viewMode || 'grid';
    const favorited = isFavorite(listing.id);
    const brand = extractBrand(listing);
    const origPrice = listing.originalPrice || (listing.price > 0 ? Math.round(listing.price * 1.38) : 0);
    const discount = origPrice > listing.price && listing.price > 0
      ? Math.round(((origPrice - listing.price) / origPrice) * 100)
      : null;
    const likes = (listing.likesCount || 18) + (favorited ? 1 : 0);
    const sizeTag = listing.size || ((listing.condition || '').includes('New') ? 'NWT' : (listing.condition || 'Good'));
    const priceStr = listing.price === 0 ? 'FREE' : '$' + Number(listing.price).toLocaleString();
    const origStr = origPrice > 0 ? '$' + Number(origPrice).toLocaleString() : '';
    const dateStr = new Date(listing.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const handle = '@' + (listing.sellerName || 'member').toLowerCase().replace(/\s+/g, '_');
    const thumb = listing.images && listing.images[0] ? safeUrl(listing.images[0]) : '';

    if (mode === 'classic') {
      return '<div class="listing-row-classic">' +
        '<div class="classic-left">' +
          '<span class="classic-date">' + escapeHtml(dateStr) + '</span>' +
          '<span class="classic-brand">' + escapeHtml(brand) + '</span>' +
          '<button type="button" class="classic-title" data-open-listing="' + escapeHtml(listing.id) + '">' + escapeHtml(listing.title) + '</button>' +
          '<span class="classic-price">' + priceStr + '</span>' +
          (origStr ? '<span class="card-orig-price hide-xs">' + origStr + '</span>' : '') +
          '<span class="text-muted hide-xs">(' + escapeHtml(listing.location) + ')</span>' +
        '</div>' +
        '<button type="button" class="btn-icon-nav" data-toggle-fav="' + escapeHtml(listing.id) + '" title="Like item">' +
          icon(favorited ? 'heartFilled' : 'heart', 'icon-md ' + (favorited ? 'text-rose' : 'text-muted')) +
        '</button>' +
      '</div>';
    }

    if (mode === 'list') {
      return '<div class="listing-card-list" data-open-listing="' + escapeHtml(listing.id) + '">' +
        '<div class="list-media">' +
          (thumb ? '<img src="' + thumb + '" alt="' + escapeHtml(listing.title) + '" class="card-img" loading="lazy" />' : '<div class="card-no-photo">No Photo</div>') +
          '<button type="button" class="card-like-pill" data-toggle-fav="' + escapeHtml(listing.id) + '">' +
            icon(favorited ? 'heartFilled' : 'heart', 'icon-sm ' + (favorited ? 'text-rose' : '')) +
          '</button>' +
        '</div>' +
        '<div class="list-body">' +
          '<div>' +
            '<div class="card-meta-top">' +
              '<span class="card-brand">' + escapeHtml(brand) + '</span>' +
              '<span class="card-size">Size: ' + escapeHtml(sizeTag) + '</span>' +
            '</div>' +
            '<h3 class="card-title" style="font-size:15px;">' + escapeHtml(listing.title) + '</h3>' +
            '<p class="list-desc">' + escapeHtml(listing.description) + '</p>' +
          '</div>' +
          '<div class="card-footer">' +
            '<div class="card-prices" style="margin:0;">' +
              '<span class="card-price">' + priceStr + '</span>' +
              (origStr ? '<span class="card-orig-price">' + origStr + '</span>' : '') +
              (discount ? '<span class="card-discount-pill">' + discount + '% OFF</span>' : '') +
            '</div>' +
            '<span class="card-location">' + escapeHtml(handle) + ' • ' + escapeHtml(listing.location) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    if (mode === 'gallery') {
      return '<div class="listing-card-gallery" data-open-listing="' + escapeHtml(listing.id) + '">' +
        '<img src="' + (thumb || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop') + '" alt="' + escapeHtml(listing.title) + '" class="card-img" loading="lazy" />' +
        '<div class="gallery-overlay"></div>' +
        '<div class="gallery-price">' + priceStr + '</div>' +
        '<button type="button" class="card-like-pill" data-toggle-fav="' + escapeHtml(listing.id) + '">' +
          icon(favorited ? 'heartFilled' : 'heart', 'icon-sm ' + (favorited ? 'text-rose' : '')) +
        '</button>' +
        '<div class="gallery-info">' +
          '<span style="font-size:10px;font-weight:800;text-transform:uppercase;color:#FECDD3;">' + escapeHtml(brand) + '</span>' +
          '<div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(listing.title) + '</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:11px;color:#E2E8F0;margin-top:2px;">' +
            '<span>Size: ' + escapeHtml(sizeTag) + '</span><span>' + likes + ' likes</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    return '<div class="listing-card" data-open-listing="' + escapeHtml(listing.id) + '">' +
      '<div class="card-media">' +
        (thumb ? '<img src="' + thumb + '" alt="' + escapeHtml(listing.title) + '" class="card-img" loading="lazy" />' : '<div class="card-no-photo">No Photo Available</div>') +
        '<div class="card-badges">' +
          (listing.condition === 'New / Sealed' ? '<span class="badge-nwt">NWT</span>' : '') +
          (listing.isFeatured ? '<span class="badge-featured">' + icon('sparkles', 'icon-xs') + '<span>Party Pick</span></span>' : '') +
          (discount && discount >= 30 ? '<span class="badge-discount">' + discount + '% OFF</span>' : '') +
        '</div>' +
        '<button type="button" class="card-like-pill" data-toggle-fav="' + escapeHtml(listing.id) + '" title="Like this listing">' +
          icon(favorited ? 'heartFilled' : 'heart', 'icon-sm ' + (favorited ? 'text-rose' : 'text-muted')) +
          '<span>' + likes + '</span>' +
        '</button>' +
        '<button type="button" class="card-share-btn" data-share-listing="' + escapeHtml(listing.id) + '" title="Copy link">' +
          icon('share2', 'icon-sm') +
        '</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<div>' +
          '<div class="card-meta-top">' +
            '<span class="card-brand">' + escapeHtml(brand) + '</span>' +
            '<span class="card-size">Size: ' + escapeHtml(sizeTag) + '</span>' +
          '</div>' +
          '<h3 class="card-title">' + escapeHtml(listing.title) + '</h3>' +
          '<div class="card-prices">' +
            '<span class="card-price">' + priceStr + '</span>' +
            (origStr ? '<span class="card-orig-price">' + origStr + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card-footer">' +
          '<div class="card-seller"><span class="seller-dot"></span><span class="seller-handle">' + escapeHtml(handle) + '</span></div>' +
          '<span class="card-location">' + escapeHtml(listing.location) + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* =========================================================================
     9. VIEW RENDERERS
     ========================================================================= */
  function renderDirectoryView() {
    const all = getListings();
    const featured = all.filter(function (l) { return l.isFeatured || l.isUrgent; }).slice(0, 4);
    const jobs = all.filter(function (l) { return (l.category || '').toLowerCase().includes('jobs'); }).slice(0, 4);

    return '<div class="dir-stack animate-fade-in">' +
      '<section class="hero-card">' +
        '<div class="hero-glow-top"></div><div class="hero-glow-bottom"></div>' +
        '<div class="hero-inner">' +
          '<div class="hero-logo-wrap">' +
            '<div class="hero-logo-halo"></div>' +
            '<img src="./assets/penpe_official_logo_1789521085744.jpg" alt="PENPE Official Brand Logo" class="hero-logo-img" />' +
          '</div>' +
          '<div class="hero-pill">' + icon('sparkles', 'icon-sm text-burgundy') + '<span>PENPE • Shop Closets, Careers &amp; Local Deals</span></div>' +
          '<h1 class="hero-title">Shop Closets &amp; <span class="hero-title-accent">Save Up to 70% Off</span></h1>' +
          '<p class="hero-subtitle">Buy and sell fashion, tech, home decor, jobs, and community treasures in ' + escapeHtml(state.currentCity) + '. Join virtual Posh Parties, share listings, and make offers.</p>' +
          '<form id="hero-search-form" class="hero-search-form">' +
            '<div class="hero-search-box">' +
              '<select id="hero-search-cat" class="hero-search-select">' +
                '<option value="All">All Departments</option>' +
                CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>'; }).join('') +
              '</select>' +
              '<div class="hero-search-input-wrap">' +
                '<span class="hero-search-icon">' + icon('search', 'icon-md') + '</span>' +
                '<input id="hero-search-input" type="text" class="hero-search-input" placeholder=\'Search by brand, item, or closet e.g. "Apple", "Nike", "Lululemon"\' />' +
              '</div>' +
              '<button type="submit" class="hero-search-btn"><span>Search</span>' + icon('arrowRight', 'icon-md') + '</button>' +
            '</div>' +
          '</form>' +
          '<div class="hero-cta-row">' +
            '<button type="button" class="btn-primary" data-nav="post-ad">' + icon('plusCircle', 'icon-md') + '<span>Sell in My Closet</span></button>' +
            '<button type="button" class="btn-secondary" id="hero-explore-all-btn">Explore All Feed</button>' +
            '<button type="button" class="btn-blush" data-nav="forums">' + icon('partyPopper', 'icon-md') + '<span>Join Live Parties</span></button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="section-head">' +
          '<div>' +
            '<h2 class="section-heading">' + icon('shoppingBag', 'icon-lg text-burgundy') + '<span>Shop by Department</span></h2>' +
            '<p class="section-sub">Browse top categories across closets in ' + escapeHtml(state.currentCity) + '</p>' +
          '</div>' +
          '<button type="button" class="section-link" id="dept-see-all-btn">See All &rarr;</button>' +
        '</div>' +
        '<div class="dept-bubbles-grid">' +
          DEPARTMENT_BUBBLES.map(function (b) {
            return '<button type="button" class="bubble-btn" data-quick-cat="' + escapeHtml(b.category) + '" data-quick-sub="' + escapeHtml(b.subcategory) + '">' +
              '<div class="bubble-ring"><img src="' + b.img + '" alt="' + escapeHtml(b.name) + '" class="bubble-img" loading="lazy" /></div>' +
              '<span class="bubble-label">' + escapeHtml(b.name) + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="trending-bar">' +
        '<div class="trending-list">' +
          '<span class="trending-label">' + icon('tag', 'icon-sm text-burgundy') + 'Trending Brands:</span>' +
          TRENDING_BRANDS.map(function (brand) {
            return '<button type="button" class="brand-pill" data-brand-filter="' + escapeHtml(brand) + '">' + escapeHtml(brand) + '</button>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="section-head">' +
          '<div class="section-title-group">' +
            '<div class="section-icon-box">' + icon('partyPopper', 'icon-lg') + '</div>' +
            '<div>' +
              '<h2 class="section-heading"><span>PENPE Parties Happening Now</span><span class="live-badge">' + icon('radio', 'icon-xs') + 'Live</span></h2>' +
              '<p class="section-sub">Join virtual shopping parties, share listings with attendees, and shop exclusive party discounts</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="section-link" data-nav="forums">All Parties Calendar &rarr;</button>' +
        '</div>' +
        '<div class="party-grid">' +
          POSH_PARTIES.map(function (p) {
            return '<div class="party-card" data-quick-cat="' + escapeHtml(p.category) + '" data-quick-sub="' + escapeHtml(p.subcategory) + '">' +
              '<div class="party-cover">' +
                '<img src="' + p.coverImg + '" alt="' + escapeHtml(p.title) + '" class="party-cover-img" loading="lazy" />' +
                '<div class="party-overlay"></div>' +
                '<span class="party-badge ' + p.badgeClass + '">' + escapeHtml(p.timeStatus) + '</span>' +
                '<div class="party-meta">' +
                  '<div class="party-host"><img src="' + p.hostAvatar + '" alt="" class="party-host-avatar" /><span>@' + escapeHtml(p.host) + '</span></div>' +
                  '<span class="party-items-count">' + escapeHtml(p.sharesCount) + ' items</span>' +
                '</div>' +
              '</div>' +
              '<div class="party-body">' +
                '<div><span class="party-theme">' + escapeHtml(p.theme) + '</span><h3 class="party-title">' + escapeHtml(p.title) + '</h3></div>' +
                '<button type="button" class="party-join-btn">' + icon('partyPopper', 'icon-sm') + '<span>Join &amp; Share</span></button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="section-head">' +
          '<div class="section-title-group">' +
            '<div class="section-icon-box">' + icon('flame', 'icon-lg text-rose') + '</div>' +
            '<div><h2 class="section-heading">Featured Closets &amp; Just Reduced</h2><p class="section-sub">Top verified sellers and price-drop items in ' + escapeHtml(state.currentCity) + '</p></div>' +
          '</div>' +
          '<button type="button" class="section-link" id="deals-see-all-btn">See All Deals &rarr;</button>' +
        '</div>' +
        '<div class="listings-grid-4">' + featured.map(function (l) { return renderListingCard(l, 'grid'); }).join('') + '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="section-head">' +
          '<div class="section-title-group">' +
            '<div class="section-icon-box section-icon-amber">' + icon('briefcase', 'icon-lg text-amber') + '</div>' +
            '<div>' +
              '<h2 class="section-heading"><span>Jobs &amp; Careers Showcase</span><span class="hiring-badge">Hiring Now</span></h2>' +
              '<p class="section-sub">Tech, healthcare, culinary, trades, and creative roles in ' + escapeHtml(state.currentCity) + '</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="section-link" data-quick-cat="Jobs & Careers">View All Job Openings ' + icon('arrowRight', 'icon-sm') + '</button>' +
        '</div>' +
        '<div class="listings-grid-4">' + jobs.map(function (l) { return renderListingCard(l, 'grid'); }).join('') + '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="section-head" style="border-bottom:1px solid #E2E8F0;padding-bottom:12px;">' +
          '<div>' +
            '<h2 class="section-heading">' + icon('compass', 'icon-lg text-burgundy') + '<span>Explore All Departments &amp; Subcategories</span></h2>' +
            '<p class="section-sub">Browse organized closets, services, and community listings</p>' +
          '</div>' +
          '<button type="button" class="section-link" data-quick-cat="All">Open Filter Grid &rarr;</button>' +
        '</div>' +
        '<div class="matrix-grid">' +
          CATEGORIES.map(function (cat) {
            return '<div class="cat-card">' +
              '<div>' +
                '<div class="cat-card-head">' +
                  '<div style="display:flex;align-items:center;gap:10px;">' +
                    '<div class="section-icon-box">' + icon('shoppingBag', 'icon-md') + '</div>' +
                    '<div>' +
                      '<button type="button" class="cat-card-title" data-quick-cat="' + escapeHtml(cat.name) + '">' + escapeHtml(cat.name) + '</button>' +
                      '<span class="section-sub" style="display:block;">' + cat.subcategories.length + ' sub-departments</span>' +
                    '</div>' +
                  '</div>' +
                  '<button type="button" class="text-muted" data-quick-cat="' + escapeHtml(cat.name) + '">' + icon('chevronRight', 'icon-md') + '</button>' +
                '</div>' +
                '<div class="cat-sub-chips">' +
                  cat.subcategories.slice(0, 8).map(function (sub) {
                    return '<button type="button" class="cat-sub-chip" data-quick-cat="' + escapeHtml(cat.name) + '" data-quick-sub="' + escapeHtml(sub.startsWith('All ') ? 'All' : sub) + '">' + escapeHtml(sub) + '</button>';
                  }).join('') +
                  (cat.subcategories.length > 8
                    ? '<button type="button" class="cat-more-btn" data-quick-cat="' + escapeHtml(cat.name) + '">+' + (cat.subcategories.length - 8) + ' more</button>'
                    : '') +
                '</div>' +
              '</div>' +
              '<div class="cat-card-foot">' +
                '<span class="text-muted" style="font-size:11px;">Updated today</span>' +
                '<button type="button" class="section-link" data-quick-cat="' + escapeHtml(cat.name) + '">Shop ' + escapeHtml(cat.name) + ' ' + icon('arrowRight', 'icon-sm') + '</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="trust-grid">' +
        '<div class="trust-card"><div class="trust-icon">' + icon('shieldCheck', 'icon-xl') + '</div><div><h4 class="trust-title">Posh Protect Guarantee</h4><p class="trust-text">Shop with confidence. If an item never arrives or isn’t as described, you’ll receive a 100% full refund.</p></div></div>' +
        '<div class="trust-card"><div class="trust-icon">' + icon('messageCircle', 'icon-xl') + '</div><div><h4 class="trust-title">Social Shopping &amp; Parties</h4><p class="trust-text">Connect with closet owners, bundle items for special shipping discounts, and join daily virtual theme parties.</p></div></div>' +
        '<div class="trust-card"><div class="trust-icon">' + icon('plusCircle', 'icon-xl') + '</div><div><h4 class="trust-title">Sell in Less Than 60 Seconds</h4><p class="trust-text">Snap photos on your phone or laptop, set your price, and start selling. Zero listing fees to get started.</p></div></div>' +
      '</section>' +
    '</div>';
  }

  function renderBrowseView() {
    const f = state.filters;
    const filtered = getFilteredListings();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = 1;
    const activeCatObj = CATEGORIES.find(function (c) { return c.name === f.category; });
    const activeSubcats = activeCatObj ? activeCatObj.subcategories : [];

    const quickCats = [
      { name: 'All', badge: null },
      { name: 'Women', badge: 'Popular' },
      { name: 'Men', badge: null },
      { name: 'Kids', badge: null },
      { name: 'Home', badge: null },
      { name: 'Beauty', badge: null },
      { name: 'Electronics', badge: null },
      { name: 'Pets', badge: null },
      { name: 'Jobs & Careers', badge: 'Hiring' },
      { name: 'Local Services', badge: null },
      { name: 'For Sale', badge: null },
      { name: 'Housing & Real Estate', badge: null },
      { name: 'Community & Discussion', badge: null }
    ];

    return '<div class="browse-stack animate-fade-in">' +
      '<div class="browse-topbar">' +
        '<div>' +
          '<div class="breadcrumbs">' +
            '<span style="font-weight:600;color:#1E293B;">' + escapeHtml(state.currentCity) + '</span><span>/</span>' +
            '<span class="text-amber" style="font-weight:700;">' + escapeHtml(f.category) + '</span>' +
            (f.subcategory !== 'All' ? '<span>/</span><span>' + escapeHtml(f.subcategory) + '</span>' : '') +
          '</div>' +
          '<h1 class="browse-heading"><span>Marketplace Classifieds</span>' +
            '<span id="browse-count-pill" class="count-pill">' + filtered.length + ' listings found</span>' +
            '<span id="browse-page-pill" class="page-pill"' + (totalPages > 1 ? '' : ' hidden') + '>Page ' + state.currentPage + ' of ' + totalPages + '</span>' +
          '</h1>' +
        '</div>' +
        '<div class="browse-controls">' +
          '<div class="view-switcher">' +
            ['grid', 'list', 'gallery', 'classic'].map(function (mode) {
              const iconName = mode === 'gallery' ? 'image' : (mode === 'classic' ? 'fileText' : mode);
              return '<button type="button" class="view-btn ' + (f.viewMode === mode ? 'view-btn-active' : '') + '" data-view-mode="' + mode + '" title="' + mode + ' view">' + icon(iconName, 'icon-md') + '</button>';
            }).join('') +
          '</div>' +
          '<div class="sort-box">' + icon('arrowUpDown', 'icon-sm text-muted') +
            '<select id="browse-sort-select" class="sort-select">' +
              '<option value="newest"' + (f.sortBy === 'newest' ? ' selected' : '') + '>Just Shared / Newest</option>' +
              '<option value="price-low"' + (f.sortBy === 'price-low' ? ' selected' : '') + '>Price: Low to High</option>' +
              '<option value="price-high"' + (f.sortBy === 'price-high' ? ' selected' : '') + '>Price: High to Low</option>' +
              '<option value="popular"' + (f.sortBy === 'popular' ? ' selected' : '') + '>Most Liked / Popular</option>' +
            '</select>' +
          '</div>' +
          '<button type="button" id="toggle-mobile-filters" class="btn-mobile-filter">' + icon('filter', 'icon-md') + '<span>Filters</span></button>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<div class="quick-cats-row no-scrollbar">' +
          quickCats.map(function (c) {
            const active = f.category === c.name;
            return '<button type="button" class="quick-cat-chip ' + (active ? 'quick-cat-chip-active' : '') + '" data-quick-cat="' + escapeHtml(c.name) + '">' +
              '<span>' + escapeHtml(c.name) + '</span>' +
              (c.badge ? '<span class="quick-cat-badge">' + c.badge + '</span>' : '') +
            '</button>';
          }).join('') +
        '</div>' +
        (activeSubcats.length > 0 ? '<div class="subcats-row no-scrollbar">' +
          '<span style="font-size:11px;font-weight:700;text-transform:uppercase;color:#94A3B8;padding:0 6px;">' + escapeHtml(f.category) + ':</span>' +
          '<button type="button" class="subcat-pill ' + (f.subcategory === 'All' ? 'subcat-pill-dark' : '') + '" data-subcat-pill="All">All ' + escapeHtml(f.category) + '</button>' +
          activeSubcats.filter(function (s) { return !s.toLowerCase().startsWith('all '); }).map(function (s) {
            return '<button type="button" class="subcat-pill ' + (f.subcategory.toLowerCase() === s.toLowerCase() ? 'subcat-pill-active' : '') + '" data-subcat-pill="' + escapeHtml(s) + '">' + escapeHtml(s) + '</button>';
          }).join('') +
        '</div>' : '') +
      '</div>' +

      '<div class="browse-layout">' +
        '<aside id="browse-filter-sidebar" class="filter-sidebar ' + (state.mobileFilterOpen ? 'is-open' : '') + '">' +
          '<div class="filter-panel">' +
            '<div class="filter-panel-head">' +
              '<h3 style="font-family:var(--font-sans);font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px;">' + icon('sliders', 'icon-md text-burgundy') + '<span>Closet Filters</span></h3>' +
              '<button type="button" id="reset-filters-btn" class="section-link" style="font-size:11px;">' + icon('rotateCcw', 'icon-xs') + '<span>Reset</span></button>' +
            '</div>' +
            '<div class="filter-group">' +
              '<label class="filter-label" for="filter-keyword">Keyword Search</label>' +
              '<input id="filter-keyword" type="text" class="filter-input" value="' + escapeHtml(f.searchQuery) + '" placeholder="e.g. Sofa, Honda, M2..." />' +
            '</div>' +
            '<div class="filter-group">' +
              '<label class="filter-label" for="filter-category">Category</label>' +
              '<select id="filter-category" class="filter-select">' +
                '<option value="All">All Categories</option>' +
                CATEGORIES.map(function (c) {
                  return '<option value="' + escapeHtml(c.name) + '"' + (f.category === c.name ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            (activeSubcats.length > 0 ? '<div class="filter-group">' +
              '<label class="filter-label" for="filter-subcategory">Subcategory</label>' +
              '<select id="filter-subcategory" class="filter-select">' +
                '<option value="All">All Subcategories</option>' +
                activeSubcats.map(function (s) {
                  return '<option value="' + escapeHtml(s) + '"' + (f.subcategory === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' : '') +
            '<div class="filter-group">' +
              '<label class="filter-label">Price Range ($)</label>' +
              '<div class="price-grid">' +
                '<input id="filter-min-price" type="number" class="filter-input" placeholder="Min $" value="' + (f.minPrice || '') + '" />' +
                '<input id="filter-max-price" type="number" class="filter-input" placeholder="Max $" value="' + (f.maxPrice === null ? '' : f.maxPrice) + '" />' +
              '</div>' +
            '</div>' +
            '<div class="filter-group">' +
              '<label class="filter-label" for="filter-condition">Item Condition</label>' +
              '<select id="filter-condition" class="filter-select">' +
                ['All', 'New', 'Like New', 'Good', 'Fair', 'For Parts / Salvage'].map(function (cond) {
                  const lbl = cond === 'All' ? 'All Conditions' : (cond === 'New' ? 'Brand New' : cond);
                  return '<option value="' + cond + '"' + (f.condition === cond ? ' selected' : '') + '>' + lbl + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px;padding-top:10px;border-top:1px solid #F1F5F9;">' +
              '<label class="check-row"><input id="filter-has-images" type="checkbox"' + (f.hasImagesOnly ? ' checked' : '') + ' /><span>Has Photos Only</span></label>' +
              '<label class="check-row"><input id="filter-urgent-only" type="checkbox"' + (f.urgentOnly ? ' checked' : '') + ' /><span class="text-rose" style="display:inline-flex;align-items:center;gap:4px;">' + icon('zap', 'icon-sm') + 'Urgent / Price Dropped</span></label>' +
            '</div>' +
          '</div>' +
          '<div id="browse-recent-panel" class="filter-panel" style="gap:12px;">' + renderRecentSearchesHtml() + '</div>' +
        '</aside>' +
        '<div id="browse-results-pane" class="browse-results-col">' + renderBrowseResultsHtml(filtered) + '</div>' +
      '</div>' +
    '</div>';
  }

  function renderRecentSearchesHtml() {
    let html = '<div class="filter-panel-head" style="padding-bottom:8px;">' +
      '<h4 style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:6px;">' + icon('history', 'icon-sm text-emerald') + '<span>Recent Searches</span></h4>' +
      (state.recentSearches.length > 0 ? '<button type="button" id="clear-recent-btn" class="text-muted" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">' + icon('trash2', 'icon-xs') + '<span>Clear</span></button>' : '') +
    '</div>';
    if (state.recentSearches.length === 0) {
      return html + '<p class="text-muted" style="font-size:11px;font-style:italic;">No recent search queries saved yet.</p>';
    }
    return html + '<div class="recent-chips">' +
      state.recentSearches.map(function (q) {
        return '<div class="recent-chip">' +
          '<button type="button" class="recent-chip-btn" data-quick-search="' + escapeHtml(q) + '">' + escapeHtml(q) + '</button>' +
          '<button type="button" class="recent-chip-del" data-del-recent="' + escapeHtml(q) + '" title="Remove">' + icon('x', 'icon-xs') + '</button>' +
        '</div>';
      }).join('') +
    '</div>';
  }

  function renderBrowseResultsHtml(filteredList) {
    const filtered = filteredList || getFilteredListings();
    const f = state.filters;
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = 1;
    const start = (state.currentPage - 1) * state.pageSize;
    const pageItems = filtered.slice(start, start + state.pageSize);

    if (filtered.length === 0) {
      return '<div class="empty-state">' +
        '<div class="empty-icon-box">' + icon('search', 'icon-xl') + '</div>' +
        '<h3 style="font-size:18px;font-weight:700;">No Classified Ads Found</h3>' +
        '<p class="text-slate-600" style="font-size:12px;max-width:340px;">We couldn\'t find any listings matching your search parameters. Try clearing some filters or searching for broader terms.</p>' +
        '<button type="button" id="empty-reset-btn" class="btn-primary">' + icon('rotateCcw', 'icon-md') + '<span>Reset All Filters</span></button>' +
      '</div>';
    }

    const gridClass = f.viewMode === 'classic' ? 'listings-classic'
      : f.viewMode === 'list' ? 'listings-list'
      : f.viewMode === 'gallery' ? 'listings-gallery'
      : 'listings-grid-3';

    let html = '<div class="' + gridClass + '">' + pageItems.map(function (l) { return renderListingCard(l, f.viewMode); }).join('') + '</div>';

    if (totalPages > 1 || filtered.length > 6) {
      const pageWindowStart = Math.max(1, state.currentPage - 2);
      const pageWindowEnd = Math.min(totalPages, pageWindowStart + 4);
      const pages = [];
      for (let p = pageWindowStart; p <= pageWindowEnd; p++) pages.push(p);

      html += '<div class="pagination-bar">' +
        '<div class="text-slate-600">Showing <strong>' + (start + 1) + '</strong> to <strong>' + Math.min(start + state.pageSize, filtered.length) + '</strong> of <strong>' + filtered.length + '</strong> ads</div>' +
        (totalPages > 1 ? '<div class="pagination-btns">' +
          '<button type="button" class="page-btn" data-page-step="-1"' + (state.currentPage === 1 ? ' disabled' : '') + '>Prev</button>' +
          pages.map(function (p) {
            return '<button type="button" class="page-num-btn ' + (state.currentPage === p ? 'page-num-btn-active' : '') + '" data-page-num="' + p + '">' + p + '</button>';
          }).join('') +
          '<button type="button" class="page-btn" data-page-step="1"' + (state.currentPage === totalPages ? ' disabled' : '') + '>Next</button>' +
        '</div>' : '') +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          '<span class="text-muted">Show:</span>' +
          [6, 9, 12].map(function (sz) {
            return '<button type="button" class="page-num-btn ' + (state.pageSize === sz ? 'page-num-btn-active' : '') + '" data-page-size="' + sz + '">' + sz + '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function renderListingDetailView() {
    const item = findListingById(state.selectedListingId);
    if (!item) {
      return '<div class="empty-state"><p>No listing selected.</p><button type="button" class="btn-primary" data-nav="directory">Return to PENPE Closets</button></div>';
    }
    const favorited = isFavorite(item.id);
    const brand = extractBrand(item);
    const origPrice = item.originalPrice || (item.price > 0 ? Math.round(item.price * 1.38) : 0);
    const discount = origPrice > item.price && item.price > 0 ? Math.round(((origPrice - item.price) / origPrice) * 100) : null;
    const likes = (item.likesCount || 24) + (favorited ? 1 : 0);
    const sizeTag = item.size || ((item.condition || '').includes('New') ? 'NWT' : item.condition);
    const priceStr = item.price === 0 ? 'FREE' : '$' + Number(item.price).toLocaleString();
    const origStr = origPrice > 0 ? '$' + Number(origPrice).toLocaleString() : '';
    const imgs = item.images && item.images.length > 0 ? item.images : ['./assets/penpe_official_logo_1789521085744.jpg'];
    const activeImg = safeUrl(imgs[state.activeImageIdx] || imgs[0]);
    const handle = '@' + (item.sellerName || 'member').toLowerCase().replace(/\s+/g, '_');
    const related = getListings().filter(function (l) { return l.category === item.category && l.id !== item.id; }).slice(0, 4);

    return '<div class="detail-stack animate-fade-in">' +
      '<div class="detail-topbar">' +
        '<button type="button" class="btn-back" data-nav="browse">' + icon('arrowLeft', 'icon-md') + '<span>Back to Closets Feed</span></button>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="btn-secondary" data-share-listing="' + escapeHtml(item.id) + '">' + icon('share2', 'icon-sm') + '<span>Share</span></button>' +
          '<button type="button" id="detail-flag-btn" class="btn-secondary" title="Report Listing">' + icon('flag', 'icon-sm text-rose') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="detail-grid">' +
        '<div class="detail-left">' +
          '<div class="gallery-card">' +
            '<div class="gallery-stage">' +
              '<img src="' + activeImg + '" alt="' + escapeHtml(item.title) + '" class="gallery-stage-img" />' +
              '<div class="card-badges">' +
                (item.condition === 'New / Sealed' ? '<span class="badge-nwt">NWT (New With Tags)</span>' : '') +
                (discount && discount >= 20 ? '<span class="badge-discount">' + discount + '% OFF Retail</span>' : '') +
              '</div>' +
              '<button type="button" class="card-like-pill" data-toggle-fav="' + escapeHtml(item.id) + '">' +
                icon(favorited ? 'heartFilled' : 'heart', 'icon-md ' + (favorited ? 'text-rose' : '')) + '<span>' + likes + '</span>' +
              '</button>' +
            '</div>' +
            (imgs.length > 1 ? '<div class="gallery-thumbs">' +
              imgs.map(function (src, idx) {
                return '<button type="button" class="gallery-thumb-btn ' + (state.activeImageIdx === idx ? 'is-active' : '') + '" data-gallery-idx="' + idx + '">' +
                  '<img src="' + safeUrl(src) + '" alt="" />' +
                '</button>';
              }).join('') +
            '</div>' : '') +
          '</div>' +

          '<div class="info-card">' +
            '<h3 style="font-family:var(--font-sans);font-size:16px;font-weight:700;margin-bottom:12px;">Listing Description</h3>' +
            '<p style="font-size:13px;color:#334155;line-height:1.65;white-space:pre-line;">' + escapeHtml(item.description) + '</p>' +
            (item.attributes && item.attributes.length > 0 ? '<div style="margin-top:20px;padding-top:16px;border-top:1px solid #F1F5F9;">' +
              '<h4 style="font-family:var(--font-sans);font-size:11px;font-weight:700;text-transform:uppercase;color:#64748B;">Product Details &amp; Specifications</h4>' +
              '<div class="specs-grid">' +
                item.attributes.map(function (a) {
                  return '<div class="spec-item"><span class="text-slate-600">' + escapeHtml(a.label) + ':</span><strong>' + escapeHtml(a.value) + '</strong></div>';
                }).join('') +
              '</div>' +
            '</div>' : '') +
          '</div>' +
        '</div>' +

        '<div class="detail-right">' +
          '<div class="info-card" style="display:flex;flex-direction:column;gap:18px;">' +
            '<div>' +
              '<button type="button" class="section-link" style="text-transform:uppercase;font-size:12px;font-weight:800;margin-bottom:4px;" data-brand-filter="' + escapeHtml(brand) + '">' + escapeHtml(brand) + icon('chevronRight', 'icon-sm') + '</button>' +
              '<h1 style="font-family:var(--font-sans);font-size:22px;font-weight:700;color:#0F172A;line-height:1.3;">' + escapeHtml(item.title) + '</h1>' +
              '<div style="font-size:12px;color:#64748B;margin-top:6px;"><strong>Size: ' + escapeHtml(sizeTag) + '</strong> • Condition: ' + escapeHtml(item.condition) + '</div>' +
            '</div>' +
            '<div class="price-box">' +
              '<div><span class="price-main">' + priceStr + '</span>' + (origStr ? '<span class="card-orig-price" style="margin-left:8px;font-size:14px;">' + origStr + '</span>' : '') + '</div>' +
              (discount ? '<span class="card-discount-pill">' + discount + '% OFF</span>' : '') +
            '</div>' +
            '<div class="cta-stack">' +
              '<button type="button" id="detail-buy-btn" class="btn-primary" style="padding:13px;font-size:13px;">' + icon('shoppingBag', 'icon-md') + '<span>Buy Now</span></button>' +
              '<div class="cta-split">' +
                '<button type="button" id="detail-offer-btn" class="btn-outline-burgundy">' + icon('dollarSign', 'icon-sm') + '<span>Make An Offer</span></button>' +
                '<button type="button" id="detail-bundle-btn" class="btn-secondary">' + icon('package', 'icon-sm') + '<span>Add to Bundle</span></button>' +
              '</div>' +
            '</div>' +
            '<form id="detail-inquiry-form" style="padding-top:16px;border-top:1px solid #F1F5F9;display:flex;flex-direction:column;gap:10px;">' +
              '<label class="filter-label" for="detail-message-input">Message Seller Directly</label>' +
              '<textarea id="detail-message-input" rows="2" class="form-control" placeholder="Ask about dimensions, condition, or pickup time..." required></textarea>' +
              '<button type="submit" class="btn-dark">' + icon('messageSquare', 'icon-sm') + '<span>Send Message</span></button>' +
            '</form>' +
          '</div>' +

          '<div class="seller-card" style="display:flex;flex-direction:column;gap:14px;">' +
            '<div style="display:flex;align-items:center;gap:12px;">' +
              '<div style="width:48px;height:48px;border-radius:9999px;background:#FAF5F6;color:#7B112D;border:1px solid #FECDD3;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;">' + escapeHtml((item.sellerName || 'P').charAt(0)) + '</div>' +
              '<div>' +
                '<div style="display:flex;align-items:center;gap:6px;"><strong style="font-size:14px;">' + escapeHtml(item.sellerName) + '</strong>' + (item.isVerifiedSeller ? '<span class="text-emerald">' + icon('userCheck', 'icon-md') + '</span>' : '') + '</div>' +
                '<div class="text-slate-600" style="font-size:12px;">' + escapeHtml(handle) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="seller-stats">' +
              '<div><strong>★ ' + escapeHtml(item.sellerRating || 5.0) + '</strong><div class="text-muted" style="font-size:10px;">Rating</div></div>' +
              '<div><strong>1 Day</strong><div class="text-muted" style="font-size:10px;">Avg Ship</div></div>' +
              '<div><strong>' + escapeHtml(item.sellerJoined || '2024') + '</strong><div class="text-muted" style="font-size:10px;">Joined</div></div>' +
            '</div>' +
            (state.showPhone
              ? '<div class="phone-reveal-box"><div class="text-burgundy" style="font-size:10px;font-weight:700;text-transform:uppercase;">Direct Phone Number</div><div class="font-mono" style="font-size:14px;font-weight:700;margin-top:4px;">' + escapeHtml(item.sellerPhone || '(212) 555-0199') + '</div></div>'
              : '<button type="button" id="reveal-phone-btn" class="btn-secondary">' + icon('phone', 'icon-sm') + '<span>Reveal Phone Number</span></button>') +
          '</div>' +

          '<div class="protect-card">' +
            '<div class="text-burgundy" style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;">' + icon('shieldCheck', 'icon-md') + '<span>Posh Protect Buyer Policy</span></div>' +
            '<p class="text-slate-600" style="font-size:11px;line-height:1.55;">Every purchase is protected. If your item never arrives or isn’t as described, you’ll get a full refund. Safe local handoffs and verified pre-paid trackable delivery.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      (related.length > 0 ? '<div class="section-block" style="padding-top:24px;border-top:1px solid #E2E8F0;">' +
        '<div class="section-head"><h3 class="section-heading">More From Closets in ' + escapeHtml(item.category) + '</h3>' +
        '<button type="button" class="section-link" data-quick-cat="' + escapeHtml(item.category) + '">See All &rarr;</button></div>' +
        '<div class="listings-grid-4">' + related.map(function (r) { return renderListingCard(r, 'grid'); }).join('') + '</div>' +
      '</div>' : '') +
    '</div>';
  }

  function renderPostListingView() {
    const pf = state.postForm;
    const activeSubcats = (CATEGORIES.find(function (c) { return c.name === pf.category; }) || {}).subcategories || ['General'];

    return '<div class="portal-stack portal-stack-md animate-fade-in">' +
      '<div class="portal-hero">' +
        '<div>' +
          '<div class="hero-pill" style="margin-bottom:8px;">' + icon('plusCircle', 'icon-sm') + '<span>Seller Closet • Post to PENPE Marketplace</span></div>' +
          '<h1 style="font-size:28px;font-weight:700;">List an Item in Your Closet</h1>' +
          '<p class="section-sub">List fashion, electronics, home goods, or vehicles for buyers in ' + escapeHtml(state.currentCity) + '</p>' +
        '</div>' +
      '</div>' +

      '<form id="post-listing-form" style="display:flex;flex-direction:column;gap:24px;">' +
        '<div class="step-card">' +
          '<h3 class="step-head"><span class="step-num">1</span><span>Category &amp; Title</span></h3>' +
          '<div class="form-grid-2">' +
            '<div class="filter-group"><label class="filter-label" for="post-category">Primary Category</label>' +
              '<select id="post-category" class="form-control">' +
                CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c.name) + '"' + (pf.category === c.name ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>'; }).join('') +
              '</select>' +
            '</div>' +
            '<div class="filter-group"><label class="filter-label" for="post-subcategory">Subcategory</label>' +
              '<select id="post-subcategory" class="form-control">' +
                activeSubcats.map(function (s) { return '<option value="' + escapeHtml(s) + '"' + (pf.subcategory === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'; }).join('') +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="filter-group"><label class="filter-label" for="post-title">Listing Title *</label>' +
            '<input id="post-title" type="text" class="form-control" value="' + escapeHtml(pf.title) + '" placeholder=\'e.g. "2023 Sony Alpha A7 camera body - like new condition"\' required />' +
          '</div>' +
          '<div class="form-grid-3">' +
            '<div class="filter-group"><label class="filter-label" for="post-price">Asking Price ($) [0 for Free]</label>' +
              '<input id="post-price" type="number" class="form-control" value="' + escapeHtml(pf.price) + '" placeholder="0" />' +
            '</div>' +
            '<div class="filter-group"><label class="filter-label" for="post-condition">Item Condition</label>' +
              '<select id="post-condition" class="form-control">' +
                ['New', 'Like New', 'Good', 'Fair', 'For Parts / Salvage'].map(function (c) {
                  return '<option value="' + c + '"' + (pf.condition === c ? ' selected' : '') + '>' + (c === 'New' ? 'Brand New' : c) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="filter-group"><label class="filter-label" for="post-location">Neighborhood / ZIP Code</label>' +
              '<input id="post-location" type="text" class="form-control" value="' + escapeHtml(pf.location) + '" placeholder="e.g. SoHo / 10012" />' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="step-card">' +
          '<h3 class="step-head"><span class="step-num">2</span><span>Item Details &amp; Custom Attributes</span></h3>' +
          '<div class="filter-group"><label class="filter-label" for="post-description">Detailed Seller Description *</label>' +
            '<textarea id="post-description" rows="4" class="form-control" placeholder="Describe the condition, history, included accessories, and pickup preferences..." required>' + escapeHtml(pf.description) + '</textarea>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;">' +
              '<label class="filter-label">Custom Specifications (e.g., Brand, Year, RAM)</label>' +
              '<button type="button" id="post-add-attr" class="section-link">' + icon('plus', 'icon-sm') + '<span>Add Spec</span></button>' +
            '</div>' +
            '<div id="post-attrs-list" style="display:flex;flex-direction:column;gap:8px;">' +
              pf.attributes.map(function (a, idx) {
                return '<div class="attr-row">' +
                  '<input type="text" class="form-control" data-attr-idx="' + idx + '" data-attr-field="label" value="' + escapeHtml(a.label) + '" placeholder="Spec Name (e.g. Brand)" />' +
                  '<input type="text" class="form-control" data-attr-idx="' + idx + '" data-attr-field="value" value="' + escapeHtml(a.value) + '" placeholder="Value (e.g. Apple)" />' +
                  '<button type="button" class="text-rose" style="padding:6px;" data-del-attr="' + idx + '">' + icon('trash2', 'icon-md') + '</button>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="step-card">' +
          '<h3 class="step-head"><span class="step-num">3</span><span>Listing Photos</span></h3>' +
          '<div style="display:flex;gap:8px;">' +
            '<input id="post-image-url" type="text" class="form-control" value="' + escapeHtml(pf.imageInput) + '" placeholder="Enter Image URL (e.g. https://images.unsplash.com/...)" />' +
            '<button type="button" id="post-add-image" class="btn-dark" style="flex-shrink:0;border-radius:12px;">Add Image</button>' +
          '</div>' +
          '<div id="post-images-grid" class="photo-preview-grid">' +
            pf.images.map(function (img, idx) {
              return '<div class="photo-preview-item"><img src="' + safeUrl(img) + '" alt="" /><button type="button" class="photo-del-btn" data-del-img="' + idx + '">' + icon('trash2', 'icon-sm') + '</button></div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="promo-box">' +
          '<h4 class="text-burgundy" style="font-family:var(--font-sans);font-size:14px;font-weight:700;">Listing Highlights &amp; Options</h4>' +
          '<div class="form-grid-2">' +
            '<label class="highlight-option"><input id="post-urgent" type="checkbox"' + (pf.isUrgent ? ' checked' : '') + ' /><span class="text-rose">' + icon('zap', 'icon-sm') + ' Tag as "Urgent / Priced to Move"</span></label>' +
            '<label class="highlight-option"><input id="post-featured" type="checkbox"' + (pf.isFeatured ? ' checked' : '') + ' /><span class="text-amber">' + icon('sparkles', 'icon-sm') + ' Highlight as "Featured Listing"</span></label>' +
          '</div>' +
          '<button type="submit" class="btn-primary" style="padding:15px;font-size:14px;">' + icon('checkCircle', 'icon-lg') + '<span>Publish Ad Live to PENPE Marketplace</span></button>' +
        '</div>' +
      '</form>' +
    '</div>';
  }

  function renderSellerPortalView() {
    const mine = getListings().filter(function (l) { return l.sellerId === state.user.id; });
    const activeCount = mine.filter(function (l) { return l.status === 'active'; }).length;
    const soldCount = mine.filter(function (l) { return l.status === 'sold'; }).length;
    const totalViews = mine.reduce(function (s, l) { return s + (l.viewsCount || 0); }, 0);
    const inquiries = state.messages.filter(function (m) { return m.sellerId === state.user.id; });

    let tabHtml = '';
    if (state.sellerTab === 'my-ads') {
      tabHtml = mine.length === 0
        ? '<div class="empty-state">' + icon('layoutDashboard', 'icon-xl text-burgundy') + '<h3>No active listings yet</h3><p class="section-sub">Post your first listing to start reaching local buyers in your city!</p><button type="button" class="btn-primary" data-nav="post-ad">Post an Ad Now</button></div>'
        : '<div style="display:flex;flex-direction:column;gap:12px;">' + mine.map(function (l) {
          return '<div class="seller-item-row">' +
            '<div style="display:flex;align-items:center;gap:14px;">' +
              '<img src="' + safeUrl(l.images && l.images[0]) + '" alt="" style="width:64px;height:64px;border-radius:12px;object-fit:cover;" />' +
              '<div>' +
                '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">' +
                  '<span class="status-pill ' + (l.status === 'active' ? 'status-active' : 'status-sold') + '">' + escapeHtml(l.status) + '</span>' +
                  '<span class="text-slate-600" style="font-size:12px;">' + escapeHtml(l.category) + '</span>' +
                '</div>' +
                '<button type="button" class="cat-card-title" data-open-listing="' + escapeHtml(l.id) + '">' + escapeHtml(l.title) + '</button>' +
                '<div style="font-size:12px;color:#64748B;margin-top:4px;"><strong class="text-emerald">$' + Number(l.price).toLocaleString() + '</strong> • ' + (l.viewsCount || 0) + ' views</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              (l.status === 'active'
                ? '<button type="button" class="btn-secondary" style="color:#047857;background:#ECFDF5;border-color:#A7F3D0;" data-mark-status="sold" data-listing-id="' + escapeHtml(l.id) + '">Mark as SOLD</button>'
                : '<button type="button" class="btn-secondary" data-mark-status="active" data-listing-id="' + escapeHtml(l.id) + '">Re-activate Ad</button>') +
              '<button type="button" class="btn-secondary text-rose" data-del-listing="' + escapeHtml(l.id) + '" title="Delete Listing">' + icon('trash2', 'icon-md') + '</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';
    } else if (state.sellerTab === 'inquiries') {
      tabHtml = inquiries.length === 0
        ? '<div class="empty-state">' + icon('messageSquare', 'icon-xl text-muted') + '<p class="section-sub">No buyer messages received yet.</p></div>'
        : '<div style="display:flex;flex-direction:column;gap:12px;">' + inquiries.map(function (m) {
          return '<div class="seller-item-row" style="flex-direction:column;align-items:stretch;cursor:pointer;" data-nav="messages">' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;"><strong>' + escapeHtml(m.buyerName) + '</strong><span class="text-muted">' + escapeHtml(m.timestamp) + '</span></div>' +
            '<p class="text-burgundy" style="font-size:12px;font-weight:700;">Re: ' + escapeHtml(m.listingTitle) + '</p>' +
            '<p style="font-size:12px;background:#F8FAFC;padding:10px;border-radius:10px;font-style:italic;">"' + escapeHtml(m.text) + '"</p>' +
          '</div>';
        }).join('') + '</div>';
    } else {
      tabHtml = '<form id="seller-profile-form" class="step-card" style="max-width:640px;">' +
        '<div><h3 style="font-size:18px;font-weight:700;">Closet Profile &amp; Private Contact Settings</h3><p class="section-sub">Stored locally in your browser so your profile and custom listings persist between visits.</p></div>' +
        '<div class="form-grid-2">' +
          '<div class="filter-group"><label class="filter-label" for="profile-name">Public Closet Name</label><input id="profile-name" type="text" class="form-control" value="' + escapeHtml(state.user.name) + '" required /></div>' +
          '<div class="filter-group"><label class="filter-label" for="profile-email">Contact Email</label><input id="profile-email" type="email" class="form-control" value="' + escapeHtml(state.user.email) + '" /></div>' +
          '<div class="filter-group"><label class="filter-label" for="profile-phone">Contact Phone</label><input id="profile-phone" type="tel" class="form-control" value="' + escapeHtml(state.user.phone) + '" /></div>' +
          '<div class="filter-group"><label class="filter-label" for="profile-zip">ZIP / Postal Code</label><input id="profile-zip" type="text" class="form-control" value="' + escapeHtml(state.user.zipCode) + '" /></div>' +
        '</div>' +
        '<div><button type="submit" class="btn-primary">' + icon('save', 'icon-md') + '<span>Save Settings</span></button></div>' +
      '</form>';
    }

    return '<div class="portal-stack animate-fade-in">' +
      '<div class="portal-hero">' +
        '<div style="display:flex;align-items:center;gap:16px;">' +
          '<img src="' + safeUrl(state.user.avatarUrl) + '" alt="' + escapeHtml(state.user.name) + '" style="width:64px;height:64px;border-radius:16px;object-fit:cover;border:1px solid #FECDD3;" />' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;"><h1 style="font-size:24px;font-weight:700;">' + escapeHtml(state.user.name) + '\'s Seller Closet</h1><span class="text-emerald">' + icon('userCheck', 'icon-lg') + '</span></div>' +
            '<p class="section-sub">Rating: <strong class="text-burgundy">★ ' + state.user.sellerRating + '</strong> (' + state.user.totalReviews + ' reviews) • Member since ' + escapeHtml(state.user.joinedDate) + '</p>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn-primary" data-nav="post-ad">' + icon('plusCircle', 'icon-md') + '<span>Post New Item to Closet</span></button>' +
      '</div>' +
      '<div class="kpi-grid">' +
        '<div class="kpi-card"><div class="section-sub" style="text-transform:uppercase;font-weight:700;">Active Ads</div><div class="kpi-val">' + activeCount + '</div></div>' +
        '<div class="kpi-card"><div class="section-sub" style="text-transform:uppercase;font-weight:700;">Total Ad Views</div><div class="kpi-val">' + totalViews + '</div></div>' +
        '<div class="kpi-card"><div class="section-sub" style="text-transform:uppercase;font-weight:700;">Buyer Inquiries</div><div class="kpi-val">' + inquiries.length + '</div></div>' +
        '<div class="kpi-card"><div class="section-sub" style="text-transform:uppercase;font-weight:700;">Sold Items</div><div class="kpi-val">' + soldCount + '</div></div>' +
      '</div>' +
      '<div class="tabs-bar">' +
        '<button type="button" class="tab-btn ' + (state.sellerTab === 'my-ads' ? 'tab-btn-active' : '') + '" data-seller-tab="my-ads">' + icon('layoutDashboard', 'icon-md') + '<span>My Posted Ads (' + mine.length + ')</span></button>' +
        '<button type="button" class="tab-btn ' + (state.sellerTab === 'inquiries' ? 'tab-btn-active' : '') + '" data-seller-tab="inquiries">' + icon('messageSquare', 'icon-md') + '<span>Buyer Messages &amp; Offers (' + inquiries.length + ')</span></button>' +
        '<button type="button" class="tab-btn ' + (state.sellerTab === 'profile' ? 'tab-btn-active' : '') + '" data-seller-tab="profile">' + icon('settings', 'icon-md') + '<span>Closet Settings</span></button>' +
      '</div>' +
      tabHtml +
    '</div>';
  }

  function renderBuyerPortalView() {
    const saved = getListings().filter(function (l) { return isFavorite(l.id); });
    const sent = state.messages.filter(function (m) { return m.buyerId === state.user.id; });

    const body = state.buyerTab === 'favorites'
      ? (saved.length === 0
        ? '<div class="empty-state">' + icon('heart', 'icon-xl text-muted') + '<h3>No saved ads in your Buyer Portal</h3><p class="section-sub">Click the heart icon on any classified listing while browsing to save it here for quick access later.</p><button type="button" class="btn-primary" data-nav="browse">Browse Marketplace</button></div>'
        : '<div class="listings-grid-3">' + saved.map(function (l) { return renderListingCard(l, 'grid'); }).join('') + '</div>')
      : (sent.length === 0
        ? '<div class="empty-state">' + icon('messageSquare', 'icon-xl text-muted') + '<p class="section-sub">You haven\'t sent any seller inquiries yet.</p></div>'
        : '<div style="display:flex;flex-direction:column;gap:12px;">' + sent.map(function (m) {
          return '<div class="seller-item-row" style="flex-direction:column;align-items:stretch;cursor:pointer;" data-nav="messages">' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;"><strong>To Seller: ' + escapeHtml(m.sellerName) + '</strong><span class="text-muted">' + escapeHtml(m.timestamp) + '</span></div>' +
            '<p class="text-burgundy" style="font-size:12px;font-weight:700;">Item: ' + escapeHtml(m.listingTitle) + ' ($' + Number(m.listingPrice).toLocaleString() + ')</p>' +
            '<p style="font-size:12px;background:#F8FAFC;padding:10px;border-radius:10px;">"' + escapeHtml(m.text) + '"</p>' +
            (m.offerAmount !== undefined ? '<span class="status-pill status-active" style="width:fit-content;">Offer Amount: $' + Number(m.offerAmount).toLocaleString() + '</span>' : '') +
          '</div>';
        }).join('') + '</div>');

    return '<div class="portal-stack animate-fade-in">' +
      '<div class="portal-hero">' +
        '<div>' +
          '<div class="hero-pill" style="margin-bottom:8px;">' + icon('heartFilled', 'icon-sm') + '<span>Buyer Portal • Saved Closets &amp; Sent Offers</span></div>' +
          '<h1 style="font-size:28px;font-weight:700;">Buyer Dashboard &amp; Favorites</h1>' +
          '<p class="section-sub">Track your favorited closet items, active price offers, and messages sent to sellers</p>' +
        '</div>' +
        '<button type="button" class="btn-primary" data-nav="browse">' + icon('compass', 'icon-md') + '<span>Browse All Closets</span></button>' +
      '</div>' +
      '<div class="tabs-bar">' +
        '<button type="button" class="tab-btn ' + (state.buyerTab === 'favorites' ? 'tab-btn-active' : '') + '" data-buyer-tab="favorites">' + icon('heart', 'icon-md') + '<span>Saved Favorites (' + saved.length + ')</span></button>' +
        '<button type="button" class="tab-btn ' + (state.buyerTab === 'sent-offers' ? 'tab-btn-active' : '') + '" data-buyer-tab="sent-offers">' + icon('messageSquare', 'icon-md') + '<span>Sent Messages &amp; Offers (' + sent.length + ')</span></button>' +
      '</div>' +
      body +
    '</div>';
  }

  function renderMessagesView() {
    const msgs = state.messages;
    const threads = [];
    msgs.forEach(function (m) {
      if (threads.indexOf(m.listingId) === -1) threads.push(m.listingId);
    });
    if (!state.selectedThreadListingId || threads.indexOf(state.selectedThreadListingId) === -1) {
      state.selectedThreadListingId = threads[0] || '';
    }
    const activeMsgs = msgs.filter(function (m) { return m.listingId === state.selectedThreadListingId; });
    const meta = activeMsgs[0];

    return '<div class="portal-stack portal-stack-lg animate-fade-in">' +
      '<div class="section-head" style="border-bottom:1px solid #E2E8F0;padding-bottom:14px;">' +
        '<div class="section-title-group">' +
          '<div class="section-icon-box">' + icon('messageSquare', 'icon-lg') + '</div>' +
          '<div><h1 style="font-size:22px;font-weight:700;">Buyer-Seller Message Center</h1><p class="section-sub">Direct local messaging for negotiating prices, offers, and closet inquiries</p></div>' +
        '</div>' +
        '<button type="button" class="section-link" data-nav="browse">Back to Listings</button>' +
      '</div>' +
      (msgs.length === 0
        ? '<div class="empty-state">' + icon('messageSquare', 'icon-xl text-muted') + '<p class="section-sub">No messages yet. Send an inquiry or offer on any listing to start chatting!</p></div>'
        : '<div class="messages-shell">' +
          '<div class="threads-pane">' +
            '<p class="search-dd-heading">Conversations (' + threads.length + ')</p>' +
            threads.map(function (tid) {
              const first = msgs.find(function (m) { return m.listingId === tid; });
              return '<button type="button" class="thread-item ' + (tid === state.selectedThreadListingId ? 'thread-item-active' : '') + '" data-select-thread="' + escapeHtml(tid) + '">' +
                '<div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><strong class="text-burgundy" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px;">' + escapeHtml(first.listingTitle) + '</strong><span class="font-mono">$' + Number(first.listingPrice).toLocaleString() + '</span></div>' +
                '<p class="text-slate-600" style="font-size:12px;font-style:italic;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">"' + escapeHtml(first.text) + '"</p>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="chat-pane">' +
            '<div style="border-bottom:1px solid #F1F5F9;padding-bottom:12px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">' +
              '<div><strong style="font-size:14px;">' + escapeHtml(meta.listingTitle) + '</strong><div class="text-emerald" style="font-size:12px;font-weight:700;">Listed Price: $' + Number(meta.listingPrice).toLocaleString() + '</div></div>' +
              '<button type="button" class="section-link" data-open-listing="' + escapeHtml(meta.listingId) + '">View Listing Details</button>' +
            '</div>' +
            '<div class="chat-feed">' +
              activeMsgs.slice().reverse().map(function (m) {
                const isMe = m.senderId === state.user.id;
                return '<div class="msg-row ' + (isMe ? 'msg-row-me' : '') + '">' +
                  '<div class="msg-bubble ' + (isMe ? 'msg-bubble-me' : '') + '">' +
                    '<div style="display:flex;justify-content:space-between;gap:14px;font-size:10px;padding-bottom:4px;margin-bottom:6px;border-bottom:1px solid rgba(148,163,184,0.25);">' +
                      '<strong>' + escapeHtml(isMe ? 'You' : (m.senderId === m.sellerId ? m.sellerName : m.buyerName)) + '</strong>' +
                      '<span>' + escapeHtml(m.timestamp) + '</span>' +
                    '</div>' +
                    '<p style="white-space:pre-wrap;">' + escapeHtml(m.text) + '</p>' +
                    (m.offerAmount !== undefined ? '<div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(148,163,184,0.25);font-weight:700;display:flex;justify-content:space-between;align-items:center;">' +
                      '<span>Offer: $' + Number(m.offerAmount).toLocaleString() + '</span>' +
                      (m.status === 'accepted' ? '<span class="status-pill status-active">Accepted</span>' : '') +
                      (m.status === 'declined' ? '<span class="status-pill status-sold">Declined</span>' : '') +
                    '</div>' : '') +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<form id="chat-reply-form" class="chat-form">' +
              '<input id="chat-reply-input" type="text" class="form-control" style="border-radius:9999px;" placeholder="Type your message or offer..." required />' +
              '<button type="submit" class="btn-primary">' + '<span>Send</span>' + icon('send', 'icon-sm') + '</button>' +
            '</form>' +
          '</div>' +
        '</div>') +
    '</div>';
  }

  function renderForumsView() {
    const cats = ['All', 'Local News & Events', 'Housing & Renters', 'Tech & Electronics', 'Musicians & Artists', 'Gigs & Freelance'];
    const posts = state.forumPosts.filter(function (p) { return state.forumCategory === 'All' || p.category === state.forumCategory; });

    return '<div class="portal-stack portal-stack-lg animate-fade-in">' +
      '<div class="portal-hero">' +
        '<div>' +
          '<div class="hero-pill" style="margin-bottom:8px;">' + icon('messageCircle', 'icon-sm') + '<span>Community Boards • ' + escapeHtml(state.currentCity) + '</span></div>' +
          '<h1 style="font-size:28px;font-weight:700;">PENPE Discussion Forums &amp; Parties</h1>' +
          '<p class="section-sub">Local advice, neighborhood discussions, housing questions, tech help, and community events</p>' +
        '</div>' +
        '<button type="button" id="open-forum-modal-btn" class="btn-primary">' + icon('plusCircle', 'icon-md') + '<span>New Discussion Topic</span></button>' +
      '</div>' +
      '<div class="tabs-bar">' +
        cats.map(function (c) {
          return '<button type="button" class="tab-btn ' + (state.forumCategory === c ? 'tab-btn-active' : '') + '" data-forum-cat="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        posts.map(function (p) {
          return '<article class="forum-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">' +
              '<span class="forum-cat-badge">' + escapeHtml(p.category) + '</span>' +
              '<span class="text-muted">by ' + escapeHtml(p.author) + ' • ' + escapeHtml(p.timestamp) + '</span>' +
            '</div>' +
            '<h3 style="font-size:18px;font-weight:700;">' + escapeHtml(p.title) + '</h3>' +
            '<p class="text-slate-600" style="font-size:12px;line-height:1.6;">' + escapeHtml(p.content) + '</p>' +
            '<div style="padding-top:10px;border-top:1px solid #F1F5F9;display:flex;justify-content:space-between;align-items:center;font-size:12px;">' +
              '<div style="display:flex;gap:16px;color:#64748B;">' +
                '<button type="button" data-upvote-forum="' + escapeHtml(p.id) + '" style="display:inline-flex;align-items:center;gap:5px;font-weight:600;">' + icon('thumbsUp', 'icon-sm text-amber') + '<span>' + p.likesCount + ' upvotes</span></button>' +
                '<span style="display:inline-flex;align-items:center;gap:5px;">' + icon('messageSquare', 'icon-sm') + '<span>' + p.repliesCount + ' replies</span></span>' +
              '</div>' +
              '<button type="button" class="section-link" data-reply-forum="' + escapeHtml(p.id) + '">Reply to Topic &rarr;</button>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderSafetyView() {
    return '<div class="portal-stack portal-stack-md animate-fade-in">' +
      '<div class="portal-hero">' +
        '<div>' +
          '<div class="hero-pill" style="background:#ECFDF5;color:#047857;border-color:#A7F3D0;margin-bottom:8px;">' + icon('shieldAlert', 'icon-md') + '<span>Community Safety Center</span></div>' +
          '<h1 style="font-size:32px;font-weight:700;">Avoiding Scams &amp; Meeting Safely</h1>' +
          '<p class="section-sub">The vast majority of PENPE classified transactions are completed hassle-free between local neighbors. Follow these golden rules to protect yourself.</p>' +
        '</div>' +
      '</div>' +
      '<div class="safety-golden">' +
        '<div class="text-amber" style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;">' + icon('alertTriangle', 'icon-lg') + '<span>The PENPE Golden Rule</span></div>' +
        '<p style="font-size:13px;font-weight:600;color:#0F172A;">Deal locally, face-to-face! You will avoid 99% of scam attempts by following this single rule.</p>' +
      '</div>' +
      '<div class="safety-grid">' +
        '<div class="safety-card">' +
          '<h3 class="text-emerald" style="font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px;padding-bottom:10px;border-bottom:1px solid #F1F5F9;">' + icon('checkCircle', 'icon-lg') + '<span>Recommended Safe Practices</span></h3>' +
          '<ul class="safety-list">' +
            '<li><strong>Meet in public places:</strong> Bank lobbies, police station designated exchange zones, busy coffee shops.</li>' +
            '<li><strong>Inspect items thoroughly:</strong> Test electronics, laptops, vehicles, and cameras before handing over payment.</li>' +
            '<li><strong>Use secure messaging:</strong> Communicate through the PENPE message portal or direct phone calls.</li>' +
            '<li><strong>Trust your instincts:</strong> If an offer sounds too good to be true, it almost certainly is.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="safety-card">' +
          '<h3 class="text-rose" style="font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px;padding-bottom:10px;border-bottom:1px solid #F1F5F9;">' + icon('xCircle', 'icon-lg') + '<span>Scam Warning Signs</span></h3>' +
          '<ul class="safety-list">' +
            '<li><strong>No wire transfers:</strong> Never send money via Western Union, MoneyGram, or cryptocurrency.</li>' +
            '<li><strong>No gift card payments:</strong> Anyone asking for Apple or Amazon gift card codes is a scammer.</li>' +
            '<li><strong>Cashier checks / Overpayments:</strong> Never accept checks for more than the asking price.</li>' +
            '<li><strong>Sight-unseen apartment rentals:</strong> Do not pay security deposits without a physical walk-through.</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div style="text-align:center;"><button type="button" class="btn-primary" data-nav="browse"><span>Return to Classifieds Search</span>' + icon('arrowRight', 'icon-md') + '</button></div>' +
    '</div>';
  }

  function renderActiveView() {
    const main = document.getElementById('main-content');
    if (!main) return;
    if (state.activeView === 'browse') main.innerHTML = renderBrowseView();
    else if (state.activeView === 'listing-detail') main.innerHTML = renderListingDetailView();
    else if (state.activeView === 'post-ad') main.innerHTML = renderPostListingView();
    else if (state.activeView === 'seller-portal') main.innerHTML = renderSellerPortalView();
    else if (state.activeView === 'buyer-portal') main.innerHTML = renderBuyerPortalView();
    else if (state.activeView === 'messages') main.innerHTML = renderMessagesView();
    else if (state.activeView === 'forums') main.innerHTML = renderForumsView();
    else if (state.activeView === 'safety') main.innerHTML = renderSafetyView();
    else main.innerHTML = renderDirectoryView();
  }

  /* =========================================================================
     10. MODALS (CITY SELECTOR, MAKE AN OFFER, NEW FORUM TOPIC)
     ========================================================================= */
  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openCityModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = '<div class="modal-backdrop" id="modal-backdrop">' +
      '<div class="modal-card animate-fade-in">' +
        '<div class="modal-header">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<div class="section-icon-box">' + icon('mapPin', 'icon-lg') + '</div>' +
            '<div><h3 style="font-family:var(--font-sans);font-size:16px;font-weight:700;">Select PENPE City / Region</h3><p class="section-sub">Choose your local marketplace to browse and post classifieds</p></div>' +
          '</div>' +
          '<button type="button" class="modal-close" id="modal-close-btn">' + icon('x', 'icon-lg') + '</button>' +
        '</div>' +
        '<div class="city-grid">' +
          CITIES.map(function (c) {
            const active = c === state.currentCity;
            return '<button type="button" class="city-option ' + (active ? 'city-option-active' : '') + '" data-pick-city="' + escapeHtml(c) + '">' +
              '<span>' + escapeHtml(c) + '</span>' + (active ? icon('check', 'icon-md') : '') +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function openOfferModal(listing) {
    const root = document.getElementById('modal-root');
    if (!root || !listing) return;
    const priceStr = listing.price === 0 ? 'FREE' : '$' + Number(listing.price).toLocaleString();
    root.innerHTML = '<div class="modal-backdrop" id="modal-backdrop">' +
      '<div class="modal-card animate-fade-in">' +
        '<div class="modal-header">' +
          '<h3 style="font-family:var(--font-sans);font-size:16px;font-weight:700;">Make a Private Offer</h3>' +
          '<button type="button" class="modal-close" id="modal-close-btn">' + icon('x', 'icon-md') + '</button>' +
        '</div>' +
        '<p class="section-sub">Submit an offer directly to @' + escapeHtml(listing.sellerName.toLowerCase().replace(/\s+/g, '_')) + '. The seller has 24 hours to respond.</p>' +
        '<form id="offer-modal-form" style="display:flex;flex-direction:column;gap:12px;">' +
          '<div class="filter-group"><label class="filter-label" for="offer-amount-input">Your Offer Amount ($)</label><input id="offer-amount-input" type="number" min="1" class="form-control" placeholder="Asking: ' + priceStr + '" required /></div>' +
          '<div class="filter-group"><label class="filter-label" for="offer-note-input">Private Note (Optional)</label><textarea id="offer-note-input" rows="2" class="form-control" placeholder="I can pick up today in person..."></textarea></div>' +
          '<div style="display:flex;gap:10px;padding-top:6px;">' +
            '<button type="button" class="btn-secondary" style="flex:1;" id="modal-cancel-btn">Cancel</button>' +
            '<button type="submit" class="btn-primary" style="flex:1;">Submit Offer</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  }

  function openForumModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    const forumCats = ['Local News & Events', 'Housing & Renters', 'Tech & Electronics', 'Musicians & Artists', 'Gigs & Freelance'];
    root.innerHTML = '<div class="modal-backdrop" id="modal-backdrop">' +
      '<div class="modal-card animate-fade-in">' +
        '<div class="modal-header">' +
          '<h3 style="font-family:var(--font-sans);font-size:16px;font-weight:700;">Post New Community Discussion Topic</h3>' +
          '<button type="button" class="modal-close" id="modal-close-btn">' + icon('x', 'icon-md') + '</button>' +
        '</div>' +
        '<form id="forum-modal-form" style="display:flex;flex-direction:column;gap:12px;">' +
          '<div class="filter-group"><label class="filter-label" for="forum-cat-input">Forum Category</label><select id="forum-cat-input" class="form-control">' +
            forumCats.map(function (c) { return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="filter-group"><label class="filter-label" for="forum-title-input">Topic Title</label><input id="forum-title-input" type="text" class="form-control" placeholder="e.g. Advice on moving to Brooklyn..." required /></div>' +
          '<div class="filter-group"><label class="filter-label" for="forum-content-input">Post Content</label><textarea id="forum-content-input" rows="4" class="form-control" placeholder="Share details or ask a question..." required></textarea></div>' +
          '<div style="display:flex;gap:10px;justify-content:flex-end;">' +
            '<button type="button" class="btn-secondary" id="modal-cancel-btn">Cancel</button>' +
            '<button type="submit" class="btn-primary">Publish Topic</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  }

  /* =========================================================================
     11. GLOBAL ACTIONS & EVENT DELEGATION
     ========================================================================= */
  function sendDirectMessage(listingId, text, offerAmount) {
    const item = findListingById(listingId);
    if (!item || !text.trim()) return;
    const msg = {
      id: 'msg-' + Date.now(),
      listingId: item.id,
      listingTitle: item.title,
      listingPrice: item.price,
      listingImage: (item.images && item.images[0]) || '',
      sellerId: item.sellerId,
      sellerName: item.sellerName,
      buyerId: state.user.id,
      buyerName: state.user.name,
      senderId: state.user.id,
      text: text.trim(),
      offerAmount: offerAmount,
      timestamp: 'Just now',
      status: 'unread'
    };
    state.messages.unshift(msg);
    saveStorage('penpe_messages', state.messages);
    state.selectedThreadListingId = item.id;
    syncHeaderState();
    showToast('Message sent directly to ' + item.sellerName + '!', 'success');
  }

  function populateSearchSelects() {
    const optionsHtml = '<option value="All">All Categories</option>' +
      CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>'; }).join('');
    const navCat = document.getElementById('navbar-search-category');
    const mobCat = document.getElementById('mobile-search-category');
    if (navCat) navCat.innerHTML = optionsHtml;
    if (mobCat) {
      mobCat.innerHTML = '<option value="All">All</option>' +
        CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>'; }).join('');
    }
  }

  function updateBrowseResultsInPlace() {
    const pane = document.getElementById('browse-results-pane');
    const filtered = getFilteredListings();
    if (pane) pane.innerHTML = renderBrowseResultsHtml(filtered);
    const countPill = document.getElementById('browse-count-pill');
    const pagePill = document.getElementById('browse-page-pill');
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (countPill) countPill.textContent = filtered.length + ' listings found';
    if (pagePill) {
      pagePill.hidden = totalPages <= 1;
      pagePill.textContent = 'Page ' + state.currentPage + ' of ' + totalPages;
    }
    const recentPanel = document.getElementById('browse-recent-panel');
    if (recentPanel) recentPanel.innerHTML = renderRecentSearchesHtml();
  }

  function bindEvents() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Navbar Desktop Search
    const navInput = document.getElementById('navbar-search-input');
    const navCat = document.getElementById('navbar-search-category');
    const navClear = document.getElementById('navbar-search-clear');
    const navForm = document.getElementById('navbar-search-form');
    const mobInput = document.getElementById('mobile-search-input');
    const mobCat = document.getElementById('mobile-search-category');
    const mobClear = document.getElementById('mobile-search-clear');
    const mobForm = document.getElementById('mobile-search-form');

    if (navInput) {
      navInput.addEventListener('focus', function () {
        state.searchDropdownOpen = true;
        renderNavbarSearchDropdown();
      });
      navInput.addEventListener('input', function () {
        if (navClear) navClear.hidden = !navInput.value;
        state.searchDropdownOpen = true;
        renderNavbarSearchDropdown();
      });
    }

    if (navClear && navInput) {
      navClear.addEventListener('click', function () {
        navInput.value = '';
        navClear.hidden = true;
        state.filters.searchQuery = '';
        if (state.activeView === 'browse') renderActiveView();
        renderNavbarSearchDropdown();
        navInput.focus();
      });
    }

    if (navCat) {
      navCat.addEventListener('change', function () {
        const nextCat = navCat.value;
        if (mobCat) mobCat.value = nextCat;
        if (!navInput || !navInput.value.trim()) {
          state.filters.category = nextCat;
          state.filters.subcategory = 'All';
          state.currentPage = 1;
          navigateTo('browse');
        } else {
          renderNavbarSearchDropdown();
        }
      });
    }

    if (navForm && navInput && navCat) {
      navForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = navInput.value.trim();
        if (q) addRecentSearch(q);
        state.filters.searchQuery = q;
        state.filters.category = navCat.value || 'All';
        state.filters.subcategory = 'All';
        state.currentPage = 1;
        navigateTo('browse');
      });
    }

    if (mobInput && mobClear) {
      mobInput.addEventListener('input', function () {
        mobClear.hidden = !mobInput.value;
      });
      mobClear.addEventListener('click', function () {
        mobInput.value = '';
        mobClear.hidden = true;
        state.filters.searchQuery = '';
        if (state.activeView === 'browse') renderActiveView();
      });
    }

    if (mobForm && mobInput && mobCat) {
      mobForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = mobInput.value.trim();
        if (q) addRecentSearch(q);
        state.filters.searchQuery = q;
        state.filters.category = mobCat.value || 'All';
        state.filters.subcategory = 'All';
        state.currentPage = 1;
        navigateTo('browse');
      });
    }

    // Header Controls
    document.getElementById('city-trigger-btn')?.addEventListener('click', openCityModal);
    document.getElementById('nav-shop-btn')?.addEventListener('click', function () {
      state.filters.category = 'All';
      state.filters.subcategory = 'All';
      state.currentPage = 1;
      navigateTo('browse');
    });
    document.getElementById('user-menu-btn')?.addEventListener('click', function (e) {
      e.stopPropagation();
      state.userDropdownOpen = !state.userDropdownOpen;
      syncHeaderState();
    });
    document.getElementById('mobile-menu-toggle')?.addEventListener('click', function () {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      syncHeaderState();
    });
    document.getElementById('drawer-jobs-btn')?.addEventListener('click', function () {
      navigateTo('browse', null, 'Jobs & Careers', 'All');
    });

    // Department Rail Hover & Click
    const railWrapper = document.getElementById('dept-rail-wrapper');
    if (railWrapper) {
      railWrapper.addEventListener('mouseleave', function () {
        state.hoverTimer = window.setTimeout(function () {
          state.activeDropdownDept = null;
          renderDepartmentRail();
        }, 220);
      });
      railWrapper.addEventListener('mouseenter', function () {
        if (state.hoverTimer) clearTimeout(state.hoverTimer);
      });
      railWrapper.addEventListener('mouseover', function (e) {
        const btn = e.target.closest('[data-dept-name]');
        if (!btn) return;
        const deptName = btn.getAttribute('data-dept-name');
        const dept = DEPARTMENTS.find(function (d) { return d.name === deptName; });
        if (dept) {
          if (state.hoverTimer) clearTimeout(state.hoverTimer);
          const next = dept.columns && dept.columns.length > 0 ? dept : null;
          if ((state.activeDropdownDept && state.activeDropdownDept.name) !== (next && next.name)) {
            state.activeDropdownDept = next;
            renderDepartmentRail();
          }
        }
      });
    }

    // Outside click & Escape handling
    document.addEventListener('mousedown', function (e) {
      const searchBox = document.getElementById('navbar-search-container');
      if (state.searchDropdownOpen && searchBox && !searchBox.contains(e.target)) {
        state.searchDropdownOpen = false;
        renderNavbarSearchDropdown();
      }
      const userBox = document.getElementById('user-menu-wrap');
      if (state.userDropdownOpen && userBox && !userBox.contains(e.target)) {
        state.userDropdownOpen = false;
        syncHeaderState();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        state.searchDropdownOpen = false;
        state.userDropdownOpen = false;
        state.activeDropdownDept = null;
        renderNavbarSearchDropdown();
        syncHeaderState();
        closeModal();
      }
    });

    // Document-wide Click Delegation
    document.addEventListener('click', function (e) {
      const t = e.target;

      // Favorite toggle (must run before card click)
      const favBtn = t.closest('[data-toggle-fav]');
      if (favBtn) {
        e.stopPropagation();
        const lid = favBtn.getAttribute('data-toggle-fav');
        if (isFavorite(lid)) {
          state.favorites = state.favorites.filter(function (x) { return x !== lid; });
          showToast('Removed item from Saved Favorites', 'info');
        } else {
          state.favorites.push(lid);
          showToast('Saved to your Buyer Portal Favorites!', 'success');
        }
        saveStorage('penpe_favorites', state.favorites);
        syncHeaderState();
        renderActiveView();
        return;
      }

      // Share listing
      const shareBtn = t.closest('[data-share-listing]');
      if (shareBtn) {
        e.stopPropagation();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(function () {});
        }
        showToast('Listing link copied to clipboard!', 'info');
        return;
      }

      // Open listing detail
      const openBtn = t.closest('[data-open-listing]');
      if (openBtn) {
        navigateTo('listing-detail', openBtn.getAttribute('data-open-listing'));
        return;
      }

      // Department tab click
      const deptTab = t.closest('[data-dept-name]');
      if (deptTab) {
        const deptName = deptTab.getAttribute('data-dept-name');
        const dept = DEPARTMENTS.find(function (d) { return d.name === deptName; });
        if (dept) {
          if (dept.name === '🎉 Posh Parties') {
            navigateTo('forums');
          } else {
            state.filters.searchQuery = '';
            navigateTo('browse', null, dept.category, 'All');
          }
        }
        return;
      }

      // Mega menu item click
      const megaBtn = t.closest('[data-mega-sub]');
      if (megaBtn) {
        const dName = megaBtn.getAttribute('data-mega-dept');
        const sub = megaBtn.getAttribute('data-mega-sub');
        const dept = DEPARTMENTS.find(function (d) { return d.name === dName; });
        if (dept) {
          if (dept.name === '🎉 Posh Parties') navigateTo('forums');
          else {
            state.filters.searchQuery = '';
            navigateTo('browse', null, dept.category, sub.startsWith('All ') ? 'All' : sub);
          }
        }
        return;
      }

      // Quick category / subcategory
      const quickCatBtn = t.closest('[data-quick-cat]');
      if (quickCatBtn) {
        const c = quickCatBtn.getAttribute('data-quick-cat');
        const s = quickCatBtn.getAttribute('data-quick-sub') || 'All';
        state.filters.searchQuery = '';
        navigateTo('browse', null, c, s);
        return;
      }

      // Brand pill
      const brandBtn = t.closest('[data-brand-filter]');
      if (brandBtn) {
        state.filters.searchQuery = brandBtn.getAttribute('data-brand-filter');
        state.filters.category = 'All';
        state.filters.subcategory = 'All';
        state.currentPage = 1;
        navigateTo('browse');
        return;
      }

      // Recent search click / delete
      const quickSearchBtn = t.closest('[data-quick-search]');
      if (quickSearchBtn) {
        const q = quickSearchBtn.getAttribute('data-quick-search');
        addRecentSearch(q);
        state.filters.searchQuery = q;
        state.currentPage = 1;
        navigateTo('browse');
        return;
      }

      const delRecentBtn = t.closest('[data-del-recent]');
      if (delRecentBtn) {
        const q = delRecentBtn.getAttribute('data-del-recent');
        state.recentSearches = state.recentSearches.filter(function (x) { return x !== q; });
        saveStorage('penpe_recent_searches', state.recentSearches);
        updateBrowseResultsInPlace();
        return;
      }

      // Generic [data-nav]
      const navBtn = t.closest('[data-nav]');
      if (navBtn) {
        navigateTo(navBtn.getAttribute('data-nav'));
        return;
      }

      // Directory buttons
      if (t.closest('#hero-explore-all-btn') || t.closest('#dept-see-all-btn')) {
        state.filters.category = 'All';
        state.filters.subcategory = 'All';
        state.filters.searchQuery = '';
        navigateTo('browse');
        return;
      }
      if (t.closest('#deals-see-all-btn')) {
        state.filters.urgentOnly = true;
        navigateTo('browse');
        return;
      }
      if (t.closest('#dd-search-all-btn')) {
        const q = navInput ? navInput.value.trim() : '';
        if (q) addRecentSearch(q);
        state.filters.searchQuery = q;
        state.filters.category = (navCat && navCat.value) || 'All';
        state.filters.subcategory = 'All';
        navigateTo('browse');
        return;
      }

      // Browse Controls
      const viewModeBtn = t.closest('[data-view-mode]');
      if (viewModeBtn) {
        state.filters.viewMode = viewModeBtn.getAttribute('data-view-mode');
        renderActiveView();
        return;
      }
      const subPill = t.closest('[data-subcat-pill]');
      if (subPill) {
        state.filters.subcategory = subPill.getAttribute('data-subcat-pill');
        state.currentPage = 1;
        renderActiveView();
        return;
      }
      if (t.closest('#toggle-mobile-filters')) {
        state.mobileFilterOpen = !state.mobileFilterOpen;
        document.getElementById('browse-filter-sidebar')?.classList.toggle('is-open', state.mobileFilterOpen);
        return;
      }
      if (t.closest('#reset-filters-btn') || t.closest('#empty-reset-btn')) {
        state.filters = {
          category: 'All', subcategory: 'All', searchQuery: '', minPrice: 0,
          maxPrice: null, condition: 'All', hasImagesOnly: false, urgentOnly: false,
          sortBy: 'newest', viewMode: state.filters.viewMode
        };
        state.currentPage = 1;
        syncHeaderState();
        renderActiveView();
        return;
      }
      if (t.closest('#clear-recent-btn')) {
        state.recentSearches = [];
        saveStorage('penpe_recent_searches', []);
        updateBrowseResultsInPlace();
        return;
      }

      // Pagination
      const pageNumBtn = t.closest('[data-page-num]');
      if (pageNumBtn) {
        state.currentPage = Number(pageNumBtn.getAttribute('data-page-num'));
        updateBrowseResultsInPlace();
        window.scrollTo({ top: 140, behavior: 'smooth' });
        return;
      }
      const pageStepBtn = t.closest('[data-page-step]');
      if (pageStepBtn && !pageStepBtn.disabled) {
        state.currentPage = Math.max(1, state.currentPage + Number(pageStepBtn.getAttribute('data-page-step')));
        updateBrowseResultsInPlace();
        window.scrollTo({ top: 140, behavior: 'smooth' });
        return;
      }
      const pageSizeBtn = t.closest('[data-page-size]');
      if (pageSizeBtn) {
        state.pageSize = Number(pageSizeBtn.getAttribute('data-page-size'));
        state.currentPage = 1;
        updateBrowseResultsInPlace();
        return;
      }

      // Listing Detail Actions
      const thumbBtn = t.closest('[data-gallery-idx]');
      if (thumbBtn) {
        state.activeImageIdx = Number(thumbBtn.getAttribute('data-gallery-idx'));
        renderActiveView();
        return;
      }
      if (t.closest('#detail-buy-btn')) {
        showToast('Order initiated with Posh Protect buyer coverage!', 'success');
        return;
      }
      if (t.closest('#detail-bundle-btn')) {
        showToast('Item added to Bundle! Explore this seller’s closet to save on shipping.', 'info');
        return;
      }
      if (t.closest('#detail-offer-btn')) {
        openOfferModal(findListingById(state.selectedListingId));
        return;
      }
      if (t.closest('#detail-flag-btn')) {
        showToast('Listing reported to closet moderation.', 'warning');
        return;
      }
      if (t.closest('#reveal-phone-btn')) {
        state.showPhone = true;
        renderActiveView();
        return;
      }

      // Post Listing Dynamic Controls
      if (t.closest('#post-add-attr')) {
        state.postForm.attributes.push({ label: '', value: '' });
        renderActiveView();
        return;
      }
      const delAttrBtn = t.closest('[data-del-attr]');
      if (delAttrBtn) {
        state.postForm.attributes.splice(Number(delAttrBtn.getAttribute('data-del-attr')), 1);
        renderActiveView();
        return;
      }
      if (t.closest('#post-add-image')) {
        const urlInput = document.getElementById('post-image-url');
        const url = urlInput ? urlInput.value.trim() : '';
        if (url) {
          state.postForm.images.push(url);
          state.postForm.imageInput = '';
          renderActiveView();
        }
        return;
      }
      const delImgBtn = t.closest('[data-del-img]');
      if (delImgBtn) {
        state.postForm.images.splice(Number(delImgBtn.getAttribute('data-del-img')), 1);
        renderActiveView();
        return;
      }

      // Seller & Buyer Portal Tabs + Actions
      const sellerTabBtn = t.closest('[data-seller-tab]');
      if (sellerTabBtn) {
        state.sellerTab = sellerTabBtn.getAttribute('data-seller-tab');
        renderActiveView();
        return;
      }
      const buyerTabBtn = t.closest('[data-buyer-tab]');
      if (buyerTabBtn) {
        state.buyerTab = buyerTabBtn.getAttribute('data-buyer-tab');
        renderActiveView();
        return;
      }
      const markBtn = t.closest('[data-mark-status]');
      if (markBtn) {
        const lid = markBtn.getAttribute('data-listing-id');
        const st = markBtn.getAttribute('data-mark-status');
        state.statusOverrides[lid] = st;
        saveStorage('penpe_status_overrides', state.statusOverrides);
        showToast('Listing status changed to ' + st.toUpperCase(), 'info');
        renderActiveView();
        return;
      }
      const delListingBtn = t.closest('[data-del-listing]');
      if (delListingBtn) {
        const lid = delListingBtn.getAttribute('data-del-listing');
        state.customListings = state.customListings.filter(function (x) { return x.id !== lid; });
        saveStorage('penpe_custom_listings', state.customListings);
        state.deletedIds.push(lid);
        saveStorage('penpe_deleted_ids', state.deletedIds);
        showToast('Listing deleted.', 'warning');
        renderActiveView();
        return;
      }

      // Messages thread switch
      const threadBtn = t.closest('[data-select-thread]');
      if (threadBtn) {
        state.selectedThreadListingId = threadBtn.getAttribute('data-select-thread');
        renderActiveView();
        return;
      }

      // Forums
      const forumCatBtn = t.closest('[data-forum-cat]');
      if (forumCatBtn) {
        state.forumCategory = forumCatBtn.getAttribute('data-forum-cat');
        renderActiveView();
        return;
      }
      if (t.closest('#open-forum-modal-btn')) {
        openForumModal();
        return;
      }
      const upvoteBtn = t.closest('[data-upvote-forum]');
      if (upvoteBtn) {
        const fid = upvoteBtn.getAttribute('data-upvote-forum');
        if (state.likedForums.indexOf(fid) === -1) {
          state.likedForums.push(fid);
          state.forumPosts = state.forumPosts.map(function (p) {
            return p.id === fid ? Object.assign({}, p, { likesCount: p.likesCount + 1 }) : p;
          });
          saveStorage('penpe_liked_forums', state.likedForums);
          saveStorage('penpe_forum_posts', state.forumPosts);
          renderActiveView();
        }
        return;
      }
      const replyForumBtn = t.closest('[data-reply-forum]');
      if (replyForumBtn) {
        showToast('Topic reply counter updated in local community feed.', 'info');
        return;
      }

      // Modals
      if (t.id === 'modal-backdrop' || t.closest('#modal-close-btn') || t.closest('#modal-cancel-btn')) {
        closeModal();
        return;
      }
      const cityPick = t.closest('[data-pick-city]');
      if (cityPick) {
        state.currentCity = cityPick.getAttribute('data-pick-city');
        saveStorage('penpe_city', state.currentCity);
        closeModal();
        syncHeaderState();
        renderActiveView();
        showToast('Region updated to ' + state.currentCity, 'info');
      }
    });

    // Input & Change Delegation for Main & Modal Forms
    document.addEventListener('input', function (e) {
      const t = e.target;
      if (t.id === 'filter-keyword') {
        state.filters.searchQuery = t.value;
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'filter-min-price') {
        state.filters.minPrice = Number(t.value) || 0;
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'filter-max-price') {
        state.filters.maxPrice = t.value === '' ? null : (Number(t.value) || 0);
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'post-title') state.postForm.title = t.value;
      else if (t.id === 'post-price') state.postForm.price = t.value;
      else if (t.id === 'post-location') state.postForm.location = t.value;
      else if (t.id === 'post-description') state.postForm.description = t.value;
      else if (t.id === 'post-image-url') state.postForm.imageInput = t.value;
      else if (t.hasAttribute('data-attr-idx')) {
        const idx = Number(t.getAttribute('data-attr-idx'));
        const field = t.getAttribute('data-attr-field');
        if (state.postForm.attributes[idx]) state.postForm.attributes[idx][field] = t.value;
      }
    });

    document.addEventListener('change', function (e) {
      const t = e.target;
      if (t.id === 'browse-sort-select') {
        state.filters.sortBy = t.value;
        state.currentPage = 1;
        renderActiveView();
      } else if (t.id === 'filter-category') {
        state.filters.category = t.value;
        state.filters.subcategory = 'All';
        state.currentPage = 1;
        syncHeaderState();
        renderActiveView();
      } else if (t.id === 'filter-subcategory') {
        state.filters.subcategory = t.value;
        state.currentPage = 1;
        renderActiveView();
      } else if (t.id === 'filter-condition') {
        state.filters.condition = t.value;
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'filter-has-images') {
        state.filters.hasImagesOnly = t.checked;
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'filter-urgent-only') {
        state.filters.urgentOnly = t.checked;
        state.currentPage = 1;
        updateBrowseResultsInPlace();
      } else if (t.id === 'post-category') {
        state.postForm.category = t.value;
        const catObj = CATEGORIES.find(function (c) { return c.name === t.value; });
        state.postForm.subcategory = (catObj && catObj.subcategories[0]) || 'General';
        renderActiveView();
      } else if (t.id === 'post-subcategory') state.postForm.subcategory = t.value;
      else if (t.id === 'post-condition') state.postForm.condition = t.value;
      else if (t.id === 'post-urgent') state.postForm.isUrgent = t.checked;
      else if (t.id === 'post-featured') state.postForm.isFeatured = t.checked;
    });

    document.addEventListener('submit', function (e) {
      const form = e.target;
      if (form.id === 'hero-search-form') {
        e.preventDefault();
        const cat = document.getElementById('hero-search-cat')?.value || 'All';
        const q = (document.getElementById('hero-search-input')?.value || '').trim();
        if (q) addRecentSearch(q);
        state.filters.category = cat;
        state.filters.subcategory = 'All';
        state.filters.searchQuery = q;
        state.currentPage = 1;
        navigateTo('browse');
      } else if (form.id === 'detail-inquiry-form') {
        e.preventDefault();
        const input = document.getElementById('detail-message-input');
        if (input && input.value.trim()) {
          sendDirectMessage(state.selectedListingId, input.value.trim());
          input.value = '';
        }
      } else if (form.id === 'offer-modal-form') {
        e.preventDefault();
        const amt = Number(document.getElementById('offer-amount-input')?.value);
        const note = (document.getElementById('offer-note-input')?.value || '').trim();
        if (amt > 0) {
          sendDirectMessage(
            state.selectedListingId,
            note || ('Submitted a private offer of $' + amt.toLocaleString() + '.'),
            amt
          );
          closeModal();
        }
      } else if (form.id === 'post-listing-form') {
        e.preventDefault();
        const pf = state.postForm;
        if (pf.title.trim().length < 3 || pf.description.trim().length < 5) {
          showToast('Please provide a title (3+ chars) and description (5+ chars).', 'warning');
          return;
        }
        const created = {
          id: 'cl-custom-' + Date.now(),
          title: pf.title.trim(),
          price: pf.price === '' ? 0 : Math.max(0, Number(pf.price)),
          category: pf.category,
          subcategory: pf.subcategory,
          location: pf.location.trim() || 'Local',
          city: state.currentCity,
          description: pf.description.trim(),
          images: pf.images.length > 0 ? pf.images.slice() : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'],
          condition: pf.condition,
          sellerId: state.user.id,
          sellerName: state.user.name,
          sellerPhone: state.user.phone,
          sellerRating: state.user.sellerRating,
          sellerJoined: state.user.joinedDate,
          isVerifiedSeller: true,
          createdAt: new Date().toISOString(),
          viewsCount: 1,
          likesCount: 0,
          status: 'active',
          isFeatured: pf.isFeatured,
          isUrgent: pf.isUrgent,
          attributes: pf.attributes.filter(function (a) { return a.label.trim() && a.value.trim(); })
        };
        state.customListings.unshift(created);
        saveStorage('penpe_custom_listings', state.customListings);
        state.postForm = {
          category: CATEGORIES[0].name,
          subcategory: CATEGORIES[0].subcategories[0],
          title: '',
          price: '',
          condition: 'Good',
          location: 'Manhattan / SoHo',
          description: '',
          images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop'],
          imageInput: '',
          attributes: [{ label: 'Brand', value: 'Original' }],
          isUrgent: false,
          isFeatured: false
        };
        state.sellerTab = 'my-ads';
        showToast('Your ad is live on PENPE!', 'success');
        navigateTo('seller-portal');
      } else if (form.id === 'seller-profile-form') {
        e.preventDefault();
        state.user.name = document.getElementById('profile-name')?.value.trim() || state.user.name;
        state.user.email = document.getElementById('profile-email')?.value.trim() || '';
        state.user.phone = document.getElementById('profile-phone')?.value.trim() || '';
        state.user.zipCode = document.getElementById('profile-zip')?.value.trim() || '';
        saveStorage('penpe_user', state.user);
        syncHeaderState();
        renderActiveView();
        showToast('Profile settings saved!', 'success');
      } else if (form.id === 'chat-reply-form') {
        e.preventDefault();
        const input = document.getElementById('chat-reply-input');
        if (input && input.value.trim() && state.selectedThreadListingId) {
          sendDirectMessage(state.selectedThreadListingId, input.value.trim());
          renderActiveView();
        }
      } else if (form.id === 'forum-modal-form') {
        e.preventDefault();
        const cat = document.getElementById('forum-cat-input')?.value || 'Local News & Events';
        const title = (document.getElementById('forum-title-input')?.value || '').trim();
        const content = (document.getElementById('forum-content-input')?.value || '').trim();
        if (title.length >= 3 && content.length >= 3) {
          state.forumPosts.unshift({
            id: 'fp-' + Date.now(),
            category: cat,
            title: title,
            author: state.user.name,
            content: content,
            timestamp: 'Just now',
            repliesCount: 0,
            likesCount: 1
          });
          saveStorage('penpe_forum_posts', state.forumPosts);
          closeModal();
          renderActiveView();
          showToast('Forum topic posted to community board!', 'success');
        }
      }
    });
  }

  /* =========================================================================
     12. BOOTSTRAP
     ========================================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    populateSearchSelects();
    bindEvents();
    syncHeaderState();
    renderActiveView();
  });
})();
