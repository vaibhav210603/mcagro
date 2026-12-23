import { CATEGORIES, PRODUCTS } from './products';

export const SITE = 'https://mrclivings.com';

export const pageMeta = (path: string): { title: string; description: string } => {
  const product = PRODUCTS.find(p => path === `/product/${p.slug}`);
  if (product) return { title: `${product.name} | MRC Living`, description: product.description };
  const category = Object.values(CATEGORIES).find(c => c.path === path);
  if (category) return { title: `${category.name} | MRC Living`, description: category.blurb };
  if (path === '/shop') return { title: 'Shop everything | MRC Living', description: 'Organic Temi teas from Sikkim, essential oils and nano crop nutrition from MRC Agrotech.' };
  if (path === '/help') return { title: 'Ordering and contact | MRC Living', description: 'How ordering works at MRC Living, and how to reach us.' };
  if (path === '/checkout') return { title: 'Your order | MRC Living', description: 'Send your order request to MRC Living.' };
  return { title: 'MRC Living | Organic Temi tea, essential oils and crop nutrition', description: 'Shop organic Temi teas from the hills of Sikkim, single-plant essential oils and nano crop nutrition from MRC Agrotech.' };
};
