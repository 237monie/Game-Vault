/* ==================== GAME STORE PRODUCTS DATABASE ==================== */
/*
   HOW TO USE THIS FILE:
   - Each product is an object in the PRODUCTS array
   - To ADD a product: Copy a similar product and change the values
   - To EDIT: Find product by ID and change values
   - To DELETE: Remove the entire {...} block
   - Upload matching images to /images/products/ folder (name = product ID)
   - Change prices ONLY here - they appear everywhere on the site automatically
   - All prices in USD, end with .99
   - For pre-owned: price is 15-30% less, oldPrice shows the new price
*/

const PRODUCTS = [
  /* ==================== PLAYSTATION CONSOLES ==================== */
  {
    id: 'ps5-disc',
    name: 'PlayStation 5 Disc Edition',
    platform: 'PlayStation',
    category: 'Consoles',
    condition: 'new',
    brand: 'Sony',
    price: 649.99,
    oldPrice: null,
    image: 'ps5-disc.jpg',
    badge: 'New',
    rating: 5,
    description: 'Latest PlayStation 5 with disc drive. Play games, Blu-rays and 4K media.',
    inStock: true
  },
  {
    id: 'ps5-digital',
    name: 'PlayStation 5 Digital Edition',
    platform: 'PlayStation',
    category: 'Consoles',
    condition: 'new',
    brand: 'Sony',
    price: 599.99,
    oldPrice: null,
    image: 'ps5-digital.jpg',
    badge: 'New',
    rating: 5,
    description: 'PlayStation 5 Digital Edition. All-digital gaming experience.',
    inStock: true
  },
  {
    id: 'ps5-pro',
    name: 'PlayStation 5 Pro',
    platform: 'PlayStation',
    category: 'Consoles',
    condition: 'new',
    brand: 'Sony',
    price: 899.99,
    oldPrice: null,
    image: 'ps5-pro.jpg',
    badge: 'New',
    rating: 5,
    description: 'Upgraded PS5 Pro with enhanced graphics and performance.',
    inStock: true
  },
  {
    id: 'ps5-portal',
    name: 'PlayStation Portal Remote Player',
    platform: 'PlayStation',
    category: 'Accessories',
    condition: 'new',
    brand: 'Sony',
    price: 249.99,
    oldPrice: null,
    image: 'ps5-portal.jpg',
    badge: null,
    rating: 4,
    description: 'Stream PS5 games to any room in your home.',
    inStock: true
  },

  /* ==================== PLAYSTATION GAMES ==================== */
  {
    id: 'ps5-spiderman2',
    name: 'Marvel\'s Spider-Man 2 (PS5)',
    platform: 'PlayStation',
    category: 'Games',
    condition: 'new',
    brand: 'Sony',
    price: 69.99,
    oldPrice: null,
    image: 'ps5-spiderman2.jpg',
    badge: 'New',
    rating: 5,
    description: 'Swing through NYC as Spider-Man in this epic PS5 exclusive.',
    inStock: true
  },
  {
    id: 'ps5-ff7-remake',
    name: 'Final Fantasy VII Rebirth (PS5)',
    platform: 'PlayStation',
    category: 'Games',
    condition: 'new',
    brand: 'Sony',
    price: 69.99,
    oldPrice: null,
    image: 'ps5-ff7-remake.jpg',
    badge: 'New',
    rating: 5,
    description: 'Complete the Final Fantasy VII Remake saga on PS5.',
    inStock: true
  },
  {
    id: 'ps5-spiderman2-preowned',
    name: 'Marvel\'s Spider-Man 2 (PS5) - Pre-owned',
    platform: 'PlayStation',
    category: 'Games',
    condition: 'preowned',
    brand: 'Sony',
    price: 49.99,
    oldPrice: 69.99,
    image: 'ps5-spiderman2.jpg',
    badge: 'Pre-owned',
    rating: 4,
    description: 'Pre-owned copy of Spider-Man 2 in great condition.',
    inStock: true
  },
  {
    id: 'ps5-eldenring',
    name: 'Elden Ring (PS5)',
    platform: 'PlayStation',
    category: 'Games',
    condition: 'new',
    brand: 'Bandai Namco',
    price: 59.99,
    oldPrice: 69.99,
    image: 'ps5-eldenring.jpg',
    badge: 'Sale',
    rating: 5,
    description: 'Open-world action RPG from FromSoftware and George R.R. Martin.',
    inStock: true
  },
  {
    id: 'ps5-astrobot',
    name: 'Astro\'s Playroom (PS5)',
    platform: 'PlayStation',
    category: 'Games',
    condition: 'new',
    brand: 'Sony',
    price: 39.99,
    oldPrice: null,
    image: 'ps5-astrobot.jpg',
    badge: null,
    rating: 4,
    description: 'Free PS5 pack-in game. Fun 3D platformer.',
    inStock: true
  },

  /* ==================== XBOX CONSOLES ==================== */
  {
    id: 'xbox-seriesx',
    name: 'Xbox Series X 1TB',
    platform: 'Xbox',
    category: 'Consoles',
    condition: 'new',
    brand: 'Microsoft',
    price: 799.99,
    oldPrice: null,
    image: 'xbox-seriesx.jpg',
    badge: 'New',
    rating: 5,
    description: 'Most powerful Xbox console ever. 4K gaming at 120fps.',
    inStock: true
  },
  {
    id: 'xbox-seriesx-digital',
    name: 'Xbox Series X Digital',
    platform: 'Xbox',
    category: 'Consoles',
    condition: 'new',
    brand: 'Microsoft',
    price: 749.99,
    oldPrice: null,
    image: 'xbox-seriesx-digital.jpg',
    badge: null,
    rating: 4,
    description: 'Xbox Series X without disc drive.',
    inStock: true
  },
  {
    id: 'xbox-seriesS',
    name: 'Xbox Series S 512GB',
    platform: 'Xbox',
    category: 'Consoles',
    condition: 'new',
    brand: 'Microsoft',
    price: 499.99,
    oldPrice: null,
    image: 'xbox-seriesS.jpg',
    badge: null,
    rating: 4,
    description: 'Compact, all-digital Xbox. Next-gen gaming at great value.',
    inStock: true
  },

  /* ==================== XBOX GAMES ==================== */
  {
    id: 'xbox-gta6',
    name: 'Grand Theft Auto VI (Xbox)',
    platform: 'Xbox',
    category: 'Games',
    condition: 'new',
    brand: 'Rockstar',
    price: 79.99,
    oldPrice: null,
    image: 'xbox-gta6.jpg',
    badge: 'New',
    rating: 5,
    description: 'The next evolution of Grand Theft Auto on Xbox.',
    inStock: false
  },
  {
    id: 'xbox-halo-infinite',
    name: 'Halo Infinite (Xbox)',
    platform: 'Xbox',
    category: 'Games',
    condition: 'new',
    brand: 'Microsoft',
    price: 69.99,
    oldPrice: null,
    image: 'xbox-halo-infinite.jpg',
    badge: null,
    rating: 4,
    description: 'The next chapter in the legendary Halo series.',
    inStock: true
  },
  {
    id: 'xbox-gamepass',
    name: 'Xbox Game Pass 12 Months',
    platform: 'Xbox',
    category: 'Digital Store',
    condition: 'new',
    brand: 'Microsoft',
    price: 179.99,
    oldPrice: null,
    image: 'xbox-gamepass.jpg',
    badge: null,
    rating: 5,
    description: 'Play hundreds of games with Xbox Game Pass.',
    inStock: true
  },

  /* ==================== NINTENDO SWITCH 2 ==================== */
  {
    id: 'switch2',
    name: 'Nintendo Switch 2',
    platform: 'Nintendo',
    category: 'Consoles',
    condition: 'new',
    brand: 'Nintendo',
    price: 499.99,
    oldPrice: null,
    image: 'switch2.jpg',
    badge: 'New',
    rating: 5,
    description: 'Next-generation Nintendo Switch. Play anywhere.',
    inStock: true
  },
  {
    id: 'switch2-zelda',
    name: 'The Legend of Zelda: Echoes of Wisdom (Switch 2)',
    platform: 'Nintendo',
    category: 'Games',
    condition: 'new',
    brand: 'Nintendo',
    price: 79.99,
    oldPrice: null,
    image: 'switch2-zelda.jpg',
    badge: 'New',
    rating: 5,
    description: 'Latest Zelda adventure exclusive to Switch 2.',
    inStock: true
  },
  {
    id: 'switch2-mario',
    name: 'Super Mario Bros Wonder (Switch 2)',
    platform: 'Nintendo',
    category: 'Games',
    condition: 'new',
    brand: 'Nintendo',
    price: 69.99,
    oldPrice: null,
    image: 'switch2-mario.jpg',
    badge: null,
    rating: 5,
    description: 'Colorful 2D platforming with incredible power-ups.',
    inStock: true
  },
  {
    id: 'switch-lite-preowned',
    name: 'Nintendo Switch Lite - Pre-owned',
    platform: 'Nintendo',
    category: 'Consoles',
    condition: 'preowned',
    brand: 'Nintendo',
    price: 199.99,
    oldPrice: 299.99,
    image: 'switch-lite.jpg',
    badge: 'Pre-owned',
    rating: 4,
    description: 'Portable-only Switch, perfect condition.',
    inStock: true
  },

  /* ==================== PC GAMING ==================== */
  {
    id: 'pc-game1',
    name: 'Cyberpunk 2077 Ultimate Edition (PC)',
    platform: 'PC',
    category: 'Games',
    condition: 'new',
    brand: 'CD Projekt',
    price: 59.99,
    oldPrice: 79.99,
    image: 'pc-cyberpunk.jpg',
    badge: 'Sale',
    rating: 4,
    description: 'Futuristic RPG for PC with all updates.',
    inStock: true
  },
  {
    id: 'pc-game2',
    name: 'Baldur\'s Gate 3 (PC)',
    platform: 'PC',
    category: 'Games',
    condition: 'new',
    brand: 'Larian',
    price: 59.99,
    oldPrice: null,
    image: 'pc-baldursgate.jpg',
    badge: null,
    rating: 5,
    description: 'Epic D&D-based RPG adventure.',
    inStock: true
  },

  /* ==================== CONTROLLERS & ACCESSORIES ==================== */
  {
    id: 'dualsense-controller',
    name: 'DualSense Wireless Controller (PS5)',
    platform: 'PlayStation',
    category: 'Accessories',
    condition: 'new',
    brand: 'Sony',
    price: 74.99,
    oldPrice: null,
    image: 'dualsense-controller.jpg',
    badge: null,
    rating: 5,
    description: 'Official PS5 controller with haptic feedback.',
    inStock: true
  },
  {
    id: 'dualsense-edge',
    name: 'DualSense Edge Pro Controller (PS5)',
    platform: 'PlayStation',
    category: 'Accessories',
    condition: 'new',
    brand: 'Sony',
    price: 199.99,
    oldPrice: null,
    image: 'dualsense-edge.jpg',
    badge: null,
    rating: 5,
    description: 'Pro-level PS5 controller with customizable controls.',
    inStock: true
  },
  {
    id: 'xbox-controller',
    name: 'Xbox Wireless Controller',
    platform: 'Xbox',
    category: 'Accessories',
    condition: 'new',
    brand: 'Microsoft',
    price: 64.99,
    oldPrice: null,
    image: 'xbox-controller.jpg',
    badge: null,
    rating: 4,
    description: 'Official Xbox controller for Series X/S.',
    inStock: true
  },
  {
    id: 'xbox-elite-series2',
    name: 'Xbox Elite Series 2 Controller',
    platform: 'Xbox',
    category: 'Accessories',
    condition: 'new',
    brand: 'Microsoft',
    price: 179.99,
    oldPrice: null,
    image: 'xbox-elite-series2.jpg',
    badge: null,
    rating: 5,
    description: 'Pro Xbox controller with adjustable components.',
    inStock: true
  },

  /* ==================== GAMING HEADSETS ==================== */
  {
    id: 'headset-wireless',
    name: 'SteelSeries Wireless Gaming Headset',
    platform: null,
    category: 'Accessories',
    condition: 'new',
    brand: 'SteelSeries',
    price: 99.99,
    oldPrice: 129.99,
    image: 'headset-wireless.jpg',
    badge: 'Sale',
    rating: 4,
    description: '7.1 surround sound wireless headset.',
    inStock: true
  },
  {
    id: 'headset-pro',
    name: 'HyperX Cloud Pro Gaming Headset',
    platform: null,
    category: 'Accessories',
    condition: 'new',
    brand: 'HyperX',
    price: 149.99,
    oldPrice: null,
    image: 'headset-pro.jpg',
    badge: null,
    rating: 5,
    description: 'Professional gaming audio quality.',
    inStock: true
  },

  /* ==================== GAMING CHAIRS ==================== */
  {
    id: 'chair-gaming',
    name: 'Premium Gaming Chair RGB',
    platform: null,
    category: 'Accessories',
    condition: 'new',
    brand: 'Generic',
    price: 299.99,
    oldPrice: 349.99,
    image: 'chair-gaming.jpg',
    badge: 'Sale',
    rating: 4,
    description: 'Ergonomic gaming chair with LED lighting.',
    inStock: true
  },

  /* ==================== STORAGE & CHARGING ==================== */
  {
    id: 'ps5-ssd',
    name: 'PS5 Storage Expansion SSD 1TB',
    platform: 'PlayStation',
    category: 'Accessories',
    condition: 'new',
    brand: 'Generic',
    price: 119.99,
    oldPrice: null,
    image: 'ps5-ssd.jpg',
    badge: null,
    rating: 4,
    description: 'Expand PS5 storage for more games.',
    inStock: true
  },
  {
    id: 'charging-station-ps5',
    name: 'PS5 DualSense Charging Station',
    platform: 'PlayStation',
    category: 'Accessories',
    condition: 'new',
    brand: 'Generic',
    price: 29.99,
    oldPrice: null,
    image: 'charging-station-ps5.jpg',
    badge: null,
    rating: 4,
    description: 'Fast charging dock for PS5 controllers.',
    inStock: true
  },

  /* ==================== COLLECTIBLES & RETRO ==================== */
  {
    id: 'retro-nes-mini',
    name: 'NES Classic Mini Console (Collectible)',
    platform: null,
    category: 'Retro',
    condition: 'new',
    brand: 'Nintendo',
    price: 79.99,
    oldPrice: null,
    image: 'nes-mini.jpg',
    badge: 'Collectible',
    rating: 5,
    description: '30 classic NES games in one console.',
    inStock: false
  },
  {
    id: 'retro-snes-mini',
    name: 'SNES Classic Mini Console (Collectible)',
    platform: null,
    category: 'Retro',
    condition: 'new',
    brand: 'Nintendo',
    price: 99.99,
    oldPrice: null,
    image: 'snes-mini.jpg',
    badge: 'Collectible',
    rating: 5,
    description: '21 classic SNES games, includes Star Fox 2.',
    inStock: true
  },
  {
    id: 'figurine-link',
    name: 'Link Figure Collectible (12")',
    platform: 'Nintendo',
    category: 'Collectibles',
    condition: 'new',
    brand: 'Generic',
    price: 49.99,
    oldPrice: null,
    image: 'figurine-link.jpg',
    badge: null,
    rating: 4,
    description: 'High-quality Link action figure.',
    inStock: true
  },

  /* ==================== GIFT CARDS ==================== */
  {
    id: 'giftcard-50',
    name: 'Game Store Gift Card $50',
    platform: null,
    category: 'Digital Store',
    condition: 'new',
    brand: 'Game Store',
    price: 50.00,
    oldPrice: null,
    image: 'giftcard.jpg',
    badge: null,
    rating: 5,
    description: '$50 to spend on any products.',
    inStock: true
  },
  {
    id: 'giftcard-100',
    name: 'Game Store Gift Card $100',
    platform: null,
    category: 'Digital Store',
    condition: 'new',
    brand: 'Game Store',
    price: 100.00,
    oldPrice: null,
    image: 'giftcard.jpg',
    badge: null,
    rating: 5,
    description: '$100 to spend on any products.',
    inStock: true
  },

  /* ==================== CABLES & CASES ==================== */
  {
    id: 'hdmi-cable',
    name: 'Premium HDMI 2.1 Cable 8K',
    platform: null,
    category: 'Accessories',
    condition: 'new',
    brand: 'Generic',
    price: 19.99,
    oldPrice: null,
    image: 'hdmi-cable.jpg',
    badge: null,
    rating: 4,
    description: '8K support, 3 meter cable.',
    inStock: true
  },
  {
    id: 'controller-case',
    name: 'Hard Travel Case for Controllers',
    platform: null,
    category: 'Accessories',
    condition: 'new',
    brand: 'Generic',
    price: 24.99,
    oldPrice: null,
    image: 'controller-case.jpg',
    badge: null,
    rating: 4,
    description: 'Protective case for gaming controllers.',
    inStock: true
  },

  /* ==================== PRE-OWNED CONSOLES ==================== */
  {
    id: 'ps4-preowned',
    name: 'PlayStation 4 Slim - Pre-owned',
    platform: 'PlayStation',
    category: 'Consoles',
    condition: 'preowned',
    brand: 'Sony',
    price: 249.99,
    oldPrice: 349.99,
    image: 'ps4-slim.jpg',
    badge: 'Pre-owned',
    rating: 4,
    description: 'Pre-owned PS4 Slim in great condition.',
    inStock: true
  },
  {
    id: 'xbox-one-preowned',
    name: 'Xbox One S - Pre-owned',
    platform: 'Xbox',
    category: 'Consoles',
    condition: 'preowned',
    brand: 'Microsoft',
    price: 199.99,
    oldPrice: 299.99,
    image: 'xbox-one-s.jpg',
    badge: 'Pre-owned',
    rating: 4,
    description: 'Pre-owned Xbox One S, 1TB.',
    inStock: true
  }
];

