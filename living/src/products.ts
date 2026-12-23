export type Category = 'tea' | 'oils' | 'crop';

export interface Product {
  slug: string;
  name: string;
  category: Category;
  type: string;
  line: string;
  description: string;
  facts: [string, string][];
  use: string;
  /** Number of photos in /public/p/<slug>/ */
  photos: number;
  /** Photo to use on cards (defaults to 1) */
  cover?: number;
  /** Price in rupees. Leave out to show "Price on request". */
  price?: number;
}

export const CATEGORIES: Record<Category, { name: string; path: string; blurb: string }> = {
  tea: {
    name: 'Temi Tea',
    path: '/shop/tea',
    blurb: 'Nine organic teas from Temi Tea Estate in the hills of Sikkim, from the first spring flush to everyday tea bags.',
  },
  oils: {
    name: 'Essential oils',
    path: '/shop/oils',
    blurb: 'Six single-plant oils for fragrance, home and personal care.',
  },
  crop: {
    name: 'Crop nutrition',
    path: '/shop/crop',
    blurb: 'Liquid nano fertilisers that give crops one nutrient at a time, or several together.',
  },
};

const BLACK = 'Organic orthodox black tea';
const GREEN = 'Organic orthodox green tea';
const ESTATE: [string, string] = ['Origin', 'Temi Tea Estate, Sikkim'];
const NANO = 'Liquid nano fertiliser';
const OIL = 'Essential oil';

