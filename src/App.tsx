import { useEffect, useState } from "react";
import type { Product } from "./data";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Brands from "./components/Brands";
import Products from "./components/Products";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CartDrawer, { type CartItem } from "./components/CartDrawer";
import Floating from "./components/Floating";
import Toast from "./components/Toast";

export default function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bumping, setBumping] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  function showToast(message: string) {
    setToast({ show: true, message });
    window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 2500);
  }

  function bumpBadge() {
    setBumping(true);
    window.setTimeout(() => setBumping(false), 450);
  }

  function addToCart(p: Product) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) {
        return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...p, qty: 1 }];
    });
    bumpBadge();
    showToast(`"${p.name}" added to cart!`);
  }

  function inc(id: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
    bumpBadge();
  }

  function dec(id: string) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    showToast("Item removed from cart");
  }

  function clear() {
    if (items.length === 0) return;
    if (confirm("Clear all items from cart?")) {
      setItems([]);
    }
  }

  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {/* Loader */}
      <div
        className={`fixed inset-0 z-[9999] bg-slate-950 flex items-center justify-center transition-opacity duration-700 ${
          loaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="text-center">
          <div className="text-2xl font-extrabold text-white mb-5">
            AMAR TRADERS <span className="text-orange-500">NX</span>
          </div>
          <div className="w-12 h-12 mx-auto rounded-full border-4 border-white/10 border-t-orange-500 animate-spin" />
        </div>
      </div>

      <Header
        cartCount={totalQty}
        bumping={bumping}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <Stats />
        <About />
        <Brands />
        <Products onAdd={addToCart} />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onClear={clear}
      />

      <Floating />
      <Toast show={toast.show} message={toast.message} />
    </>
  );
}
