import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MAX_QTY, useCart } from './cart';
import { CATEGORIES, photo, priceLabel, type Product } from './products';

export const PHONE = '022 4015 6765';
export const PHONE_HREF = 'tel:+912240156765';
export const EMAIL = 'connect@mrcagro.com';

export const Picture = ({ product, n, small, eager }: { product: Product; n?: number; small?: boolean; eager?: boolean }) =>
  product.photos ? (
    <img src={photo(product, n, small)} alt={product.name} loading={eager ? 'eager' : 'lazy'} />
  ) : (
    <span className="no-photo" aria-hidden="true"><i>{product.name.split(' ')[0]}</i></span>
  );

export const Card = ({ product }: { product: Product }) => {
  const { add } = useCart();
  return (
    <article className={`card card-${product.category}`}>
      <Link to={`/product/${product.slug}`} className="card-link">
        <div className="tile"><Picture product={product} small /></div>
        <h3>{product.name}</h3>
        <p>{product.line}</p>
      </Link>
      <div className="card-foot">
        <span>{priceLabel(product)}</span>
        <button className="text-btn" onClick={() => add(product.slug)} aria-label={`Add ${product.name} to bag`}>Add to bag</button>
      </div>
    </article>
  );
};

export const Qty = ({ value, onChange, name, min = 1 }: { value: number; onChange: (n: number) => void; name: string; min?: number }) => (
  <div className="qty" role="group" aria-label={`Quantity of ${name}`}>
    <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="One fewer">−</button>
    <span aria-live="polite">{value}</span>
    <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="One more">+</button>
  </div>
);

export const Header = () => {
  const { count, setOpen } = useCart();
  return (
    <header className="header">
      <Link to="/" className="brand" aria-label="MRC Living home">
        <img src="/img/mark.png" alt="" width="38" height="38" />
        <span>MRC Living</span>
      </Link>
      <nav aria-label="Shop">
        {Object.values(CATEGORIES).map(c => <NavLink key={c.path} to={c.path}>{c.name}</NavLink>)}
      </nav>
      <button className="bag-btn" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}>
        Bag <b>{count}</b>
      </button>
    </header>
  );
};

export const Bag = () => {
  const { open, setOpen, lines, setQty, total, count } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle('locked', open);
  }, [open]);

  return (
    <dialog ref={ref} className="bag" aria-label="Your bag" onClose={() => setOpen(false)}
      onClick={e => { if (e.target === ref.current) setOpen(false); }}>
      <div className="bag-in">
        <div className="bag-head">
          <h2>Your bag</h2>
          <button className="text-btn" onClick={() => setOpen(false)}>Close</button>
        </div>
        {lines.length === 0 ? (
          <div className="bag-empty">
            <p>Nothing in here yet.</p>
            <Link className="btn" to="/shop/tea" onClick={() => setOpen(false)}>Browse the teas</Link>
          </div>
        ) : (
          <>
            <ul className="lines">
              {lines.map(({ product, qty }) => (
                <li key={product.slug}>
                  <Link to={`/product/${product.slug}`} onClick={() => setOpen(false)} className={`thumb card-${product.category}`}>
                    <Picture product={product} small />
                  </Link>
                  <div>
                    <strong>{product.name}</strong>
                    <small>{priceLabel(product)}</small>
                    <div className="line-ctl">
                      <Qty value={qty} name={product.name} onChange={n => setQty(product.slug, n)} />
                      <button className="text-btn" onClick={() => setQty(product.slug, 0)} aria-label={`Remove ${product.name}`}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="bag-foot">
              <p className="sum"><span>{count} {count === 1 ? 'item' : 'items'}</span><span>{total === null ? 'We’ll confirm the price' : `₹${total.toLocaleString('en-IN')}`}</span></p>
              <Link className="btn wide" to="/checkout" onClick={() => setOpen(false)}>Continue to order</Link>
              <p className="fine">You don’t pay anything now.</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};

export const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <p className="footer-line">From our soil to your life.</p>
      <div>
        <h2>Shop</h2>
        {Object.values(CATEGORIES).map(c => <Link key={c.path} to={c.path}>{c.name}</Link>)}
      </div>
      <div>
        <h2>Help</h2>
        <Link to="/help">How ordering works</Link>
        <a href={PHONE_HREF}>{PHONE}</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <div>
        <h2>Company</h2>
        <a href="https://www.mrcagro.com">MRC Agrotech</a>
        <a href="https://www.mrcagro.com/investors">Investors</a>
        <a href="https://www.instagram.com/mrcagrotech/">Instagram</a>
      </div>
    </div>
    <p className="fine">© {new Date().getFullYear()} MRC Agrotech Ltd. Block 404, 4th floor, Sagar Tech Plaza, B Wing, Off Andheri Kurla Road, Sakinaka, Andheri East, Mumbai 400072.</p>
  </footer>
);
