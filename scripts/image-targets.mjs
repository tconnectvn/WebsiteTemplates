// Single source of truth for image generation + fetching.
// Each industry maps to a royalty-free search KEYWORD (used by fetch-photos.mjs)
// and a category (used to pick a fallback SVG palette in generate-assets.mjs).
// Keep the `slug` values in sync with src/lib/industries.ts.

export const ROLES = [
  "hero",
  "hero-alt",
  "tile-1",
  "tile-2",
  "tile-3",
  "tile-4",
  "tile-5",
  "tile-6",
  "wide-1",
  "wide-2",
  "wide-3",
];

// Aspect ratio hint per role (w:h) so fetched photos are cropped sensibly.
export const ROLE_SIZE = {
  hero: [1600, 1000],
  "hero-alt": [1600, 900],
  "tile-1": [800, 800],
  "tile-2": [800, 800],
  "tile-3": [800, 800],
  "tile-4": [800, 800],
  "tile-5": [800, 800],
  "tile-6": [800, 800],
  "wide-1": [1200, 800],
  "wide-2": [1200, 800],
  "wide-3": [1200, 800],
};

export const industries = [
  // retail
  { category: "retail", slug: "fashion", keyword: "fashion boutique clothing" },
  { category: "retail", slug: "cosmetics", keyword: "cosmetics skincare beauty" },
  { category: "retail", slug: "homemade-drinks", keyword: "juice bottled drink" },
  { category: "retail", slug: "hats", keyword: "hats millinery cap" },
  { category: "retail", slug: "florist", keyword: "flowers bouquet florist" },
  // restaurants
  { category: "restaurants", slug: "cafe", keyword: "cafe coffee latte" },
  { category: "restaurants", slug: "pizzeria", keyword: "pizza" },
  { category: "restaurants", slug: "sushi", keyword: "sushi japanese food" },
  { category: "restaurants", slug: "bakery", keyword: "bakery pastry bread" },
  { category: "restaurants", slug: "cocktail-bar", keyword: "cocktail bar drinks" },
  // services
  { category: "services", slug: "hair-salon", keyword: "hair salon interior" },
  { category: "services", slug: "barbershop", keyword: "barbershop grooming" },
  { category: "services", slug: "photography", keyword: "photographer camera studio" },
  { category: "services", slug: "home-cleaning", keyword: "home cleaning tidy" },
  { category: "services", slug: "personal-training", keyword: "personal trainer gym" },
  // memberships
  { category: "memberships", slug: "gym", keyword: "gym fitness weights" },
  { category: "memberships", slug: "coworking", keyword: "coworking office space" },
  { category: "memberships", slug: "yoga-club", keyword: "yoga studio mat" },
  { category: "memberships", slug: "wine-club", keyword: "wine bottle cellar" },
  { category: "memberships", slug: "makers-community", keyword: "creative studio workshop" },
  // classes
  { category: "classes", slug: "yoga", keyword: "yoga class pose" },
  { category: "classes", slug: "cooking", keyword: "cooking class kitchen" },
  { category: "classes", slug: "music", keyword: "music lesson instrument" },
  { category: "classes", slug: "art", keyword: "art class painting" },
  { category: "classes", slug: "coding", keyword: "coding laptop classroom" },
  // events
  { category: "events", slug: "music-festival", keyword: "music festival concert" },
  { category: "events", slug: "conference", keyword: "conference stage audience" },
  { category: "events", slug: "wedding-expo", keyword: "wedding decor flowers" },
  { category: "events", slug: "food-festival", keyword: "food festival street food" },
  { category: "events", slug: "art-exhibition", keyword: "art gallery exhibition" },
  // information
  { category: "information", slug: "nonprofit", keyword: "volunteers nature community" },
  { category: "information", slug: "church", keyword: "church community gathering" },
  { category: "information", slug: "school", keyword: "school students classroom" },
  { category: "information", slug: "clinic", keyword: "medical clinic care" },
  { category: "information", slug: "real-estate", keyword: "modern house architecture" },
];
