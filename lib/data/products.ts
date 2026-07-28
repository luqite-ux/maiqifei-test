export type FragranceFamily =
  | 'Floral'
  | 'Woody'
  | 'Leather'
  | 'Aquatic'
  | 'Spicy'
  | 'Oriental'
  | 'Chypre';

export type Gender = 'Women' | 'Men' | 'Unisex';

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  tagline: string;
  fragranceFamily: FragranceFamily;
  gender: Gender;
  concentration: string;
  capacities: string[];
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  characteristics: string;
  occasions: string[];
  image: string;
  images: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'lumiere-blanche',
    name: 'Lumière Blanche',
    sku: 'ET-FLO-001',
    tagline: 'A radiant bouquet of white florals softened by creamy musks.',
    fragranceFamily: 'Floral',
    gender: 'Women',
    concentration: 'Eau de Parfum',
    capacities: ['30ml', '50ml', '100ml'],
    topNotes: ['Bergamot', 'White Peach', 'Aldehydes'],
    heartNotes: ['Tuberose', 'Gardenia', 'Jasmine'],
    baseNotes: ['White Musk', 'Sandalwood', 'Vanilla'],
    characteristics:
      'Luminous and graceful, Lumière Blanche opens with sun-warmed peach and bright bergamot before blooming into a lush white floral heart. The dry-down is soft, skin-close, and irresistibly elegant.',
    occasions: ['Daytime', 'Brunch', 'Spring & Summer', 'Gifting'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '2',
    slug: 'velours-noir',
    name: 'Velours Noir',
    sku: 'ET-WOD-002',
    tagline: 'Rich oud and velvety woods wrapped in dark amber.',
    fragranceFamily: 'Woody',
    gender: 'Men',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Black Pepper', 'Cardamom', 'Saffron'],
    heartNotes: ['Oud', 'Patchouli', 'Rose Absolute'],
    baseNotes: ['Amber', 'Vetiver', 'Labdanum'],
    characteristics:
      'An unapologetically bold woody oriental anchored by premium oud. Velours Noir is crafted for the discerning man who commands attention with understated authority.',
    occasions: ['Evening', 'Business', 'Autumn & Winter', 'Special Occasions'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '3',
    slug: 'sable-dore',
    name: 'Sable Doré',
    sku: 'ET-AQU-003',
    tagline: 'The warmth of golden sands and a sea breeze at dusk.',
    fragranceFamily: 'Aquatic',
    gender: 'Unisex',
    concentration: 'Eau de Toilette',
    capacities: ['50ml', '100ml'],
    topNotes: ['Sea Salt', 'Citrus Zest', 'Green Accord'],
    heartNotes: ['Ambrette', 'Coconut Water', 'Ylang Ylang'],
    baseNotes: ['Driftwood', 'Ambergris', 'Musks'],
    characteristics:
      'Sable Doré evokes sunlit shores and effortless summer. A clean aquatic opening gives way to a warm, creamy heart that dries down to a luminous, slightly salty skin scent.',
    occasions: ['Summer', 'Travel', 'Casual Daytime', 'Unisex Gifting'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '4',
    slug: 'cuir-ardent',
    name: 'Cuir Ardent',
    sku: 'ET-LEA-004',
    tagline: 'Supple leather refined with smoky birch and rich tobacco.',
    fragranceFamily: 'Leather',
    gender: 'Men',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Aldehydes', 'Bergamot', 'Violet Leaf'],
    heartNotes: ['Leather Accord', 'Iris', 'Geranium'],
    baseNotes: ['Birch Tar', 'Tobacco', 'Benzoin'],
    characteristics:
      'A sophisticated leather fragrance in the classical tradition. Cuir Ardent opens with clean, powdery florals before the leather heart emerges — smooth, never harsh — finishing with woody smokiness.',
    occasions: ['Evening', 'Boardroom', 'Autumn', 'Confident Daily Wear'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '5',
    slug: 'pivoine-soie',
    name: 'Pivoine Soie',
    sku: 'ET-FLO-005',
    tagline: 'Dewy peony petals on a whisper of silk musk.',
    fragranceFamily: 'Floral',
    gender: 'Women',
    concentration: 'Eau de Parfum',
    capacities: ['30ml', '50ml', '100ml'],
    topNotes: ['Green Pear', 'Dewy Accord', 'Lychee'],
    heartNotes: ['Peony', 'Rose', 'Magnolia'],
    baseNotes: ['Musk', 'Cedarwood', 'Cashmeran'],
    characteristics:
      'Pivoine Soie is fresh and romantic, capturing the exact moment a peony bloom opens in morning light. The silky musk base makes it feel like a second skin throughout the day.',
    occasions: ['Everyday', 'Romantic Occasions', 'Spring', 'Work'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '6',
    slug: 'ambre-sacre',
    name: 'Ambre Sacré',
    sku: 'ET-ORI-006',
    tagline: 'Sacred resins and warm amber in a meditative oriental.',
    fragranceFamily: 'Spicy',
    gender: 'Unisex',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Incense', 'Pink Pepper', 'Bergamot'],
    heartNotes: ['Labdanum', 'Frankincense', 'Cistus'],
    baseNotes: ['Amber', 'Vanilla', 'Musk'],
    characteristics:
      'Ambre Sacré is a warm, resinous oriental with a meditative quality. Smoky incense and spiced pink pepper slowly surrender to the golden warmth of amber and vanilla — timeless and deeply comforting.',
    occasions: ['Evening', 'Meditation', 'Autumn & Winter', 'Unisex'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: true,
  },
  {
    id: '7',
    slug: 'cedre-bleu',
    name: 'Cèdre Bleu',
    sku: 'ET-WOD-007',
    tagline: 'Mountain cedar and cool blue iris in a modern woody.',
    fragranceFamily: 'Woody',
    gender: 'Men',
    concentration: 'Eau de Toilette',
    capacities: ['50ml', '100ml'],
    topNotes: ['Grapefruit', 'Spearmint', 'Lavender'],
    heartNotes: ['Iris', 'Violet', 'Geranium'],
    baseNotes: ['Cedarwood', 'Vetiver', 'Ambroxan'],
    characteristics:
      'Cèdre Bleu is a modern fresh woody for the contemporary man. Crisp citrus and cool mint lead into a powdery-woody heart with dry cedar and a sophisticated ambroxan trail.',
    occasions: ['Everyday', 'Office', 'Spring & Summer', 'Casual'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '8',
    slug: 'rose-epice',
    name: 'Rose Épicée',
    sku: 'ET-SPY-008',
    tagline: 'Damascus rose ignited by pepper and warm oriental spices.',
    fragranceFamily: 'Spicy',
    gender: 'Women',
    concentration: 'Eau de Parfum',
    capacities: ['30ml', '50ml', '100ml'],
    topNotes: ['Black Pepper', 'Cinnamon', 'Bergamot'],
    heartNotes: ['Rose Absolute', 'Oud Rose', 'Clove'],
    baseNotes: ['Sandalwood', 'Amber', 'Patchouli'],
    characteristics:
      'Rose Épicée is a daring interpretation of the classic rose — elevated by the fire of black pepper and the warmth of oriental spices. It is romantic with an edge, feminine with confidence.',
    occasions: ['Evening', 'Date Night', 'Autumn & Winter', 'Bold Daytime'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '9',
    slug: 'vent-marin',
    name: 'Vent Marin',
    sku: 'ET-AQU-009',
    tagline: 'An ocean wind carrying white flowers to distant shores.',
    fragranceFamily: 'Aquatic',
    gender: 'Men',
    concentration: 'Eau de Toilette',
    capacities: ['50ml', '100ml'],
    topNotes: ['Marine Accord', 'Lemon', 'Hedione'],
    heartNotes: ['Jasmine', 'Water Lily', 'Cyclamen'],
    baseNotes: ['White Cedarwood', 'Musks', 'Oakmoss'],
    characteristics:
      'Vent Marin captures the invigorating clarity of open-ocean air. A crisp, transparent marine opens beautifully with floral hedione, leaving a clean, enduring woody-floral wake.',
    occasions: ['Sport', 'Casual', 'Spring & Summer', 'Travel'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '10',
    slug: 'tabac-miel',
    name: 'Tabac & Miel',
    sku: 'ET-LEA-010',
    tagline: 'Sun-cured tobacco and wild honey with a leathery depth.',
    fragranceFamily: 'Leather',
    gender: 'Unisex',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Rum', 'Plum', 'Cardamom'],
    heartNotes: ['Tobacco Absolute', 'Honey Accord', 'Rose'],
    baseNotes: ['Leather', 'Benzoin', 'Vetiver'],
    characteristics:
      'Tabac & Miel is a richly gourmand leather — seductive and complex. The rum and plum opening hints at warmth before the sweet tobacco-honey heart takes center stage, grounded by a sleek leather drydown.',
    occasions: ['Evening', 'Autumn & Winter', 'Intimate', 'Collector'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '11',
    slug: 'jardin-secret',
    name: 'Jardin Secret',
    sku: 'ET-FLO-011',
    tagline: 'An overgrown cottage garden alive with violet and iris.',
    fragranceFamily: 'Floral',
    gender: 'Women',
    concentration: 'Eau de Parfum',
    capacities: ['30ml', '50ml', '100ml'],
    topNotes: ['Violet Leaf', 'Green Tomato', 'Petitgrain'],
    heartNotes: ['Iris Root', 'Violet', 'Mimosa'],
    baseNotes: ['Orris', 'Cedarwood', 'White Musk'],
    characteristics:
      'Jardin Secret is a powdery-green floral of considerable elegance. Leafy violet and cool orris give way to a soft, ethereal iris heart — understated, refined, and quietly addictive.',
    occasions: ['Work', 'Everyday', 'Spring', 'Understated Elegance'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '12',
    slug: 'foret-profonde',
    name: 'Forêt Profonde',
    sku: 'ET-WOD-012',
    tagline: 'Deep in a pine forest: dark moss, resin, and cool earth.',
    fragranceFamily: 'Woody',
    gender: 'Unisex',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Pine Needle', 'Juniper Berry', 'Eucalyptus'],
    heartNotes: ['Cypress', 'Fir Balsam', 'Oakmoss'],
    baseNotes: ['Patchouli', 'Labdanum', 'Cedarwood'],
    characteristics:
      'Forêt Profonde transports you deep into an ancient forest. Sharp, resinous pine and cool juniper open into a rich mossy heart before settling into a dark, balsamic earthy drydown.',
    occasions: ['Everyday', 'Outdoor', 'Autumn & Winter', 'Nature Lovers'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '13',
    slug: 'epice-imperiale',
    name: 'Épice Impériale',
    sku: 'ET-SPY-013',
    tagline: 'Imperial spice routes from saffron to black pepper.',
    fragranceFamily: 'Spicy',
    gender: 'Men',
    concentration: 'Eau de Parfum',
    capacities: ['50ml', '100ml'],
    topNotes: ['Saffron', 'Ginger', 'Black Pepper'],
    heartNotes: ['Clove', 'Nutmeg', 'Rose'],
    baseNotes: ['Oud', 'Sandalwood', 'Musk'],
    characteristics:
      'Épice Impériale is a bold spicy oriental inspired by ancient trade routes. Rich saffron and black pepper open with authority, revealing a warming spice heart over an oud-wood foundation.',
    occasions: ['Evening', 'Autumn & Winter', 'Statement', 'Middle Eastern Inspired'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
  {
    id: '14',
    slug: 'musc-nacre',
    name: 'Musc Nacré',
    sku: 'ET-FLO-014',
    tagline: 'Sheer skin musks with a halo of white petals.',
    fragranceFamily: 'Floral',
    gender: 'Women',
    concentration: 'Eau de Parfum',
    capacities: ['30ml', '50ml', '100ml'],
    topNotes: ['Bergamot', 'Pink Pepper', 'Raspberry'],
    heartNotes: ['White Rose', 'Lily of the Valley', 'Freesia'],
    baseNotes: ['Musks', 'Ambrette', 'Cashmeran'],
    characteristics:
      'Musc Nacré is the ultimate clean, modern musk fragrance — airy and transparent, yet addictively skin-close. The white floral heart gives it just enough character to elevate it beyond a simple musk.',
    occasions: ['Everyday', 'Office', 'Year-round', 'Layering Base'],
    image: '/placeholder.svg?height=600&width=480',
    images: [
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
      '/placeholder.svg?height=600&width=480',
    ],
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.fragranceFamily === product.fragranceFamily || p.gender === product.gender),
    )
    .slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
