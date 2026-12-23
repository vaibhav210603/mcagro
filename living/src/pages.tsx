import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { useCart } from './cart';
import { CATEGORIES, PRODUCTS, bySlug, photo, priceLabel, type Category } from './products';
import { Card, EMAIL, PHONE, PHONE_HREF, Picture, Qty } from './ui';

const pick = (...slugs: string[]) => slugs.map(s => bySlug(s)!);

const MOMENTS: { when: string; slug: string; n: number }[] = [
  { when: 'Before the day starts', slug: 'awaken', n: 3 },
  { when: 'Any hour, any mood', slug: 'classic', n: 2 },
  { when: 'Slowly, without milk', slug: 'special', n: 1 },
  { when: 'Something lighter', slug: 'green-tea', n: 2 },
  { when: 'At your desk', slug: 'dip', n: 4 },
  { when: 'For someone else', slug: 'premium-tea', n: 1 },
];

const Moments = () => {
  const [active, setActive] = useState(0);
  return (
    <section className="moments" aria-labelledby="moments-h">
      <div className="moments-pic">
        {MOMENTS.map((m, i) => (
          <img key={m.slug} src={photo(bySlug(m.slug)!, m.n)} alt="" loading="lazy" className={i === active ? 'on' : ''} />
        ))}
      </div>
      <div className="moments-list">
        <h2 id="moments-h">When do you drink tea?</h2>
        <ul>
          {MOMENTS.map((m, i) => (
            <li key={m.slug} className={i === active ? 'on' : ''}>
              <Link to={`/product/${m.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <span>{m.when}</span><em>{bySlug(m.slug)!.name}</em>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const Home = () => (
  <>
    <section className="hero">
      <div className="hero-text">
        <h1>Spring in Sikkim, poured at home.</h1>
        <p>First Pluck is made from the first tender leaves of the season at Temi Tea Estate. Light, delicate and certified organic.</p>
        <div className="hero-cta">
          <Link className="btn" to="/product/first-pluck">See First Pluck</Link>
          <Link className="link" to="/shop/tea">All nine teas</Link>
        </div>
      </div>
      <div className="hero-pic"><img src="/p/first-pluck/1.webp" alt="First Pluck tea being poured beside its black and gold box" fetchPriority="high" /></div>
    </section>

    <section className="block">
      <div className="block-head"><h2>Start with these</h2><Link className="link" to="/shop/tea">Shop all teas</Link></div>
      <div className="grid four">{pick('classic', 'special', 'second-pluck', 'green-tea').map(p => <Card key={p.slug} product={p} />)}</div>
    </section>

    <Moments />

    <section className="story">
      <div>
        <p className="story-year">1969</p>
        <h2>A king planted a garden.</h2>
      </div>
      <div className="story-text">
        <p>Sikkim was still a Himalayan kingdom when its last king turned 440 acres of hillside at Temi over to tea, to give work to people displaced along the Silk Route.</p>
        <p>The estate still belongs to the Government of Sikkim, and its tea is certified organic. MRC Agrotech markets and distributes it, and MRC Living brings it to your door.</p>
      </div>
    </section>

    <section className="block">
      <div className="block-head">
        <div><h2>Essential oils</h2><p>{CATEGORIES.oils.blurb}</p></div>
        <Link className="link" to="/shop/oils">Shop all oils</Link>
      </div>
      <div className="grid four">{pick('lemongrass', 'peppermint', 'cinnamon', 'palmarosa').map(p => <Card key={p.slug} product={p} />)}</div>
    </section>

    <section className="block">
      <div className="block-head">
        <div><h2>For the farm</h2><p>{CATEGORIES.crop.blurb}</p></div>
        <Link className="link" to="/shop/crop">Shop crop nutrition</Link>
      </div>
      <div className="grid four">{pick('nano-urea', 'nano-zinc', 'nano-potash', 'nano-copper').map(p => <Card key={p.slug} product={p} />)}</div>
    </section>
  </>
);

export const Shop = () => {
  const { category } = useParams();
  if (category && !Object.hasOwn(CATEGORIES, category)) return <NotFound />;
  const shown = category ? [category as Category] : (Object.keys(CATEGORIES) as Category[]);
  return (
    <div className="page">
      <div className="shop-head">
        <h1>{category ? CATEGORIES[category as Category].name : 'Everything'}</h1>
        {category && <p>{CATEGORIES[category as Category].blurb}</p>}
      </div>
      <nav className="tabs" aria-label="Categories">
        <NavLink to="/shop" end>Everything</NavLink>
        {Object.values(CATEGORIES).map(c => <NavLink key={c.path} to={c.path}>{c.name}</NavLink>)}
      </nav>
      {shown.map(c => (
        <section key={c} className="shop-set">
          {!category && <h2>{CATEGORIES[c].name}</h2>}
          <div className="grid three">{PRODUCTS.filter(p => p.category === c).map(p => <Card key={p.slug} product={p} />)}</div>
        </section>
      ))}
    </div>
  );
};

export const ProductPage = () => {
  const { slug } = useParams();
  const product = bySlug(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [n, setN] = useState(1);
  if (!product) return <NotFound />;
  const cat = CATEGORIES[product.category];
  const related = PRODUCTS.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  return (
    <div className="page">
      <p className="crumb"><Link to={cat.path}>{cat.name}</Link></p>
      <div className="pdp">
        <div className="gallery">
          <div className={`stage card-${product.category}`}><Picture product={product} n={n} eager /></div>
          {product.photos > 1 && (
            <div className="strip">
              {Array.from({ length: product.photos }, (_, i) => i + 1).map(i => (
                <button key={i} onClick={() => setN(i)} aria-pressed={i === n} aria-label={`Photo ${i} of ${product.photos}`}>
                  <img src={photo(product, i, true)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="info">
          <h1>{product.name}</h1>
          <p className="info-type">{product.type}</p>
          <p className="info-price">{priceLabel(product)}</p>
          <p className="info-desc">{product.description}</p>
          <div className="buy">
            <Qty value={qty} onChange={setQty} name={product.name} />
            <button className="btn" onClick={() => add(product.slug, qty)}>Add to bag</button>
          </div>
          <p className="fine">No payment now. We confirm price and delivery with you first.</p>
          <dl>{product.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <h2>{product.category === 'tea' ? 'How to brew it' : 'How it’s used'}</h2>
          <p>{product.use}</p>
        </div>
      </div>
      <section className="block flush">
        <div className="block-head"><h2>More {product.category === 'tea' ? 'from Temi' : cat.name.toLowerCase()}</h2></div>
        <div className="grid four">{related.map(p => <Card key={p.slug} product={p} />)}</div>
      </section>
    </div>
  );
};

const API = 'https://mcagro-ooix.vercel.app/api/contact';
const NAME_RE = /^\p{L}[\p{L}\s.'-]{1,79}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

type Fields = Record<'name' | 'email' | 'phone' | 'address' | 'city' | 'pin' | 'note', string>;
const EMPTY: Fields = { name: '', email: '', phone: '', address: '', city: '', pin: '', note: '' };

// The same rules as the mail server, which drops anything that breaks them without an error.
const check = (f: Fields) => {
  const e: Partial<Fields> = {};
  const digits = f.phone.replace(/\D/g, '');
  if (!NAME_RE.test(f.name.trim())) e.name = 'Enter your full name, using letters only.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Enter an email address like name@example.com.';
  if (digits.length < 10 || digits.length > 15) e.phone = 'Enter a phone number with at least 10 digits.';
  if (f.address.trim().length < 5) e.address = 'Enter your house number and street.';
  if (!f.city.trim()) e.city = 'Enter your city and state.';
  if (!/^[1-9]\d{5}$/.test(f.pin.trim())) e.pin = 'Enter a 6-digit PIN code.';
  return e;
};

export const Checkout = () => {
  const { lines, total, clear } = useCart();
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'sent'>('idle');
  const [trap, setTrap] = useState('');
  const started = useRef(Date.now());
  const form = useRef<HTMLFormElement>(null);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (state === 'sending') return;
    const e = check(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    // The server rejects forms sent within 3 seconds or after a day.
    const age = Date.now() - started.current;
    if (age < 3500) await new Promise(r => setTimeout(r, 3500 - age));
    const formStartedAt = Math.max(started.current, Date.now() - 3600_000);
    const note = [
      'MRC LIVING ORDER REQUEST',
      ...lines.map(l => `${l.qty} x ${l.product.name}`),
      total === null ? 'Price: to be confirmed' : `Listed total: ₹${total.toLocaleString('en-IN')}`,
      `Deliver to: ${f.address.trim()}, ${f.city.trim()} ${f.pin.trim()}`,
      f.note.trim() && `Customer note: ${f.note.trim()}`,
    ].filter(Boolean).join(' | ');
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), note, website: trap, formStartedAt }),
      });
      const data = await r.json();
      if (!r.ok || !data.success) throw new Error('rejected');
      setState('sent');
      clear();
      window.scrollTo(0, 0);
    } catch {
      setState('failed');
    }
  };

  if (state === 'sent') return (
    <div className="page narrow">
      <h1>Your order request is in.</h1>
      <p className="lead">We’ve sent a copy to {f.email}. Our team will contact you to confirm the price, delivery and how to pay.</p>
      <p>No email after a few minutes? Check your spam folder, or call us on <a href={PHONE_HREF}>{PHONE}</a>.</p>
      <Link className="btn" to="/shop">Keep browsing</Link>
    </div>
  );

  if (!lines.length) return (
    <div className="page narrow">
      <h1>Your bag is empty.</h1>
      <p className="lead">Add something you like and come back here to order it.</p>
      <Link className="btn" to="/shop/tea">Browse the teas</Link>
    </div>
  );

  const field = (name: keyof Fields, label: string, props: Record<string, string> = {}) => (
    <label className={`field f-${name}`}>
      <span>{label}</span>
      <input name={name} value={f[name]} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined}
        onChange={e => { setF({ ...f, [name]: e.target.value }); setErrors({ ...errors, [name]: undefined }); }} {...props} />
      {errors[name] && <small id={`e-${name}`} className="err">{errors[name]}</small>}
    </label>
  );

  return (
    <div className="page checkout">
      <form ref={form} onSubmit={submit} noValidate>
        <h1>Where should it go?</h1>
        <p className="lead">Send us your order and we’ll contact you to confirm the price, delivery and payment. You don’t pay anything now.</p>
        <div className="fields">
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
          {field('address', 'Address', { autoComplete: 'street-address' })}
          {field('city', 'City and state', { autoComplete: 'address-level2' })}
          {field('pin', 'PIN code', { inputMode: 'numeric', autoComplete: 'postal-code', maxLength: '6' })}
          {field('note', 'Note (optional)')}
          <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={trap} onChange={e => setTrap(e.target.value)} />
        </div>
        {state === 'failed' && <p className="err" role="alert">Your order didn’t go through. Try again, or call us on <a href={PHONE_HREF}>{PHONE}</a>. Your bag is saved.</p>}
        <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send order request'}</button>
      </form>
      <aside>
        <h2>Your order</h2>
        <ul className="lines">
          {lines.map(({ product, qty }) => (
            <li key={product.slug}>
              <span className={`thumb card-${product.category}`}><Picture product={product} small /></span>
              <div><strong>{product.name}</strong><small>Quantity {qty}</small><small>{priceLabel(product)}</small></div>
            </li>
          ))}
        </ul>
        <p className="sum"><span>Total</span><span>{total === null ? 'We’ll confirm it' : `₹${total.toLocaleString('en-IN')}`}</span></p>
      </aside>
    </div>
  );
};

export const Help = () => (
  <div className="page narrow">
    <h1>How ordering works</h1>
    <ol className="steps">
      <li><h2>Fill your bag</h2><p>Add what you’d like and tell us where to send it. You don’t pay at this point.</p></li>
      <li><h2>We contact you</h2><p>Our team checks your order and confirms the price, delivery and how to pay.</p></li>
      <li><h2>You say yes</h2><p>Your order only goes ahead once you’ve agreed to the price.</p></li>
    </ol>
    <h2>Talk to us</h2>
    <p>For bulk orders, samples or anything else, call <a href={PHONE_HREF}>{PHONE}</a> or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    <h2>Your details</h2>
    <p>The order form sends your name, contact details and address to our team by email, so we can deal with your order. Your bag is saved only in your own browser.</p>
  </div>
);

export const NotFound = () => {
  useEffect(() => { document.title = 'Page not found | MRC Living'; }, []);
  return (
    <div className="page narrow">
      <h1>We can’t find that page.</h1>
      <p className="lead">It may have moved. Everything we sell is in the shop.</p>
      <Link className="btn" to="/shop">Go to the shop</Link>
    </div>
  );
};