export const PRODUCTS: Product[] = [
  {
    slug: 'first-pluck', name: 'First Pluck', category: 'tea', type: BLACK, photos: 4,
    line: 'The first tender leaves of spring',
    description: 'The very first harvest of the season, made from tender young leaves. It is a light, delicate black tea and one of the most prized the estate makes.',
    facts: [ESTATE, ['Harvest', 'First flush'], ['Net weight', '100 g']],
    use: 'Brew it hot and drink it plain, so the delicate flavour comes through.',
  },
  {
    slug: 'second-pluck', name: 'Second Pluck', category: 'tea', type: BLACK, photos: 3,
    line: 'Summer leaves, fuller and muscatel',
    description: 'The second flush brings a fuller body and a richer, muscatel character. A robust, aromatic cup in a hexagonal keepsake box.',
    facts: [ESTATE, ['Harvest', 'Second flush'], ['Net weight', '100 g']],
    use: 'Good in the morning or the afternoon, with or without milk.',
  },
  {
    slug: 'classic', name: 'Classic', category: 'tea', type: BLACK, photos: 5,
    line: 'Smooth, balanced, all day',
    description: 'The signature Temi tea: well balanced, smooth and aromatic. This is the one to keep by the kettle.',
    facts: [ESTATE, ['Format', 'Loose leaf']],
    use: 'An all-day tea. Serve it hot, or brew it strong and pour over ice.',
  },
  {
    slug: 'special', name: 'Special', category: 'tea', type: BLACK, photos: 3,
    line: 'Finer lots for slower cups',
    description: 'A step up from Classic, selected from the finer lots of each harvest for people who like to sit with their tea.',
    facts: [ESTATE, ['Format', 'Loose leaf'], ['Net weight', '200 g']],
    use: 'Best without milk, so you can taste how the flavour builds.',
  },
  {
    slug: 'awaken', name: 'Awaken', category: 'tea', type: 'Organic black tea', photos: 4, cover: 3,
    line: 'Bright and brisk, for mornings',
    description: 'A brisk blend made for the first cup of the day. Bright, lively and strong enough to stand up to breakfast.',
    facts: [ESTATE, ['Format', 'Loose leaf']],
    use: 'One teaspoon per person. Brew for 3 to 4 minutes, then add milk and sugar to taste.',
  },
  {
    slug: 'premium-tea', name: 'Premium Tea', category: 'tea', type: BLACK, photos: 5,
    line: 'Top lots in a wooden caddy',
    description: 'The top of the range, drawn from the best lots of the estate and packed in a wooden caddy. Complex, layered and made to be given.',
    facts: [ESTATE, ['Format', 'Loose leaf'], ['Packaging', 'Wooden caddy']],
    use: 'Drink it without milk. The caddy makes it an easy gift.',
  },
  {
    slug: 'green-tea', name: 'Green Tea', category: 'tea', type: GREEN, photos: 5,
    line: 'Light and grassy, clean finish',
    description: 'Minimally processed to keep the leaf fresh. Light, grassy and refreshing, with a clean finish.',
    facts: [ESTATE, ['Format', 'Loose leaf']],
    use: 'Use water at about 80°C. Boiling water makes green tea bitter.',
  },
  {
    slug: 'green-tea-premium', name: 'Green Tea Premium', category: 'tea', type: GREEN, photos: 3,
    line: 'Sweet and floral, in wood',
    description: 'The finest grade of Temi green tea, with a sweet vegetal note and soft floral undertones. Packed in a wooden caddy.',
    facts: [ESTATE, ['Format', 'Loose leaf'], ['Packaging', 'Wooden caddy']],
    use: 'Use water at about 80°C and keep the first steep short.',
  },
  {
    slug: 'dip', name: 'Temi Tea Dip', category: 'tea', type: GREEN, photos: 4, cover: 2,
    line: 'Green tea bags for busy days',
    description: 'Estate green tea in individually wrapped bags. The same Temi leaf, with nothing to measure or strain.',
    facts: [ESTATE, ['Format', 'Tea bags'], ['Contents', '20 bags']],
    use: 'Place a bag in the cup, pour over hot water and dip a few times.',
  },
  {
    slug: 'ajwain', name: 'Ajwain Essential Oil', category: 'oils', type: OIL, photos: 1,
    line: 'Strong, herbal, pungent',
    description: 'Steam distilled from ajwain seeds, with the strong, pungent aroma the spice is known for.',
    facts: [['Botanical name', 'Trachyspermum ammi'], ['Method', 'Steam distillation'], ['CAS number', '8001-99-8'], ['Key constituents', 'Thymol, gamma-terpinene, p-cymene']],
    use: 'Used in aromatherapy blends and fragrance.',
  },
  {
    slug: 'cinnamon', name: 'Cinnamon Essential Oil', category: 'oils', type: OIL, photos: 1,
    line: 'Warm, sweet spice',
    description: 'Extracted from the dried inner bark of the cinnamon tree. Warm, spicy and instantly familiar.',
    facts: [['Botanical name', 'Cinnamomum zeylanicum'], ['CAS number', '8015-91-6'], ['Key constituents', 'Cinnamaldehyde']],
    use: 'Used in home fragrance and as a natural deodoriser in cleaning.',
  },
  {
    slug: 'cumin', name: 'Cumin Seed Essential Oil', category: 'oils', type: OIL, photos: 0,
    line: 'Earthy, savoury, deep',
    description: 'Extracted from dried cumin seeds, with the earthy depth of the whole spice.',
    facts: [['Botanical name', 'Cuminum cyminum'], ['Method', 'Steam distillation'], ['CAS number', '8014-13-9']],
    use: 'Used in flavouring and aromatherapy.',
  },
  {
    slug: 'lemongrass', name: 'Lemongrass Essential Oil', category: 'oils', type: OIL, photos: 1,
    line: 'Fresh, green, lemony',
    description: 'A fresh, lemony oil steam distilled from lemongrass.',
    facts: [['Botanical name', 'Cymbopogon citratus'], ['Method', 'Steam distillation'], ['CAS number', '8007-02-1']],
    use: 'Used in home fragrance, toners and outdoor blends.',
  },
  {
    slug: 'palmarosa', name: 'Palmarosa Essential Oil', category: 'oils', type: OIL, photos: 1,
    line: 'Soft, sweet, rose-like',
    description: 'A sweet, floral oil steam distilled from palmarosa grass.',
    facts: [['Botanical name', 'Cymbopogon martinii'], ['Method', 'Steam distillation'], ['CAS number', '8014-19-5']],
    use: 'Used in natural perfumery and skincare.',
  },
  {
    slug: 'peppermint', name: 'Peppermint Essential Oil', category: 'oils', type: OIL, photos: 1,
    line: 'Cool, sharp, clean',
    description: 'A cool, invigorating oil steam distilled from peppermint.',
    facts: [['Botanical name', 'Mentha piperita'], ['Method', 'Steam distillation'], ['CAS number', '8006-90-4']],
    use: 'Used in aromatherapy and personal care.',
  },
  {
    slug: 'nano-manganese', name: 'Nano Manganese Liquid', category: 'crop', type: NANO, photos: 1,
    line: '20,000 PPM manganese',
    description: 'Nano-sized manganese in liquid form, made for easy uptake by the crop.',
    facts: [['Nutrient', 'Manganese'], ['Concentration', '20,000 PPM']],
    use: 'For correcting manganese deficiency and supporting photosynthesis.',
  },
  {
    slug: 'nano-potash', name: 'Nano Potash Liquid', category: 'crop', type: NANO, photos: 1,
    line: 'Potassium for fruit and structure',
    description: 'A nano-formulated potassium supplement for soil fertility and crop quality.',
    facts: [['Nutrient', 'Potassium']],
    use: 'For fruit size, fruit quality and plant structure.',
  },
  {
    slug: 'nano-copper', name: 'Nano Copper Liquid', category: 'crop', type: NANO, photos: 1,
    line: '4,000 PPM copper',
    description: 'A copper micronutrient solution in nano form.',
    facts: [['Nutrient', 'Copper'], ['Concentration', '4,000 PPM']],
    use: 'Supplies the copper plants need to build strong tissue.',
  },
  {
    slug: 'nano-urea', name: 'Nano Urea Liquid', category: 'crop', type: NANO, photos: 1,
    line: 'Nitrogen without the bulk',
    description: 'A liquid nitrogen fertiliser that helps crops use nitrogen efficiently.',
    facts: [['Nutrient', 'Nitrogen']],
    use: 'For cutting down on conventional bulk urea.',
  },
  {
    slug: 'nano-zinc', name: 'Nano Zinc Liquid', category: 'crop', type: NANO, photos: 1,
    line: '50,000 PPM zinc',
    description: 'A concentrated nano zinc supplement.',
    facts: [['Nutrient', 'Zinc'], ['Concentration', '50,000 PPM']],
    use: 'For correcting zinc deficiency and supporting healthy growth.',
  },
  {
    slug: 'nano-multi', name: 'Nano Multi-Nutrient Solution', category: 'crop', type: NANO, photos: 1,
    line: 'Several nutrients in one bottle',
    description: 'A combined nano nutrient solution for general crop nutrition.',
    facts: [['Nutrient', 'Multiple']],
    use: 'For general feeding when a crop needs more than one nutrient.',
  },
];

export const bySlug = (slug?: string) => PRODUCTS.find(p => p.slug === slug);
export const photo = (p: Product, n = p.cover ?? 1, small = false) =>
  `/p/${p.slug}/${n}${small && p.category === 'tea' ? '-s' : ''}.webp`;
export const priceLabel = (p: Product) =>
  p.price ? `₹${p.price.toLocaleString('en-IN')}` : 'Price on request';