/* ==================== HELPER FUNCTION: Get product by ID ==================== */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

/* ==================== HELPER FUNCTION: Filter products ==================== */
function filterProducts(filters = {}) {
  return PRODUCTS.filter(product => {
    if (filters.platform && product.platform !== filters.platform) return false;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.condition && product.condition !== filters.condition) return false;
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;
    if (filters.search) {
      const search = filters.search.toLowerCase();
      return product.name.toLowerCase().includes(search) ||
             product.description.toLowerCase().includes(search);
    }
    return true;
  });
}

/* ==================== HELPER FUNCTION: Sort products ==================== */
function sortProducts(products, sortBy = 'newest') {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'popular':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
    default:
      return sorted;
  }
}

/* ==================== HELPER FUNCTION: Get all categories ==================== */
function getCategories() {
  const categories = new Set();
  PRODUCTS.forEach(p => categories.add(p.category));
  return Array.from(categories).sort();
}

/* ==================== HELPER FUNCTION: Get all platforms ==================== */
function getPlatforms() {
  const platforms = new Set();
  PRODUCTS.forEach(p => {
    if (p.platform) platforms.add(p.platform);
  });
  return Array.from(platforms).sort();
}

/* ==================== HELPER FUNCTION: Get all brands ==================== */
function getBrands() {
  const brands = new Set();
  PRODUCTS.forEach(p => brands.add(p.brand));
  return Array.from(brands).sort();
}

/* ==================== HELPER FUNCTION: Format price ==================== */
function formatPrice(price) {
  return '$' + price.toFixed(2);
}
