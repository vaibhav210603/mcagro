import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './cart';
import { pageMeta } from './meta';
import { Checkout, Help, Home, NotFound, ProductPage, Shop } from './pages';
import { Bag, Footer, Header } from './ui';
import './styles.css';

const App = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageMeta(pathname.replace(/(.)\/$/, '$1')).title;
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop/:category?" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductPage key={pathname} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Bag />
    </>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter></StrictMode>,
);
