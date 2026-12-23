import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { bySlug, type Product } from './products';

type Lines = Record<string, number>;
const KEY = 'mrc-living-bag';
export const MAX_QTY = 99;

const load = (): Lines => {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!raw || typeof raw !== 'object') return {};
    return Object.fromEntries(
      Object.entries(raw).filter(([slug, q]) => bySlug(slug) && Number.isInteger(q) && q > 0 && q <= MAX_QTY),
    ) as Lines;
  } catch {
    return {};
  }
};

interface Cart {
  lines: { product: Product; qty: number }[];
  count: number;
  /** Total in rupees, or null while any item has no listed price. */
  total: number | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const Ctx = createContext<Cart | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [bag, setBag] = useState<Lines>(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch { /* private mode: keep the bag in memory */ }
  }, [bag]);

  const setQty = (slug: string, qty: number) =>
    setBag(b => {
      const next = { ...b };
      if (qty < 1) delete next[slug];
      else next[slug] = Math.min(qty, MAX_QTY);
      return next;
    });
  const add = (slug: string, qty = 1) => {
    setBag(b => ({ ...b, [slug]: Math.min((b[slug] ?? 0) + qty, MAX_QTY) }));
    setOpen(true);
  };

  const lines = Object.entries(bag).map(([slug, qty]) => ({ product: bySlug(slug)!, qty }));
  const total = lines.every(l => l.product.price)
    ? lines.reduce((t, l) => t + l.product.price! * l.qty, 0)
    : null;

  return (
    <Ctx.Provider value={{
      lines, total, count: lines.reduce((n, l) => n + l.qty, 0),
      open, setOpen, add, setQty, clear: () => setBag({}),
    }}>
      {children}
    </Ctx.Provider>
  );
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart needs CartProvider');
  return c;
};
