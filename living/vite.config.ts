import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { CATEGORIES, PRODUCTS, photo } from './src/products';
import { SITE, pageMeta } from './src/meta';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const head = (path: string) => {
  const { title, description } = pageMeta(path);
  const product = PRODUCTS.find(p => path === `/product/${p.slug}`);
  const image = SITE + (product?.photos ? photo(product) : '/og.jpg');
  const ld = product
    ? {
        '@context': 'https://schema.org', '@type': 'Product', name: product.name,
        description: product.description, category: CATEGORIES[product.category].name, image,
        brand: { '@type': 'Brand', name: product.category === 'tea' ? 'Temi Tea' : 'MRC Agrotech' },
        ...(product.price && {
          offers: { '@type': 'Offer', price: product.price, priceCurrency: 'INR', url: SITE + path },
        }),
      }
    : { '@context': 'https://schema.org', '@type': 'WebSite', name: 'MRC Living', url: SITE };
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${SITE}${path}" />
    <meta property="og:site_name" content="MRC Living" />
    <meta property="og:type" content="${product ? 'product' : 'website'}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${SITE}${path}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
};

/** Writes one HTML file per public page, so search and link previews see the right title. */
const staticHeads = (): Plugin => ({
  name: 'static-heads',
  apply: 'build',
  closeBundle() {
    const template = readFileSync('dist/index.html', 'utf8');
    const paths = [
      '/', '/shop', ...Object.values(CATEGORIES).map(c => c.path), '/help',
      ...PRODUCTS.map(p => `/product/${p.slug}`),
    ];
    for (const path of paths) {
      const dir = `dist${path === '/' ? '' : path}`;
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/index.html`, template.replace('<!--head-->', () => head(path)));
    }
    writeFileSync('dist/sitemap.xml',
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
    writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /checkout\nSitemap: ${SITE}/sitemap.xml\n`);
  },
});

// Inline PostCSS config stops Vite from picking up the parent site's Tailwind setup.
export default defineConfig({ css: { postcss: { plugins: [] } }, plugins: [react(), staticHeads()] });
