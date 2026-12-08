import json

def write_module(filename, var_name, items):
    json_str = json.dumps(items, indent=2)
    content = f"import {{ Listing }} from '../../types';\n\nexport const {var_name}: Listing[] = {json_str};\n"
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Wrote {len(items)} items to {filename}")

housing_items = []
neighborhoods = [
    ("West Village", "Manhattan", "10014"),
    ("Williamsburg", "Brooklyn", "11249"),
    ("SoHo", "Manhattan", "10012"),
    ("DUMBO", "Brooklyn", "11201"),
    ("Upper West Side", "Manhattan", "10024"),
    ("Park Slope", "Brooklyn", "11215"),
    ("Tribeca", "Manhattan", "10013"),
    ("Greenpoint", "Brooklyn", "11222"),
    ("Chelsea", "Manhattan", "10011"),
    ("Cobble Hill", "Brooklyn", "11201"),
    ("East Village", "Manhattan", "10009")
]

housing_subcats = ["Apartments / Housing Rent", "Rooms & Shares", "Office & Commercial", "Vacation Rentals"]
housing_images = [
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop"
]

for i in range(1, 23):
    sub = housing_subcats[i % len(housing_subcats)]
    loc, neigh, zipc = neighborhoods[i % len(neighborhoods)]
    img = housing_images[i % len(housing_images)]
    price = 2200 + (i * 120)
    orig = price + 350
    housing_items.append({
        "id": f"hs-{1000 + i}",
        "title": f"Sunlit {neigh} {sub.split('/')[0].strip()} with Private Terrace & City Views",
        "price": price,
        "originalPrice": orig,
        "category": "Housing",
        "subcategory": sub,
        "brand": "Boutique NYC Living",
        "size": f"{550 + i * 35} sq ft",
        "location": loc,
        "neighborhood": neigh,
        "zipCode": zipc,
        "description": f"Architectural light-filled residence in prime {loc}. High ceilings, exposed brick details, in-unit washer/dryer, dishwasher, and access to furnished landscaped roof deck. No broker fee.",
        "images": [img],
        "condition": "Like New",
        "sellerId": f"usr-hs-{i}",
        "sellerName": f"Property Partner {loc}",
        "sellerEmail": f"contact@nycliving{i}.com",
        "sellerRating": 4.9,
        "sellerJoined": "2021",
        "isVerifiedSeller": True,
        "createdAt": f"2026-08-0{max(1, 10 - (i % 8))}T12:00:00Z",
        "viewsCount": 350 + i * 15,
        "likesCount": 60 + i * 3,
        "sharesCount": 15 + i,
        "status": "active",
        "isFeatured": (i % 5 == 0),
        "hasDelivery": False,
        "city": "New York / Tri-State"
    })

community_items = []
comm_subcats = ["Activities & Groups", "Artists & Musicians", "Volunteers", "Classes & Workshops", "Lost & Found"]
comm_images = [
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop"
]

for i in range(1, 23):
    sub = comm_subcats[i % len(comm_subcats)]
    loc, neigh, zipc = neighborhoods[i % len(neighborhoods)]
    img = comm_images[i % len(comm_images)]
    community_items.append({
        "id": f"cm-{1100 + i}",
        "title": f"{neigh} {sub}: Weekend Collaborative Gathering & Exchange",
        "price": 0 if i % 3 != 0 else 15,
        "originalPrice": 25 if i % 3 != 0 else 0,
        "category": "Community",
        "subcategory": sub,
        "brand": "Community Circle",
        "size": "Open to Public",
        "location": loc,
        "neighborhood": neigh,
        "zipCode": zipc,
        "description": f"Join our welcoming local community circle in {loc}. Open discussions, resource sharing, creative collaborations, and neighborhood mutual support. Refreshments provided.",
        "images": [img],
        "condition": "New",
        "sellerId": f"usr-cm-{i}",
        "sellerName": f"Community Lead {loc}",
        "sellerEmail": f"hello@bkcommunity{i}.org",
        "sellerRating": 5.0,
        "sellerJoined": "2020",
        "isVerifiedSeller": True,
        "createdAt": f"2026-08-0{max(1, 10 - (i % 8))}T14:00:00Z",
        "viewsCount": 280 + i * 12,
        "likesCount": 50 + i * 2,
        "sharesCount": 18 + i,
        "status": "active",
        "isFeatured": (i % 6 == 0),
        "hasDelivery": False,
        "city": "New York / Tri-State"
    })

gigs_items = []
gig_subcats = ["Creative & Media Gigs", "Event Gigs", "Labor Gigs", "Computer Gigs"]
gig_images = [
    "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop"
]

for i in range(1, 23):
    sub = gig_subcats[i % len(gig_subcats)]
    loc, neigh, zipc = neighborhoods[i % len(neighborhoods)]
    img = gig_images[i % len(gig_images)]
    pay = 150 + (i * 25)
    gigs_items.append({
        "id": f"gg-{1200 + i}",
        "title": f"{sub}: One-Day Project in {loc} (${pay} Compensation)",
        "price": pay,
        "originalPrice": pay + 40,
        "category": "Gigs",
        "subcategory": sub,
        "brand": "Direct Gigs NY",
        "size": "Single Project / Shift",
        "location": loc,
        "neighborhood": neigh,
        "zipCode": zipc,
        "description": f"Immediate opening for talented individual in {loc}. Same-day digital payout upon completion, friendly team environment, meal provided on-site.",
        "images": [img],
        "condition": "New",
        "sellerId": f"usr-gg-{i}",
        "sellerName": f"Event Producer {loc}",
        "sellerEmail": f"gigs@nyceventcrew{i}.com",
        "sellerRating": 4.9,
        "sellerJoined": "2022",
        "isVerifiedSeller": True,
        "createdAt": f"2026-08-0{max(1, 10 - (i % 8))}T09:30:00Z",
        "viewsCount": 310 + i * 14,
        "likesCount": 45 + i * 2,
        "sharesCount": 12 + i,
        "status": "active",
        "isFeatured": (i % 7 == 0),
        "hasDelivery": False,
        "city": "New York / Tri-State"
    })

all_other = housing_items + community_items + gigs_items
write_module("src/data/listings/otherListings.ts", "OTHER_LISTINGS", all_other)
print(f"Finished writing {len(all_other)} items to otherListings.ts")
